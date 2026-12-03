import { Hono } from 'hono'
import {
  getBulkjobsV4DeviceUploadsHandler,
  postBulkjobsV4DeviceUploadsHandler,
  patchBulkjobsV4DeviceUploadsJobIdHandler,
  getBulkjobsV4DeviceUploadsJobIdResultsHandler,
  getBulkjobsV4DeviceUploadsJobIdStatusHandler,
  getBulkjobsV4HealthHandler,
  getBulkjobsV4VersionHandler,
} from '../routes'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
    getBulkjobsV4DeviceUploadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulkjobs/v4/deviceUploads',
    postBulkjobsV4DeviceUploadsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    patchBulkjobsV4DeviceUploadsJobIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    getBulkjobsV4DeviceUploadsJobIdResultsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    getBulkjobsV4DeviceUploadsJobIdStatusHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulkjobs/v4/health',
    getBulkjobsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulkjobs/v4/version',
    getBulkjobsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
