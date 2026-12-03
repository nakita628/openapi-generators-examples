import { Elysia } from 'elysia'
import {
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  OperationIdSchema,
  PublicDnsNamespaceChangeSchema,
  PublicDnsNamespacePropertiesChangeSchema,
  PublicDnsPropertiesMutableChangeSchema,
  RecordTTLSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourceInUseSchema,
  SOAChangeSchema,
  UpdatePublicDnsNamespaceRequestSchema,
  UpdatePublicDnsNamespaceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UpdatepublicdnsnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Updatepublicdnsnamespace = new Elysia()
  .model({
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    OperationId: OperationIdSchema,
    PublicDnsNamespaceChange: PublicDnsNamespaceChangeSchema,
    PublicDnsNamespacePropertiesChange: PublicDnsNamespacePropertiesChangeSchema,
    PublicDnsPropertiesMutableChange: PublicDnsPropertiesMutableChangeSchema,
    RecordTTL: RecordTTLSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUse: ResourceInUseSchema,
    SOAChange: SOAChangeSchema,
    UpdatePublicDnsNamespaceRequest: UpdatePublicDnsNamespaceRequestSchema,
    UpdatePublicDnsNamespaceResponse: UpdatePublicDnsNamespaceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314UpdatepublicdnsnamespaceModel.UpdatePublicDnsNamespaceHeaders,
      body: 'UpdatePublicDnsNamespaceRequest',
      response: {
        200: 'UpdatePublicDnsNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceNotFound',
        482: 'ResourceInUse',
        483: 'DuplicateRequest',
      },
      detail: {
        tags: [],
        description: 'Updates a public DNS namespace.',
        operationId: 'UpdatePublicDnsNamespace',
      },
    },
  )
