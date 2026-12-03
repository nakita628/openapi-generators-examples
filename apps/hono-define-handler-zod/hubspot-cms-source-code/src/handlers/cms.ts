import { Hono } from 'hono'
import {
  postCmsSourceCode202609ExtractAsyncHandler,
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusHandler,
  getCmsSourceCode202609EnvironmentContentPathHandler,
  putCmsSourceCode202609EnvironmentContentPathHandler,
  postCmsSourceCode202609EnvironmentContentPathHandler,
  deleteCmsSourceCode202609EnvironmentContentPathHandler,
  getCmsSourceCode202609EnvironmentMetadataPathHandler,
  postCmsSourceCode202609EnvironmentValidatePathHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .post(
    '/cms/source-code/2026-09/extract/async',
    postCmsSourceCode202609ExtractAsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status',
    getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    getCmsSourceCode202609EnvironmentContentPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    putCmsSourceCode202609EnvironmentContentPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    postCmsSourceCode202609EnvironmentContentPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    deleteCmsSourceCode202609EnvironmentContentPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    getCmsSourceCode202609EnvironmentMetadataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    postCmsSourceCode202609EnvironmentValidatePathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
