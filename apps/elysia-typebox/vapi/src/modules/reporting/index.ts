import { Elysia } from 'elysia'
import {
  BarInsightSchema,
  BarInsightMetadataSchema,
  BoardSchema,
  BoardInsightItemSchema,
  BoardItemPositionSchema,
  BoardItemSizeSchema,
  BoardLayoutSchema,
  BoardMetricWidgetItemSchema,
  BoardPaginatedResponseSchema,
  CreateBarInsightFromCallTableDTOSchema,
  CreateBoardDTOSchema,
  CreateLineInsightFromCallTableDTOSchema,
  CreatePieInsightFromCallTableDTOSchema,
  CreateTextInsightFromCallTableDTOSchema,
  EventsTableBooleanConditionSchema,
  EventsTableNumberConditionSchema,
  EventsTableStringConditionSchema,
  FilterDateTypeColumnOnCallTableSchema,
  FilterNumberArrayTypeColumnOnCallTableSchema,
  FilterNumberTypeColumnOnCallTableSchema,
  FilterStringArrayTypeColumnOnCallTableSchema,
  FilterStringTypeColumnOnCallTableSchema,
  FilterStructuredOutputColumnOnCallTableSchema,
  InsightSchema,
  InsightFormulaSchema,
  InsightPaginatedResponseSchema,
  InsightRunDTOSchema,
  InsightRunFormatPlanSchema,
  InsightRunResponseSchema,
  InsightTimeRangeSchema,
  InsightTimeRangeWithStepSchema,
  JSONQueryOnCallTableWithNumberTypeColumnSchema,
  JSONQueryOnCallTableWithStringTypeColumnSchema,
  JSONQueryOnCallTableWithStructuredOutputColumnSchema,
  JSONQueryOnEventsTableSchema,
  LineInsightSchema,
  LineInsightMetadataSchema,
  PaginationMetaSchema,
  PieInsightSchema,
  TextInsightSchema,
  UpdateBarInsightFromCallTableDTOSchema,
  UpdateBoardDTOSchema,
  UpdateLineInsightFromCallTableDTOSchema,
  UpdatePieInsightFromCallTableDTOSchema,
  UpdateTextInsightFromCallTableDTOSchema,
} from '../../components/schemas'
import { ReportingModel } from './model'

