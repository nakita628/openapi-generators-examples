import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegionMapInputValueSchema, TagValueSchema } from '../components'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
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
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      regions: z
        .record(z.string(), RegionMapInputValueSchema)
        .meta({
          description:
            'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'A list of tags to add to the replication set.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
