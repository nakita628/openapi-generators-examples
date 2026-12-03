import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DisassociateEntitiesFromExperienceRequestSchema,
  DisassociateEntitiesFromExperienceResponseSchema,
  DisassociateEntityListSchema,
  EntityConfigurationSchema,
  EntityIdSchema,
  EntityTypeSchema,
  ErrorMessageSchema,
  ExperienceIdSchema,
  FailedEntitySchema,
  FailedEntityListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperience = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DisassociateEntitiesFromExperienceRequest: DisassociateEntitiesFromExperienceRequestSchema,
    DisassociateEntitiesFromExperienceResponse: DisassociateEntitiesFromExperienceResponseSchema,
    DisassociateEntityList: DisassociateEntityListSchema,
    EntityConfiguration: EntityConfigurationSchema,
    EntityId: EntityIdSchema,
    EntityType: EntityTypeSchema,
    ErrorMessage: ErrorMessageSchema,
    ExperienceId: ExperienceIdSchema,
    FailedEntity: FailedEntitySchema,
    FailedEntityList: FailedEntityListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel.DisassociateEntitiesFromExperienceHeaders,
      body: 'DisassociateEntitiesFromExperienceRequest',
      response: {
        200: 'DisassociateEntitiesFromExperienceResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Prevents users or groups in your IAM Identity Center identity source from accessing your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'DisassociateEntitiesFromExperience',
      },
    },
  )
