import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const projectIdHandler = new Hono()
  .post(
    '/:projectId/classify/iterations/:publishedName/image',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    sValidator('param', z.object({ projectId: z.uuid(), publishedName: z.string() })),
    sValidator('query', z.object({ application: z.string().exactOptional() })),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
