import * as z from 'zod'

export const AnomalySchema = z.object({
  eta: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Eta (arcsec) - easterly component of deflection of vertical.' })
    .exactOptional(),
  gravity_anomaly: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Gravity anomaly (mGal)\n' })
    .exactOptional(),
  xi: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Xi (arcsec) - northerly component of deflection of vertical.\n' })
    .exactOptional(),
})

export type Anomaly = z.infer<typeof AnomalySchema>

export const HeightSchema = z.object({
  height: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Geoid height (m)\n' })
    .exactOptional(),
})

export type Height = z.infer<typeof HeightSchema>

export const LatitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [-45] })
export const LongitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [45] })
