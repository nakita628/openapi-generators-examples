import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  MethodNotAllowedResponse,
  ConflictResponse,
  UnprocessableEntityResponse,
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

export const webauthnHandler = new Hono()
  .post(
    '/webauthn/create',
    describeRoute({
      operationId: 'webauthnCreate',
      summary: 'Create a passkey on an item',
      description:
        "TeamPass acts as the authenticator: it generates an ES256 key pair, stores the private key encrypted like an item password and returns what the extension needs to build the PublicKeyCredential. Needs the update right and edit access to the item's folder. Returns 503 while passkey support is disabled.",
      responses: {
        '201': {
          description: 'Passkey created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebauthnCreatedCredentialSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebauthnCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webauthn/list',
    describeRoute({
      operationId: 'webauthnList',
      summary: 'List usable passkeys',
      description:
        'Passkeys on items the caller can read, whose keys have reached the caller. At least one filter is mandatory.',
      responses: {
        '200': {
          description: 'Passkeys, possibly empty',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WebauthnCredentialSchema))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rp_id: Type.Optional(Type.String()),
          item_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webauthn/assert',
    describeRoute({
      operationId: 'webauthnAssert',
      summary: 'Sign an assertion with a passkey',
      description:
        "The private key is decrypted and used on the server only. Each call increments the signature counter and is written to the item history. 422 when the caller's keys cannot decrypt the passkey yet (retry once the background task has distributed them).",
      responses: {
        '200': {
          description: 'Assertion',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebauthnAssertionSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebauthnAssertBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webauthn/delete',
    describeRoute({
      operationId: 'webauthnDelete',
      summary: 'Delete a passkey',
      description:
        "Deletes the passkey and its encryption keys. Needs the update right and edit access to the item's folder. The account on the site keeps the public key: remove it there too.",
      responses: {
        '200': {
          description: 'Passkey deleted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Boolean()),
                    id: Type.Optional(Type.Integer()),
                    item_id: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
