import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesExpandWildcardSchema } from '../components'

export const flushHandler = new Hono()
  .get(
    '/_flush',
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
        force: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_flush',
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
        force: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
