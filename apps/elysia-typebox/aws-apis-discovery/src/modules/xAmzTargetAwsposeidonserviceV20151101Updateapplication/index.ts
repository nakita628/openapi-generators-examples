import { Elysia } from 'elysia'
import {
  ApplicationDescriptionSchema,
  ApplicationIdSchema,
  ApplicationNameSchema,
  AuthorizationErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101UpdateapplicationModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Updateapplication = new Elysia()
  .model({
    ApplicationDescription: ApplicationDescriptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationName: ApplicationNameSchema,
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    UpdateApplicationRequest: UpdateApplicationRequestSchema,
    UpdateApplicationResponse: UpdateApplicationResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsposeidonserviceV20151101UpdateapplicationModel.UpdateApplicationHeaders,
      body: 'UpdateApplicationRequest',
      response: {
        200: 'UpdateApplicationResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: 'Updates metadata about an application.',
        operationId: 'UpdateApplication',
      },
    },
  )
