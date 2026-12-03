import { t, type UnwrapSchema } from 'elysia'

export const PhenotypeModel = {
  getChartInfoUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    termString: t.String(),
  }),
  getChartInfoUsingGET_1Params: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    termString: t.String(),
  }),
} as const

export type PhenotypeModel = {
  [k in keyof typeof PhenotypeModel]: UnwrapSchema<(typeof PhenotypeModel)[k]>
}
