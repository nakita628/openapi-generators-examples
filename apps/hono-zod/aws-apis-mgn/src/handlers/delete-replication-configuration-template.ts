import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteReplicationConfigurationTemplateHandler = new Hono().post(
  '/DeleteReplicationConfigurationTemplate',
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
      replicationConfigurationTemplateID: z
        .string()
        .regex(/^rct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({
          description:
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
