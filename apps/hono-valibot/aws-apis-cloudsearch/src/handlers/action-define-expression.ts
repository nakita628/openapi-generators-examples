import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StandardNameSchema, ExpressionValueSchema } from '../components'

export const actionDefineExpressionHandler = new Hono()
  .get(
    '/#Action=DefineExpression',
    sValidator(
      'query',
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        Expression: v.pipe(
          v.object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema }),
          v.description(
            'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
          ),
        ),
        Action: v.literal('DefineExpression'),
        Version: v.literal('2013-01-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DefineExpression',
    sValidator(
      'query',
      v.object({ Action: v.literal('DefineExpression'), Version: v.literal('2013-01-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
