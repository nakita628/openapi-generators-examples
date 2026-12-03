import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagValueSchema } from '../components'

export const createFleetHandler = new Hono().post(
  '/createFleet',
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
      FleetName: type('string')
        .and(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
        .describe('A unique name for the fleet.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The fleet name to display.'),
      'OptimizeForEndUserLocation?': type('boolean').describe(
        'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags to add to the resource. A tag is a key-value pair.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
