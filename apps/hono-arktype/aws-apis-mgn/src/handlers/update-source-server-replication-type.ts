import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const updateSourceServerReplicationTypeHandler = new Hono().post(
  '/UpdateSourceServerReplicationType',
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
      replicationType: type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'").describe(
        'Replication type to which to update source server.',
      ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('ID of source server on which to update replication type.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
