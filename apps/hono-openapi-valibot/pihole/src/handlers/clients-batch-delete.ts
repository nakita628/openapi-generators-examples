import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  describeRoute({
    summary: 'Delete multiple clients',
    tags: ['Client management'],
    operationId: 'batchDelete_clients',
    description:
      'Deletes multiple clients in the `clients` object. The `{client}`s themselves are specified in the request body (POST JSON).\n\nClients may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\n*Note:* There will be no content on success.\n',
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
                $ref: '#/paths/~1clients/post/responses/400/content/application~1json/examples/no_payload',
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
        v.object({
          item: v.pipe(v.string(), v.description('client IP / MAC / hostname / interface')),
        }),
      ),
      v.metadata({
        examples: [
          [
            { item: '192.168.2.5' },
            { item: '::1' },
            { item: '12:34:56:78:9A:BC' },
            { item: 'localhost' },
            { item: ':eth0' },
          ],
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
