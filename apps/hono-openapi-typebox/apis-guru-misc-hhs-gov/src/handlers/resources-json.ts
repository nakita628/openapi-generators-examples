import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResourceWrappedSchema } from '../components'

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

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  describeRoute({
    description: 'Global search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(ResourceWrappedSchema))),
          },
        },
        description:
          '"Returns the list of Resources matching the search query \'q\'.<p>The search query \'q\' is a Lucene query.<br>The syntax for a Lucene query can be found <a href="http://lucene.apache.org/core/2_9_4/queryparsersyntax.html">here</a>."',
      },
      '400': { description: 'Invalid ID' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Get Resources by search query',
    tags: ['resources'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ q: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
