import { Hono } from 'hono'
import {
  postConsumersGroupidHandler,
  postConsumersGroupidInstancesNamePositionsBeginningHandler,
  postConsumersGroupidInstancesNamePositionsEndHandler,
  getConsumersGroupidInstancesNameSubscriptionHandler,
  postConsumersGroupidInstancesNameSubscriptionHandler,
  deleteConsumersGroupidInstancesNameSubscriptionHandler,
  postConsumersGroupidInstancesNamePositionsHandler,
  postConsumersGroupidInstancesNameAssignmentsHandler,
  getConsumersGroupidInstancesNameRecordsHandler,
  deleteConsumersGroupidInstancesNameHandler,
  postConsumersGroupidInstancesNameOffsetsHandler,
} from '../routes'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    postConsumersGroupidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    postConsumersGroupidInstancesNamePositionsBeginningHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    postConsumersGroupidInstancesNamePositionsEndHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    getConsumersGroupidInstancesNameSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    postConsumersGroupidInstancesNameSubscriptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    deleteConsumersGroupidInstancesNameSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    postConsumersGroupidInstancesNamePositionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    postConsumersGroupidInstancesNameAssignmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    getConsumersGroupidInstancesNameRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    deleteConsumersGroupidInstancesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    postConsumersGroupidInstancesNameOffsetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
