import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DisassociatePersonasFromEntitiesRequestSchema,
  DisassociatePersonasFromEntitiesResponseSchema,
  EntityIdSchema,
  EntityIdsListSchema,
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
import { XAmzTargetAwskendrafrontendserviceDisassociatepersonasfromentitiesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDisassociatepersonasfromentities = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DisassociatePersonasFromEntitiesRequest: DisassociatePersonasFromEntitiesRequestSchema,
    DisassociatePersonasFromEntitiesResponse: DisassociatePersonasFromEntitiesResponseSchema,
    EntityId: EntityIdSchema,
    EntityIdsList: EntityIdsListSchema,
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
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDisassociatepersonasfromentitiesModel.DisassociatePersonasFromEntitiesHeaders,
      body: 'DisassociatePersonasFromEntitiesRequest',
      response: {
        200: 'DisassociatePersonasFromEntitiesResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Removes the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
        operationId: 'DisassociatePersonasFromEntities',
      },
    },
  )
