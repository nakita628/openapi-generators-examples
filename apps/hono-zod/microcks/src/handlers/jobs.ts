import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImportJobSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/jobs', sValidator('json', ImportJobSchema), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/activate', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/start', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/stop', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/count', (c) => { throw new Error('Not implemented') })
