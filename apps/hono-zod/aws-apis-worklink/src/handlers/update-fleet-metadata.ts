import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateFleetMetadataHandler = new Hono().post(
  '/UpdateFleetMetadata',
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
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        })
        .exactOptional(),
      OptimizeForEndUserLocation: z
        .boolean()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
