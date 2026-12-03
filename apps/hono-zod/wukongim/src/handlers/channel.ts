import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/channel', sValidator('json', ChannelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/info', sValidator('json', ChannelInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/delete', sValidator('json', ChannelDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_add', sValidator('json', SubscriberAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_remove', sValidator('json', SubscriberRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/subscriber_remove_all', sValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/messagesync', sValidator('json', ChannelMessageSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/channel/max_message_seq',
    sValidator(
      'query',
      z.object({
        channel_id: z.string(),
        channel_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/last_message',
    sValidator(
      'query',
      z.object({
        channel_id: z.string(),
        channel_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
        login_uid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channel/blacklist_add', sValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_set', sValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_remove', sValidator('json', BlacklistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/blacklist_remove_all', sValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_add', sValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_set', sValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_remove', sValidator('json', WhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/channel/whitelist_remove_all', sValidator('json', ChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/channel/whitelist',
    sValidator(
      'query',
      z.object({
        channel_id: z.string(),
        channel_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
