import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchDataSchema, DataSchema, TemplateDefinitionNewSchema } from '../components'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post('/templates', sValidator('json', TemplateDefinitionNewSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/output',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
      }),
    ),
    sValidator('json', BatchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
    ),
    sValidator('json', TemplateDefinitionNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        language: v.optional(v.picklist(['en', 'et', 'cs', 'sk', 'ru'])),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.object({}), v.metadata({ examples: [{ id: 12312, name: 'Sample Data' }] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    sValidator(
      'query',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
      }),
    ),
    sValidator('json', DataSchema),
    (c) => { throw new Error('Not implemented') },
  )
