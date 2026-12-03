import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bytesHandler = new Hono().get(
  '/bytes/:n',
  describeRoute({
    responses: { '200': { description: 'Bytes.' } },
    summary: 'Returns n random bytes generated with given seed',
    tags: ['Dynamic data'],
  }),
  validator(
    'param',
    v.object({
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
