import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  describeRoute({
    summary: 'Delete multiple domains',
    tags: ['Domain management'],
    operationId: 'batchDelete_domains',
    description: '*Note:* There will be no content on success.\n',
    responses: {
      '204': { description: 'Items deleted' },
      '400': {
        description: 'Bad request',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
            examples: {
              no_payload: {
                summary: 'No JSON payload found',
                value: {
                  error: {
                    key: 'bad_request',
                    message: 'Invalid request body data (no valid JSON)',
                    hint: null,
                  },
                  took: 0.003,
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
      '404': {
        description: 'Item not found',
        content: {
          'application/json': {
            schema: {
              $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
            },
          },
        },
      },
    },
  }),
  validator(
    'json',
    z.array(
      z.object({
        item: z.string().meta({ description: 'Domain to delete', examples: ['example.com'] }),
        type: z
          .enum(['allow', 'deny'])
          .meta({ description: 'Type of domain to delete', examples: ['allow'] }),
        kind: z
          .enum(['exact', 'regex'])
          .meta({ description: 'Kind of domain to delete', examples: ['exact'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
