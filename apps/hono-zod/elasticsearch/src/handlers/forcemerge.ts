import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesExpandWildcardSchema } from '../components'

export const forcemergeHandler = new Hono().post(
  '/_forcemerge',
  sValidator(
    'query',
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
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
      flush: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      max_num_segments: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      only_expunge_deletes: z.stringbool().default(false).exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
