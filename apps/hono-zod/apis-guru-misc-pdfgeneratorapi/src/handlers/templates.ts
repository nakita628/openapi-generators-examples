import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BatchDataSchema, DataSchema, TemplateDefinitionNewSchema } from '../components'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post('/templates', sValidator('json', TemplateDefinitionNewSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/output',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['My document'] })
          .exactOptional(),
        format: z
          .enum(['pdf', 'html', 'zip', 'xlsx'])
          .default('pdf')
          .meta({ examples: ['pdf'] })
          .exactOptional(),
        output: z
          .enum(['base64', 'url', 'I'])
          .default('base64')
          .meta({ examples: ['base64'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
      }),
    ),
    sValidator('json', TemplateDefinitionNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
        language: z.enum(['en', 'et', 'cs', 'sk', 'ru']).exactOptional(),
      }),
    ),
    sValidator('json', z.object({}).meta({ examples: [{ id: 12312, name: 'Sample Data' }] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    sValidator(
      'query',
      z.object({
        templateId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [19375] }),
        name: z
          .string()
          .meta({ examples: ['My document'] })
          .exactOptional(),
        format: z
          .enum(['pdf', 'html', 'zip', 'xlsx'])
          .default('pdf')
          .meta({ examples: ['pdf'] })
          .exactOptional(),
        output: z
          .enum(['base64', 'url', 'I'])
          .default('base64')
          .meta({ examples: ['base64'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', DataSchema),
    (c) => { throw new Error('Not implemented') },
  )
