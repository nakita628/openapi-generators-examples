import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/channel', tbValidator('json', ChannelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/info', tbValidator('json', ChannelInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/delete', tbValidator('json', ChannelDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_add', tbValidator('json', SubscriberAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_remove', tbValidator('json', SubscriberRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_remove_all', tbValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/messagesync', tbValidator('json', ChannelMessageSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/channel/max_message_seq',
    tbValidator(
      'query',
      Type.Object({
        channel_id: Type.String(),
        channel_type: Type.Union([Type.Literal(1), Type.Literal(2)]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/last_message',
    tbValidator(
      'query',
      Type.Object({
        channel_id: Type.String(),
        channel_type: Type.Union([Type.Literal(1), Type.Literal(2)]),
        login_uid: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channel/blacklist_add', tbValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_set', tbValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_remove', tbValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_remove_all', tbValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_add', tbValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_set', tbValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_remove', tbValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_remove_all', tbValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/channel/whitelist',
    tbValidator(
      'query',
      Type.Object({
        channel_id: Type.String(),
        channel_type: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
