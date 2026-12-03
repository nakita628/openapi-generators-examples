import { Elysia } from 'elysia'
import {
  ExportArnSchema,
  ExportNextTokenSchema,
  ExportStatusSchema,
  ExportSummariesSchema,
  ExportSummarySchema,
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  ListExportsInputSchema,
  ListExportsMaxLimitSchema,
  ListExportsOutputSchema,
  TableArnSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListexportsModel } from './model'

export const xAmzTargetDynamodb20120810Listexports = new Elysia()
  .model({
    ExportArn: ExportArnSchema,
    ExportNextToken: ExportNextTokenSchema,
    ExportStatus: ExportStatusSchema,
    ExportSummaries: ExportSummariesSchema,
    ExportSummary: ExportSummarySchema,
    InternalServerError: InternalServerErrorSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListExportsInput: ListExportsInputSchema,
    ListExportsMaxLimit: ListExportsMaxLimitSchema,
    ListExportsOutput: ListExportsOutputSchema,
    TableArn: TableArnSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListExports', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDynamodb20120810ListexportsModel.ListExportsQuery,
    headers: XAmzTargetDynamodb20120810ListexportsModel.ListExportsHeaders,
    body: 'ListExportsInput',
    response: {
      200: 'ListExportsOutput',
      480: 'LimitExceededException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Lists completed exports within the past 90 days.',
      operationId: 'ListExports',
    },
  })
