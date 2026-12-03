import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateTemplateRequestSchema, UpdateTemplateOptionsSchema } from '../components'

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
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates', sValidator('json', CreateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/templates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateTemplateOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates/:id/publish', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/templates/:id/duplicate', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
