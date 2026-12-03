import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TmplIdSchema,
  VrsnIdSchema,
  TemplateHtmlSchema,
  EngineSchema,
  TemplateVersionWritableSchema,
  TemplateVersionUpdatableSchema,
  TemplateUpdateSchema,
  TemplateWritableSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    sValidator('json', TemplateVersionUpdatableSchema),
    sValidator(
      'form',
      type({
        'description?': ResourceDescriptionSchema,
        'engine?': EngineSchema,
        'required_vars?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    sValidator('param', type({ tmpl_id: TmplIdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions',
    sValidator('param', type({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateVersionWritableSchema),
    sValidator(
      'form',
      type({
        'description?': ResourceDescriptionSchema,
        html: TemplateHtmlSchema,
        'engine?': EngineSchema,
        'required_vars?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/templates/:tmpl_id', sValidator('param', type({ tmpl_id: TmplIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:tmpl_id',
    sValidator('param', type({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateUpdateSchema),
    sValidator('form', TemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:tmpl_id', sValidator('param', type({ tmpl_id: TmplIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/templates',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    sValidator('json', TemplateWritableSchema),
    sValidator(
      'form',
      type({
        'description?': ResourceDescriptionSchema,
        html: TemplateHtmlSchema,
        'metadata?': MetadataSchema,
        'engine?': EngineSchema,
        'required_vars?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
