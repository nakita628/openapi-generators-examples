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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
      Type.Array(Type.Object({ item: Type.String({ description: 'group name' }) }), {
        examples: [[{ item: 'test1' }, { item: 'test2' }]],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
