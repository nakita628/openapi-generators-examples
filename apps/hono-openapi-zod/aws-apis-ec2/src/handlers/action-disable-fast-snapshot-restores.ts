import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SnapshotIdSchema,
  DisableFastSnapshotRestoresResultSchema,
} from '../components'

export const actionDisableFastSnapshotRestoresHandler = new Hono()
  .get(
    '/#Action=DisableFastSnapshotRestores',
    describeRoute({
      operationId: 'GET_DisableFastSnapshotRestores',
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableFastSnapshotRestoresResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AvailabilityZone: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        SourceSnapshotId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SnapshotIdSchema, z.any())),
        ),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DisableFastSnapshotRestores'),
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
    '/#Action=DisableFastSnapshotRestores',
    describeRoute({
      operationId: 'POST_DisableFastSnapshotRestores',
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableFastSnapshotRestoresResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DisableFastSnapshotRestores'),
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
