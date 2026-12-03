import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProjectVersionArnSchema,
  ProjectVersionStatusSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopProjectVersionRequestSchema,
  StopProjectVersionResponseSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceStopprojectversionModel } from './model'

export const xAmzTargetRekognitionserviceStopprojectversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProjectVersionArn: ProjectVersionArnSchema,
    ProjectVersionStatus: ProjectVersionStatusSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopProjectVersionRequest: StopProjectVersionRequestSchema,
    StopProjectVersionResponse: StopProjectVersionResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.StopProjectVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceStopprojectversionModel.StopProjectVersionHeaders,
    body: 'StopProjectVersionRequest',
    response: {
      200: 'StopProjectVersionResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidParameterException',
      483: 'AccessDeniedException',
      484: 'InternalServerError',
      485: 'ThrottlingException',
      486: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops a running model. The operation might take a while to complete. To check the current status, call <a>DescribeProjectVersions</a>. </p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
      operationId: 'StopProjectVersion',
    },
  })
