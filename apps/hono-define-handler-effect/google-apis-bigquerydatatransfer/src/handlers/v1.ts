import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  postV1NameCheckValidCredsHandler,
  postV1NameEnrollDataSourcesHandler,
  getV1ParentDataSourcesHandler,
  getV1ParentRunsHandler,
  getV1ParentTransferConfigsHandler,
  postV1ParentTransferConfigsHandler,
  getV1ParentTransferLogsHandler,
  postV1ParentScheduleRunsHandler,
  postV1ParentStartManualRunsHandler,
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
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:checkValidCreds',
    postV1NameCheckValidCredsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:enrollDataSources',
    postV1NameEnrollDataSourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dataSources',
    getV1ParentDataSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/runs',
    getV1ParentRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/transferConfigs',
    getV1ParentTransferConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/transferConfigs',
    postV1ParentTransferConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/transferLogs',
    getV1ParentTransferLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:scheduleRuns',
    postV1ParentScheduleRunsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:startManualRuns',
    postV1ParentStartManualRunsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
