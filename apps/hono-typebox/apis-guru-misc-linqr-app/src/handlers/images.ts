import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const imagesHandler = new Hono()
  .get('/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/images',
    tbValidator(
      'form',
      Type.Object({
        image: Type.String({
          description:
            'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/images/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
