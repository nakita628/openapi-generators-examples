import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiReportCreateResponseSchema,
  ApiReportListResponseSchema,
  ApiSLOCreateResponseSchema,
  ApiSLOListResponseSchema,
  ReportV1LabelSchema,
  ReportV1ReportDefinitionSloListSchema,
  ReportV1ReportSchema,
  SloV00AlertingSchema,
  SloV00DestinationDatasourceSchema,
  SloV00FolderSchema,
  SloV00LabelSchema,
  SloV00ObjectiveSchema,
  SloV00QuerySchema,
  SloV00ReadOnlySchema,
  SloV00SloSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Report: t.procedure.output(ApiReportListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Report: t.procedure
    .input(ReportV1ReportSchema)
    .output(ApiReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportId: t.procedure
    .input(type({ id: 'string' }))
    .output(ReportV1ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReportId: t.procedure
    .input(
      type({
        id: 'string',
        description: 'string',
        'labels?': type(ReportV1LabelSchema).array(),
        name: 'string',
        reportDefinition: ReportV1ReportDefinitionSloListSchema,
        timeSpan: 'string',
        uuid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReportId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Slo: t.procedure.output(ApiSLOListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Slo: t.procedure
    .input(SloV00SloSchema)
    .output(ApiSLOCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SloId: t.procedure
    .input(type({ id: 'string' }))
    .output(SloV00SloSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SloId: t.procedure
    .input(
      type({
        id: 'string',
        'alerting?': SloV00AlertingSchema,
        'customDashboardUid?': 'string',
        description: 'string',
        'destinationDatasource?': SloV00DestinationDatasourceSchema,
        'folder?': SloV00FolderSchema,
        'labels?': type(SloV00LabelSchema).array(),
        name: 'string',
        objectives: type(SloV00ObjectiveSchema).array(),
        query: SloV00QuerySchema,
        'readOnly?': SloV00ReadOnlySchema,
        'searchExpression?': 'string',
        uuid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SloId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
