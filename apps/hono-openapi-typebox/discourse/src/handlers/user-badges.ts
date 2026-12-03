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

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
    operationId: 'listUserBadges',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    badges: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            name: Type.String(),
                            description: Type.String(),
                            grant_count: Type.Integer(),
                            allow_title: Type.Boolean(),
                            multiple_grant: Type.Boolean(),
                            icon: Type.String(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            listable: Type.Boolean(),
                            enabled: Type.Boolean(),
                            badge_grouping_id: Type.Integer(),
                            system: Type.Boolean(),
                            slug: Type.String(),
                            manually_grantable: Type.Boolean(),
                            badge_type_id: Type.Integer(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    badge_types: Type.Optional(
                      Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    granted_bies: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            username: Type.String(),
                            name: Type.String(),
                            avatar_template: Type.String(),
                            flair_name: Type.Union([Type.String(), Type.Null()]),
                            admin: Type.Boolean(),
                            moderator: Type.Boolean(),
                            trust_level: Type.Integer(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    user_badges: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          granted_at: Type.String(),
                          grouping_position: Type.Integer(),
                          is_favorite: Type.Union([Type.String(), Type.Null()]),
                          can_favorite: Type.Boolean(),
                          badge_id: Type.Integer(),
                          granted_by_id: Type.Integer(),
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
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
