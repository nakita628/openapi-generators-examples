import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ChannelSubscriptionsSchema,
  CommunicationChannelsSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    sValidator('param', z.object({ tenant: z.string() })),
    sValidator(
      'query',
      z.object({
        emailAddress: z.string(),
        accountType: z.literal('registered').default('registered'),
        count: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    sValidator('param', z.object({ tenant: z.string() })),
    sValidator('json', ConsumerCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    sValidator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', z.object({ tenant: z.string(), type: CommunicationTypesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', z.object({ tenant: z.string(), type: CommunicationTypesSchema })),
    sValidator('json', ChannelSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      z.object({
        tenant: z.string(),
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
      z.object({ tenant: z.string(), type: CommunicationTypesSchema, channel: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
