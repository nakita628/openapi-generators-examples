import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  GroupIdSchema,
  GroupSummarySchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListGroupsOlderThanOrderingIdRequestSchema,
  ListGroupsOlderThanOrderingIdResponseSchema,
  ListOfGroupSummariesSchema,
  MaxResultsIntegerForListPrincipalsRequestSchema,
  NextTokenSchema,
  PrincipalOrderingIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListgroupsolderthanorderingidModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListgroupsolderthanorderingid = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    GroupId: GroupIdSchema,
    GroupSummary: GroupSummarySchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGroupsOlderThanOrderingIdRequest: ListGroupsOlderThanOrderingIdRequestSchema,
    ListGroupsOlderThanOrderingIdResponse: ListGroupsOlderThanOrderingIdResponseSchema,
    ListOfGroupSummaries: ListOfGroupSummariesSchema,
    MaxResultsIntegerForListPrincipalsRequest: MaxResultsIntegerForListPrincipalsRequestSchema,
    NextToken: NextTokenSchema,
    PrincipalOrderingId: PrincipalOrderingIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwskendrafrontendserviceListgroupsolderthanorderingidModel.ListGroupsOlderThanOrderingIdQuery,
      headers:
        XAmzTargetAwskendrafrontendserviceListgroupsolderthanorderingidModel.ListGroupsOlderThanOrderingIdHeaders,
      body: 'ListGroupsOlderThanOrderingIdRequest',
      response: {
        200: 'ListGroupsOlderThanOrderingIdResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'ConflictException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides a list of groups that are mapped to users before a given ordering or timestamp identifier.</p> <p> <code>ListGroupsOlderThanOrderingId</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'ListGroupsOlderThanOrderingId',
      },
    },
  )
