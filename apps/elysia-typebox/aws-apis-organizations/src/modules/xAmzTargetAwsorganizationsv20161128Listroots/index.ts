import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  ListRootsRequestSchema,
  ListRootsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PolicyTypeSchema,
  PolicyTypeStatusSchema,
  PolicyTypeSummarySchema,
  PolicyTypesSchema,
  RootSchema,
  RootArnSchema,
  RootIdSchema,
  RootNameSchema,
  RootsSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListrootsModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listroots = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListRootsRequest: ListRootsRequestSchema,
    ListRootsResponse: ListRootsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    PolicyType: PolicyTypeSchema,
    PolicyTypeStatus: PolicyTypeStatusSchema,
    PolicyTypeSummary: PolicyTypeSummarySchema,
    PolicyTypes: PolicyTypesSchema,
    Root: RootSchema,
    RootArn: RootArnSchema,
    RootId: RootIdSchema,
    RootName: RootNameSchema,
    Roots: RootsSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.ListRoots', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsorganizationsv20161128ListrootsModel.ListRootsQuery,
    headers: XAmzTargetAwsorganizationsv20161128ListrootsModel.ListRootsHeaders,
    body: 'ListRootsRequest',
    response: {
      200: 'ListRootsResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'InvalidInputException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists the roots that are defined in the current organization.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p> <note> <p>Policy types can be enabled and disabled in roots. This is distinct from whether they're available in the organization. When you enable all features, you make policy types available for use in that organization. Individual policy types can then be enabled and disabled in a root. To see the availability of a policy type in an organization, use <a>DescribeOrganization</a>.</p> </note>",
      operationId: 'ListRoots',
    },
  })
