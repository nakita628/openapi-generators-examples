import { Hono } from 'hono'
import {
  postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesHandler,
  putRoutingProfilesInstanceIdHandler,
  getRoutingProfilesInstanceIdRoutingProfileIdHandler,
  postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesHandler,
  getRoutingProfilesInstanceIdRoutingProfileIdQueuesHandler,
  postRoutingProfilesInstanceIdRoutingProfileIdQueuesHandler,
  postRoutingProfilesInstanceIdRoutingProfileIdConcurrencyHandler,
  postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueHandler,
  postRoutingProfilesInstanceIdRoutingProfileIdNameHandler,
} from '../routes'

export const routingProfilesHandler = new Hono()
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/associate-queues',
    postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/routing-profiles/:InstanceId',
    putRoutingProfilesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/routing-profiles/:InstanceId/:RoutingProfileId',
    getRoutingProfilesInstanceIdRoutingProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/disassociate-queues',
    postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    getRoutingProfilesInstanceIdRoutingProfileIdQueuesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    postRoutingProfilesInstanceIdRoutingProfileIdQueuesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/concurrency',
    postRoutingProfilesInstanceIdRoutingProfileIdConcurrencyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/default-outbound-queue',
    postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/name',
    postRoutingProfilesInstanceIdRoutingProfileIdNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
