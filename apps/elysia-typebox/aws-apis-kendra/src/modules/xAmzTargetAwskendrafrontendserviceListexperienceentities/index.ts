import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityDisplayDataSchema,
  EntityIdSchema,
  EntityTypeSchema,
  ExperienceEntitiesSummarySchema,
  ExperienceEntitiesSummaryListSchema,
  ExperienceIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListExperienceEntitiesRequestSchema,
  ListExperienceEntitiesResponseSchema,
  NameTypeSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListexperienceentities = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityDisplayData: EntityDisplayDataSchema,
    EntityId: EntityIdSchema,
    EntityType: EntityTypeSchema,
    ExperienceEntitiesSummary: ExperienceEntitiesSummarySchema,
    ExperienceEntitiesSummaryList: ExperienceEntitiesSummaryListSchema,
    ExperienceId: ExperienceIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListExperienceEntitiesRequest: ListExperienceEntitiesRequestSchema,
    ListExperienceEntitiesResponse: ListExperienceEntitiesResponseSchema,
    NameType: NameTypeSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel.ListExperienceEntitiesQuery,
      headers:
        XAmzTargetAwskendrafrontendserviceListexperienceentitiesModel.ListExperienceEntitiesHeaders,
      body: 'ListExperienceEntitiesRequest',
      response: {
        200: 'ListExperienceEntitiesResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists users or groups in your IAM Identity Center identity source that are granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'ListExperienceEntities',
      },
    },
  )
