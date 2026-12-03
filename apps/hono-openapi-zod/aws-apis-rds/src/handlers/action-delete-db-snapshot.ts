import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBSnapshotNotFoundFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  DeleteDBSnapshotResultSchema,
} from '../components'

export const actionDeleteDbSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteDBSnapshot',
    describeRoute({
      operationId: 'GET_DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBSnapshotIdentifier: z.string(),
        Action: z.literal('DeleteDBSnapshot'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=DeleteDBSnapshot',
    describeRoute({
      operationId: 'POST_DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteDBSnapshot'), Version: z.literal('2014-10-31') }),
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
