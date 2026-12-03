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

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    operationId: 'listUserActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    user_actions: Type.Array(
                      Type.Object(
                        {
                          acting_avatar_template: Type.String(),
                          acting_name: Type.Union([Type.String(), Type.Null()]),
                          acting_user_id: Type.Integer(),
                          acting_username: Type.String(),
                          action_code: Type.Union([Type.String(), Type.Null()]),
                          action_type: Type.Integer(),
                          archived: Type.Boolean(),
                          avatar_template: Type.String(),
                          category_id: Type.Integer(),
                          closed: Type.Boolean(),
                          created_at: Type.String(),
                          deleted: Type.Boolean(),
                          excerpt: Type.String(),
                          hidden: Type.Union([Type.String(), Type.Null()]),
                          name: Type.Union([Type.String(), Type.Null()]),
                          post_id: Type.Union([Type.String(), Type.Null()]),
                          post_number: Type.Integer(),
                          post_type: Type.Union([Type.String(), Type.Null()]),
                          slug: Type.String(),
                          target_name: Type.Union([Type.String(), Type.Null()]),
                          target_user_id: Type.Integer(),
                          target_username: Type.String(),
                          title: Type.String(),
                          topic_id: Type.Integer(),
                          user_id: Type.Integer(),
                          username: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Get a list of user actions',
    tags: ['Users'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        username: Type.String(),
        filter: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
