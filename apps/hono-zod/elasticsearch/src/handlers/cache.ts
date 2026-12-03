import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIndexNameSchema, TypesFieldSchema, TypesExpandWildcardSchema } from '../components'

export const cacheHandler = new Hono().post(
  '/_cache/clear',
  sValidator(
    'query',
    z.object({
      index: z
        .union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ])
        .exactOptional(),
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
      fielddata: z.stringbool().exactOptional(),
      fields: z
        .union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ])
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
