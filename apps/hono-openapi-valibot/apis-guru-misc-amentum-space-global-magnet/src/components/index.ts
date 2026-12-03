import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AltitudeParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [10] }),
  ),
)
export const LatitudeParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [80] }),
  ),
)
export const LongitudeParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [100] }),
  ),
)
export const YearParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [2020.5] }),
  ),
)
