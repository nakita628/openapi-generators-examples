import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateEntitiesToExperienceFailedEntityListSchema,
  AssociateEntitiesToExperienceRequestSchema,
  AssociateEntitiesToExperienceResponseSchema,
  AssociateEntityListSchema,
  EntityConfigurationSchema,
  EntityIdSchema,
  EntityTypeSchema,
  ErrorMessageSchema,
  ExperienceIdSchema,
  FailedEntitySchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceAlreadyExistExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceAssociateentitiestoexperienceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceAssociateentitiestoexperience = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateEntitiesToExperienceFailedEntityList:
      AssociateEntitiesToExperienceFailedEntityListSchema,
    AssociateEntitiesToExperienceRequest: AssociateEntitiesToExperienceRequestSchema,
    AssociateEntitiesToExperienceResponse: AssociateEntitiesToExperienceResponseSchema,
    AssociateEntityList: AssociateEntityListSchema,
    EntityConfiguration: EntityConfigurationSchema,
    EntityId: EntityIdSchema,
    EntityType: EntityTypeSchema,
    ErrorMessage: ErrorMessageSchema,
    ExperienceId: ExperienceIdSchema,
    FailedEntity: FailedEntitySchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceAlreadyExistException: ResourceAlreadyExistExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceAssociateentitiestoexperienceModel.AssociateEntitiesToExperienceHeaders,
      body: 'AssociateEntitiesToExperienceRequest',
      response: {
        200: 'AssociateEntitiesToExperienceResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ResourceAlreadyExistException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'AssociateEntitiesToExperience',
      },
    },
  )
