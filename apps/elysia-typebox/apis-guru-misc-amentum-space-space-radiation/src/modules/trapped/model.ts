import { t, type UnwrapSchema } from 'elysia'

export const TrappedModel = {
  appApiEndpointsTrappedRadiationCalculateFluxMeanQuery: t.Object({
    model: t.UnionEnum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO'], {
      example: 'AE9',
      default: undefined,
    }),
    coord_sys: t.UnionEnum(['GDZ', 'GEO', 'GEI'], { example: 'GEI', default: undefined }),
    coord_units: t.UnionEnum(['KM', 'RE'], { example: 'KM', default: undefined }),
    coord1: t.Number({ example: 3216.6 }),
    coord2: t.Number({ example: 35426 }),
    coord3: t.Number({ example: 603.4 }),
    year: t.Integer({ maximum: 9007199254740991, example: 2017 }),
    month: t.Integer({ maximum: 9007199254740991, example: 1 }),
    day: t.Integer({ maximum: 9007199254740991, example: 1 }),
    hour: t.Integer({ maximum: 9007199254740991, example: '0' }),
    minute: t.Integer({ maximum: 9007199254740991, example: '0' }),
    second: t.Integer({ maximum: 9007199254740991, example: '0' }),
  }),
  appApiEndpointsTrappedRadiationCalculateFluxPercentileQuery: t.Object({
    model: t.UnionEnum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO'], {
      example: 'AE9',
      default: undefined,
    }),
    coord_sys: t.UnionEnum(['GDZ', 'GEO', 'GEI'], { example: 'GEI', default: undefined }),
    coord_units: t.UnionEnum(['KM', 'RE'], { example: 'KM', default: undefined }),
    coord1: t.Number({ example: 3216.6 }),
    coord2: t.Number({ example: 35426 }),
    coord3: t.Number({ example: 603.4 }),
    year: t.Integer({ maximum: 9007199254740991, example: 2017 }),
    month: t.Integer({ maximum: 9007199254740991, example: 1 }),
    day: t.Integer({ maximum: 9007199254740991, example: 1 }),
    hour: t.Integer({ maximum: 9007199254740991, example: '0' }),
    minute: t.Integer({ maximum: 9007199254740991, example: '0' }),
    second: t.Integer({ maximum: 9007199254740991, example: '0' }),
    percentile: t.Integer({ maximum: 9007199254740991, example: 50 }),
  }),
} as const

export type TrappedModel = {
  [k in keyof typeof TrappedModel]: UnwrapSchema<(typeof TrappedModel)[k]>
}
