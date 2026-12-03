import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LogRestApiPostSchema } from '../components'

export const logHandler = new Hono()
  .get('/log/', (c) => { throw new Error('Not implemented') })
  .post('/log/', sValidator('json', LogRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/log/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
