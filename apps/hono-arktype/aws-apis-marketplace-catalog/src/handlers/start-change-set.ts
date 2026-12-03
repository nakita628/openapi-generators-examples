import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChangeSchema, TagSchema } from '../components'

export const startChangeSetHandler = new Hono().post(
  '/StartChangeSet',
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
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      ChangeSet: type(type(ChangeSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe('Array of <code>change</code> object.'),
      'ChangeSetName?': type('string')
        .and(/^[\w\s+=.:@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A unique token to identify the request to ensure idempotency.'),
      'ChangeSetTags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
