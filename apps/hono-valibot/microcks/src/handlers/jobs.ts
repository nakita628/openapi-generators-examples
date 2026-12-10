import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImportJobSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/jobs', sValidator('json', ImportJobSchema), (c) => { throw new Error('Not implemented') })
  .get('/jobs/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/jobs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ImportJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/jobs/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/activate', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/start', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/jobs/:id/stop', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/jobs/count', (c) => { throw new Error('Not implemented') })
