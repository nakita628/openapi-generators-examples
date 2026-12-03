import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlreadyExistsExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  RegisterResourceResponseSchema,
  ResourceNumberLimitExceededExceptionSchema,
} from '../../components/schemas'
import { RegisterresourceModel } from './model'

export const registerresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RegisterResourceResponse: RegisterResourceResponseSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
  })
  .post('/RegisterResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RegisterresourceModel.RegisterResourceHeaders,
    body: RegisterresourceModel.RegisterResourceBody,
    response: {
      200: 'RegisterResourceResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'AlreadyExistsException',
      484: 'EntityNotFoundException',
      485: 'ResourceNumberLimitExceededException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers the resource as managed by the Data Catalog.</p> <p>To add or update data, Lake Formation needs read/write access to the chosen Amazon S3 path. Choose a role that you know has permission to do this, or choose the AWSServiceRoleForLakeFormationDataAccess service-linked role. When you register the first Amazon S3 path, the service-linked role and a new inline policy are created on your behalf. Lake Formation adds the first path to the inline policy and attaches it to the service-linked role. When you register subsequent paths, Lake Formation adds the path to the existing policy.</p> <p>The following request registers a new location and gives Lake Formation permission to use the service-linked role to access that location.</p> <p> <code>ResourceArn = arn:aws:s3:::my-bucket UseServiceLinkedRole = true</code> </p> <p>If <code>UseServiceLinkedRole</code> is not set to true, you must provide or set the <code>RoleArn</code>:</p> <p> <code>arn:aws:iam::12345:role/my-data-access-role</code> </p>',
      operationId: 'RegisterResource',
    },
  })
