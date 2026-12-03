import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MappedSSLPSchema } from '../components'

export const sslpsHandler = new Hono().get(
  '/sslps/mapped/:chr/:start/:stop/:mapKey',
  describeRoute({
    operationId: 'getMappedSSLPByPositionUsingGET',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(z.array(MappedSSLPSchema)) } },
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
    z.object({
      chr: z.string(),
      start: z.coerce.bigint().pipe(z.int64()),
      stop: z.coerce.bigint().pipe(z.int64()),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
