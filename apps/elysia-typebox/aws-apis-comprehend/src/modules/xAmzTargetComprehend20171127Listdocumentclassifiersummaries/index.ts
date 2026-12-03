import { Elysia } from 'elysia'
import {
  ComprehendArnNameSchema,
  DocumentClassifierSummariesListSchema,
  DocumentClassifierSummarySchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDocumentClassifierSummariesRequestSchema,
  ListDocumentClassifierSummariesResponseSchema,
  MaxResultsIntegerSchema,
  ModelStatusSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  VersionNameSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListdocumentclassifiersummariesModel } from './model'

export const xAmzTargetComprehend20171127Listdocumentclassifiersummaries = new Elysia()
  .model({
    ComprehendArnName: ComprehendArnNameSchema,
    DocumentClassifierSummariesList: DocumentClassifierSummariesListSchema,
    DocumentClassifierSummary: DocumentClassifierSummarySchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDocumentClassifierSummariesRequest: ListDocumentClassifierSummariesRequestSchema,
    ListDocumentClassifierSummariesResponse: ListDocumentClassifierSummariesResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    ModelStatus: ModelStatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    VersionName: VersionNameSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.ListDocumentClassifierSummaries',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComprehend20171127ListdocumentclassifiersummariesModel.ListDocumentClassifierSummariesQuery,
      headers:
        XAmzTargetComprehend20171127ListdocumentclassifiersummariesModel.ListDocumentClassifierSummariesHeaders,
      body: 'ListDocumentClassifierSummariesRequest',
      response: {
        200: 'ListDocumentClassifierSummariesResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Gets a list of summaries of the document classifiers that you have created',
        operationId: 'ListDocumentClassifierSummaries',
      },
    },
  )
