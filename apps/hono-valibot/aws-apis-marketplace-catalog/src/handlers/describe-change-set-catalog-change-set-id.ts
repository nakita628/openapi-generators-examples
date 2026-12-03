import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const describeChangeSetCatalogChangeSetIdHandler = new Hono().get(
  '/DescribeChangeSet#catalog&changeSetId',
  sValidator(
    'query',
    v.object({
      catalog: v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      changeSetId: v.pipe(
        v.string(),
        v.regex(/^[\w\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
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
