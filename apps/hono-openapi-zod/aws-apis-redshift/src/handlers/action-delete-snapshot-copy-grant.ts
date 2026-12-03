import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        SnapshotCopyGrantName: z.string().max(2147483647),
        Action: z.literal('DeleteSnapshotCopyGrant'),
        Version: z.literal('2012-12-01'),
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
      z.object({ Action: z.literal('DeleteSnapshotCopyGrant'), Version: z.literal('2012-12-01') }),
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
