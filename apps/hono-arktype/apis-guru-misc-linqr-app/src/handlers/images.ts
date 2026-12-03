import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imagesHandler = new Hono()
  .get('/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/images',
    sValidator(
      'form',
      type({
        image: type('File').describe(
          'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/images/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
