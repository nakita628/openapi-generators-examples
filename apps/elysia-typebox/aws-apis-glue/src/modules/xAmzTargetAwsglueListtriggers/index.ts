import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListTriggersRequestSchema,
  ListTriggersResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  TagValueSchema,
  TagsMapSchema,
  TriggerNameListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListtriggersModel } from './model'

export const xAmzTargetAwsglueListtriggers = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTriggersRequest: ListTriggersRequestSchema,
    ListTriggersResponse: ListTriggersResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    TriggerNameList: TriggerNameListSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListTriggers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListtriggersModel.ListTriggersQuery,
    headers: XAmzTargetAwsglueListtriggersModel.ListTriggersHeaders,
    body: 'ListTriggersRequest',
    response: {
      200: 'ListTriggersResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the names of all trigger resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      operationId: 'ListTriggers',
    },
  })
