import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const FluxSchema = v.pipe(
  v.partial(
    v.object({
      energies: v.pipe(
        v.partial(v.object({ data: v.array(v.number()), units: v.string() })),
        v.description(
          'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
        ),
      ),
      flux: v.pipe(
        v.partial(v.object({ data: v.array(v.number()), units: v.string() })),
        v.description('Corresponding omnidirectional flux values, and their units.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'Flux' }),
)

export type Flux = v.InferOutput<typeof FluxSchema>

export const FluxAtEnergySchema = v.pipe(
  v.partial(
    v.object({
      flux: v.pipe(
        v.partial(v.object({ units: v.string(), value: v.number() })),
        v.description('Particle flux value and units.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'FluxAtEnergy' }),
)

export type FluxAtEnergy = v.InferOutput<typeof FluxAtEnergySchema>

export const Coord1ParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [3216.6] }),
  ),
)
export const Coord2ParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [35426] }),
  ),
)
export const Coord3ParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [603.4] }),
  ),
)
export const CoordSystemParamsSchema = resolver(
  v.pipe(v.picklist(['GDZ', 'GEO', 'GEI']), v.metadata({ examples: ['GEI'] })),
)
export const CoordUnitsParamsSchema = resolver(
  v.pipe(v.picklist(['KM', 'RE']), v.metadata({ examples: ['KM'] })),
)
export const DateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const DayParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const EnergyParamsSchema = resolver(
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
export const HourParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: ['0'] }),
  ),
)
export const MinuteParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: ['0'] }),
  ),
)
export const ModelParamsSchema = resolver(
  v.pipe(
    v.picklist(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']),
    v.metadata({ examples: ['AE9'] }),
  ),
)
export const MonthParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const PercentileParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [50] }),
  ),
)
export const SecondParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: ['0'] }),
  ),
)
export const YearParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [2017] }),
  ),
)
export const ZParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [6] }),
  ),
)
