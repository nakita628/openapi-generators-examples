import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  TaggableResourceIdSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UntagResourceRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128UntagresourceModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Untagresource = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    TaggableResourceId: TaggableResourceIdSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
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
        "<p>Removes any tags with the specified keys from the specified resource.</p> <p>You can attach tags to the following resources in Organizations.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organization root</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Policy (any type)</p> </li> </ul> <p>This operation can be called only from the organization's management account.</p>",
      operationId: 'UntagResource',
    },
  })
