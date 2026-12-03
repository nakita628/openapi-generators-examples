import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const importHandler = new Hono()
  .get('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/subscribers',
    sValidator(
      'form',
      z.object({
        params: z
          .string()
          .meta({
            description:
              'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
            examples: [
              '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
            ],
          })
          .exactOptional(),
        file: z.file().meta({ description: 'File for upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .get('/import/subscribers/logs', (c) => { throw new Error('Not implemented') })
