import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ChannelSubscriptionsSchema,
  CommunicationChannelsSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    sValidator('param', v.object({ tenant: v.string() })),
    sValidator(
      'query',
      v.object({
        emailAddress: v.string(),
        accountType: v.optional(v.literal('registered'), 'registered'),
        count: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    sValidator('param', v.object({ tenant: v.string() })),
    sValidator('json', ConsumerCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    sValidator('param', v.object({ tenant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', v.object({ tenant: v.string(), type: CommunicationTypesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', v.object({ tenant: v.string(), type: CommunicationTypesSchema })),
    sValidator('json', ChannelSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      v.object({
        tenant: v.string(),
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      v.object({ tenant: v.string(), type: CommunicationTypesSchema, channel: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
