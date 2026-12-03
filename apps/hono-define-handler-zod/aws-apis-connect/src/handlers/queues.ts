import { Hono } from 'hono'
import {
  postQueuesInstanceIdQueueIdAssociateQuickConnectsHandler,
  putQueuesInstanceIdHandler,
  getQueuesInstanceIdQueueIdHandler,
  postQueuesInstanceIdQueueIdDisassociateQuickConnectsHandler,
  getQueuesInstanceIdQueueIdQuickConnectsHandler,
  postQueuesInstanceIdQueueIdHoursOfOperationHandler,
  postQueuesInstanceIdQueueIdMaxContactsHandler,
  postQueuesInstanceIdQueueIdNameHandler,
  postQueuesInstanceIdQueueIdOutboundCallerConfigHandler,
  postQueuesInstanceIdQueueIdStatusHandler,
} from '../routes'

export const queuesHandler = new Hono()
  .post(
    '/queues/:InstanceId/:QueueId/associate-quick-connects',
    postQueuesInstanceIdQueueIdAssociateQuickConnectsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/queues/:InstanceId',
    putQueuesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:InstanceId/:QueueId',
    getQueuesInstanceIdQueueIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:InstanceId/:QueueId/disassociate-quick-connects',
    postQueuesInstanceIdQueueIdDisassociateQuickConnectsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/queues/:InstanceId/:QueueId/quick-connects',
    getQueuesInstanceIdQueueIdQuickConnectsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:InstanceId/:QueueId/hours-of-operation',
    postQueuesInstanceIdQueueIdHoursOfOperationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:InstanceId/:QueueId/max-contacts',
    postQueuesInstanceIdQueueIdMaxContactsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:InstanceId/:QueueId/name',
    postQueuesInstanceIdQueueIdNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:InstanceId/:QueueId/outbound-caller-config',
    postQueuesInstanceIdQueueIdOutboundCallerConfigHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/queues/:InstanceId/:QueueId/status',
    postQueuesInstanceIdQueueIdStatusHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
