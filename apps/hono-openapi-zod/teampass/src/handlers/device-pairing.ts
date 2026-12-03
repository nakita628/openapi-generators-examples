import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(DevicePairingCapabilitiesSchema) } },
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
                z.object({
                  credential_id: z.int(),
                  state: z.enum(['active', 'pending', 'suspended', 'invalidated']),
                  reason: z
                    .enum(['revoked', 'expired', 'access_removed', 'keys_changed', 'not_confirmed'])
                    .nullable(),
                  expires_at: z.int().nullable(),
                  server_time: z.int(),
                  server_url: z.url(),
                }),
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
    validator('json', z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) })),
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
          content: { 'application/json': { schema: resolver(DevicePairingStateSchema) } },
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
    validator('json', DevicePairingClaimSchema),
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
          content: { 'application/json': { schema: resolver(DevicePairingStateSchema) } },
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
    validator('json', DevicePairingProofSchema),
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
          content: { 'application/json': { schema: resolver(DevicePairingStateSchema) } },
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
    validator('json', DevicePairingProofSchema),
    (c) => { throw new Error('Not implemented') },
  )
