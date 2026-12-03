import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListExportsRequestFiltersExportIDsSchema } from '../components'

export const listExportsHandler = new Hono().post(
  '/ListExports',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              exportIDs: v.intersect([
                ListExportsRequestFiltersExportIDsSchema,
                v.pipe(v.any(), v.description('List exports request filters export ids.')),
              ]),
            }),
          ),
          v.description('List exports request filters.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('List export request max results.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('List export request next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
