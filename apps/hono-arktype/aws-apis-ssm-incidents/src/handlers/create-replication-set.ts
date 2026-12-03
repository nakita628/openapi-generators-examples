import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegionMapInputValueSchema, TagValueSchema } from '../components'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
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
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      regions: type({ '[string]': RegionMapInputValueSchema }).describe(
        'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags to add to the replication set.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
