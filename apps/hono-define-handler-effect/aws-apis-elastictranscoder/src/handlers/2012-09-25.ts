import { Hono } from 'hono'
import {
  get20120925JobsIdHandler,
  delete20120925JobsIdHandler,
  post20120925JobsHandler,
  get20120925PipelinesHandler,
  post20120925PipelinesHandler,
  get20120925PresetsHandler,
  post20120925PresetsHandler,
  get20120925PipelinesIdHandler,
  put20120925PipelinesIdHandler,
  delete20120925PipelinesIdHandler,
  get20120925PresetsIdHandler,
  delete20120925PresetsIdHandler,
  get20120925JobsByPipelinePipelineIdHandler,
  get20120925JobsByStatusStatusHandler,
  post20120925RoleTestsHandler,
  post20120925PipelinesIdNotificationsHandler,
  post20120925PipelinesIdStatusHandler,
} from '../routes'

export const _20120925Handler = new Hono()
  .get(
    '/2012-09-25/jobs/:Id',
    get20120925JobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2012-09-25/jobs/:Id',
    delete20120925JobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/jobs',
    post20120925JobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/pipelines',
    get20120925PipelinesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/pipelines',
    post20120925PipelinesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/presets',
    get20120925PresetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/presets',
    post20120925PresetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/pipelines/:Id',
    get20120925PipelinesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2012-09-25/pipelines/:Id',
    put20120925PipelinesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2012-09-25/pipelines/:Id',
    delete20120925PipelinesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/presets/:Id',
    get20120925PresetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2012-09-25/presets/:Id',
    delete20120925PresetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/jobsByPipeline/:PipelineId',
    get20120925JobsByPipelinePipelineIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2012-09-25/jobsByStatus/:Status',
    get20120925JobsByStatusStatusHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/roleTests',
    post20120925RoleTestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/pipelines/:Id/notifications',
    post20120925PipelinesIdNotificationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2012-09-25/pipelines/:Id/status',
    post20120925PipelinesIdStatusHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
