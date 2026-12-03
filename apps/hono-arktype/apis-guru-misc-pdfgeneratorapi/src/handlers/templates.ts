import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchDataSchema, DataSchema, TemplateDefinitionNewSchema } from '../components'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post('/templates', sValidator('json', TemplateDefinitionNewSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/output',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
        'output?': "'base64' | 'url' | 'I'",
      }),
    ),
    sValidator('json', BatchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', TemplateDefinitionNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'language?': "'en' | 'et' | 'cs' | 'sk' | 'ru'",
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    sValidator(
      'query',
      type({
        templateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
        'output?': "'base64' | 'url' | 'I'",
      }),
    ),
    sValidator('json', DataSchema),
    (c) => { throw new Error('Not implemented') },
  )
