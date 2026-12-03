import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ChannelCreateRequestSchema,
  ChannelInfoRequestSchema,
  ChannelRequestSchema,
  ChannelDeleteRequestSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  BlacklistRequestSchema,
  WhitelistRequestSchema,
  ChannelMessageSyncRequestSchema,
} from '../components'

export const channelHandler = new Hono()
  .post(
    '/channel',
    sValidator('json', Schema.toStandardSchemaV1(ChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/info',
    sValidator('json', Schema.toStandardSchemaV1(ChannelInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/delete',
    sValidator('json', Schema.toStandardSchemaV1(ChannelDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_add',
    sValidator('json', Schema.toStandardSchemaV1(SubscriberAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_remove',
    sValidator('json', Schema.toStandardSchemaV1(SubscriberRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_remove_all',
    sValidator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/messagesync',
    sValidator('json', Schema.toStandardSchemaV1(ChannelMessageSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/max_message_seq',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/last_message',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          login_uid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_add',
    sValidator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_set',
    sValidator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_remove',
    sValidator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_remove_all',
    sValidator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_add',
    sValidator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_set',
    sValidator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_remove',
    sValidator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_remove_all',
    sValidator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/whitelist',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
