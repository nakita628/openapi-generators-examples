import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    sValidator(
      'query',
      z.object({
        test: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scope/:job', sValidator('param', z.object({ job: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/scope/:job', sValidator('param', z.object({ job: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/scope/:job', sValidator('param', z.object({ job: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/scope/:job', sValidator('param', z.object({ job: z.string() })), (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/scope/:job', sValidator('param', z.object({ job: z.string() })), (c) => { throw new Error('Not implemented') })
