import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    sValidator(
      'query',
      v.partial(
        v.object({
          test: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scope/:job', sValidator('param', v.object({ job: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/scope/:job', sValidator('param', v.object({ job: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/scope/:job', sValidator('param', v.object({ job: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/scope/:job', sValidator('param', v.object({ job: v.string() })), (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/scope/:job', sValidator('param', v.object({ job: v.string() })), (c) => { throw new Error('Not implemented') })
