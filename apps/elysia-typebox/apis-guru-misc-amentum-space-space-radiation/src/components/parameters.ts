import { t } from 'elysia'

export const Coord1ParamsSchema = t.Number({ example: 3216.6 })

export const Coord2ParamsSchema = t.Number({ example: 35426 })

export const Coord3ParamsSchema = t.Number({ example: 603.4 })

export const CoordSystemParamsSchema = t.UnionEnum(['GDZ', 'GEO', 'GEI'], {
  example: 'GEI',
  default: undefined,
})

export const CoordUnitsParamsSchema = t.UnionEnum(['KM', 'RE'], {
  example: 'KM',
  default: undefined,
})

export const DateParamsSchema = t.Number()

export const DayParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const EnergyParamsSchema = t.Number({ example: 100 })

export const HourParamsSchema = t.Integer({ maximum: 9007199254740991, example: '0' })

export const MinuteParamsSchema = t.Integer({ maximum: 9007199254740991, example: '0' })

export const ModelParamsSchema = t.UnionEnum(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO'], {
  example: 'AE9',
  default: undefined,
})

export const MonthParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const PercentileParamsSchema = t.Integer({ maximum: 9007199254740991, example: 50 })

export const SecondParamsSchema = t.Integer({ maximum: 9007199254740991, example: '0' })

export const YearParamsSchema = t.Integer({ maximum: 9007199254740991, example: 2017 })

export const ZParamsSchema = t.Number({ example: 6 })
