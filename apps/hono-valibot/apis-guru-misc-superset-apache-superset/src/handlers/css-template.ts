import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CssTemplateRestApiPostSchema, CssTemplateRestApiPutSchema } from '../components'

export const cssTemplateHandler = new Hono()
  .get('/css_template/', (c) => { throw new Error('Not implemented') })
  .post('/css_template/', sValidator('json', CssTemplateRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/css_template/related/:column_name',
    sValidator('param', v.object({ column_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/css_template/:pk',
    sValidator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
