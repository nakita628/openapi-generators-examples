import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EcSchema } from '../components'

export const ecHandler = new Hono().get(
  '/ec',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(EcSchema) },
          'application/x-yaml': { schema: resolver(EcSchema) },
          'application/xml': { schema: resolver(EcSchema) },
        },
        description: 'The password analysis, including the calculated entropy.',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**\n' },
    },
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
  }),
  validator(
    'query',
    type({
      password: 'string',
      'outputFormat?': 'string',
      'penalty?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reqId?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
