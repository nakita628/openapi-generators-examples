import { Hono } from 'hono'
import {
  postV1b3ProjectsProjectIdWorkerMessagesHandler,
  getV1b3ProjectsProjectIdJobsHandler,
  postV1b3ProjectsProjectIdJobsHandler,
  getV1b3ProjectsProjectIdJobsJobIdHandler,
  putV1b3ProjectsProjectIdJobsJobIdHandler,
  postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler,
  postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler,
  getV1b3ProjectsProjectIdJobsJobIdMessagesHandler,
  getV1b3ProjectsProjectIdJobsJobIdMetricsHandler,
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler,
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler,
  postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler,
  getV1b3ProjectsProjectIdJobsAggregatedHandler,
  postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler,
  postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler,
  putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler,
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler,
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler,
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler,
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler,
  deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler,
  postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler,
  getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler,
  postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler,
  getV1b3ProjectsProjectIdSnapshotsHandler,
  deleteV1b3ProjectsProjectIdSnapshotsHandler,
  getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler,
  postV1b3ProjectsProjectIdTemplatesHandler,
  getV1b3ProjectsProjectIdTemplatesGetHandler,
  postV1b3ProjectsProjectIdTemplatesLaunchHandler,
} from '../routes'

export const v1b3Handler = new Hono()
  .post(
    '/v1b3/projects/:projectId/WorkerMessages',
    postV1b3ProjectsProjectIdWorkerMessagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/jobs',
    getV1b3ProjectsProjectIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/jobs',
    postV1b3ProjectsProjectIdJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId',
    getV1b3ProjectsProjectIdJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1b3/projects/:projectId/jobs/:jobId',
    putV1b3ProjectsProjectIdJobsJobIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/debug/getConfig',
    postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/debug/sendCapture',
    postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId/messages',
    getV1b3ProjectsProjectIdJobsJobIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId/metrics',
    getV1b3ProjectsProjectIdJobsJobIdMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/workItems:lease',
    postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/workItems:reportStatus',
    postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId:snapshot',
    postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/jobs:aggregated',
    getV1b3ProjectsProjectIdJobsAggregatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/WorkerMessages',
    postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/flexTemplates:launch',
    postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs',
    getV1b3ProjectsProjectIdLocationsLocationJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs',
    postV1b3ProjectsProjectIdLocationsLocationJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId',
    putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/getConfig',
    postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/sendCapture',
    postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/executionDetails',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/messages',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/metrics',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/snapshots',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/stages/:stageId/executionDetails',
    getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:lease',
    postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:reportStatus',
    postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId:snapshot',
    postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/snapshots',
    getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates',
    postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/templates:get',
    getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates:launch',
    postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1b3/projects/:projectId/snapshots',
    getV1b3ProjectsProjectIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1b3/projects/:projectId/snapshots',
    deleteV1b3ProjectsProjectIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/snapshots/:snapshotId',
    getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/templates',
    postV1b3ProjectsProjectIdTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1b3/projects/:projectId/templates:get',
    getV1b3ProjectsProjectIdTemplatesGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1b3/projects/:projectId/templates:launch',
    postV1b3ProjectsProjectIdTemplatesLaunchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
