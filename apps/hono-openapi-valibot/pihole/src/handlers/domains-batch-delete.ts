import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.intersect([
                v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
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
              v.intersect([
                v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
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
    v.array(
      v.object({
        item: v.pipe(
          v.string(),
          v.description('Domain to delete'),
          v.metadata({ examples: ['example.com'] }),
        ),
        type: v.pipe(
          v.picklist(['allow', 'deny']),
          v.description('Type of domain to delete'),
          v.metadata({ examples: ['allow'] }),
        ),
        kind: v.pipe(
          v.picklist(['exact', 'regex']),
          v.description('Kind of domain to delete'),
          v.metadata({ examples: ['exact'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
