import { Elysia } from 'elysia'
import {
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  OperationIdSchema,
  PrivateDnsNamespaceChangeSchema,
  PrivateDnsNamespacePropertiesChangeSchema,
  PrivateDnsPropertiesMutableChangeSchema,
  RecordTTLSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
  SOAChangeSchema,
  UpdatePrivateDnsNamespaceRequestSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Updateprivatednsnamespace = new Elysia()
  .model({
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    OperationId: OperationIdSchema,
    PrivateDnsNamespaceChange: PrivateDnsNamespaceChangeSchema,
    PrivateDnsNamespacePropertiesChange: PrivateDnsNamespacePropertiesChangeSchema,
    PrivateDnsPropertiesMutableChange: PrivateDnsPropertiesMutableChangeSchema,
    RecordTTL: RecordTTLSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
    SOAChange: SOAChangeSchema,
    UpdatePrivateDnsNamespaceRequest: UpdatePrivateDnsNamespaceRequestSchema,
    UpdatePrivateDnsNamespaceResponse: UpdatePrivateDnsNamespaceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel.UpdatePrivateDnsNamespaceHeaders,
      body: 'UpdatePrivateDnsNamespaceRequest',
      response: {
        200: 'UpdatePrivateDnsNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceNotFound',
        482: 'ResourceInUse',
        483: 'DuplicateRequest',
      },
      detail: {
        tags: [],
        description: 'Updates a private DNS namespace.',
        operationId: 'UpdatePrivateDnsNamespace',
      },
    },
  )
