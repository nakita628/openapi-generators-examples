import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  ClientRequestTokenSchema,
  DeleteSnapshotRequestSchema,
  DeleteSnapshotResponseSchema,
  InternalServerErrorSchema,
  SnapshotIdSchema,
  SnapshotLifecycleSchema,
  SnapshotNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletesnapshotModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletesnapshot = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DeleteSnapshotRequest: DeleteSnapshotRequestSchema,
    DeleteSnapshotResponse: DeleteSnapshotResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    SnapshotId: SnapshotIdSchema,
    SnapshotLifecycle: SnapshotLifecycleSchema,
    SnapshotNotFound: SnapshotNotFoundSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301DeletesnapshotModel.DeleteSnapshotHeaders,
    body: 'DeleteSnapshotRequest',
    response: {
      200: 'DeleteSnapshotResponse',
      480: 'BadRequest',
      481: 'InternalServerError',
      482: 'SnapshotNotFound',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an Amazon FSx for OpenZFS snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. </p> <p>The <code>DeleteSnapshot</code> operation returns instantly. The snapshot appears with the lifecycle status of <code>DELETING</code> until the deletion is complete.</p>",
      operationId: 'DeleteSnapshot',
    },
  })
