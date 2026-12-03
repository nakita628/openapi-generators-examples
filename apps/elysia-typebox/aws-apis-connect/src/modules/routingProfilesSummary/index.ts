import { Elysia } from 'elysia'
import {
  ARNSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListRoutingProfilesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoutingProfileIdSchema,
  RoutingProfileNameSchema,
  RoutingProfileSummarySchema,
  RoutingProfileSummaryListSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { RoutingProfilesSummaryModel } from './model'

export const routingProfilesSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListRoutingProfilesResponse: ListRoutingProfilesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoutingProfileId: RoutingProfileIdSchema,
    RoutingProfileName: RoutingProfileNameSchema,
    RoutingProfileSummary: RoutingProfileSummarySchema,
    RoutingProfileSummaryList: RoutingProfileSummaryListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/routing-profiles-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RoutingProfilesSummaryModel.ListRoutingProfilesParams,
    query: RoutingProfilesSummaryModel.ListRoutingProfilesQuery,
    headers: RoutingProfilesSummaryModel.ListRoutingProfilesHeaders,
    response: {
      200: 'ListRoutingProfilesResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides summary information about the routing profiles for the specified Amazon Connect instance.</p> <p>For more information about routing profiles, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing.html">Routing Profiles</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/routing-profiles.html">Create a Routing Profile</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListRoutingProfiles',
    },
  })
