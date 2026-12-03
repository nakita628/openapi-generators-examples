import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objectKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsTermAccIdFilterAccId: t.procedure
    .input(type({ accId: 'string', filterAccId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
