import { Hono } from 'hono'
import {
  postMetastoreV1CompactionServiceDeleteDatasetsHandler,
  postMetastoreV1CompactionServiceListCompactionJobsHandler,
  postMetastoreV1CompactionServicePollCompactionJobsHandler,
} from '../routes'

export const metastoreV1CompactionServiceHandler = new Hono()
  .post(
    '/metastore.v1.CompactionService/DeleteDatasets',
    postMetastoreV1CompactionServiceDeleteDatasetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.CompactionService/ListCompactionJobs',
    postMetastoreV1CompactionServiceListCompactionJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metastore.v1.CompactionService/PollCompactionJobs',
    postMetastoreV1CompactionServicePollCompactionJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
