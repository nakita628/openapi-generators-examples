import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    sValidator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    sValidator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'include_generic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_decode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/:vin/specs',
    sValidator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
        ),
      }),
    ),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
