import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociatePersonasToEntitiesRequestSchema,
  AssociatePersonasToEntitiesResponseSchema,
  EntityIdSchema,
  EntityPersonaConfigurationSchema,
  EntityPersonaConfigurationListSchema,
  ErrorMessageSchema,
  ExperienceIdSchema,
  FailedEntitySchema,
  FailedEntityListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  PersonaSchema,
  ResourceAlreadyExistExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceAssociatepersonastoentitiesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceAssociatepersonastoentities = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociatePersonasToEntitiesRequest: AssociatePersonasToEntitiesRequestSchema,
    AssociatePersonasToEntitiesResponse: AssociatePersonasToEntitiesResponseSchema,
    EntityId: EntityIdSchema,
    EntityPersonaConfiguration: EntityPersonaConfigurationSchema,
    EntityPersonaConfigurationList: EntityPersonaConfigurationListSchema,
    ErrorMessage: ErrorMessageSchema,
    ExperienceId: ExperienceIdSchema,
    FailedEntity: FailedEntitySchema,
    FailedEntityList: FailedEntityListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    Persona: PersonaSchema,
    ResourceAlreadyExistException: ResourceAlreadyExistExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceAssociatepersonastoentitiesModel.AssociatePersonasToEntitiesHeaders,
      body: 'AssociatePersonasToEntitiesRequest',
      response: {
        200: 'AssociatePersonasToEntitiesResponse',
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
          'Defines the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'AssociatePersonasToEntities',
      },
    },
  )
