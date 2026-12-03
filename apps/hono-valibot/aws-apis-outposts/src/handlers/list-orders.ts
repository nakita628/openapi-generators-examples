import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listOrdersHandler = new Hono().get(
  '/list-orders',
  sValidator(
    'query',
    v.partial(
      v.object({
        OutpostIdentifierFilter: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The pagination token.'),
        ),
        MaxResults: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('The maximum page size.'),
        ),
      }),
    ),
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
