import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateHandler = new Hono()
  .get('/validate', sValidator('query', z.object({ url: z.url() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/validate',
    sValidator(
      'form',
      z.object({
        filename: z
          .string()
          .meta({ description: 'The file to upload and validate' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The text of an OpenAPI 3.0.x definition to validate' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
