import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GatewayResponseSchema,
  GatewayCreateRequestSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateRequestSchema,
  SiteResponseSchema,
  DeletedGatewayTokenResponseSchema,
  GatewaysResponseSchema,
  GatewayProvisionResponseSchema,
  DeletedGatewayTokensResponseSchema,
  ProblemDetailsSchema,
  ValidationProblemDetailsSchema,
  SiteUpdateRequestSchema,
  SiteListResponseSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    describeRoute({
      operationId: 'PortalAPI.GatewayController.show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GatewayResponseSchema) } },
          description: 'Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show Gateway',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    describeRoute({
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      operationId: 'PortalAPI.GatewayController.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GatewayResponseSchema) } },
          description: 'Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Gateway (rename)',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string(), id: v.string() })),
    validator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    describeRoute({
      operationId: 'PortalAPI.GatewayController.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GatewayResponseSchema) } },
          description: 'Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete a Gateway',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    describeRoute({
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      operationId: 'PortalAPI.GatewayController.update (2)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GatewayResponseSchema) } },
          description: 'Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Gateway (rename)',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string(), id: v.string() })),
    validator('json', GatewayUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    describeRoute({
      operationId: 'PortalAPI.GatewayTokenController.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletedGatewayTokenResponseSchema) } },
          description: 'Deleted Token Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete a Gateway Token',
      tags: ['Gateway Tokens'],
    }),
    validator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
    describeRoute({
      operationId: 'PortalAPI.SiteController.index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteListResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Sites',
      tags: ['Sites'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    describeRoute({
      operationId: 'PortalAPI.SiteController.create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Forbidden',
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Create Site',
      tags: ['Sites'],
    }),
    validator('json', SiteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:id',
    describeRoute({
      operationId: 'PortalAPI.SiteController.show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show Site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:id',
    describeRoute({
      operationId: 'PortalAPI.SiteController.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:id',
    describeRoute({
      description:
        "Deletes a Site. Deleting is not blocked when the Site still has Gateways or Resources.\n\nThe Site's Gateways, Gateway tokens, and Resources are deleted with it. Every Policy for those Resources is deleted too, and Clients lose access to them right away. The system-managed Internet Site cannot be deleted.\n",
      operationId: 'PortalAPI.SiteController.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete a Site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:id',
    describeRoute({
      operationId: 'PortalAPI.SiteController.update (2)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: 'Site Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', SiteUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    describeRoute({
      deprecated: true,
      description:
        "Deprecated: creates a multi-owner Site token shared by all of a Site's gateways. Prefer creating a single-owner token for a specific gateway via `POST /sites/{site_id}/gateways/{gateway_id}/token`.",
      operationId: 'PortalAPI.GatewayTokenController.create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GatewayTokenResponseSchema) } },
          description: 'New Token Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Create a Gateway Token',
      tags: ['Gateway Tokens'],
    }),
    validator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    describeRoute({
      operationId: 'PortalAPI.GatewayTokenController.delete_all',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletedGatewayTokensResponseSchema) } },
          description: 'Deleted Tokens Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete all Gateway Tokens for a Site',
      tags: ['Gateway Tokens'],
    }),
    validator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    describeRoute({
      operationId: 'PortalAPI.GatewayController.index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GatewaysResponseSchema) } },
          description: 'Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Gateways',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
          name: v.string(),
          ipv4: v.string(),
          ipv6: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    describeRoute({
      description:
        "Creates a Gateway and mints its single-owner token in one call. The token is returned once here - store it securely. If it's lost, rotate it via `POST /sites/{site_id}/gateways/{gateway_id}/token/rotate` once the Gateway has connected, or delete and re-provision it.\n\nReturning the token requires the `gateway_tokens:write` scope in addition to `gateways:write`. Set `issue_token` to `false` to create the Gateway without a token, which needs only `gateways:write`; mint its token later via `POST /sites/{site_id}/gateways/{gateway_id}/token`.\n\n`name` is optional; a random name is generated when omitted. `ipv4` and `ipv6` are the Gateway's tunnel addresses, allocated from the account's pool when the Gateway row is created - they are always present in this response, before the Gateway has ever connected.\n",
      operationId: 'PortalAPI.GatewayController.create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GatewayProvisionResponseSchema) } },
          description: 'Provisioned Gateway Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ValidationProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Provision a Gateway',
      tags: ['Gateways'],
    }),
    validator('param', v.object({ site_id: v.string() })),
    validator('json', GatewayCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    describeRoute({
      description:
        "Mints a replacement token for the gateway. A current token the gateway has connected with keeps working until the gateway first connects with the replacement or 4 hours elapse, whichever comes first; a token no gateway has ever connected with is replaced immediately. Rotating again before the gateway picks up the replacement replaces only the pending token and never invalidates the one in use. Once the replacement is confirmed the previous token is deleted - rolling the gateway's configuration back to it will strand the gateway.",
      operationId: 'PortalAPI.GatewayTokenController.rotate',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GatewayTokenResponseSchema) } },
          description: 'New Token Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Rotate a single-owner Gateway Token',
      tags: ['Gateway Tokens'],
    }),
    validator('param', v.object({ site_id: v.string(), gateway_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    describeRoute({
      description:
        'Creates a token bound to a single gateway. At most one active token can exist per gateway; if one already exists, this returns 409 Conflict - rotate the token or delete it first instead.',
      operationId: 'PortalAPI.GatewayTokenController.create_for_gateway',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GatewayTokenResponseSchema) } },
          description: 'New Token Response',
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request conflicts with the current state of the resource.',
                status: 409,
                title: 'Conflict',
                type: 'about:blank',
              },
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Conflict',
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Create a single-owner Gateway Token',
      tags: ['Gateway Tokens'],
    }),
    validator('param', v.object({ site_id: v.string(), gateway_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
