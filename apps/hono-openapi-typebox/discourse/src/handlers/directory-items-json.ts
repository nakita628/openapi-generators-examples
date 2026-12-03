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

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  describeRoute({
    summary: 'Get a public list of users',
    tags: ['Users'],
    operationId: 'listUsersPublic',
    responses: {
      '200': {
        description: 'directory items response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    directory_items: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          likes_received: Type.Integer(),
                          likes_given: Type.Integer(),
                          topics_entered: Type.Integer(),
                          topic_count: Type.Integer(),
                          post_count: Type.Integer(),
                          posts_read: Type.Integer(),
                          days_visited: Type.Integer(),
                          user: Type.Object(
                            {
                              id: Type.Integer(),
                              username: Type.String(),
                              name: Type.Union([Type.String(), Type.Null()]),
                              avatar_template: Type.String(),
                              title: Type.Union([Type.String(), Type.Null()]),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    meta: Type.Object(
                      {
                        last_updated_at: Type.Union([Type.String(), Type.Null()]),
                        total_rows_directory_items: Type.Integer(),
                        load_more_directory_items: Type.String(),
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
        period: Type.Union([
          Type.Literal('daily'),
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('yearly'),
          Type.Literal('all'),
        ]),
        order: Type.Union([
          Type.Literal('likes_received'),
          Type.Literal('likes_given'),
          Type.Literal('topic_count'),
          Type.Literal('post_count'),
          Type.Literal('topics_entered'),
          Type.Literal('posts_read'),
          Type.Literal('days_visited'),
        ]),
        asc: Type.Optional(Type.Literal('true')),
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
