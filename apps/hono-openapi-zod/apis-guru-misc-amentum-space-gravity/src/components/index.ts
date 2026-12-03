import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AnomalySchema = z
  .object({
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
  .meta({ ref: 'Anomaly' })

export type Anomaly = z.infer<typeof AnomalySchema>

export const HeightSchema = z
  .object({
    height: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .meta({ description: 'Geoid height (m)\n' })
      .exactOptional(),
  })
  .meta({ ref: 'Height' })

export type Height = z.infer<typeof HeightSchema>

export const LatitudeParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [-45] }),
)
export const LongitudeParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [45] }),
)
