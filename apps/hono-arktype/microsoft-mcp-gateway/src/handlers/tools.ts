import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ToolDataSchema } from '../components'

export const toolsHandler = new Hono()
  .get('/tools', (c) => { throw new Error('Not implemented') })
  .post('/tools', sValidator('json', ToolDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tools/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', ToolDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tools/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/tools/:name/status', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tools/:name/logs',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'instance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
