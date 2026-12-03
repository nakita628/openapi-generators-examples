import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const imagesHandler = new Hono()
  .get('/images', (c) => { throw new Error('Not implemented') })
  .post(
    '/images',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({
            description:
              'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
