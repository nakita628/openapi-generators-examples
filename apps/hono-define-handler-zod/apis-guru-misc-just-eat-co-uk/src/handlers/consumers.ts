import { Hono } from 'hono'
import {
  getConsumersTenantHandler,
  postConsumersTenantHandler,
  getConsumersTenantMeCommunicationPreferencesHandler,
  getConsumersTenantMeCommunicationPreferencesTypeHandler,
  putConsumersTenantMeCommunicationPreferencesTypeHandler,
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler,
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler,
} from '../routes'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    getConsumersTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:tenant',
    postConsumersTenantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    getConsumersTenantMeCommunicationPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    getConsumersTenantMeCommunicationPreferencesTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    putConsumersTenantMeCommunicationPreferencesTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannelHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
