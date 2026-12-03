import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportScheduleRestApiPostSchema, ReportScheduleRestApiPutSchema } from '../components'

export const reportHandler = new Hono()
  .get('/report/', (c) => { throw new Error('Not implemented') })
  .post('/report/', sValidator('json', ReportScheduleRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/report/', (c) => { throw new Error('Not implemented') })
  .get('/report/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/report/related/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/:pk',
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
  .put(
    '/report/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ReportScheduleRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/report/:pk',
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
  .get(
    '/report/:pk/log/',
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
  .get(
    '/report/:pk/log/:log_id',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        log_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
