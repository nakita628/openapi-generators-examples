import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ToolDataSchema } from '../components'

export const toolsHandler = new Hono()
  .get('/tools', (c) => { throw new Error('Not implemented') })
  .post('/tools', sValidator('json', ToolDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tools/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tools/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name/status', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tools/:name/logs',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        instance: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
