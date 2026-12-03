import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  describeRoute({
    summary: 'Delete lists',
    tags: ['List management'],
    operationId: 'batchDelete_lists',
    description:
      'Deletes multiple lists in the `lists` object. The `{list}`s themselves are specified in the request body (POST JSON).\n',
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
                $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/no_payload',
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
        'item?': type('string').describe('group name'),
        'type?': type("'allow' | 'block'").describe('Type of list'),
      }),
    ).array(),
  ),
  (c) => { throw new Error('Not implemented') },
)
