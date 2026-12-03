import { Hono } from 'hono'
import {
  getProjectsHandler,
  getProjectsProjectIdDatasetsHandler,
  postProjectsProjectIdDatasetsHandler,
  getProjectsProjectIdDatasetsDatasetIdHandler,
  putProjectsProjectIdDatasetsDatasetIdHandler,
  deleteProjectsProjectIdDatasetsDatasetIdHandler,
  patchProjectsProjectIdDatasetsDatasetIdHandler,
  getProjectsProjectIdDatasetsDatasetIdModelsHandler,
  getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler,
  deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler,
  patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler,
  getProjectsProjectIdDatasetsDatasetIdRoutinesHandler,
  postProjectsProjectIdDatasetsDatasetIdRoutinesHandler,
  getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler,
  putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler,
  deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler,
  getProjectsProjectIdDatasetsDatasetIdTablesHandler,
  postProjectsProjectIdDatasetsDatasetIdTablesHandler,
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler,
  putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler,
  deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler,
  patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler,
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler,
  postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler,
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler,
  postProjectsProjectIdDatasetsDatasetIdUndeleteHandler,
  getProjectsProjectIdJobsHandler,
  postProjectsProjectIdJobsHandler,
  getProjectsProjectIdJobsJobIdHandler,
  postProjectsProjectIdJobsJobIdCancelHandler,
  deleteProjectsProjectIdJobsJobIdDeleteHandler,
  postProjectsProjectIdQueriesHandler,
  getProjectsProjectIdQueriesJobIdHandler,
  getProjectsProjectIdServiceAccountHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets',
    getProjectsProjectIdDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/datasets',
    postProjectsProjectIdDatasetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId',
    getProjectsProjectIdDatasetsDatasetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/datasets/:datasetId',
    putProjectsProjectIdDatasetsDatasetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/datasets/:datasetId',
    deleteProjectsProjectIdDatasetsDatasetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId/datasets/:datasetId',
    patchProjectsProjectIdDatasetsDatasetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/models',
    getProjectsProjectIdDatasetsDatasetIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/models/:modelId',
    getProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/datasets/:datasetId/models/:modelId',
    deleteProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId/datasets/:datasetId/models/:modelId',
    patchProjectsProjectIdDatasetsDatasetIdModelsModelIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/routines',
    getProjectsProjectIdDatasetsDatasetIdRoutinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/datasets/:datasetId/routines',
    postProjectsProjectIdDatasetsDatasetIdRoutinesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/routines/:routineId',
    getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:projectId/datasets/:datasetId/routines/:routineId',
    putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:projectId/datasets/:datasetId/routines/:routineId',
    deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/tables',
    getProjectsProjectIdDatasetsDatasetIdTablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/datasets/:datasetId/tables',
    postProjectsProjectIdDatasetsDatasetIdTablesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    getProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    putProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    deleteProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    patchProjectsProjectIdDatasetsDatasetIdTablesTableIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId/data',
    getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId/insertAll',
    postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId/rowAccessPolicies',
    getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:projectId/datasets/:datasetId:undelete',
    postProjectsProjectIdDatasetsDatasetIdUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/jobs',
    getProjectsProjectIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/jobs',
    postProjectsProjectIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/jobs/:jobId',
    getProjectsProjectIdJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/jobs/:jobId/cancel',
    postProjectsProjectIdJobsJobIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/jobs/:jobId/delete',
    deleteProjectsProjectIdJobsJobIdDeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/queries',
    postProjectsProjectIdQueriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/queries/:jobId',
    getProjectsProjectIdQueriesJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/serviceAccount',
    getProjectsProjectIdServiceAccountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
