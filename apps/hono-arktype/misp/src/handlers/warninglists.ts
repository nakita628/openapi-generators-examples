import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WarninglistIdSchema } from '../components'

export const warninglistsHandler = new Hono()
  .get('/warninglists', (c) => { throw new Error('Not implemented') })
  .post(
    '/warninglists',
    sValidator(
      'form',
      type({
        'value?': type('string | null').describe(
          'Search term to be used to match warninglists name, description or type.',
        ),
        'enabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    sValidator(
      'form',
      type({
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            WarninglistIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(WarninglistIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/warninglists/view/:warninglistId',
    sValidator('param', type({ warninglistId: WarninglistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/warninglists/checkValue', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .post('/warninglists/update', (c) => { throw new Error('Not implemented') })
