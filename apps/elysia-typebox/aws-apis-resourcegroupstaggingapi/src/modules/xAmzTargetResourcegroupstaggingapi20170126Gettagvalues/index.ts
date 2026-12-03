import { Elysia } from 'elysia'
import {
  GetTagValuesInputSchema,
  GetTagValuesOutputSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  PaginationTokenSchema,
  PaginationTokenExpiredExceptionSchema,
  TagKeySchema,
  TagValueSchema,
  TagValuesOutputListSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126GettagvaluesModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Gettagvalues = new Elysia()
  .model({
    GetTagValuesInput: GetTagValuesInputSchema,
    GetTagValuesOutput: GetTagValuesOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    PaginationTokenExpiredException: PaginationTokenExpiredExceptionSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TagValuesOutputList: TagValuesOutputListSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetResourcegroupstaggingapi20170126GettagvaluesModel.GetTagValuesQuery,
      headers: XAmzTargetResourcegroupstaggingapi20170126GettagvaluesModel.GetTagValuesHeaders,
      body: 'GetTagValuesInput',
      response: {
        200: 'GetTagValuesOutput',
        480: 'InvalidParameterException',
        481: 'ThrottledException',
        482: 'InternalServiceException',
        483: 'PaginationTokenExpiredException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
        operationId: 'GetTagValues',
      },
    },
  )
