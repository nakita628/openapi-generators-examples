import { Hono } from 'hono'
import {
  getV2beta3NameHandler,
  deleteV2beta3NameHandler,
  patchV2beta3NameHandler,
  getV2beta3NameLocationsHandler,
  postV2beta3NamePauseHandler,
  postV2beta3NamePurgeHandler,
  postV2beta3NameResumeHandler,
  postV2beta3NameRunHandler,
  getV2beta3ParentQueuesHandler,
  postV2beta3ParentQueuesHandler,
  getV2beta3ParentTasksHandler,
  postV2beta3ParentTasksHandler,
  postV2beta3QueueTasksTaskIdBufferHandler,
  postV2beta3ResourceGetIamPolicyHandler,
  postV2beta3ResourceSetIamPolicyHandler,
  postV2beta3ResourceTestIamPermissionsHandler,
} from '../routes'

export const v2beta3Handler = new Hono()
  .get(
    '/v2beta3/:name',
    getV2beta3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2beta3/:name',
    deleteV2beta3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2beta3/:name',
    patchV2beta3NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta3/:name/locations',
    getV2beta3NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:name:pause',
    postV2beta3NamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:name:purge',
    postV2beta3NamePurgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:name:resume',
    postV2beta3NameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:name:run',
    postV2beta3NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta3/:parent/queues',
    getV2beta3ParentQueuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:parent/queues',
    postV2beta3ParentQueuesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta3/:parent/tasks',
    getV2beta3ParentTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:parent/tasks',
    postV2beta3ParentTasksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:queue/tasks/:taskId:buffer',
    postV2beta3QueueTasksTaskIdBufferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:resource:getIamPolicy',
    postV2beta3ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:resource:setIamPolicy',
    postV2beta3ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta3/:resource:testIamPermissions',
    postV2beta3ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
