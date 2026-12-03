import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageFormatSchema } from '../components'

export const userImageHandler = new Hono()
  .get(
    '/UserImage',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        format: Type.Optional(ImageFormatSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserImage',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserImage',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/UserImage',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        format: Type.Optional(ImageFormatSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
