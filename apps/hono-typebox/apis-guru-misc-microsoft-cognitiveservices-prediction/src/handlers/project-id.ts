import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageUrlSchema } from '../components'

export const projectIdHandler = new Hono()
  .post(
    '/:projectId/classify/iterations/:publishedName/image',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator('json', ImageUrlSchema),
    tbValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator('json', ImageUrlSchema),
    tbValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator('json', ImageUrlSchema),
    tbValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
    ),
    tbValidator('query', Type.Object({ application: Type.Optional(Type.String()) })),
    tbValidator('json', ImageUrlSchema),
    tbValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
