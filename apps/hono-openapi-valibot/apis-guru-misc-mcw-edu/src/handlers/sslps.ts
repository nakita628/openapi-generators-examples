import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MappedSSLPSchema } from '../components'

export const sslpsHandler = new Hono().get(
  '/sslps/mapped/:chr/:start/:stop/:mapKey',
  describeRoute({
    operationId: 'getMappedSSLPByPositionUsingGET',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(v.array(MappedSSLPSchema)) } },
        description: 'OK',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Returns a list SSLP for given position and assembly map',
    tags: ['SSLP'],
  }),
  validator(
    'param',
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
