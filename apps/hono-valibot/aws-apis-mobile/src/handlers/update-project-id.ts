import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  sValidator(
    'query',
    v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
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
  sValidator(
    'json',
    v.partial(v.object({ contents: v.pipe(v.string(), v.description(' Binary file data. ')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
