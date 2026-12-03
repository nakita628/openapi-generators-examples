import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CheckAutoModStatusBodySchema,
  ManageHeldAutoModMessagesBodySchema,
  UpdateAutoModSettingsBodySchema,
  BanUserBodySchema,
  AddBlockedTermBodySchema,
  UpdateShieldModeStatusBodySchema,
  WarnChatUserBodySchema,
  AddSuspiciousStatusToChatUserBodySchema,
} from '../components'

export const moderationHandler = new Hono()
  .post(
    '/moderation/enforcements/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CheckAutoModStatusBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/automod/message',
    sValidator('json', Schema.toStandardSchemaV1(ManageHeldAutoModMessagesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/automod/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/automod/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAutoModSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BanUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          status: Schema.String,
          user_id: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/moderation/unban_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          unban_request_id: Schema.String,
          status: Schema.String,
          resolution_text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/blocked_terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddBlockedTermBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/moderators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/shield_mode',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateShieldModeStatusBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WarnChatUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
