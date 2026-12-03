import { Elysia } from 'elysia'
import {
  DeleteNamespaceRequestSchema,
  DeleteNamespaceResponseSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  OperationIdSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314DeletenamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Deletenamespace = new Elysia()
  .model({
    DeleteNamespaceRequest: DeleteNamespaceRequestSchema,
    DeleteNamespaceResponse: DeleteNamespaceResponseSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    OperationId: OperationIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314DeletenamespaceModel.DeleteNamespaceHeaders,
    body: 'DeleteNamespaceRequest',
    response: {
      200: 'DeleteNamespaceResponse',
      480: 'InvalidInput',
      481: 'NamespaceNotFound',
      482: 'ResourceInUse',
      483: 'DuplicateRequest',
    },
    detail: {
      tags: [],
      description:
        'Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.',
      operationId: 'DeleteNamespace',
    },
  })
