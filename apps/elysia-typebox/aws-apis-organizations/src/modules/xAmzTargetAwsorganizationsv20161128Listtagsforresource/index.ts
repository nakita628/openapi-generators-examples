import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TaggableResourceIdSchema,
  TagsSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListtagsforresourceModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listtagsforresource = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TaggableResourceId: TaggableResourceIdSchema,
    Tags: TagsSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsorganizationsv20161128ListtagsforresourceModel.ListTagsForResourceQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'TargetNotFoundException',
        483: 'InvalidInputException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists tags that are attached to the specified resource.</p> <p>You can attach tags to the following resources in Organizations.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organization root</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Policy (any type)</p> </li> </ul> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListTagsForResource',
      },
    },
  )
