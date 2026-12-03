import { type } from 'arktype'

export const AnomalySchema = type({
  'eta?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Eta (arcsec) - easterly component of deflection of vertical.',
  ),
  'gravity_anomaly?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Gravity anomaly (mGal)\n',
  ),
  'xi?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Xi (arcsec) - northerly component of deflection of vertical.\n',
  ),
})

export type Anomaly = typeof AnomalySchema.infer

export const HeightSchema = type({
  'height?': type({ 'units?': 'string', 'value?': 'number' }).describe('Geoid height (m)\n'),
})

export type Height = typeof HeightSchema.infer

export const LatitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const LongitudeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
