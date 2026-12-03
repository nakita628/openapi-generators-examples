import { Elysia } from 'elysia'
import {
  ApplicationDescriptionSchema,
  ApplicationNameSchema,
  AuthorizationErrorExceptionSchema,
  CreateApplicationRequestSchema,
  CreateApplicationResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101CreateapplicationModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Createapplication = new Elysia()
  .model({
    ApplicationDescription: ApplicationDescriptionSchema,
    ApplicationName: ApplicationNameSchema,
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    CreateApplicationRequest: CreateApplicationRequestSchema,
    CreateApplicationResponse: CreateApplicationResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsposeidonserviceV20151101CreateapplicationModel.CreateApplicationHeaders,
      body: 'CreateApplicationRequest',
      response: {
        200: 'CreateApplicationResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: 'Creates an application with the given name and description.',
        operationId: 'CreateApplication',
      },
    },
  )
