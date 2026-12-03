import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { UpdateChannelGuestStarSettingsBodySchema } from '../components'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateChannelGuestStarSettingsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, session_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
          slot_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          guest_id: Schema.String,
          slot_id: Schema.String,
          should_reinvite_guest: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          source_slot_id: Schema.String,
          destination_slot_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          session_id: Schema.String,
          slot_id: Schema.String,
          is_audio_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          is_video_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          is_live: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          volume: Schema.optionalKey(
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
