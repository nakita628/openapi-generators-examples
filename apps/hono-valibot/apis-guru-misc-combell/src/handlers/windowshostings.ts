import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    sValidator(
      'query',
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/windowshostings/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The Windows hosting domain name.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
