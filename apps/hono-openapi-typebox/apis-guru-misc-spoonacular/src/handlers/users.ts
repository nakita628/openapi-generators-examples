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

export const usersHandler = new Hono().post(
  '/users/connect',
  describeRoute({
    deprecated: false,
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    externalDocs: {
      description: 'Read entire docs',
      url: 'https://spoonacular.com/food-api/docs#Connect-User',
    },
    operationId: 'connectUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': { value: { hash: 'q572587bq2405724q05', username: 'api_123_user' } },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { hash: Type.String({ minLength: 1 }), username: Type.String({ minLength: 1 }) },
                  { description: '' },
                ),
              ),
            ),
          },
        },
        description: 'Success',
        headers: {},
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Connect User',
    tags: ['meal planning'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          email: Type.String({ minLength: 1 }),
          firstName: Type.String({ minLength: 1 }),
          lastName: Type.String({ minLength: 1 }),
          username: Type.String({ minLength: 1 }),
        },
        { description: '' },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
