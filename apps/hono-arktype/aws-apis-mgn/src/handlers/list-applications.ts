import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BooleanSchema, ApplicationIDsFilterSchema, WaveIDsFilterSchema } from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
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
      'filters?': type({
        'applicationIDs?': type(ApplicationIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by application ID.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter applications list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by wave ID.'),
        ),
      }).describe('Applications list filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to return when listing applications.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
