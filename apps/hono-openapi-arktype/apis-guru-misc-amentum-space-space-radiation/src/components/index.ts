import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FluxSchema = type({
  'energies?': type({ 'data?': 'number[]', 'units?': 'string' }).describe(
    'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
  ),
  'flux?': type({ 'data?': 'number[]', 'units?': 'string' }).describe(
    'Corresponding omnidirectional flux values, and their units.\n',
  ),
}).configure({ ref: 'Flux' })

export type Flux = typeof FluxSchema.infer

export const FluxAtEnergySchema = type({
  'flux?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Particle flux value and units.\n',
  ),
}).configure({ ref: 'FluxAtEnergy' })

export type FluxAtEnergy = typeof FluxAtEnergySchema.infer

export const Coord1ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const Coord2ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const Coord3ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const CoordSystemParamsSchema = resolver(type("'GDZ' | 'GEO' | 'GEI'"))
export const CoordUnitsParamsSchema = resolver(type("'KM' | 'RE'"))
export const DateParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const DayParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const EnergyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const HourParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const MinuteParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ModelParamsSchema = resolver(
  type("'AE9' | 'AP9' | 'SPME' | 'SPMH' | 'SPMHE' | 'SPMO'"),
)
export const MonthParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PercentileParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SecondParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const YearParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ZParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
