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

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    describeRoute({
      description:
        'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['6556feb21311'] })),
                    ),
                    search_query: Type.Optional(Type.String({ examples: ['startup'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Articles',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ examples: ['startup'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    describeRoute({
      description:
        'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    lists: Type.Optional(Type.Array(Type.String({ examples: ['a8266c175cda'] }))),
                    search_query: Type.Optional(
                      Type.String({ examples: ['artificial intelligence'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Lists',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ query: Type.String({ examples: ['artificial intelligence'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    describeRoute({
      description:
        'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    publications: Type.Optional(
                      Type.Array(Type.String({ examples: ['8d6b8a439e32'] })),
                    ),
                    search_query: Type.Optional(Type.String({ examples: ['mental health'] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Publications',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ examples: ['mental health'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    describeRoute({
      description:
        'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    search_query: Type.Optional(Type.String({ examples: ['blockchain'] })),
                    tags: Type.Optional(
                      Type.Array(Type.String({ examples: ['blockchain-technology'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Tags',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ examples: ['blockchain'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    describeRoute({
      description:
        'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    search_query: Type.Optional(Type.String({ examples: ['data engineer'] })),
                    users: Type.Optional(Type.Array(Type.String({ examples: ['1985b61817c3'] }))),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Users',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ examples: ['data engineer'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
