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

export const groupsHandler = new Hono()
  .get(
    '/groups/:name.json',
    describeRoute({
      summary: 'Get a group',
      tags: ['Groups'],
      operationId: 'getGroup',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      group: Type.Object(
                        {
                          id: Type.Integer(),
                          automatic: Type.Boolean(),
                          name: Type.String(),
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
                          is_group_user: Type.Boolean(),
                          members_visibility_level: Type.Integer(),
                          can_see_members: Type.Boolean(),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          publish_read_state: Type.Boolean(),
                          is_group_owner_display: Type.Boolean(),
                          mentionable: Type.Boolean(),
                          messageable: Type.Boolean(),
                          automatic_membership_email_domains: Type.Union([
                            Type.String(),
                            Type.Null(),
                          ]),
                          smtp_updated_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          smtp_updated_by: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()]),
                          ),
                          smtp_enabled: Type.Optional(Type.Boolean()),
                          smtp_server: Type.Union([Type.String(), Type.Null()]),
                          smtp_port: Type.Union([Type.String(), Type.Null()]),
                          smtp_ssl_mode: Type.Union([Type.Integer(), Type.Null()]),
                          email_username: Type.Union([Type.String(), Type.Null()]),
                          email_from_alias: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email_password: Type.Union([Type.String(), Type.Null()]),
                          message_count: Type.Integer(),
                          allow_unknown_sender_topic_replies: Type.Boolean(),
                          associated_group_ids: Type.Optional(Type.Array(Type.Any())),
                          watching_category_ids: Type.Array(Type.Any()),
                          tracking_category_ids: Type.Array(Type.Any()),
                          watching_first_post_category_ids: Type.Array(Type.Any()),
                          regular_category_ids: Type.Array(Type.Any()),
                          muted_category_ids: Type.Array(Type.Any()),
                          watching_tags: Type.Optional(Type.Array(Type.Any())),
                          watching_first_post_tags: Type.Optional(Type.Array(Type.Any())),
                          tracking_tags: Type.Optional(Type.Array(Type.Any())),
                          regular_tags: Type.Optional(Type.Array(Type.Any())),
                          muted_tags: Type.Optional(Type.Array(Type.Any())),
                        },
                        { additionalProperties: false },
                      ),
                      extras: Type.Object(
                        { visible_group_names: Type.Array(Type.Any()) },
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id.json',
    describeRoute({
      summary: 'Update a group',
      tags: ['Groups'],
      operationId: 'updateGroup',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            group: Type.Object(
              {
                name: Type.String(),
                full_name: Type.Optional(Type.String()),
                bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
                usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                automatic_membership_email_domains: Type.Optional(
                  Type.String({ description: 'pipe|separated' }),
                ),
                visibility_level: Type.Optional(Type.Integer()),
                primary_group: Type.Optional(Type.Boolean()),
                flair_icon: Type.Optional(Type.String()),
                flair_upload_id: Type.Optional(Type.Integer()),
                flair_bg_color: Type.Optional(Type.String()),
                public_admission: Type.Optional(Type.Boolean()),
                public_exit: Type.Optional(Type.Boolean()),
                default_notification_level: Type.Optional(Type.Integer()),
                muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
                regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
                watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
                tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
                watching_first_post_category_ids: Type.Optional(Type.Array(Type.Integer())),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/by-id/:id.json',
    describeRoute({
      summary: 'Get a group by id',
      tags: ['Groups'],
      operationId: 'getGroupById',
      responses: {
        '200': {
          description: 'success response (by id)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      group: Type.Object(
                        {
                          id: Type.Integer(),
                          automatic: Type.Boolean(),
                          name: Type.String(),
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
                          is_group_user: Type.Boolean(),
                          members_visibility_level: Type.Integer(),
                          can_see_members: Type.Boolean(),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          publish_read_state: Type.Boolean(),
                          is_group_owner_display: Type.Boolean(),
                          mentionable: Type.Boolean(),
                          messageable: Type.Boolean(),
                          automatic_membership_email_domains: Type.Union([
                            Type.String(),
                            Type.Null(),
                          ]),
                          smtp_updated_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          smtp_updated_by: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()]),
                          ),
                          smtp_enabled: Type.Optional(Type.Boolean()),
                          smtp_server: Type.Union([Type.String(), Type.Null()]),
                          smtp_port: Type.Union([Type.String(), Type.Null()]),
                          smtp_ssl_mode: Type.Union([Type.Integer(), Type.Null()]),
                          email_username: Type.Union([Type.String(), Type.Null()]),
                          email_from_alias: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email_password: Type.Union([Type.String(), Type.Null()]),
                          message_count: Type.Integer(),
                          allow_unknown_sender_topic_replies: Type.Boolean(),
                          associated_group_ids: Type.Optional(Type.Array(Type.Any())),
                          watching_category_ids: Type.Array(Type.Any()),
                          tracking_category_ids: Type.Array(Type.Any()),
                          watching_first_post_category_ids: Type.Array(Type.Any()),
                          regular_category_ids: Type.Array(Type.Any()),
                          muted_category_ids: Type.Array(Type.Any()),
                          watching_tags: Type.Optional(Type.Array(Type.Any())),
                          watching_first_post_tags: Type.Optional(Type.Array(Type.Any())),
                          tracking_tags: Type.Optional(Type.Array(Type.Any())),
                          regular_tags: Type.Optional(Type.Array(Type.Any())),
                          muted_tags: Type.Optional(Type.Array(Type.Any())),
                        },
                        { additionalProperties: false },
                      ),
                      extras: Type.Object(
                        { visible_group_names: Type.Array(Type.Any()) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:name/members.json',
    describeRoute({
      summary: 'List group members',
      tags: ['Groups'],
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      members: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            username: Type.String(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            avatar_template: Type.String(),
                            title: Type.Union([Type.String(), Type.Null()]),
                            last_posted_at: Type.String(),
                            last_seen_at: Type.String(),
                            added_at: Type.String(),
                            timezone: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      owners: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            username: Type.String(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            avatar_template: Type.String(),
                            title: Type.Union([Type.String(), Type.Null()]),
                            last_posted_at: Type.String(),
                            last_seen_at: Type.String(),
                            added_at: Type.String(),
                            timezone: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      meta: Type.Object(
                        { total: Type.Integer(), limit: Type.Integer(), offset: Type.Integer() },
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
    describeRoute({
      summary: 'Add group members',
      tags: ['Groups'],
      operationId: 'addGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.String(),
                      usernames: Type.Array(Type.Any()),
                      emails: Type.Array(Type.Any()),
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            usernames: Type.Optional(
              Type.String({
                description: 'comma separated list',
                examples: ['username1,username2'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id/members.json',
    describeRoute({
      summary: 'Remove group members',
      tags: ['Groups'],
      operationId: 'removeGroupMembers',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.String(),
                      usernames: Type.Array(Type.Any()),
                      skipped_usernames: Type.Array(Type.Any()),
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            usernames: Type.Optional(
              Type.String({
                description: 'comma separated list',
                examples: ['username1,username2'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
