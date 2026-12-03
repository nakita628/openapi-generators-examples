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

export const namesHandler = new Hono().get(
  '/names',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            examples: {
              list: {
                summary: 'List of Names',
                description:
                  'A long and _very_ detailed description of this representation that includes rich text.',
                value: ['Bob', 'Diane', 'Mary', 'Bill'],
              },
              empty: { summary: 'Empty', value: [] },
            },
          },
          'application/xml': {
            examples: {
              list: {
                summary: 'List of names',
                value:
                  "<Users><User name='Bob'/><User name='Diane'/><User name='Mary'/><User name='Bill'/></Users>",
              },
              empty: { summary: 'Empty list', value: '<Users/>' },
            },
          },
          'text/plain': {
            examples: {
              list: { summary: 'List of names', value: 'Bob,Diane,Mary,Bill' },
              empty: { summary: 'Empty', value: '' },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
