import { t, type UnwrapSchema } from 'elysia'

export const GenesModel = {
  getGenesByAffyIdUsingGETParams: t.Object({
    affyId: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenesByAliasSymbolUsingGETParams: t.Object({
    aliasSymbol: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGeneAllelesUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAllAnnotatedGenesUsingGETParams: t.Object({ accId: t.String() }),
  getGenesAnnotatedUsingGETParams: t.Object({
    accId: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenesByKeywordUsingGETParams: t.Object({
    keyword: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGeneByMapKeyUsingGETParams: t.Object({
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getMappedGenesByPositionUsingGETParams: t.Object({
    chr: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGeneOrthologsUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenesInRegionUsingGETParams: t.Object({
    chr: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenesBySpeciesUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenesByPositionUsingGETParams: t.Object({
    symbol: t.String(),
    speciesTypeKey: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGeneByRgdIdUsingGETParams: t.Object({
    symbol: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGeneBySymbolUsingGETParams: t.Object({
    symbol: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type GenesModel = { [k in keyof typeof GenesModel]: UnwrapSchema<(typeof GenesModel)[k]> }
