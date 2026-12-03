import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const convertHandler = new Hono()
  .get('/convert', sValidator('query', z.object({ url: z.url() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/convert',
    sValidator(
      'form',
      z.object({
        filename: z
          .string()
          .meta({ description: 'The file to upload and convert' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The text of a Swagger 2.0 definition to convert' })
          .exactOptional(),
        validate: z.literal('on').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
