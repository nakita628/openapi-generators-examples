import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const LimitParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(50),
    )
    .default(20),
)
