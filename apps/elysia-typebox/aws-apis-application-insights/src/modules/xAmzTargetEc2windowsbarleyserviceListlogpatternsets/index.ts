import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListLogPatternSetsRequestSchema,
  ListLogPatternSetsResponseSchema,
  LogPatternSetListSchema,
  LogPatternSetNameSchema,
  MaxEntitiesSchema,
  PaginationTokenSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceListlogpatternsets = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListLogPatternSetsRequest: ListLogPatternSetsRequestSchema,
    ListLogPatternSetsResponse: ListLogPatternSetsResponseSchema,
    LogPatternSetList: LogPatternSetListSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    MaxEntities: MaxEntitiesSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel.ListLogPatternSetsQuery,
      headers: XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel.ListLogPatternSetsHeaders,
      body: 'ListLogPatternSetsRequest',
      response: {
        200: 'ListLogPatternSetsResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Lists the log pattern sets in the specific application.',
        operationId: 'ListLogPatternSets',
      },
    },
  )
