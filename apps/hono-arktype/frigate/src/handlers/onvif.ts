import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  sValidator(
    'query',
    type({
      'host?': 'string',
      'port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': 'string',
      'password?': 'string',
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auth_type?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
