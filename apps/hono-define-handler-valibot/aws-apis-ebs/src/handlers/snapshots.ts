import { Hono } from 'hono'
import {
  postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCountHandler,
  getSnapshotsSnapshotIdBlocksBlockIndexBlockTokenHandler,
  getSnapshotsSecondSnapshotIdChangedblocksHandler,
  getSnapshotsSnapshotIdBlocksHandler,
  putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithmHandler,
  postSnapshotsHandler,
} from '../routes'

export const snapshotsHandler = new Hono()
  .post(
    '/snapshots/completion/:snapshotId#x-amz-ChangedBlocksCount',
    postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCountHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/snapshots/:snapshotId/blocks/:blockIndex#blockToken',
    getSnapshotsSnapshotIdBlocksBlockIndexBlockTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/snapshots/:secondSnapshotId/changedblocks',
    getSnapshotsSecondSnapshotIdChangedblocksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:snapshotId/blocks',
    getSnapshotsSnapshotIdBlocksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/snapshots/:snapshotId/blocks/:blockIndex#x-amz-Data-Length&x-amz-Checksum&x-amz-Checksum-Algorithm',
    putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithmHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/snapshots',
    postSnapshotsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
