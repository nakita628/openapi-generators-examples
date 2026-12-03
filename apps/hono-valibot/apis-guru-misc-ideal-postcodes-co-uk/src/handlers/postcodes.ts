import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyParamSchema, FilterParamSchema, PafPostcodeSchema } from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  sValidator('param', v.object({ postcode: PafPostcodeSchema })),
  sValidator(
    'query',
    v.object({
      api_key: v.optional(ApiKeyParamSchema),
      filter: v.optional(FilterParamSchema),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '0',
        ),
        v.description(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
