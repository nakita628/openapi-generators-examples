import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  sValidator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id2: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  sValidator('query', v.partial(v.object({ queryParam: v.string(), queryParam2: v.string() }))),
  sValidator(
    'header',
    v.partial(v.object({ 'x-header-value': v.string(), 'x-header-data': v.string() })),
  ),
  sValidator(
    'cookie',
    v.partial(
      v.object({
        cookieString: v.string(),
        cookieInt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  sValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
