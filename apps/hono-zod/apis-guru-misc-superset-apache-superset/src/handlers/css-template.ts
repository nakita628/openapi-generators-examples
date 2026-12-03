import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CssTemplateRestApiPostSchema, CssTemplateRestApiPutSchema } from '../components'

export const cssTemplateHandler = new Hono()
  .get('/css_template/', (c) => { throw new Error('Not implemented') })
  .post('/css_template/', sValidator('json', CssTemplateRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/css_template/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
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
    '/css_template/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/:pk',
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
