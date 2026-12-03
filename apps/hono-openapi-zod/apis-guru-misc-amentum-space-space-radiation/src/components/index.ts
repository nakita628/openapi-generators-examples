import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const FluxSchema = z
  .object({
    energies: z
      .object({ data: z.array(z.number()).exactOptional(), units: z.string().exactOptional() })
      .meta({
        description:
          'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
      })
      .exactOptional(),
    flux: z
      .object({ data: z.array(z.number()).exactOptional(), units: z.string().exactOptional() })
      .meta({ description: 'Corresponding omnidirectional flux values, and their units.\n' })
      .exactOptional(),
  })
  .meta({ ref: 'Flux' })

export type Flux = z.infer<typeof FluxSchema>

export const FluxAtEnergySchema = z
  .object({
    flux: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .meta({ description: 'Particle flux value and units.\n' })
      .exactOptional(),
  })
  .meta({ ref: 'FluxAtEnergy' })

export type FluxAtEnergy = z.infer<typeof FluxAtEnergySchema>

export const Coord1ParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [3216.6] }),
)
export const Coord2ParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [35426] }),
)
export const Coord3ParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [603.4] }),
)
export const CoordSystemParamsSchema = resolver(
  z.enum(['GDZ', 'GEO', 'GEI']).meta({ examples: ['GEI'] }),
)
export const CoordUnitsParamsSchema = resolver(z.enum(['KM', 'RE']).meta({ examples: ['KM'] }))
export const DateParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const DayParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [1] }),
)
export const EnergyParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [100] }),
)
export const HourParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: ['0'] }),
)
export const MinuteParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: ['0'] }),
)
export const ModelParamsSchema = resolver(
  z.enum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).meta({ examples: ['AE9'] }),
)
export const MonthParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [1] }),
)
export const PercentileParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [50] }),
)
export const SecondParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: ['0'] }),
)
export const YearParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [2017] }),
)
export const ZParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [6] }),
)
