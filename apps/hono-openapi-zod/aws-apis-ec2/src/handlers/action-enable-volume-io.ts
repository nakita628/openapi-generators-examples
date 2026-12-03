import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionEnableVolumeIoHandler = new Hono()
  .get(
    '/#Action=EnableVolumeIO',
    describeRoute({
      operationId: 'GET_EnableVolumeIO',
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        VolumeId: z.string(),
        Action: z.literal('EnableVolumeIO'),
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
    '/#Action=EnableVolumeIO',
    describeRoute({
      operationId: 'POST_EnableVolumeIO',
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('EnableVolumeIO'), Version: z.literal('2016-11-15') }),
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
