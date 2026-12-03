import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SentinelOnePostureProviderUpdateRequestSchema,
  SentinelOnePostureProviderResponseSchema,
  SentinelOnePostureProviderListResponseSchema,
  ProblemDetailsSchema,
  ValidationProblemDetailsSchema,
} from '../components'

export const sentinelonePostureProvidersHandler = new Hono()
  .get(
    '/sentinelone_posture_providers',
    describeRoute({
      operationId: 'PortalAPI.SentinelOnePostureProviderController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SentinelOnePostureProviderListResponseSchema),
              ),
            },
          },
          description: 'SentinelOne posture provider response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List SentinelOne posture providers',
      tags: ['SentinelOne Posture Providers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentinelone_posture_providers/:id',
    describeRoute({
      operationId: 'PortalAPI.SentinelOnePostureProviderController.show',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema)),
            },
          },
          description: 'SentinelOne posture provider response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show a SentinelOne posture provider',
      tags: ['SentinelOne Posture Providers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentinelone_posture_providers/:id',
    describeRoute({
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema)),
            },
          },
          description: 'SentinelOne posture provider response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a SentinelOne posture provider',
      tags: ['SentinelOne Posture Providers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SentinelOnePostureProviderUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentinelone_posture_providers/:id',
    describeRoute({
      description:
        'Deletes a SentinelOne posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled SentinelOne\nprovider is left, `sentinelone.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema)),
            },
          },
          description: 'SentinelOne posture provider response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete a SentinelOne posture provider',
      tags: ['SentinelOne Posture Providers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sentinelone_posture_providers/:id',
    describeRoute({
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.update (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema)),
            },
          },
          description: 'SentinelOne posture provider response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a SentinelOne posture provider',
      tags: ['SentinelOne Posture Providers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SentinelOnePostureProviderUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
