import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(ServerEvaluationSuccessSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(EvaluationFailureSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(FlagNotFoundSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GeneralErrorResponseSchema)),
              example: {
                errorDetails: 'An internal server error occurred while processing the request',
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EvaluationRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BulkEvaluationSuccessSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BulkEvaluationFailureSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GeneralErrorResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flagConfigEtag: Schema.optionalKey(Schema.String),
          flagConfigLastModified: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BulkEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
