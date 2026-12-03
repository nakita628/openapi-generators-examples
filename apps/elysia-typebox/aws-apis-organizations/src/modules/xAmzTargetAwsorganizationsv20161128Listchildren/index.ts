import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ChildSchema,
  ChildIdSchema,
  ChildTypeSchema,
  ChildrenSchema,
  InvalidInputExceptionSchema,
  ListChildrenRequestSchema,
  ListChildrenResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ParentIdSchema,
  ParentNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListchildrenModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listchildren = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    Child: ChildSchema,
    ChildId: ChildIdSchema,
    ChildType: ChildTypeSchema,
    Children: ChildrenSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListChildrenRequest: ListChildrenRequestSchema,
    ListChildrenResponse: ListChildrenResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ParentId: ParentIdSchema,
    ParentNotFoundException: ParentNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.ListChildren', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsorganizationsv20161128ListchildrenModel.ListChildrenQuery,
    headers: XAmzTargetAwsorganizationsv20161128ListchildrenModel.ListChildrenHeaders,
    body: 'ListChildrenRequest',
    response: {
      200: 'ListChildrenResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'InvalidInputException',
      483: 'ParentNotFoundException',
      484: 'ServiceException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists all of the organizational units (OUs) or accounts that are contained in the specified parent OU or root. This operation, along with <a>ListParents</a> enables you to traverse the tree structure that makes up this root.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'ListChildren',
    },
  })
