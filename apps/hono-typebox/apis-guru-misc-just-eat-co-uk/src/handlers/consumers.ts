import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ChannelSubscriptionsSchema,
  CommunicationChannelsSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        emailAddress: Type.String(),
        accountType: Type.Optional(Type.Literal('registered', { default: 'registered' })),
        count: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    tbValidator('json', ConsumerCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    tbValidator('param', Type.Object({ tenant: Type.String(), type: CommunicationTypesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    tbValidator('param', Type.Object({ tenant: Type.String(), type: CommunicationTypesSchema })),
    tbValidator('json', ChannelSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    tbValidator(
      'param',
      Type.Object({
        tenant: Type.String(),
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    tbValidator(
      'param',
      Type.Object({
        tenant: Type.String(),
        type: CommunicationTypesSchema,
        channel: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
