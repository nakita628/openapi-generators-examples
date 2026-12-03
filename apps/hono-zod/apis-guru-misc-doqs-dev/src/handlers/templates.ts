import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BodyCreateSchema,
  FillTemplateRequestSchema,
  UpdateTemplateRequestSchema,
} from '../components'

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
  .post('/templates', sValidator('form', BodyCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id/file', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/fill',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', FillTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
