import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
              type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
    type(
      type({
        item: type('string').describe('Domain to delete'),
        type: type("'allow' | 'deny'").describe('Type of domain to delete'),
        kind: type("'exact' | 'regex'").describe('Kind of domain to delete'),
      }),
    ).array(),
  ),
  (c) => { throw new Error('Not implemented') },
)
