import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    sValidator('json', TemplateVersionUpdatableSchema),
    sValidator(
      'form',
      z.object({
        description: ResourceDescriptionSchema.exactOptional(),
        engine: EngineSchema.exactOptional(),
        required_vars: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateVersionWritableSchema),
    sValidator(
      'form',
      z.object({
        description: ResourceDescriptionSchema.exactOptional(),
        html: TemplateHtmlSchema,
        engine: EngineSchema.exactOptional(),
        required_vars: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/templates/:tmpl_id', sValidator('param', z.object({ tmpl_id: TmplIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:tmpl_id',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateUpdateSchema),
    sValidator('form', TemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id',
    sValidator('param', z.object({ tmpl_id: TmplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    sValidator('json', TemplateWritableSchema),
    sValidator(
      'form',
      z.object({
        description: ResourceDescriptionSchema.exactOptional(),
        html: TemplateHtmlSchema,
        metadata: MetadataSchema.exactOptional(),
        engine: EngineSchema.exactOptional(),
        required_vars: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
