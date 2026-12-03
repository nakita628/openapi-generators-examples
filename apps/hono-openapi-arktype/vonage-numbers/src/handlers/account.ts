import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AccountUnauthorizedSchema, CountrySchema, InboundNumbersSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account/numbers',
  describeRoute({
    description: 'Retrieve all the inbound numbers associated with your Vonage account.',
    operationId: 'getOwnedNumbers',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(InboundNumbersSchema) },
          'text/xml': { schema: resolver(InboundNumbersSchema) },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(AccountUnauthorizedSchema) },
          'text/xml': { schema: resolver(AccountUnauthorizedSchema) },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'List the numbers you own',
  }),
  validator(
    'query',
    type({
      'application_id?': 'string',
      'has_application?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'country?': CountrySchema,
      'pattern?': 'string',
      'search_pattern?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
