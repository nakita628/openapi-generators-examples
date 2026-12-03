import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReplicationConfigurationTemplateIDSchema } from '../components'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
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
  sValidator(
    'json',
    v.partial(
      v.object({
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Request to describe Replication Configuration template by max results.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('Request to describe Replication Configuration template by next token.'),
        ),
        replicationConfigurationTemplateIDs: v.pipe(
          v.pipe(
            v.array(ReplicationConfigurationTemplateIDSchema),
            v.minLength(0),
            v.maxLength(200),
          ),
          v.description('Request to describe Replication Configuration template by template IDs.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
