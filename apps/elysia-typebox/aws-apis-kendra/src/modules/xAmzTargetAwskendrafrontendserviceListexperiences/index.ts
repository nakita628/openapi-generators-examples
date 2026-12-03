import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EndpointSchema,
  EndpointTypeSchema,
  ExperienceEndpointSchema,
  ExperienceEndpointsSchema,
  ExperienceIdSchema,
  ExperienceNameSchema,
  ExperienceStatusSchema,
  ExperiencesSummarySchema,
  ExperiencesSummaryListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListExperiencesRequestSchema,
  ListExperiencesResponseSchema,
  MaxResultsIntegerForListExperiencesRequestSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListexperiencesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListexperiences = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Endpoint: EndpointSchema,
    EndpointType: EndpointTypeSchema,
    ExperienceEndpoint: ExperienceEndpointSchema,
    ExperienceEndpoints: ExperienceEndpointsSchema,
    ExperienceId: ExperienceIdSchema,
    ExperienceName: ExperienceNameSchema,
    ExperienceStatus: ExperienceStatusSchema,
    ExperiencesSummary: ExperiencesSummarySchema,
    ExperiencesSummaryList: ExperiencesSummaryListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListExperiencesRequest: ListExperiencesRequestSchema,
    ListExperiencesResponse: ListExperiencesResponseSchema,
    MaxResultsIntegerForListExperiencesRequest: MaxResultsIntegerForListExperiencesRequestSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListExperiences',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwskendrafrontendserviceListexperiencesModel.ListExperiencesQuery,
      headers: XAmzTargetAwskendrafrontendserviceListexperiencesModel.ListExperiencesHeaders,
      body: 'ListExperiencesRequest',
      response: {
        200: 'ListExperiencesResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'ListExperiences',
      },
    },
  )
