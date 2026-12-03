import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChartAxesSchema,
  ChartAxisDataTypesSchema,
  ChartChartDataDTOSchema,
  ChartChartDataSchema,
  ChartChartsDetailsSchema,
  ChartChartsSchema,
  ChartColumnCollectionsSchema,
  ChartColumnsSchema,
  ChartDataPointsSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowCollectionsSchema,
  ChartRowNameFormatTypesSchema,
  ChartRowsSchema,
  ChildObjectsSchema,
  OoxmlDTOSchema,
} from '../components'

const t = initTRPC.create()

export const ChartsRouter = t.router({
  getChartsAxesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartAxesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypes: t.procedure.output(type(ChartAxisDataTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsAxisDataTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChartAxisDataTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ChartAxisDataTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartDataId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartChartDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartUpdateId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ChartChartDataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsChartUpdateId: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('The Chart Id'),
        'categoryNames?': 'string[] | null',
        'chartId?': 'string.uuid',
        'dataPoints?': 'number[][] | null',
        'seriesNames?': 'string[] | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnCollectionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartColumnCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDataPointsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartDataPointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartChartsDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotType: t.procedure.output(type(ChartPlotTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsPlotTypeTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChartPlotTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotTypeId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ChartPlotTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCol: t.procedure.output(type(ChartRowColSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsRowColTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChartRowColSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowColId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ChartRowColSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCollectionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartRowCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypes: t.procedure
    .output(type(ChartRowNameFormatTypesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChartRowNameFormatTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ChartRowNameFormatTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ChartRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(ChartChartsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
