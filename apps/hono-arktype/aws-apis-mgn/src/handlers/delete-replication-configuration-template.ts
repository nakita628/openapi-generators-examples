import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteReplicationConfigurationTemplateHandler = new Hono().post(
  '/DeleteReplicationConfigurationTemplate',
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
      replicationConfigurationTemplateID: type('string')
        .and(/^rct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
