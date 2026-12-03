import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBSnapshotIdentifier: v.string(),
        Action: v.literal('DeleteDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('DeleteDBSnapshot'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
