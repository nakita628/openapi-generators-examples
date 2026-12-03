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

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    extras: Type.Object(
                      { type_filters: Type.Array(Type.Any()) },
                      { additionalProperties: false },
                    ),
                    groups: Type.Array(
                      Type.Object(
                        {
                          allow_membership_requests: Type.Boolean(),
                          automatic: Type.Boolean(),
                          bio_cooked: Type.Union([Type.String(), Type.Null()]),
                          bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                          bio_raw: Type.Union([Type.String(), Type.Null()]),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          can_see_members: Type.Boolean(),
                          default_notification_level: Type.Integer(),
                          display_name: Type.String(),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          full_name: Type.Union([Type.String(), Type.Null()]),
                          grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                          has_messages: Type.Boolean(),
                          id: Type.Integer(),
                          incoming_email: Type.Union([Type.String(), Type.Null()]),
                          is_group_owner: Type.Optional(Type.Boolean()),
                          is_group_user: Type.Optional(Type.Boolean()),
                          members_visibility_level: Type.Integer(),
                          membership_request_template: Type.Union([Type.String(), Type.Null()]),
                          mentionable_level: Type.Integer(),
                          messageable_level: Type.Integer(),
                          name: Type.String(),
                          primary_group: Type.Boolean(),
                          public_admission: Type.Boolean(),
                          public_exit: Type.Boolean(),
                          publish_read_state: Type.Boolean(),
                          title: Type.Union([Type.String(), Type.Null()]),
                          user_count: Type.Integer(),
                          visibility_level: Type.Integer(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    load_more_groups: Type.String(),
                    total_rows_groups: Type.Integer(),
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
    summary: 'List groups',
    tags: ['Groups'],
  }),
  (c) => { throw new Error('Not implemented') },
)
