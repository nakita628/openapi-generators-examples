import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    categories: Type.Array(Type.Any()),
                    grouped_search_result: Type.Object(
                      {
                        can_create_topic: Type.Boolean(),
                        category_ids: Type.Array(Type.Any()),
                        error: Type.Union([Type.String(), Type.Null()]),
                        group_ids: Type.Array(Type.Any()),
                        more_categories: Type.Union([Type.String(), Type.Null()]),
                        more_full_page_results: Type.Union([Type.String(), Type.Null()]),
                        more_posts: Type.Union([Type.String(), Type.Null()]),
                        more_users: Type.Union([Type.String(), Type.Null()]),
                        post_ids: Type.Array(Type.Any()),
                        search_log_id: Type.Integer(),
                        tag_ids: Type.Array(Type.Any()),
                        term: Type.String(),
                        user_ids: Type.Array(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    groups: Type.Array(Type.Any()),
                    posts: Type.Array(Type.Any()),
                    tags: Type.Array(Type.Any()),
                    users: Type.Array(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Search for a term',
    tags: ['Search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
