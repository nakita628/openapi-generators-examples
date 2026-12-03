import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const projectIdHandler = new Hono()
  .post(
    '/:projectId/classify/iterations/:publishedName/image',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    sValidator('param', type({ projectId: 'string.uuid', publishedName: 'string' })),
    sValidator('query', type({ 'application?': 'string' })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
