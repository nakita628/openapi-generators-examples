import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const locksHandler = new Hono()
  .get(
    '/locks/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_children: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locks/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        allow_access_by_any_user: z
          .stringbool()
          .meta({ description: 'Allow lock to be updated by any user?' })
          .exactOptional(),
        exclusive: z.stringbool().meta({ description: 'Is lock exclusive?' }).exactOptional(),
        recursive: z
          .string()
          .meta({ description: 'Does lock apply to subfolders?' })
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Lock timeout length' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locks/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
