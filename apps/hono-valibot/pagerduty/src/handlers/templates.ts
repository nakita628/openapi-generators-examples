import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EditableTemplateSchema, StatusUpdateTemplateInputSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string()),
        template_type: v.optional(v.string(), 'status_update'),
        sort_by: v.optional(
          v.picklist([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ]),
          'created_at:asc',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates', sValidator('json', v.object({ template: EditableTemplateSchema })), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/render',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.union([StatusUpdateTemplateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/fields',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
