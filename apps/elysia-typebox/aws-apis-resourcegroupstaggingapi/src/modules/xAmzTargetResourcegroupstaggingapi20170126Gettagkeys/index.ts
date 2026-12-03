import { Elysia } from 'elysia'
import {
  GetTagKeysInputSchema,
  GetTagKeysOutputSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  PaginationTokenSchema,
  PaginationTokenExpiredExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Gettagkeys = new Elysia()
  .model({
    GetTagKeysInput: GetTagKeysInputSchema,
    GetTagKeysOutput: GetTagKeysOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    PaginationTokenExpiredException: PaginationTokenExpiredExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel.GetTagKeysQuery,
      headers: XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel.GetTagKeysHeaders,
      body: 'GetTagKeysInput',
      response: {
        200: 'GetTagKeysOutput',
        480: 'InvalidParameterException',
        481: 'ThrottledException',
        482: 'InternalServiceException',
        483: 'PaginationTokenExpiredException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
        operationId: 'GetTagKeys',
      },
    },
  )
