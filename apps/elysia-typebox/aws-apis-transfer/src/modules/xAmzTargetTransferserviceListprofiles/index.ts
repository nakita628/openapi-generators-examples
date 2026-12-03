import { Elysia } from 'elysia'
import {
  ArnSchema,
  As2IdSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListProfilesRequestSchema,
  ListProfilesResponseSchema,
  ListedProfileSchema,
  ListedProfilesSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProfileIdSchema,
  ProfileTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListprofilesModel } from './model'

export const xAmzTargetTransferserviceListprofiles = new Elysia()
  .model({
    Arn: ArnSchema,
    As2Id: As2IdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListProfilesRequest: ListProfilesRequestSchema,
    ListProfilesResponse: ListProfilesResponseSchema,
    ListedProfile: ListedProfileSchema,
    ListedProfiles: ListedProfilesSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ProfileId: ProfileIdSchema,
    ProfileType: ProfileTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListProfiles', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListprofilesModel.ListProfilesQuery,
    headers: XAmzTargetTransferserviceListprofilesModel.ListProfilesHeaders,
    body: 'ListProfilesRequest',
    response: {
      200: 'ListProfilesResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing profiles from where you left off.',
      operationId: 'ListProfiles',
    },
  })
