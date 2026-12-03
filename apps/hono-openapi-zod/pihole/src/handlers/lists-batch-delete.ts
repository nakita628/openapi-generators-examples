import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.intersection(
                z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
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
    z
      .array(
        z.object({
          item: z.string().meta({ description: 'group name' }).exactOptional(),
          type: z.enum(['allow', 'block']).meta({ description: 'Type of list' }).exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
