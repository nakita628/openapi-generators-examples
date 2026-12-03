import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportIDsFilterSchema } from '../components'

export const listImportsHandler = new Hono().post(
  '/ListImports',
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
        'importIDs?': type(ImportIDsFilterSchema).and(
          type('unknown').describe('List imports request filters import IDs.'),
        ),
      }).describe('List imports request filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List imports request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List imports request next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
