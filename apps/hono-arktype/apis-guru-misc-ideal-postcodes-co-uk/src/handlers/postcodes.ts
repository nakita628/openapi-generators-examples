import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyParamSchema, FilterParamSchema, PafPostcodeSchema } from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  sValidator('param', type({ postcode: PafPostcodeSchema })),
  sValidator(
    'query',
    type({
      'api_key?': ApiKeyParamSchema,
      'filter?': FilterParamSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
        .describe(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
