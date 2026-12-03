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
    '/groups/:id.json',
    describeRoute({
      operationId: 'getGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      extras: Type.Object(
                        { visible_group_names: Type.Array(Type.Any()) },
                        { additionalProperties: false },
                      ),
                      group: Type.Object(
                        {
                          allow_membership_requests: Type.Boolean(),
                          allow_unknown_sender_topic_replies: Type.Boolean(),
                          associated_group_ids: Type.Optional(Type.Array(Type.Any())),
                          automatic: Type.Boolean(),
                          automatic_membership_email_domains: Type.Union([
                            Type.String(),
                            Type.Null(),
                          ]),
                          bio_cooked: Type.Union([Type.String(), Type.Null()]),
                          bio_excerpt: Type.Union([Type.String(), Type.Null()]),
                          bio_raw: Type.Union([Type.String(), Type.Null()]),
                          can_admin_group: Type.Boolean(),
                          can_edit_group: Type.Optional(Type.Boolean()),
                          can_see_members: Type.Boolean(),
                          default_notification_level: Type.Integer(),
                          email_from_alias: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email_password: Type.Union([Type.String(), Type.Null()]),
                          email_username: Type.Union([Type.String(), Type.Null()]),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          full_name: Type.Union([Type.String(), Type.Null()]),
                          grant_trust_level: Type.Union([Type.String(), Type.Null()]),
                          has_messages: Type.Boolean(),
                          id: Type.Integer(),
                          imap_enabled: Type.Optional(Type.Boolean()),
                          imap_last_error: Type.Union([Type.String(), Type.Null()]),
                          imap_mailbox_name: Type.String(),
                          imap_mailboxes: Type.Array(Type.Any()),
                          imap_new_emails: Type.Union([Type.String(), Type.Null()]),
                          imap_old_emails: Type.Union([Type.String(), Type.Null()]),
                          imap_port: Type.Union([Type.String(), Type.Null()]),
                          imap_server: Type.Union([Type.String(), Type.Null()]),
                          imap_ssl: Type.Union([Type.String(), Type.Null()]),
                          imap_updated_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          imap_updated_by: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()]),
                          ),
                          incoming_email: Type.Union([Type.String(), Type.Null()]),
                          is_group_owner_display: Type.Boolean(),
                          is_group_user: Type.Boolean(),
                          members_visibility_level: Type.Integer(),
                          membership_request_template: Type.Union([Type.String(), Type.Null()]),
                          mentionable: Type.Boolean(),
                          mentionable_level: Type.Integer(),
                          message_count: Type.Integer(),
                          messageable: Type.Boolean(),
                          messageable_level: Type.Integer(),
                          muted_category_ids: Type.Array(Type.Any()),
                          muted_tags: Type.Optional(Type.Array(Type.Any())),
                          name: Type.String(),
                          primary_group: Type.Boolean(),
                          public_admission: Type.Boolean(),
                          public_exit: Type.Boolean(),
                          publish_read_state: Type.Boolean(),
                          regular_category_ids: Type.Array(Type.Any()),
                          regular_tags: Type.Optional(Type.Array(Type.Any())),
                          smtp_enabled: Type.Optional(Type.Boolean()),
                          smtp_port: Type.Union([Type.String(), Type.Null()]),
                          smtp_server: Type.Union([Type.String(), Type.Null()]),
                          smtp_ssl: Type.Union([Type.String(), Type.Null()]),
                          smtp_updated_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          smtp_updated_by: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()]),
                          ),
                          title: Type.Union([Type.String(), Type.Null()]),
                          tracking_category_ids: Type.Array(Type.Any()),
                          tracking_tags: Type.Optional(Type.Array(Type.Any())),
                          user_count: Type.Integer(),
                          visibility_level: Type.Integer(),
                          watching_category_ids: Type.Array(Type.Any()),
                          watching_first_post_category_ids: Type.Array(Type.Any()),
                          watching_first_post_tags: Type.Optional(Type.Array(Type.Any())),
                          watching_tags: Type.Optional(Type.Array(Type.Any())),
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
          description: 'success response',
        },
      },
      summary: 'Get a group',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id.json',
    describeRoute({
      operationId: 'updateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Optional(Type.String({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'Update a group',
      tags: ['Groups'],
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
                automatic_membership_email_domains: Type.Optional(
                  Type.String({ description: 'pipe|separated' }),
                ),
                bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
                default_notification_level: Type.Optional(Type.Integer()),
                flair_bg_color: Type.Optional(Type.String()),
                flair_icon: Type.Optional(Type.String()),
                flair_upload_id: Type.Optional(Type.Integer()),
                full_name: Type.Optional(Type.String()),
                muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
                name: Type.String(),
                owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                primary_group: Type.Optional(Type.Boolean()),
                public_admission: Type.Optional(Type.Boolean()),
                public_exit: Type.Optional(Type.Boolean()),
                regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
                tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
                usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
                visibility_level: Type.Optional(Type.Integer()),
                watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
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
    '/groups/:id/members.json',
    describeRoute({
      operationId: 'listGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      members: Type.Array(
                        Type.Object(
                          {
                            added_at: Type.String(),
                            avatar_template: Type.String(),
                            id: Type.Integer(),
                            last_posted_at: Type.String(),
                            last_seen_at: Type.String(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            timezone: Type.String(),
                            title: Type.Union([Type.String(), Type.Null()]),
                            username: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      meta: Type.Object(
                        { limit: Type.Integer(), offset: Type.Integer(), total: Type.Integer() },
                        { additionalProperties: false },
                      ),
                      owners: Type.Array(
                        Type.Object(
                          {
                            added_at: Type.String(),
                            avatar_template: Type.String(),
                            id: Type.Integer(),
                            last_posted_at: Type.String(),
                            last_seen_at: Type.String(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            timezone: Type.String(),
                            title: Type.Union([Type.String(), Type.Null()]),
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
          description: 'success response',
        },
      },
      summary: 'List group members',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
    describeRoute({
      operationId: 'addGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      emails: Type.Array(Type.Any()),
                      success: Type.String(),
                      usernames: Type.Array(Type.Any()),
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
      summary: 'Add group members',
      tags: ['Groups'],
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
      operationId: 'removeGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      skipped_usernames: Type.Array(Type.Any()),
                      success: Type.String(),
                      usernames: Type.Array(Type.Any()),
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
      summary: 'Remove group members',
      tags: ['Groups'],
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
