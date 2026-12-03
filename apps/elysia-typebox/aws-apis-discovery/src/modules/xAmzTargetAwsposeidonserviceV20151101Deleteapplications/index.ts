import { Elysia } from 'elysia'
import {
  ApplicationIdSchema,
  ApplicationIdsListSchema,
  AuthorizationErrorExceptionSchema,
  DeleteApplicationsRequestSchema,
  DeleteApplicationsResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101DeleteapplicationsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Deleteapplications = new Elysia()
  .model({
    ApplicationId: ApplicationIdSchema,
    ApplicationIdsList: ApplicationIdsListSchema,
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    DeleteApplicationsRequest: DeleteApplicationsRequestSchema,
    DeleteApplicationsResponse: DeleteApplicationsResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101DeleteapplicationsModel.DeleteApplicationsHeaders,
      body: 'DeleteApplicationsRequest',
      response: {
        200: 'DeleteApplicationsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a list of applications and their associations with configuration items.',
        operationId: 'DeleteApplications',
      },
    },
  )
