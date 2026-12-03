import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const imagesHandler = new Hono()
  .get('/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/images',
    sValidator(
      'form',
      v.object({
        image: v.pipe(
          v.file(),
          v.description(
            'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/images/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
