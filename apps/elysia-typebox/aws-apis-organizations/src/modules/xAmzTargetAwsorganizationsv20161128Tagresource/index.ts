import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagValueSchema,
  TaggableResourceIdSchema,
  TagsSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128TagresourceModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Tagresource = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagValue: TagValueSchema,
    TaggableResourceId: TaggableResourceIdSchema,
    Tags: TagsSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ConcurrentModificationException',
      482: 'AWSOrganizationsNotInUseException',
      483: 'TargetNotFoundException',
      484: 'ConstraintViolationException',
      485: 'InvalidInputException',
      486: 'ServiceException',
      487: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Adds one or more tags to the specified resource.</p> <p>Currently, you can attach tags to the following resources in Organizations.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organization root</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Policy (any type)</p> </li> </ul> <p>This operation can be called only from the organization's management account.</p>",
      operationId: 'TagResource',
    },
  })
