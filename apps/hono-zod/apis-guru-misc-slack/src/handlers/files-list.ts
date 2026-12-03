import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesListHandler = new Hono().get(
  '/files.list',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      user: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      ts_from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      ts_to: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      types: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      show_files_hidden_by_limit: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
