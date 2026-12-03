import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const managedDataIdentifiersHandler = new Hono().post(
  '/managed-data-identifiers/list',
  sValidator('query', type({ 'nextToken?': 'string' })),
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
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
