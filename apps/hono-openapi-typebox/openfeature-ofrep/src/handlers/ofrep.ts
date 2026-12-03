import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkEvaluationRequestSchema,
  BulkEvaluationSuccessSchema,
  BulkEvaluationFailureSchema,
  EvaluationRequestSchema,
  ServerEvaluationSuccessSchema,
  EvaluationFailureSchema,
  FlagNotFoundSchema,
  GeneralErrorResponseSchema,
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

export const ofrepHandler = new Hono()
  .post(
    '/ofrep/v1/evaluate/flags/:key',
    describeRoute({
      tags: ['OFREP Core'],
      summary: 'Evaluate A Single Feature Flag',
      description:
        'Evaluates a single feature flag by its key. This endpoint is used by **server-side providers** \nfor dynamic context evaluation, where each evaluation request includes the evaluation context.\n\nThe endpoint returns the evaluated flag value along with metadata including the evaluation \nreason, variant, and any flag-specific metadata. The flag value can be one of several types: \nboolean, string, integer, float, object, or a code default (indicating the provider should \nuse the code default value).\n\n**Use Case**: Server-side applications where evaluation context may change between requests \nand real-time targeting decisions are required.\n',
      operationId: 'evaluateFlag',
      responses: {
        '200': {
          description:
            'Successful flag evaluation. Returns the evaluated flag value with metadata.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerEvaluationSuccessSchema)),
              example: {
                key: 'discount-banner',
                value: true,
                reason: 'TARGETING_MATCH',
                variant: 'enabled',
              },
            },
          },
        },
        '400': {
          description:
            'Bad evaluation request. The request is malformed or contains invalid context.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EvaluationFailureSchema)),
              example: {
                key: 'my-flag',
                errorCode: 'INVALID_CONTEXT',
                errorDetails: "Context property 'plan' must be a string",
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Authentication credentials are missing, invalid, or expired.',
        },
        '403': {
          description:
            'Forbidden. The client does not have permission to access the requested resource.',
        },
        '404': {
          description:
            'Flag not found. The specified flag key does not exist in the flag management system.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FlagNotFoundSchema)),
              example: {
                key: 'non-existent-flag',
                errorCode: 'FLAG_NOT_FOUND',
                errorDetails: "Flag 'non-existent-flag' was not found",
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests. Rate limit has been exceeded.',
          headers: {
            'Retry-After': {
              description:
                'Indicates when to retry the request again. Can be either a date-time string \nor a number of seconds to wait.\n',
              schema: { type: 'string', format: 'date-time', example: '2024-02-07T12:00:00Z' },
            },
          },
        },
        '500': {
          description:
            'Internal Server Error. An unexpected error occurred on the server that prevented flag evaluation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GeneralErrorResponseSchema)),
              example: {
                errorDetails: 'An internal server error occurred while processing the request',
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(EvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ofrep/v1/evaluate/flags',
    describeRoute({
      tags: ['OFREP Core'],
      summary: 'Bulk Evaluate All Feature Flags',
      description:
        "Evaluates all feature flags in a single request using a static context. This endpoint is \nused by **client-side providers** for static context evaluation, where all flags are evaluated \nonce and then cached locally for subsequent use.\n\nThe endpoint returns an array of all flag evaluations, where each flag can be either a \nsuccessful evaluation or an evaluation failure. The response includes an ETag header for \ncache validation, allowing clients to use the `If-None-Match` header to avoid unnecessary \nre-evaluation when flags haven't changed.\n",
      operationId: 'evaluateFlagsBulk',
      responses: {
        '200': {
          description: 'Successful bulk evaluation.',
          headers: {
            ETag: {
              schema: { type: 'string' },
              description:
                'Entity tag (ETag) representing the current state of all flags. Clients should \ninclude this value in subsequent requests using the `If-None-Match` header for \ncache validation.\n',
              example: 'abc123xyz',
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEvaluationSuccessSchema)),
              example: {
                flags: [
                  {
                    key: 'discount-banner',
                    value: true,
                    reason: 'TARGETING_MATCH',
                    variant: 'enabled',
                  },
                  { key: 'theme-color', value: 'blue', reason: 'STATIC', variant: 'default' },
                  {
                    key: 'non-existent-flag',
                    errorCode: 'FLAG_NOT_FOUND',
                    errorDetails: "Flag 'non-existent-flag' was not found",
                  },
                ],
                eventStreams: [
                  {
                    type: 'sse',
                    url: 'https://sse.example.com/event-stream?channels=env_abc123_v1',
                    inactivityDelaySec: 120,
                  },
                ],
                metadata: { version: 'v12' },
              },
            },
          },
        },
        '304': {
          description:
            "Not Modified. The flags haven't changed since the last evaluation (ETag matches). No response body is returned.\n",
        },
        '400': {
          description:
            'Bad evaluation request. The request is malformed or contains invalid context.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkEvaluationFailureSchema)),
              example: {
                errorCode: 'INVALID_CONTEXT',
                errorDetails: "Context property 'plan' must be a string",
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Authentication credentials are missing, invalid, or expired.',
        },
        '403': {
          description:
            'Forbidden. The client does not have permission to access the requested resource.',
        },
        '429': {
          description: 'Too Many Requests. Rate limit has been exceeded.',
          headers: {
            'Retry-After': {
              description:
                'Indicates when to retry the request again. Can be either a date-time string \nor a number of seconds to wait.\n',
              schema: {
                oneOf: [
                  { type: 'string', format: 'date-time' },
                  { type: 'integer', description: 'Number of seconds to wait before retrying' },
                ],
              },
              example: '2024-02-07T12:00:00Z',
            },
          },
        },
        '500': {
          description:
            'Internal server error. An unexpected error occurred on the server that prevented flag evaluation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GeneralErrorResponseSchema)),
              example: {
                errorDetails: 'An internal server error occurred while processing the request',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          flagConfigEtag: Type.Optional(Type.String()),
          flagConfigLastModified: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String({ format: 'date-time' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(BulkEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
