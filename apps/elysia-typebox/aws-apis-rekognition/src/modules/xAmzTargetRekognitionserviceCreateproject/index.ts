import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateProjectRequestSchema,
  CreateProjectResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectArnSchema,
  ProjectNameSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceCreateprojectModel } from './model'

export const xAmzTargetRekognitionserviceCreateproject = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateProjectRequest: CreateProjectRequestSchema,
    CreateProjectResponse: CreateProjectResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectName: ProjectNameSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.CreateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceCreateprojectModel.CreateProjectHeaders,
    body: 'CreateProjectRequest',
    response: {
      200: 'CreateProjectResponse',
      480: 'ResourceInUseException',
      481: 'LimitExceededException',
      482: 'InvalidParameterException',
      483: 'AccessDeniedException',
      484: 'InternalServerError',
      485: 'ThrottlingException',
      486: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Rekognition Custom Labels project. A project is a group of resources (datasets, model versions) that you use to create and manage Amazon Rekognition Custom Labels models. </p> <p>This operation requires permissions to perform the <code>rekognition:CreateProject</code> action.</p>',
      operationId: 'CreateProject',
    },
  })
