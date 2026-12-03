import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  EcrConfigurationSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ImagePipelineArnSchema,
  ImageTestsTimeoutMinutesSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NullableBooleanSchema,
  PipelineExecutionStartConditionSchema,
  ResourceInUseExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringListSchema,
  TimezoneSchema,
  UpdateImagePipelineResponseSchema,
} from '../../components/schemas'
import { UpdateimagepipelineModel } from './model'

export const updateimagepipeline = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    EcrConfiguration: EcrConfigurationSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    ImagePipelineArn: ImagePipelineArnSchema,
    ImageTestsTimeoutMinutes: ImageTestsTimeoutMinutesSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NullableBoolean: NullableBooleanSchema,
    PipelineExecutionStartCondition: PipelineExecutionStartConditionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StringList: StringListSchema,
    Timezone: TimezoneSchema,
    UpdateImagePipelineResponse: UpdateImagePipelineResponseSchema,
  })
  .put('/UpdateImagePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateimagepipelineModel.UpdateImagePipelineHeaders,
    body: UpdateimagepipelineModel.UpdateImagePipelineBody,
    response: {
      200: 'UpdateImagePipelineResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates an image pipeline. Image pipelines enable you to automate the creation and distribution of images.</p> <note> <p>UpdateImagePipeline does not support selective updates for the pipeline. You must specify all of the required properties in the update request, not just the properties that have changed.</p> </note>',
      operationId: 'UpdateImagePipeline',
    },
  })
