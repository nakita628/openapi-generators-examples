import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/designer/templates/', sValidator('json', CreateOrUpdateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/designer/templates/preview', sValidator('json', PreviewModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/designer/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/designer/templates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/designer/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/designer/templates/:id/generate',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
