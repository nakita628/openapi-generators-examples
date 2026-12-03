import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ChildIdSchema,
  ChildNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  ListParentsRequestSchema,
  ListParentsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ParentSchema,
  ParentIdSchema,
  ParentTypeSchema,
  ParentsSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListparentsModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listparents = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChildId: ChildIdSchema,
    ChildNotFoundException: ChildNotFoundExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListParentsRequest: ListParentsRequestSchema,
    ListParentsResponse: ListParentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Parent: ParentSchema,
    ParentId: ParentIdSchema,
    ParentType: ParentTypeSchema,
    Parents: ParentsSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.ListParents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsorganizationsv20161128ListparentsModel.ListParentsQuery,
    headers: XAmzTargetAwsorganizationsv20161128ListparentsModel.ListParentsHeaders,
    body: 'ListParentsRequest',
    response: {
      200: 'ListParentsResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ChildNotFoundException',
      483: 'InvalidInputException',
      484: 'ServiceException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists the root or organizational units (OUs) that serve as the immediate parent of the specified child OU or account. This operation, along with <a>ListChildren</a> enables you to traverse the tree structure that makes up this root.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p> <note> <p>In the current release, a child can have only a single parent.</p> </note>",
      operationId: 'ListParents',
    },
  })
