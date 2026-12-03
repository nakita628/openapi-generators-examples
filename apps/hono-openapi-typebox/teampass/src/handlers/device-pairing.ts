import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
  DevicePairingCapabilitiesSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  MethodNotAllowedResponse,
  ConflictResponse,
  InternalErrorResponse,
  ApiDisabledResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const devicePairingHandler = new Hono()
  .get(
    '/devicePairing/capabilities',
    describeRoute({
      operationId: 'devicePairingCapabilities',
      summary: 'Detect experimental external device pairing',
      tags: ['External devices'],
      security: [],
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      responses: {
        '200': {
          description:
            'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DevicePairingCapabilitiesSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/credentialStatus',
    describeRoute({
      operationId: 'devicePairingCredentialStatus',
      tags: ['Device pairing'],
      summary: 'Prove whether a device credential remains authorized',
      description:
        'Experimental. Requires the exact PAT in a JSON body, trusted HTTPS and network ACL compliance. Available even when API or pairing is disabled. Known revoked credentials retain a hash-only proof record; unknown proofs receive a uniform 401. A generic 401 is never a local-vault wipe instruction.',
      security: [],
      responses: {
        '200': {
          description: 'Possession-proven credential state; no PAT or private key is returned.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    credential_id: Type.Integer(),
                    state: Type.Union([
                      Type.Literal('active'),
                      Type.Literal('pending'),
                      Type.Literal('suspended'),
                      Type.Literal('invalidated'),
                    ]),
                    reason: Type.Union([
                      Type.Union([
                        Type.Literal('revoked'),
                        Type.Literal('expired'),
                        Type.Literal('access_removed'),
                        Type.Literal('keys_changed'),
                        Type.Literal('not_confirmed'),
                      ]),
                      Type.Null(),
                    ]),
                    expires_at: Type.Union([Type.Integer(), Type.Null()]),
                    server_time: Type.Integer(),
                    server_url: Type.String({ format: 'uri' }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/claim',
    describeRoute({
      operationId: 'devicePairingClaim',
      summary: 'Reserve an immutable external device claim',
      tags: ['External devices'],
      security: [],
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      responses: {
        '200': {
          description:
            'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicePairingStateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DevicePairingClaimSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/status',
    describeRoute({
      operationId: 'devicePairingStatus',
      summary: 'Poll a claim using its verifier',
      tags: ['External devices'],
      security: [],
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      responses: {
        '200': {
          description:
            'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicePairingStateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DevicePairingProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/consume',
    describeRoute({
      operationId: 'devicePairingConsume',
      summary: 'Receive the approved protected credential',
      tags: ['External devices'],
      security: [],
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      responses: {
        '200': {
          description:
            'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicePairingStateSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DevicePairingProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
