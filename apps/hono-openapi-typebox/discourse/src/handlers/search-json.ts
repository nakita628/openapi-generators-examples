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
    summary: 'Search for a term',
    tags: ['Search'],
    operationId: 'search',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    posts: Type.Array(Type.Any()),
                    users: Type.Array(Type.Any()),
                    categories: Type.Array(Type.Any()),
                    tags: Type.Array(
                      Type.Object({ id: Type.Integer(), name: Type.String(), slug: Type.String() }),
                    ),
                    groups: Type.Array(Type.Any()),
                    grouped_search_result: Type.Object(
                      {
                        more_posts: Type.Union([Type.String(), Type.Null()]),
                        more_users: Type.Union([Type.String(), Type.Null()]),
                        more_categories: Type.Union([Type.String(), Type.Null()]),
                        term: Type.String(),
                        search_log_id: Type.Integer(),
                        more_full_page_results: Type.Union([Type.String(), Type.Null()]),
                        can_create_topic: Type.Boolean(),
                        error: Type.Union([Type.String(), Type.Null()]),
                        extra: Type.Optional(
                          Type.Object({
                            categories: Type.Optional(
                              Type.Union([Type.Array(Type.Any()), Type.Null()]),
                            ),
                          }),
                        ),
                        post_ids: Type.Array(Type.Any()),
                        user_ids: Type.Array(Type.Any()),
                        category_ids: Type.Array(Type.Any()),
                        tag_ids: Type.Array(Type.Any()),
                        group_ids: Type.Array(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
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
