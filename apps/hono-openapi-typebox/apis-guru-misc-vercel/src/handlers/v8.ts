import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    describeRoute({
      description: 'Query information about an array of artifacts.',
      operationId: 'artifactQuery',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Union([
                        Type.Object({
                          size: Type.Number(),
                          tag: Type.Optional(Type.String()),
                          taskDurationMs: Type.Number(),
                        }),
                        Type.Object({
                          message: Type.String(),
                          name: Type.String(),
                          stack: Type.Optional(Type.String()),
                        }),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Query information about an artifact',
      tags: ['artifacts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ hashes: Type.Array(Type.String(), { description: 'artifact hashes' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    describeRoute({
      description:
        'Records an artifacts cache usage event. The body of this request is an array of cache usage events. The supported event types are `HIT` and `MISS`. The source is either `LOCAL` the cache event was on the users filesystem cache or `REMOTE` if the cache event is for a remote cache. When the event is a `HIT` the request also accepts a number `duration` which is the time taken to generate the artifact in the cache.',
      operationId: 'recordEvents',
      responses: {
        '200': { description: 'Success. Event recorded.' },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the headers is invalid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Record an artifacts cache usage event',
      tags: ['artifacts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-artifact-client-ci': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The continuous integration or delivery environment where this artifact is downloaded.',
              examples: ['VERCEL'],
            }),
          ),
          'x-artifact-client-interactive': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1,
                () => 'must be <= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              duration: Type.Optional(
                Type.Number({
                  description:
                    'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
                  examples: [400],
                }),
              ),
              event: Type.Union([Type.Literal('HIT'), Type.Literal('MISS')], {
                description:
                  'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
              }),
              hash: Type.String({
                description: 'The artifact hash',
                examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
              }),
              sessionId: Type.String({
                description:
                  'A UUID (universally unique identifer) for the session that generated this event.',
              }),
              source: Type.Union([Type.Literal('LOCAL'), Type.Literal('REMOTE')], {
                description:
                  "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
              }),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    describeRoute({
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
      operationId: 'status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Union([
                      Type.Literal('disabled'),
                      Type.Literal('enabled'),
                      Type.Literal('over_limit'),
                      Type.Literal('paused'),
                    ]),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: '' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get status of Remote Caching for this principal',
      tags: ['artifacts'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Downloads a cache artifact indentified by its `hash` specified on the request path. The artifact is downloaded as an octet-stream. The client should verify the content-length header and response body.',
      operationId: 'downloadArtifact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'An octet stream response that will be piped to the response stream.',
              },
            },
          },
          description:
            'The artifact was found and is downloaded as a stream. Content-Length should be verified.',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nOne of the provided values in the headers is invalid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
        '404': { description: 'The artifact was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Download a cache artifact',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          hash: Type.String({
            description: 'The artifact hash',
            examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-artifact-client-ci': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The continuous integration or delivery environment where this artifact is downloaded.',
              examples: ['VERCEL'],
            }),
          ),
          'x-artifact-client-interactive': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1,
                () => 'must be <= 1',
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
  .put(
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Uploads a cache artifact identified by the `hash` specified on the path. The cache artifact can then be downloaded with the provided `hash`.',
      operationId: 'uploadArtifact',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    urls: Type.Array(Type.String(), {
                      description: 'Array of URLs where the artifact was updated',
                      examples: [
                        ['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'File successfully uploaded',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nOne of the provided values in the headers is invalid\nFile size is not valid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Upload a cache artifact',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          hash: Type.String({
            description: 'The artifact hash',
            examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'x-artifact-duration': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'x-artifact-client-ci': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The continuous integration or delivery environment where this artifact was generated.',
              examples: ['VERCEL'],
            }),
          ),
          'x-artifact-client-interactive': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1,
                () => 'must be <= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'x-artifact-tag': Type.Optional(
            Type.String({
              maxLength: 600,
              description:
                'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
              examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Check that a cache artifact with the given `hash` exists. This request returns response headers only and is equivalent to a `GET` request to this endpoint where the response contains no body.',
      operationId: 'artifactExists',
      responses: {
        '200': { description: 'The artifact was found and headers are returned' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
        '404': { description: 'The artifact was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Check if a cache artifact exists',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          hash: Type.String({
            description: 'The artifact hash',
            examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
