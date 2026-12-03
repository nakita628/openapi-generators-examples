import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EditableTemplateSchema, StatusUpdateTemplateInputSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        template_type: z.string().default('status_update').exactOptional(),
        sort_by: z
          .enum([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ])
          .default('created_at:asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates', sValidator('json', z.object({ template: EditableTemplateSchema })), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/render',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.xor([StatusUpdateTemplateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/fields',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
