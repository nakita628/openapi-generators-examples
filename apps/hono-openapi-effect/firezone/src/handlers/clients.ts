import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientPutRequestSchema,
  ClientsResponseSchema,
  ProblemDetailsSchema,
  ClientResponseSchema,
  ValidationProblemDetailsSchema,
} from '../components'

export const clientsHandler = new Hono()
  .get(
    '/clients/:id',
    describeRoute({
      operationId: 'PortalAPI.ClientController.show',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Show Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id',
    describeRoute({
      operationId: 'PortalAPI.ClientController.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Update Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ClientPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:id',
    describeRoute({
      operationId: 'PortalAPI.ClientController.delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Delete a Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clients/:id',
    describeRoute({
      operationId: 'PortalAPI.ClientController.update (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Update Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ClientPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id/verify',
    describeRoute({
      operationId: 'PortalAPI.ClientController.verify',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Verify Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id/unverify',
    describeRoute({
      operationId: 'PortalAPI.ClientController.unverify',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'Unverify Client',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients',
    describeRoute({
      operationId: 'PortalAPI.ClientController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientsResponseSchema)),
            },
          },
          description: 'Client Response',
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
      summary: 'List Clients',
      tags: ['Clients'],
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
          name: Schema.optionalKey(Schema.String),
          firezone_id: Schema.optionalKey(Schema.String),
          actor_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          online: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          last_seen_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_seen_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          client_type: Schema.optionalKey(Schema.Literals(['headless', 'gui', 'apple', 'android'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
