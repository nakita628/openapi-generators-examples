import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesExpandWildcardSchema } from '../components'

export const segmentsHandler = new Hono().get(
  '/_segments',
  sValidator(
    'query',
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: z
        .union([
          TypesExpandWildcardSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesExpandWildcardSchema),
          ),
        ])
        .default('open')
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_auto_calibration: z.stringbool().default(false).exactOptional(),
      vector_formats: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
