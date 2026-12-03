import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnomalySchema = v.partial(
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
)

export type Anomaly = v.InferOutput<typeof AnomalySchema>

export const HeightSchema = v.partial(
  v.object({
    height: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Geoid height (m)\n'),
    ),
  }),
)

export type Height = v.InferOutput<typeof HeightSchema>

export const LatitudeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [-45] }),
)
export const LongitudeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [45] }),
)

export const getEgm2008GeoidHeightHandler = defineHandler({
  query: v.object({
    latitude: v.pipe(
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
    longitude: v.pipe(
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
  }),
  response: HeightSchema,
})

export const getEgm2008GravityAnomalyHandler = defineHandler({
  query: v.object({
    latitude: v.pipe(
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
    longitude: v.pipe(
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
  }),
  response: AnomalySchema,
})
