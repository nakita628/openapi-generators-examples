import { Elysia } from 'elysia'
import {
  DuplicateRequestSchema,
  HttpNamespaceChangeSchema,
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  OperationIdSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
  UpdateHttpNamespaceRequestSchema,
  UpdateHttpNamespaceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UpdatehttpnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Updatehttpnamespace = new Elysia()
  .model({
    DuplicateRequest: DuplicateRequestSchema,
    HttpNamespaceChange: HttpNamespaceChangeSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    OperationId: OperationIdSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
    UpdateHttpNamespaceRequest: UpdateHttpNamespaceRequestSchema,
    UpdateHttpNamespaceResponse: UpdateHttpNamespaceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314UpdatehttpnamespaceModel.UpdateHttpNamespaceHeaders,
      body: 'UpdateHttpNamespaceRequest',
      response: {
        200: 'UpdateHttpNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceNotFound',
        482: 'ResourceInUse',
        483: 'DuplicateRequest',
      },
      detail: {
        tags: [],
        description: 'Updates an HTTP namespace.',
        operationId: 'UpdateHttpNamespace',
      },
    },
  )
