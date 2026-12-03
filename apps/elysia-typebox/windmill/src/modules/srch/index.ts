import { Elysia } from 'elysia'
import { JobSearchHitSchema, LogSearchHitSchema } from '../../components/schemas'
import { SrchModel } from './model'

export const srch = new Elysia()
  .model({ JobSearchHit: JobSearchHitSchema, LogSearchHit: LogSearchHitSchema })
  .get('/srch/w/:workspace/index/search/job', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SrchModel.searchJobsIndexParams,
    query: SrchModel.searchJobsIndexQuery,
    response: { 200: SrchModel.searchJobsIndexResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Search through jobs with a string query',
      operationId: 'searchJobsIndex',
    },
  })
  .get('/srch/index/search/service_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SrchModel.searchLogsIndexQuery,
    response: { 200: SrchModel.searchLogsIndexResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Search through service logs with a string query',
      operationId: 'searchLogsIndex',
    },
  })
  .get('/srch/index/search/count_service_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SrchModel.countSearchLogsIndexQuery,
    response: { 200: SrchModel.countSearchLogsIndexResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Search and count the log line hits on every provided host',
      operationId: 'countSearchLogsIndex',
    },
  })
  .get('/srch/index/storage/disk', () => { throw new Error('Not implemented') }, {
    response: { 200: SrchModel.getIndexDiskStorageSizesResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Get index disk storage sizes from the indexer.',
      operationId: 'getIndexDiskStorageSizes',
    },
  })
