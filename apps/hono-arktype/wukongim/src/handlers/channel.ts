import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        channel_id: 'string',
        channel_type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/last_message',
    sValidator(
      'query',
      type({
        channel_id: 'string',
        channel_type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        'login_uid?': 'string',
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
      type({
        channel_id: 'string',
        channel_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
