import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    sValidator('param', v.object({ type: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.string(),
          links: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
