import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  ListOrganizationalUnitsForParentRequestSchema,
  ListOrganizationalUnitsForParentResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationalUnitSchema,
  OrganizationalUnitArnSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitNameSchema,
  OrganizationalUnitsSchema,
  ParentIdSchema,
  ParentNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListorganizationalunitsforparentModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listorganizationalunitsforparent = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListOrganizationalUnitsForParentRequest: ListOrganizationalUnitsForParentRequestSchema,
    ListOrganizationalUnitsForParentResponse: ListOrganizationalUnitsForParentResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationalUnit: OrganizationalUnitSchema,
    OrganizationalUnitArn: OrganizationalUnitArnSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitName: OrganizationalUnitNameSchema,
    OrganizationalUnits: OrganizationalUnitsSchema,
    ParentId: ParentIdSchema,
    ParentNotFoundException: ParentNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListorganizationalunitsforparentModel.ListOrganizationalUnitsForParentQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListorganizationalunitsforparentModel.ListOrganizationalUnitsForParentHeaders,
      body: 'ListOrganizationalUnitsForParentRequest',
      response: {
        200: 'ListOrganizationalUnitsForParentResponse',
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
          "<p>Lists the organizational units (OUs) in a parent organizational unit or root.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListOrganizationalUnitsForParent',
      },
    },
  )
