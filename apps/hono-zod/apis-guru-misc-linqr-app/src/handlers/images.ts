import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imagesHandler = new Hono()
  .get('/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/images',
    sValidator(
      'form',
      z.object({
        image: z
          .file()
          .meta({
            description:
              'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/images/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
