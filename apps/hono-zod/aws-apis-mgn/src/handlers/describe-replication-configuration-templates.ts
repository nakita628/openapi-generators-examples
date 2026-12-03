import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReplicationConfigurationTemplateIDSchema } from '../components'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description: 'Request to describe Replication Configuration template by max results.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description: 'Request to describe Replication Configuration template by next token.',
        })
        .exactOptional(),
      replicationConfigurationTemplateIDs: z
        .array(ReplicationConfigurationTemplateIDSchema)
        .min(0)
        .max(200)
        .meta({
          description: 'Request to describe Replication Configuration template by template IDs.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
