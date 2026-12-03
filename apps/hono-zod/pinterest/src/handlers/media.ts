import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MediaUploadCreateRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/media', sValidator('json', MediaUploadCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/media/:media_id',
    sValidator('param', z.object({ media_id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
