import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RestoreSnapshotFromRecycleBinResultSchema } from '../components'

export const actionRestoreSnapshotFromRecycleBinHandler = new Hono()
  .get(
    '/#Action=RestoreSnapshotFromRecycleBin',
    describeRoute({
      operationId: 'GET_RestoreSnapshotFromRecycleBin',
      description:
        'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreSnapshotFromRecycleBinResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SnapshotId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('RestoreSnapshotFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RestoreSnapshotFromRecycleBin',
    describeRoute({
      operationId: 'POST_RestoreSnapshotFromRecycleBin',
      description:
        'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreSnapshotFromRecycleBinResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('RestoreSnapshotFromRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
