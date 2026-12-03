import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const promoteChatMemberHandler = new Hono().post(
  '/promoteChatMember',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        can_change_info: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass True, if the administrator can change chat title, photo and other settings',
          }),
        ),
        can_delete_messages: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass True, if the administrator can delete messages of other users',
          }),
        ),
        can_edit_messages: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
          }),
        ),
        can_invite_users: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass True, if the administrator can invite new users to the chat',
          }),
        ),
        can_pin_messages: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass True, if the administrator can pin messages, supergroups only',
          }),
        ),
        can_post_messages: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass True, if the administrator can create channel posts, channels only',
          }),
        ),
        can_promote_members: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
          }),
        ),
        can_restrict_members: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass True, if the administrator can restrict, ban or unban chat members',
          }),
        ),
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        is_anonymous: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Pass *True*, if the administrator's presence in the chat is hidden",
          }),
        ),
        user_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the target user',
        }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        can_change_info: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass True, if the administrator can change chat title, photo and other settings',
            }),
        ),
        can_delete_messages: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Pass True, if the administrator can delete messages of other users',
            }),
        ),
        can_edit_messages: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
            }),
        ),
        can_invite_users: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Pass True, if the administrator can invite new users to the chat',
            }),
        ),
        can_pin_messages: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Pass True, if the administrator can pin messages, supergroups only',
            }),
        ),
        can_post_messages: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass True, if the administrator can create channel posts, channels only',
            }),
        ),
        can_promote_members: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
            }),
        ),
        can_restrict_members: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass True, if the administrator can restrict, ban or unban chat members',
            }),
        ),
        chat_id: Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          Schema.String,
        ]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        is_anonymous: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: "Pass *True*, if the administrator's presence in the chat is hidden",
            }),
        ),
        user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Unique identifier of the target user' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
