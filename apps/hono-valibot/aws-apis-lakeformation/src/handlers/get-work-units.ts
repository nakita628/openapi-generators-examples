import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  sValidator('query', v.partial(v.object({ PageSize: v.string(), NextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      NextToken: v.optional(
        v.pipe(v.string(), v.description('A continuation token, if this is a continuation call.')),
      ),
      PageSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
          ),
        ),
      ),
      QueryId: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description('The ID of the plan query operation.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
