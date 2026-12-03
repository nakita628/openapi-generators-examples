import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  InvalidParameterExceptionSchema,
  ListOrganizationsRequestSchema,
  ListOrganizationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNameSchema,
  OrganizationSummariesSchema,
  OrganizationSummarySchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListorganizationsModel } from './model'

export const xAmzTargetWorkmailserviceListorganizations = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListOrganizationsRequest: ListOrganizationsRequestSchema,
    ListOrganizationsResponse: ListOrganizationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationName: OrganizationNameSchema,
    OrganizationSummaries: OrganizationSummariesSchema,
    OrganizationSummary: OrganizationSummarySchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListOrganizations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListorganizationsModel.ListOrganizationsQuery,
    headers: XAmzTargetWorkmailserviceListorganizationsModel.ListOrganizationsHeaders,
    body: 'ListOrganizationsRequest',
    response: { 200: 'ListOrganizationsResponse', 480: 'InvalidParameterException' },
    detail: {
      tags: [],
      description: "Returns summaries of the customer's organizations.",
      operationId: 'ListOrganizations',
    },
  })
