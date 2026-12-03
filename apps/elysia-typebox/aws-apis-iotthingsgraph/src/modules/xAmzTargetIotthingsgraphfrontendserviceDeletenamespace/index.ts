import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteNamespaceRequestSchema,
  DeleteNamespaceResponseSchema,
  InternalFailureExceptionSchema,
  NamespaceNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeletenamespaceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeletenamespace = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteNamespaceRequest: DeleteNamespaceRequestSchema,
    DeleteNamespaceResponse: DeleteNamespaceResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    NamespaceName: NamespaceNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotthingsgraphfrontendserviceDeletenamespaceModel.DeleteNamespaceHeaders,
    body: 'DeleteNamespaceRequest',
    response: {
      200: 'DeleteNamespaceResponse',
      480: 'InternalFailureException',
      481: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters.',
      operationId: 'DeleteNamespace',
    },
  })
