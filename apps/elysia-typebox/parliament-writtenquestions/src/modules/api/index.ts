import { Elysia } from 'elysia'
import {
  AttachmentViewModelSchema,
  DailyReportViewModelSchema,
  DailyReportViewModelItemSchema,
  DailyReportViewModelSearchResultSchema,
  GroupedQuestionViewModelSchema,
  HouseEnumSchema,
  LinkSchema,
  LinkedStatementsSchema,
  MemberViewModelSchema,
  ProblemDetailsSchema,
  QuestionsViewModelSchema,
  QuestionsViewModelItemSchema,
  QuestionsViewModelSearchResultSchema,
  StatementLinkTypeEnumSchema,
  StatementsViewModelSchema,
  StatementsViewModelItemSchema,
  StatementsViewModelSearchResultSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AttachmentViewModel: AttachmentViewModelSchema,
    DailyReportViewModel: DailyReportViewModelSchema,
    DailyReportViewModelItem: DailyReportViewModelItemSchema,
    DailyReportViewModelSearchResult: DailyReportViewModelSearchResultSchema,
    GroupedQuestionViewModel: GroupedQuestionViewModelSchema,
    HouseEnum: HouseEnumSchema,
    Link: LinkSchema,
    LinkedStatements: LinkedStatementsSchema,
    MemberViewModel: MemberViewModelSchema,
    ProblemDetails: ProblemDetailsSchema,
    QuestionsViewModel: QuestionsViewModelSchema,
    QuestionsViewModelItem: QuestionsViewModelItemSchema,
    QuestionsViewModelSearchResult: QuestionsViewModelSearchResultSchema,
    StatementLinkTypeEnum: StatementLinkTypeEnumSchema,
    StatementsViewModel: StatementsViewModelSchema,
    StatementsViewModelItem: StatementsViewModelItemSchema,
    StatementsViewModelSearchResult: StatementsViewModelSearchResultSchema,
  })
  .get('/api/dailyreports/dailyreports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDailyreportsDailyreportsQuery,
    response: { 200: 'DailyReportViewModelSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['DailyReports'],
      summary: 'Returns a list of daily reports',
      operationId: 'getApiDailyreportsDailyreports',
    },
  })
  .get('/api/writtenquestions/questions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiWrittenquestionsQuestionsQuery,
    response: { 200: 'QuestionsViewModelSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['WrittenQuestions'],
      summary: 'Returns a list of written questions',
      operationId: 'getApiWrittenquestionsQuestions',
    },
  })
  .get('/api/writtenquestions/questions/:date/:uin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiWrittenquestionsQuestionsByDateByUinParams,
    query: ApiModel.getApiWrittenquestionsQuestionsByDateByUinQuery,
    response: { 200: 'QuestionsViewModelItem', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['WrittenQuestions'],
      summary: 'Returns a written question',
      operationId: 'getApiWrittenquestionsQuestionsByDateByUin',
    },
  })
  .get('/api/writtenquestions/questions/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiWrittenquestionsQuestionsByDateParams,
    query: ApiModel.getApiWrittenquestionsQuestionsByDateQuery,
    response: { 200: 'QuestionsViewModelItem', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['WrittenQuestions'],
      summary: 'Returns a written question',
      operationId: 'getApiWrittenquestionsQuestionsByDate',
    },
  })
  .get('/api/writtenstatements/statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiWrittenstatementsStatementsQuery,
    response: { 200: 'StatementsViewModelSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['WrittenStatements'],
      summary: 'Returns a list of written statements',
      operationId: 'getApiWrittenstatementsStatements',
    },
  })
  .get('/api/writtenstatements/statements/:date/:uin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiWrittenstatementsStatementsByDateByUinParams,
    query: ApiModel.getApiWrittenstatementsStatementsByDateByUinQuery,
    response: { 200: 'StatementsViewModelItem', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['WrittenStatements'],
      summary: 'Returns a written statemnet',
      operationId: 'getApiWrittenstatementsStatementsByDateByUin',
    },
  })
  .get('/api/writtenstatements/statements/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiWrittenstatementsStatementsByDateParams,
    query: ApiModel.getApiWrittenstatementsStatementsByDateQuery,
    response: {
      200: 'StatementsViewModelSearchResult',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['WrittenStatements'],
      summary: 'Returns a written statement',
      operationId: 'getApiWrittenstatementsStatementsByDate',
    },
  })
