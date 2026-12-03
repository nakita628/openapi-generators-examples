import { Elysia } from 'elysia'
import {
  ApplicationAlreadyExistsExceptionSchema,
  ApplicationIdSchema,
  ApplicationLimitExceededExceptionSchema,
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  ComputePlatformSchema,
  CreateApplicationInputSchema,
  CreateApplicationOutputSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidTagsToAddExceptionSchema,
  KeySchema,
  TagSchema,
  TagListSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006CreateapplicationModel } from './model'

export const xAmzTargetCodedeploy20141006Createapplication = new Elysia()
  .model({
    ApplicationAlreadyExistsException: ApplicationAlreadyExistsExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationLimitExceededException: ApplicationLimitExceededExceptionSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    ComputePlatform: ComputePlatformSchema,
    CreateApplicationInput: CreateApplicationInputSchema,
    CreateApplicationOutput: CreateApplicationOutputSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    InvalidComputePlatformException: InvalidComputePlatformExceptionSchema,
    InvalidTagsToAddException: InvalidTagsToAddExceptionSchema,
    Key: KeySchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.CreateApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006CreateapplicationModel.CreateApplicationHeaders,
    body: 'CreateApplicationInput',
    response: {
      200: 'CreateApplicationOutput',
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'ApplicationAlreadyExistsException',
      483: 'ApplicationLimitExceededException',
      484: 'InvalidComputePlatformException',
      485: 'InvalidTagsToAddException',
    },
    detail: { tags: [], description: 'Creates an application.', operationId: 'CreateApplication' },
  })
