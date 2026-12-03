import { Hono } from 'hono'
import {
  post20201120ProjectsProjectNameDatasetsHandler,
  get20201120ProjectsProjectNameModelsHandler,
  post20201120ProjectsProjectNameModelsHandler,
  get20201120ProjectsHandler,
  post20201120ProjectsHandler,
  get20201120ProjectsProjectNameDatasetsDatasetTypeHandler,
  delete20201120ProjectsProjectNameDatasetsDatasetTypeHandler,
  get20201120ProjectsProjectNameModelsModelVersionHandler,
  delete20201120ProjectsProjectNameModelsModelVersionHandler,
  get20201120ProjectsProjectNameHandler,
  delete20201120ProjectsProjectNameHandler,
  get20201120ProjectsProjectNameModelpackagingjobsJobNameHandler,
  post20201120ProjectsProjectNameModelsModelVersionDetectContentTypeHandler,
  get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler,
  patch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler,
  get20201120ProjectsProjectNameModelpackagingjobsHandler,
  post20201120ProjectsProjectNameModelpackagingjobsHandler,
  get20201120TagsResourceArnHandler,
  post20201120TagsResourceArnHandler,
  post20201120ProjectsProjectNameModelsModelVersionStartHandler,
  post20201120ProjectsProjectNameModelsModelVersionStopHandler,
  delete20201120TagsResourceArnTagKeysHandler,
} from '../routes'

export const _20201120Handler = new Hono()
  .post(
    '/2020-11-20/projects/:projectName/datasets',
    post20201120ProjectsProjectNameDatasetsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects/:projectName/models',
    get20201120ProjectsProjectNameModelsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-11-20/projects/:projectName/models',
    post20201120ProjectsProjectNameModelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects',
    get20201120ProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-11-20/projects',
    post20201120ProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    get20201120ProjectsProjectNameDatasetsDatasetTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-11-20/projects/:projectName/datasets/:datasetType',
    delete20201120ProjectsProjectNameDatasetsDatasetTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    get20201120ProjectsProjectNameModelsModelVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-11-20/projects/:projectName/models/:modelVersion',
    delete20201120ProjectsProjectNameModelsModelVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects/:projectName',
    get20201120ProjectsProjectNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-11-20/projects/:projectName',
    delete20201120ProjectsProjectNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs/:jobName',
    get20201120ProjectsProjectNameModelpackagingjobsJobNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/detect#Content-Type',
    post20201120ProjectsProjectNameModelsModelVersionDetectContentTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/2020-11-20/projects/:projectName/datasets/:datasetType/entries',
    patch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    get20201120ProjectsProjectNameModelpackagingjobsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-11-20/projects/:projectName/modelpackagingjobs',
    post20201120ProjectsProjectNameModelpackagingjobsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-11-20/tags/:resourceArn',
    get20201120TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-11-20/tags/:resourceArn',
    post20201120TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/start',
    post20201120ProjectsProjectNameModelsModelVersionStartHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-11-20/projects/:projectName/models/:modelVersion/stop',
    post20201120ProjectsProjectNameModelsModelVersionStopHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-11-20/tags/:resourceArn#tagKeys',
    delete20201120TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
