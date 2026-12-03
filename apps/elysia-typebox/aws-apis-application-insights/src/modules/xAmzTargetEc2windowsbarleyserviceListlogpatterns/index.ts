import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListLogPatternsRequestSchema,
  ListLogPatternsResponseSchema,
  LogPatternSchema,
  LogPatternListSchema,
  LogPatternNameSchema,
  LogPatternRankSchema,
  LogPatternRegexSchema,
  LogPatternSetNameSchema,
  MaxEntitiesSchema,
  PaginationTokenSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceListlogpatternsModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceListlogpatterns = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListLogPatternsRequest: ListLogPatternsRequestSchema,
    ListLogPatternsResponse: ListLogPatternsResponseSchema,
    LogPattern: LogPatternSchema,
    LogPatternList: LogPatternListSchema,
    LogPatternName: LogPatternNameSchema,
    LogPatternRank: LogPatternRankSchema,
    LogPatternRegex: LogPatternRegexSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    MaxEntities: MaxEntitiesSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetEc2windowsbarleyserviceListlogpatternsModel.ListLogPatternsQuery,
      headers: XAmzTargetEc2windowsbarleyserviceListlogpatternsModel.ListLogPatternsHeaders,
      body: 'ListLogPatternsRequest',
      response: {
        200: 'ListLogPatternsResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Lists the log patterns in the specific log <code>LogPatternSet</code>.',
        operationId: 'ListLogPatterns',
      },
    },
  )
