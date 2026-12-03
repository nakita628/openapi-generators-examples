import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageFormatSchema } from '../components'

export const userImageHandler = new Hono()
  .get(
    '/UserImage',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserImage',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserImage',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/UserImage',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
