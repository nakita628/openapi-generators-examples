import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  sValidator('query', type({ 'PageSize?': 'string', 'NextToken?': 'string' })),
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
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
      'PageSize?': type('number.integer').describe(
        "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
      ),
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
