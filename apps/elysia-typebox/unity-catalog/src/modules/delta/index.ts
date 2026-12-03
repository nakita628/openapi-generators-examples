import { Elysia, t } from 'elysia'
import {
  ColumnInfoSchema,
  ColumnInfosSchema,
  ColumnTypeNameSchema,
  DeltaCommitSchema,
  DeltaCommitInfoSchema,
  DeltaCommitMetadataPropertiesSchema,
  DeltaCommitResponseSchema,
  DeltaGetCommitsSchema,
  DeltaGetCommitsResponseSchema,
  DeltaMetadataSchema,
  DeltaUniformSchema,
  DeltaUniformIcebergSchema,
  SecurablePropertiesMapSchema,
} from '../../components/schemas'
import { DeltaModel } from './model'

export const delta = new Elysia()
  .model({
    ColumnInfo: ColumnInfoSchema,
    ColumnInfos: ColumnInfosSchema,
    ColumnTypeName: ColumnTypeNameSchema,
    DeltaCommit: DeltaCommitSchema,
    DeltaCommitInfo: DeltaCommitInfoSchema,
    DeltaCommitMetadataProperties: DeltaCommitMetadataPropertiesSchema,
    DeltaCommitResponse: DeltaCommitResponseSchema,
    DeltaGetCommits: DeltaGetCommitsSchema,
    DeltaGetCommitsResponse: DeltaGetCommitsResponseSchema,
    DeltaMetadata: DeltaMetadataSchema,
    DeltaUniform: DeltaUniformSchema,
    DeltaUniformIceberg: DeltaUniformIcebergSchema,
    SecurablePropertiesMap: SecurablePropertiesMapSchema,
  })
  .get('/delta/preview/commits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeltaGetCommits',
    response: {
      200: 'DeltaGetCommitsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DeltaCommits'],
      summary:
        'List unbackfilled Delta table commits.\nWARNING: This API is experimental and may change in future versions.\n',
      description:
        'List all the unbackfilled Delta commits that are currently being tracked by the UC coordinator.\nIf no commits are being tracked in the specific version range (from start_version to an optional end_version),\nit will return an empty list.\nWARNING: This API is experimental and may change in future versions.\n',
      operationId: 'getCommits',
    },
  })
  .post('/delta/preview/commits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeltaCommit',
    response: {
      200: 'DeltaCommitResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['DeltaCommits'],
      summary:
        'Commit changes to a specified Delta table.\nThe server has a limit defined in config on how many unbackfilled commits it can hold.\nClients are expected to do active backfill of the commit after committing to UC. So in\nmost cases the number of unbackfilled commits should be close to zero or one. But if\nclients misbehave and unbackfilled commits accumulate beyond the limit, server will\nreject further commits until more backfill is done.\nReplaying an already-accepted commit (same version and file-name) is an idempotent no-op\nthat returns 200, so a client that lost the response can safely resend.\nWARNING: This API is experimental and may change in future versions.\n',
      operationId: 'commit',
    },
  })
