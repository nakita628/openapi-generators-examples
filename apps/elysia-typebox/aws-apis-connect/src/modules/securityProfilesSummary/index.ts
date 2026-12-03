import { Elysia } from 'elysia'
import {
  ARNSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSecurityProfilesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SecurityProfileIdSchema,
  SecurityProfileNameSchema,
  SecurityProfileSummarySchema,
  SecurityProfileSummaryListSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { SecurityProfilesSummaryModel } from './model'

export const securityProfilesSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSecurityProfilesResponse: ListSecurityProfilesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityProfileId: SecurityProfileIdSchema,
    SecurityProfileName: SecurityProfileNameSchema,
    SecurityProfileSummary: SecurityProfileSummarySchema,
    SecurityProfileSummaryList: SecurityProfileSummaryListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/security-profiles-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SecurityProfilesSummaryModel.ListSecurityProfilesParams,
    query: SecurityProfilesSummaryModel.ListSecurityProfilesQuery,
    headers: SecurityProfilesSummaryModel.ListSecurityProfilesHeaders,
    response: {
      200: 'ListSecurityProfilesResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides summary information about the security profiles for the specified Amazon Connect instance.</p> <p>For more information about security profiles, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html">Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListSecurityProfiles',
    },
  })
