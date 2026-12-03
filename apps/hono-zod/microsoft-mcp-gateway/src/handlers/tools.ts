import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ToolDataSchema } from '../components'

export const toolsHandler = new Hono()
  .get('/tools', (c) => { throw new Error('Not implemented') })
  .post('/tools', sValidator('json', ToolDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tools/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tools/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name/status', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tools/:name/logs',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        instance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
