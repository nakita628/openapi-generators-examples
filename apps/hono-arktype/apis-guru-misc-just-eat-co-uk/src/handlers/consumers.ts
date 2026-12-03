import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ChannelSubscriptionsSchema,
  CommunicationChannelsSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    sValidator('param', type({ tenant: 'string' })),
    sValidator(
      'query',
      type({ emailAddress: 'string', accountType: "'registered'", count: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    sValidator('param', type({ tenant: 'string' })),
    sValidator('json', ConsumerCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    sValidator('param', type({ tenant: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', type({ tenant: 'string', type: CommunicationTypesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator('param', type({ tenant: 'string', type: CommunicationTypesSchema })),
    sValidator('json', ChannelSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      type({
        tenant: 'string',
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
      type({ tenant: 'string', type: CommunicationTypesSchema, channel: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
