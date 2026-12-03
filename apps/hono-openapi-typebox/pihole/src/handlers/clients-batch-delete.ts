import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    toStandardSchemaV1(
      Type.Array(
        Type.Object({
          item: Type.String({ description: 'client IP / MAC / hostname / interface' }),
        }),
        {
          examples: [
            [
              { item: '192.168.2.5' },
              { item: '::1' },
              { item: '12:34:56:78:9A:BC' },
              { item: 'localhost' },
              { item: ':eth0' },
            ],
          ],
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
