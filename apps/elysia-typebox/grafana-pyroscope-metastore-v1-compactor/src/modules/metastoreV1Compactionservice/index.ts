import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  MetastoreV1BlockDeletionSummarySchema,
  MetastoreV1BlockListSchema,
  MetastoreV1BlockMetaSchema,
  MetastoreV1BlockTombstonesSchema,
  MetastoreV1CompactedBlocksSchema,
  MetastoreV1CompactionJobSchema,
  MetastoreV1CompactionJobAssignmentSchema,
  MetastoreV1CompactionJobInfoSchema,
  MetastoreV1CompactionJobStatusSchema,
  MetastoreV1CompactionJobStatusUpdateSchema,
  MetastoreV1DatasetSchema,
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1DeleteFilterSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
  MetastoreV1ShardTombstoneSchema,
  MetastoreV1TombstonesSchema,
} from '../../components/schemas'
import { MetastoreV1CompactionserviceModel } from './model'

export const metastoreV1Compactionservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    MetastoreV1BlockDeletionSummary: MetastoreV1BlockDeletionSummarySchema,
    MetastoreV1BlockList: MetastoreV1BlockListSchema,
    MetastoreV1BlockMeta: MetastoreV1BlockMetaSchema,
    MetastoreV1BlockTombstones: MetastoreV1BlockTombstonesSchema,
    MetastoreV1CompactedBlocks: MetastoreV1CompactedBlocksSchema,
    MetastoreV1CompactionJob: MetastoreV1CompactionJobSchema,
    MetastoreV1CompactionJobAssignment: MetastoreV1CompactionJobAssignmentSchema,
    MetastoreV1CompactionJobInfo: MetastoreV1CompactionJobInfoSchema,
    MetastoreV1CompactionJobStatus: MetastoreV1CompactionJobStatusSchema,
    MetastoreV1CompactionJobStatusUpdate: MetastoreV1CompactionJobStatusUpdateSchema,
    MetastoreV1Dataset: MetastoreV1DatasetSchema,
    MetastoreV1DeleteDatasetsRequest: MetastoreV1DeleteDatasetsRequestSchema,
    MetastoreV1DeleteDatasetsResponse: MetastoreV1DeleteDatasetsResponseSchema,
    MetastoreV1DeleteFilter: MetastoreV1DeleteFilterSchema,
    MetastoreV1ListCompactionJobsRequest: MetastoreV1ListCompactionJobsRequestSchema,
    MetastoreV1ListCompactionJobsResponse: MetastoreV1ListCompactionJobsResponseSchema,
    MetastoreV1PollCompactionJobsRequest: MetastoreV1PollCompactionJobsRequestSchema,
    MetastoreV1PollCompactionJobsResponse: MetastoreV1PollCompactionJobsResponseSchema,
    MetastoreV1ShardTombstone: MetastoreV1ShardTombstoneSchema,
    MetastoreV1Tombstones: MetastoreV1TombstonesSchema,
  })
  .post('/metastore.v1.CompactionService/DeleteDatasets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetastoreV1CompactionserviceModel.metastoreV1CompactionServiceDeleteDatasetsHeaders,
    body: 'MetastoreV1DeleteDatasetsRequest',
    response: { 200: 'MetastoreV1DeleteDatasetsResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.CompactionService'],
      summary:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      description:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      operationId: 'metastore.v1.CompactionService.DeleteDatasets',
    },
  })
  .post('/metastore.v1.CompactionService/ListCompactionJobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      MetastoreV1CompactionserviceModel.metastoreV1CompactionServiceListCompactionJobsHeaders,
    body: 'MetastoreV1ListCompactionJobsRequest',
    response: { 200: 'MetastoreV1ListCompactionJobsResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.CompactionService'],
      summary: 'Read-only snapshot of queued and assigned jobs.',
      description: 'Read-only snapshot of queued and assigned jobs.',
      operationId: 'metastore.v1.CompactionService.ListCompactionJobs',
    },
  })
  .post('/metastore.v1.CompactionService/PollCompactionJobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      MetastoreV1CompactionserviceModel.metastoreV1CompactionServicePollCompactionJobsHeaders,
    body: 'MetastoreV1PollCompactionJobsRequest',
    response: { 200: 'MetastoreV1PollCompactionJobsResponse', default: 'ConnectError' },
    detail: {
      tags: ['metastore.v1.CompactionService'],
      summary: 'Used to both retrieve jobs and update the jobs status at the same time.',
      description: 'Used to both retrieve jobs and update the jobs status at the same time.',
      operationId: 'metastore.v1.CompactionService.PollCompactionJobs',
    },
  })
