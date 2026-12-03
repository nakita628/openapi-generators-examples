import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SavedQueryRestApiPostSchema, SavedQueryRestApiPutSchema } from '../components'

export const savedQueryHandler = new Hono()
  .get('/saved_query/', (c) => { throw new Error('Not implemented') })
  .post('/saved_query/', sValidator('json', SavedQueryRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/saved_query/', (c) => { throw new Error('Not implemented') })
  .get('/saved_query/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/saved_query/distinct/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/saved_query/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_query/import/',
    sValidator(
      'form',
      z.object({
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing saved queries?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({ description: 'JSON map of passwords for each file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', SavedQueryRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
