import { Elysia } from 'elysia'
import {
  CosmosPageLimitSchema,
  DateSchema,
  DescribeOrganizationConformancePackStatusesRequestSchema,
  DescribeOrganizationConformancePackStatusesResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConformancePackNameSchema,
  OrganizationConformancePackNamesSchema,
  OrganizationConformancePackStatusSchema,
  OrganizationConformancePackStatusesSchema,
  OrganizationResourceStatusSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeorganizationconformancepackstatusesModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeorganizationconformancepackstatuses = new Elysia()
  .model({
    CosmosPageLimit: CosmosPageLimitSchema,
    Date: DateSchema,
    DescribeOrganizationConformancePackStatusesRequest:
      DescribeOrganizationConformancePackStatusesRequestSchema,
    DescribeOrganizationConformancePackStatusesResponse:
      DescribeOrganizationConformancePackStatusesResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NoSuchOrganizationConformancePackException: NoSuchOrganizationConformancePackExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConformancePackName: OrganizationConformancePackNameSchema,
    OrganizationConformancePackNames: OrganizationConformancePackNamesSchema,
    OrganizationConformancePackStatus: OrganizationConformancePackStatusSchema,
    OrganizationConformancePackStatuses: OrganizationConformancePackStatusesSchema,
    OrganizationResourceStatus: OrganizationResourceStatusSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeorganizationconformancepackstatusesModel.DescribeOrganizationConformancePackStatusesQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeorganizationconformancepackstatusesModel.DescribeOrganizationConformancePackStatusesHeaders,
      body: 'DescribeOrganizationConformancePackStatusesRequest',
      response: {
        200: 'DescribeOrganizationConformancePackStatusesResponse',
        480: 'NoSuchOrganizationConformancePackException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides organization conformance pack deployment status for an organization. </p> <note> <p>The status is not considered successful until organization conformance pack is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization conformance pack names. They are only applicable, when you request all the organization conformance packs.</p> </note>',
        operationId: 'DescribeOrganizationConformancePackStatuses',
      },
    },
  )
