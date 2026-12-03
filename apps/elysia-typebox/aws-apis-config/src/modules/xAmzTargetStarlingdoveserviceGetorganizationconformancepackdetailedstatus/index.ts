import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  CosmosPageLimitSchema,
  DateSchema,
  GetOrganizationConformancePackDetailedStatusRequestSchema,
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConformancePackDetailedStatusSchema,
  OrganizationConformancePackDetailedStatusesSchema,
  OrganizationConformancePackNameSchema,
  OrganizationResourceDetailedStatusSchema,
  OrganizationResourceDetailedStatusFiltersSchema,
  StringSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetorganizationconformancepackdetailedstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceGetorganizationconformancepackdetailedstatus =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      CosmosPageLimit: CosmosPageLimitSchema,
      Date: DateSchema,
      GetOrganizationConformancePackDetailedStatusRequest:
        GetOrganizationConformancePackDetailedStatusRequestSchema,
      GetOrganizationConformancePackDetailedStatusResponse:
        GetOrganizationConformancePackDetailedStatusResponseSchema,
      InvalidLimitException: InvalidLimitExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      NoSuchOrganizationConformancePackException: NoSuchOrganizationConformancePackExceptionSchema,
      OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
      OrganizationConformancePackDetailedStatus: OrganizationConformancePackDetailedStatusSchema,
      OrganizationConformancePackDetailedStatuses:
        OrganizationConformancePackDetailedStatusesSchema,
      OrganizationConformancePackName: OrganizationConformancePackNameSchema,
      OrganizationResourceDetailedStatus: OrganizationResourceDetailedStatusSchema,
      OrganizationResourceDetailedStatusFilters: OrganizationResourceDetailedStatusFiltersSchema,
      String: StringSchema,
      StringWithCharLimit256: StringWithCharLimit256Schema,
    })
    .post(
      '/#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetStarlingdoveserviceGetorganizationconformancepackdetailedstatusModel.GetOrganizationConformancePackDetailedStatusQuery,
        headers:
          XAmzTargetStarlingdoveserviceGetorganizationconformancepackdetailedstatusModel.GetOrganizationConformancePackDetailedStatusHeaders,
        body: 'GetOrganizationConformancePackDetailedStatusRequest',
        response: {
          200: 'GetOrganizationConformancePackDetailedStatusResponse',
          480: 'NoSuchOrganizationConformancePackException',
          481: 'InvalidLimitException',
          482: 'InvalidNextTokenException',
          483: 'OrganizationAccessDeniedException',
        },
        detail: {
          tags: [],
          description:
            'Returns detailed status for each member account within an organization for a given organization conformance pack.',
          operationId: 'GetOrganizationConformancePackDetailedStatus',
        },
      },
    )
