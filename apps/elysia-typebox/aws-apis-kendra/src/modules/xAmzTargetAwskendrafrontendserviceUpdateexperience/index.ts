import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  ContentSourceConfigurationSchema,
  DataSourceIdSchema,
  DataSourceIdListSchema,
  DescriptionSchema,
  ExperienceConfigurationSchema,
  ExperienceIdSchema,
  ExperienceNameSchema,
  FaqIdSchema,
  FaqIdsListSchema,
  IdentityAttributeNameSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ThrottlingExceptionSchema,
  UpdateExperienceRequestSchema,
  UserIdentityConfigurationSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdateexperienceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdateexperience = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    ContentSourceConfiguration: ContentSourceConfigurationSchema,
    DataSourceId: DataSourceIdSchema,
    DataSourceIdList: DataSourceIdListSchema,
    Description: DescriptionSchema,
    ExperienceConfiguration: ExperienceConfigurationSchema,
    ExperienceId: ExperienceIdSchema,
    ExperienceName: ExperienceNameSchema,
    FaqId: FaqIdSchema,
    FaqIdsList: FaqIdsListSchema,
    IdentityAttributeName: IdentityAttributeNameSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateExperienceRequest: UpdateExperienceRequestSchema,
    UserIdentityConfiguration: UserIdentityConfigurationSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.UpdateExperience', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceUpdateexperienceModel.UpdateExperienceHeaders,
    body: 'UpdateExperienceRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
      operationId: 'UpdateExperience',
    },
  })
