import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ArnSchema } from '../components'

export const batchDeleteWorldsHandler = new Hono().post(
  '/batchDeleteWorlds',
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
      worlds: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
