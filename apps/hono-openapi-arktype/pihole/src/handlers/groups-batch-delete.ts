import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  describeRoute({
    summary: 'Delete multiple groups',
    tags: ['Group management'],
    operationId: 'batchDelete_groups',
    description:
      'Deletes multiple groups in the `groups` object. The `{groups}` themselves are specified in the request body (POST JSON).\n',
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
                $ref: '#/paths/~1groups/post/responses/400/content/application~1json/examples/no_payload',
              },
              duplicate: {
                $ref: '#/paths/~1groups/post/responses/400/content/application~1json/examples/duplicate',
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
  validator('json', type(type({ item: type('string').describe('group name') })).array()),
  (c) => { throw new Error('Not implemented') },
)
