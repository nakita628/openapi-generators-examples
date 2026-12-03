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
    summary: 'List groups',
    tags: ['Groups'],
    operationId: 'listGroups',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    groups: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          automatic: Type.Boolean(),
                          name: Type.String(),
                          display_name: Type.String(),
                          user_count: Type.Optional(Type.Integer()),
                          mentionable_level: Type.Integer(),
                          messageable_level: Type.Integer(),
                          visibility_level: Type.Integer(),
                          primary_group: Type.Boolean(),
                          title: Type.Union([Type.String(), Type.Null()]),
                          grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                          incoming_email: Type.Union([Type.String(), Type.Null()]),
                          has_messages: Type.Boolean(),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          bio_raw: Type.Union([Type.String(), Type.Null()]),
                          bio_cooked: Type.Union([Type.String(), Type.Null()]),
                          bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                          public_admission: Type.Boolean(),
                          public_exit: Type.Boolean(),
                          allow_membership_requests: Type.Boolean(),
                          full_name: Type.Union([Type.String(), Type.Null()]),
                          default_notification_level: Type.Integer(),
                          membership_request_template: Type.Union([Type.String(), Type.Null()]),
                          is_group_user: Type.Optional(Type.Boolean()),
                          is_group_owner: Type.Optional(Type.Boolean()),
                          members_visibility_level: Type.Integer(),
                          can_see_members: Type.Boolean(),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          publish_read_state: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    extras: Type.Object(
                      { type_filters: Type.Array(Type.Any()) },
                      { additionalProperties: false },
                    ),
                    total_rows_groups: Type.Integer(),
                    load_more_groups: Type.String(),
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
  (c) => { throw new Error('Not implemented') },
)