export const reporting = new Elysia()
  .model({
    BarInsight: BarInsightSchema,
    BarInsightMetadata: BarInsightMetadataSchema,
    Board: BoardSchema,
    BoardInsightItem: BoardInsightItemSchema,
    BoardItemPosition: BoardItemPositionSchema,
    BoardItemSize: BoardItemSizeSchema,
    BoardLayout: BoardLayoutSchema,
    BoardMetricWidgetItem: BoardMetricWidgetItemSchema,
    BoardPaginatedResponse: BoardPaginatedResponseSchema,
    CreateBarInsightFromCallTableDTO: CreateBarInsightFromCallTableDTOSchema,
    CreateBoardDTO: CreateBoardDTOSchema,
    CreateLineInsightFromCallTableDTO: CreateLineInsightFromCallTableDTOSchema,
    CreatePieInsightFromCallTableDTO: CreatePieInsightFromCallTableDTOSchema,
    CreateTextInsightFromCallTableDTO: CreateTextInsightFromCallTableDTOSchema,
    EventsTableBooleanCondition: EventsTableBooleanConditionSchema,
    EventsTableNumberCondition: EventsTableNumberConditionSchema,
    EventsTableStringCondition: EventsTableStringConditionSchema,
    FilterDateTypeColumnOnCallTable: FilterDateTypeColumnOnCallTableSchema,
    FilterNumberArrayTypeColumnOnCallTable: FilterNumberArrayTypeColumnOnCallTableSchema,
    FilterNumberTypeColumnOnCallTable: FilterNumberTypeColumnOnCallTableSchema,
    FilterStringArrayTypeColumnOnCallTable: FilterStringArrayTypeColumnOnCallTableSchema,
    FilterStringTypeColumnOnCallTable: FilterStringTypeColumnOnCallTableSchema,
    FilterStructuredOutputColumnOnCallTable: FilterStructuredOutputColumnOnCallTableSchema,
    Insight: InsightSchema,
    InsightFormula: InsightFormulaSchema,
    InsightPaginatedResponse: InsightPaginatedResponseSchema,
    InsightRunDTO: InsightRunDTOSchema,
    InsightRunFormatPlan: InsightRunFormatPlanSchema,
    InsightRunResponse: InsightRunResponseSchema,
    InsightTimeRange: InsightTimeRangeSchema,
    InsightTimeRangeWithStep: InsightTimeRangeWithStepSchema,
    JSONQueryOnCallTableWithNumberTypeColumn: JSONQueryOnCallTableWithNumberTypeColumnSchema,
    JSONQueryOnCallTableWithStringTypeColumn: JSONQueryOnCallTableWithStringTypeColumnSchema,
    JSONQueryOnCallTableWithStructuredOutputColumn:
      JSONQueryOnCallTableWithStructuredOutputColumnSchema,
    JSONQueryOnEventsTable: JSONQueryOnEventsTableSchema,
    LineInsight: LineInsightSchema,
    LineInsightMetadata: LineInsightMetadataSchema,
    PaginationMeta: PaginationMetaSchema,
    PieInsight: PieInsightSchema,
    TextInsight: TextInsightSchema,
    UpdateBarInsightFromCallTableDTO: UpdateBarInsightFromCallTableDTOSchema,
    UpdateBoardDTO: UpdateBoardDTOSchema,
    UpdateLineInsightFromCallTableDTO: UpdateLineInsightFromCallTableDTOSchema,
    UpdatePieInsightFromCallTableDTO: UpdatePieInsightFromCallTableDTOSchema,
    UpdateTextInsightFromCallTableDTO: UpdateTextInsightFromCallTableDTOSchema,
  })
  .get('/reporting/insight', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.InsightController_findAllQuery,
    response: { 200: 'InsightPaginatedResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Get Insights',
      operationId: 'InsightController_findAll',
      security: [{ bearer: [] }],
    },
  })
  .post('/reporting/insight', ({ body }) => { throw new Error('Not implemented') }, {
    body: ReportingModel.InsightController_createBody,
    response: { 201: ReportingModel.InsightController_createResponse201 },
    detail: {
      tags: ['Insight'],
      summary: 'Create Insight',
      operationId: 'InsightController_create',
      security: [{ bearer: [] }],
    },
  })
  .get('/reporting/insight/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.InsightController_findOneParams,
    response: { 200: ReportingModel.InsightController_findOneResponse200 },
    detail: {
      tags: ['Insight'],
      summary: 'Get Insight',
      operationId: 'InsightController_findOne',
      security: [{ bearer: [] }],
    },
  })
  .delete('/reporting/insight/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.InsightController_removeParams,
    response: { 200: ReportingModel.InsightController_removeResponse200 },
    detail: {
      tags: ['Insight'],
      summary: 'Delete Insight',
      operationId: 'InsightController_remove',
      security: [{ bearer: [] }],
    },
  })
  .patch('/reporting/insight/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.InsightController_updateParams,
    body: ReportingModel.InsightController_updateBody,
    response: { 200: ReportingModel.InsightController_updateResponse200 },
    detail: {
      tags: ['Insight'],
      summary: 'Update Insight',
      operationId: 'InsightController_update',
      security: [{ bearer: [] }],
    },
  })
  .post('/reporting/insight/:id/run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.InsightController_runParams,
    body: 'InsightRunDTO',
    response: { 200: 'InsightRunResponse', 201: 'InsightRunResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Run Insight',
      operationId: 'InsightController_run',
      security: [{ bearer: [] }],
    },
  })
  .post('/reporting/insight/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: ReportingModel.InsightController_previewBody,
    response: { 200: 'InsightRunResponse', 201: 'InsightRunResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Preview Insight',
      operationId: 'InsightController_preview',
      security: [{ bearer: [] }],
    },
  })
  .get('/reporting/board', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.BoardController_findAllQuery,
    response: { 200: 'BoardPaginatedResponse' },
    detail: {
      tags: ['Board'],
      summary: 'Get Boards',
      operationId: 'BoardController_findAll',
      security: [{ bearer: [] }],
    },
  })
  .post('/reporting/board', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBoardDTO',
    response: { 201: 'Board' },
    detail: {
      tags: ['Board'],
      summary: 'Create Board',
      operationId: 'BoardController_create',
      security: [{ bearer: [] }],
    },
  })
  .get('/reporting/board/default/metrics-overview', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Board' },
    detail: {
      tags: ['Board'],
      summary: 'Get Default Metrics Overview Board',
      operationId: 'BoardController_metricsOverviewEnsure',
      security: [{ bearer: [] }],
    },
  })
  .get('/reporting/board/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.BoardController_findOneParams,
    response: { 200: 'Board' },
    detail: {
      tags: ['Board'],
      summary: 'Get Board',
      operationId: 'BoardController_findOne',
      security: [{ bearer: [] }],
    },
  })
  .delete('/reporting/board/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.BoardController_removeParams,
    response: { 200: 'Board' },
    detail: {
      tags: ['Board'],
      summary: 'Delete Board',
      operationId: 'BoardController_remove',
      security: [{ bearer: [] }],
    },
  })
  .patch('/reporting/board/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReportingModel.BoardController_updateParams,
    body: 'UpdateBoardDTO',
    response: { 200: 'Board' },
    detail: {
      tags: ['Board'],
      summary: 'Update Board',
      operationId: 'BoardController_update',
      security: [{ bearer: [] }],
    },
  })
