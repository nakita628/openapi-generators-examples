import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  getActiveObjectCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getGeneTypeCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getObjectStatusCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getObjectsWithRefSeqCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getObjectsWithReferenceCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getObjectsWithXDBsCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    objectKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getProteinInteractionCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getQtlInheritanceTypeCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getRetiredObjectCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getStrainTypeCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getWithdrawnObjectCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getXdbsCountUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateYYYYMMDD: t.String(),
  }),
  getActiveObjectDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getGeneTypeDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getObjectStatusDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getObjectsWithRefSeqDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getObjectsWithReferenceDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getObjectsWithXDBsDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    objectKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getProteinInteractionDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getQtlInheritanceTypeDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getRetiredObjectDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getStrainTypeDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getWithdrawnObjectDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getXdbsDiffUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateFromYYYYMMDD: t.String(),
    dateToYYYYMMDD: t.String(),
  }),
  getTermStatsUsingGETParams: t.Object({ accId: t.String(), filterAccId: t.String() }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
