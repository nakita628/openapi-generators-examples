import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AnomalySchema = v.pipe(
  v.partial(
    v.object({
      eta: v.pipe(
        v.partial(v.object({ units: v.string(), value: v.number() })),
        v.description('Eta (arcsec) - easterly component of deflection of vertical.'),
      ),
      gravity_anomaly: v.pipe(
        v.partial(v.object({ units: v.string(), value: v.number() })),
        v.description('Gravity anomaly (mGal)\n'),
      ),
      xi: v.pipe(
        v.partial(v.object({ units: v.string(), value: v.number() })),
        v.description('Xi (arcsec) - northerly component of deflection of vertical.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'Anomaly' }),
)

export type Anomaly = v.InferOutput<typeof AnomalySchema>

export const HeightSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.partial(v.object({ units: v.string(), value: v.number() })),
        v.description('Geoid height (m)\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'Height' }),
)

export type Height = v.InferOutput<typeof HeightSchema>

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
    v.metadata({ examples: [-45] }),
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
    v.metadata({ examples: [45] }),
  ),
)
