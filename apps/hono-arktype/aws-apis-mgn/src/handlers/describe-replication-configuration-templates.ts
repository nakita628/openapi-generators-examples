import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReplicationConfigurationTemplateIDSchema } from '../components'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe Replication Configuration template by max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe Replication Configuration template by next token.'),
      'replicationConfigurationTemplateIDs?': type(
        type(ReplicationConfigurationTemplateIDSchema).array(),
      )
        .and(type('0 <= unknown[] <= 200'))
        .describe('Request to describe Replication Configuration template by template IDs.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
