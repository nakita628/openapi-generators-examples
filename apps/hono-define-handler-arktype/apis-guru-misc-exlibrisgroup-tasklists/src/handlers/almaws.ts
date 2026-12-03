import { Hono } from 'hono'
import {
  getAlmawsV1TaskListsPrintoutsHandler,
  postAlmawsV1TaskListsPrintoutsHandler,
  getAlmawsV1TaskListsPrintoutsPrintoutIdHandler,
  postAlmawsV1TaskListsPrintoutsPrintoutIdHandler,
  getAlmawsV1TaskListsRequestedResourcesHandler,
  postAlmawsV1TaskListsRequestedResourcesHandler,
  getAlmawsV1TaskListsRsLendingRequestsHandler,
  postAlmawsV1TaskListsRsLendingRequestsHandler,
  getAlmawsV1TaskListsTestHandler,
  postAlmawsV1TaskListsTestHandler,
} from '../routes'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    getAlmawsV1TaskListsPrintoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    postAlmawsV1TaskListsPrintoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    getAlmawsV1TaskListsPrintoutsPrintoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    postAlmawsV1TaskListsPrintoutsPrintoutIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    getAlmawsV1TaskListsRequestedResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    postAlmawsV1TaskListsRequestedResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    getAlmawsV1TaskListsRsLendingRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    postAlmawsV1TaskListsRsLendingRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/almaws/v1/task-lists/test',
    getAlmawsV1TaskListsTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/almaws/v1/task-lists/test',
    postAlmawsV1TaskListsTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
