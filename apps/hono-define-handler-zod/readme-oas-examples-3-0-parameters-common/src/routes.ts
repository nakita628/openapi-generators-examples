import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LimitParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(50),
  )
  .default(20)

export const getAnythingIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-extra-id': z.string().exactOptional() }),
})

export const postAnythingIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
  }),
  header: z.object({ 'x-extra-id': z.string().exactOptional() }),
})

export const getAnythingIdActionHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    action: z.enum(['lists', 'statistics']),
  }),
})

export const getAnythingIdActionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    action: z.enum(['lists', 'statistics']),
  }),
})

export const getAnythingIdOverrideHandler = defineHandler({ param: z.object({ id: z.string() }) })
