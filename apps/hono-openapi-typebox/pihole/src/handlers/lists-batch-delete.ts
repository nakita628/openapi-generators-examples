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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
          item: Type.Optional(Type.String({ description: 'group name' })),
          type: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('block')], {
              description: 'Type of list',
            }),
          ),
        }),
        {
          examples: [
            [
              { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
              { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
            ],
          ],
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
