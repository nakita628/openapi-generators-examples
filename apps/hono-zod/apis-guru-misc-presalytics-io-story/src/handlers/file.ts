import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FileUploadSchema } from '../components'

export const fileHandler = new Hono()
  .post(
    '/file',
    sValidator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    sValidator(
      'form',
      z
        .object({
          file: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .exactOptional(),
        })
        .meta({ description: 'A pptx or xlsx object from which to start creation of a story' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file/json',
    sValidator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    sValidator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
