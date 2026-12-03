import { Elysia } from 'elysia'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationIdSchema,
  ApplicationInfoSchema,
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  BooleanSchema,
  ComputePlatformSchema,
  GetApplicationInputSchema,
  GetApplicationOutputSchema,
  GitHubAccountTokenNameSchema,
  InvalidApplicationNameExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006GetapplicationModel } from './model'

export const xAmzTargetCodedeploy20141006Getapplication = new Elysia()
  .model({
    ApplicationDoesNotExistException: ApplicationDoesNotExistExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationInfo: ApplicationInfoSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    Boolean: BooleanSchema,
    ComputePlatform: ComputePlatformSchema,
    GetApplicationInput: GetApplicationInputSchema,
    GetApplicationOutput: GetApplicationOutputSchema,
    GitHubAccountTokenName: GitHubAccountTokenNameSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.GetApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006GetapplicationModel.GetApplicationHeaders,
    body: 'GetApplicationInput',
    response: {
      200: 'GetApplicationOutput',
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'ApplicationDoesNotExistException',
    },
    detail: {
      tags: [],
      description: 'Gets information about an application.',
      operationId: 'GetApplication',
    },
  })
