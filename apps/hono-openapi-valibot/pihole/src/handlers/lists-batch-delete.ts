import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.intersect([
                v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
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
    v.pipe(
      v.array(
        v.partial(
          v.object({
            item: v.pipe(v.string(), v.description('group name')),
            type: v.pipe(v.picklist(['allow', 'block']), v.description('Type of list')),
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
