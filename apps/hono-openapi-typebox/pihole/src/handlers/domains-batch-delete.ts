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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
          item: Type.String({ description: 'Domain to delete', examples: ['example.com'] }),
          type: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
            description: 'Type of domain to delete',
            examples: ['allow'],
          }),
          kind: Type.Union([Type.Literal('exact'), Type.Literal('regex')], {
            description: 'Kind of domain to delete',
            examples: ['exact'],
          }),
        }),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
