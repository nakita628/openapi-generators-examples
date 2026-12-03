import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const apiTestHandler = new Hono().get(
  '/api.test',
  describeRoute({
    description: 'Checks API calling code.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/api.test',
    },
    operationId: 'api_test',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    additionalProperties: Type.Object({}),
                    description: 'Schema for successful response api.test method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard success response',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: { value: { args: { error: 'my_error' }, error: 'my_error', ok: false } },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { error: Type.String(), ok: DefsOkFalseSchema },
                  {
                    additionalProperties: Type.Object({}),
                    description: 'Schema for error response api.test method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Artificial error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['api'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ error: Type.Optional(Type.String()), foo: Type.Optional(Type.String()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
