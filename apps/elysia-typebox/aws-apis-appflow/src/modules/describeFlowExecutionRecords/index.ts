import { Elysia } from 'elysia'
import {
  CatalogTypeSchema,
  DateSchema,
  DescribeFlowExecutionRecordsResponseSchema,
  ErrorInfoSchema,
  ExecutionIdSchema,
  ExecutionMessageSchema,
  ExecutionRecordSchema,
  ExecutionResultSchema,
  ExecutionStatusSchema,
  FlowExecutionListSchema,
  InternalServerExceptionSchema,
  LongSchema,
  MetadataCatalogDetailSchema,
  MetadataCatalogDetailsSchema,
  NextTokenSchema,
  RegistrationOutputSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribeFlowExecutionRecordsModel } from './model'

export const describeFlowExecutionRecords = new Elysia()
  .model({
    CatalogType: CatalogTypeSchema,
    Date: DateSchema,
    DescribeFlowExecutionRecordsResponse: DescribeFlowExecutionRecordsResponseSchema,
    ErrorInfo: ErrorInfoSchema,
    ExecutionId: ExecutionIdSchema,
    ExecutionMessage: ExecutionMessageSchema,
    ExecutionRecord: ExecutionRecordSchema,
    ExecutionResult: ExecutionResultSchema,
    ExecutionStatus: ExecutionStatusSchema,
    FlowExecutionList: FlowExecutionListSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    MetadataCatalogDetail: MetadataCatalogDetailSchema,
    MetadataCatalogDetails: MetadataCatalogDetailsSchema,
    NextToken: NextTokenSchema,
    RegistrationOutput: RegistrationOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/describe-flow-execution-records', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DescribeFlowExecutionRecordsModel.DescribeFlowExecutionRecordsQuery,
    headers: DescribeFlowExecutionRecordsModel.DescribeFlowExecutionRecordsHeaders,
    body: DescribeFlowExecutionRecordsModel.DescribeFlowExecutionRecordsBody,
    response: {
      200: 'DescribeFlowExecutionRecordsResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Fetches the execution history of the flow. ',
      operationId: 'DescribeFlowExecutionRecords',
    },
  })
