import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema, PafPostcodeSchema } from '../components'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  sValidator('param', z.object({ postcode: PafPostcodeSchema })),
  sValidator(
    'query',
    z.object({
      api_key: ApiKeyParamSchema.exactOptional(),
      filter: FilterParamSchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .meta({
          description:
            '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
          examples: [0],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
