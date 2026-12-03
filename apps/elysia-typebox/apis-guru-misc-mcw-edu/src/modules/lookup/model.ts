import { t, type UnwrapSchema } from 'elysia'

export const LookupModel = {
  getEnsemblGeneMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getEnsemblProteinMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getEnsemblTranscriptMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGTEXMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenBankNucleotideMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGenBankProteinMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getHGNCMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getMGIMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getNCBIGeneMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getUniProtMappingUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getMapsUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getMapsUsingGET_1Params: t.Object({ accId: t.String() }),
} as const

export type LookupModel = { [k in keyof typeof LookupModel]: UnwrapSchema<(typeof LookupModel)[k]> }
