import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1ParentLineageEventsHandler,
  postV1ParentLineageEventsHandler,
  getV1ParentProcessesHandler,
  postV1ParentProcessesHandler,
  getV1ParentRunsHandler,
  postV1ParentRunsHandler,
  postV1ParentBatchSearchLinkProcessesHandler,
  postV1ParentSearchLinksHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/lineageEvents',
    getV1ParentLineageEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/lineageEvents',
    postV1ParentLineageEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/processes',
    getV1ParentProcessesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/processes',
    postV1ParentProcessesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/runs',
    getV1ParentRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/runs',
    postV1ParentRunsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:batchSearchLinkProcesses',
    postV1ParentBatchSearchLinkProcessesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:searchLinks',
    postV1ParentSearchLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
