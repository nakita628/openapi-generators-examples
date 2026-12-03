import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeFleetMetadataHandler = new Hono().post(
  '/describeFleetMetadata',
  sValidator(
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
  sValidator(
    'json',
    z.object({
      FleetArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
