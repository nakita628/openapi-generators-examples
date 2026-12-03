import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userUploadsHandler = new Hono()
  .post(
    '/user_uploads',
    sValidator(
      'form',
      v.partial(
        v.object({ filename: v.pipe(v.file(), v.metadata({ examples: ['/path/to/file'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_uploads/:realm_id_str/:filename',
    sValidator(
      'param',
      v.object({
        realm_id_str: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filename: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
