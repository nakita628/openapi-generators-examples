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
    operationId: 'listUserBadges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    badge_types: Type.Optional(
                      Type.Array(
                        Type.Object(
                          { id: Type.Integer(), name: Type.String(), sort_order: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    badges: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            allow_title: Type.Boolean(),
                            badge_grouping_id: Type.Integer(),
                            badge_type_id: Type.Integer(),
                            description: Type.String(),
                            enabled: Type.Boolean(),
                            grant_count: Type.Integer(),
                            icon: Type.String(),
                            id: Type.Integer(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            listable: Type.Boolean(),
                            manually_grantable: Type.Boolean(),
                            multiple_grant: Type.Boolean(),
                            name: Type.String(),
                            slug: Type.String(),
                            system: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    granted_bies: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            admin: Type.Boolean(),
                            avatar_template: Type.String(),
                            flair_name: Type.Union([Type.String(), Type.Null()]),
                            id: Type.Integer(),
                            moderator: Type.Boolean(),
                            name: Type.String(),
                            trust_level: Type.Integer(),
                            username: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    user_badges: Type.Array(
                      Type.Object(
                        {
                          badge_id: Type.Integer(),
                          can_favorite: Type.Boolean(),
                          granted_at: Type.String(),
                          granted_by_id: Type.Integer(),
                          grouping_position: Type.Integer(),
                          id: Type.Integer(),
                          is_favorite: Type.Union([Type.String(), Type.Null()]),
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
        description: 'success response',
      },
    },
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
