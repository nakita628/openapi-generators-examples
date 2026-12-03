import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidSnapshotCopyGrantStateFaultSchema,
  SnapshotCopyGrantNotFoundFaultSchema,
} from '../components'

export const actionDeleteSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshotCopyGrant',
    describeRoute({
      operationId: 'GET_DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidSnapshotCopyGrantStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSnapshotCopyGrantStateFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SnapshotCopyGrantName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteSnapshotCopyGrant'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DeleteSnapshotCopyGrant',
    describeRoute({
      operationId: 'POST_DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidSnapshotCopyGrantStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSnapshotCopyGrantStateFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteSnapshotCopyGrant'), Version: v.literal('2012-12-01') }),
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
