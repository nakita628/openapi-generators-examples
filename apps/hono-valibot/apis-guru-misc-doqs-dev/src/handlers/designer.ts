import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateOrUpdateTemplateRequestSchema,
  GeneratePDFPayloadSchema,
  PreviewModelSchema,
} from '../components'

export const designerHandler = new Hono()
  .get(
    '/designer/templates/',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/designer/templates/', sValidator('json', CreateOrUpdateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/designer/templates/preview', sValidator('json', PreviewModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/designer/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/designer/templates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/designer/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/designer/templates/:id/generate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
