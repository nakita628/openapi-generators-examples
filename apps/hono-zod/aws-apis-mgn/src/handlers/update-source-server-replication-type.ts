import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateSourceServerReplicationTypeHandler = new Hono().post(
  '/UpdateSourceServerReplicationType',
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
      replicationType: z
        .enum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])
        .meta({ description: 'Replication type to which to update source server.' }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'ID of source server on which to update replication type.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
