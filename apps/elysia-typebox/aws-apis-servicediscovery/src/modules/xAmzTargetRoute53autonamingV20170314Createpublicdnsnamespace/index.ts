import { Elysia } from 'elysia'
import {
  CreatePublicDnsNamespaceRequestSchema,
  CreatePublicDnsNamespaceResponseSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceAlreadyExistsSchema,
  NamespaceNamePublicSchema,
  OperationIdSchema,
  PublicDnsNamespacePropertiesSchema,
  PublicDnsPropertiesMutableSchema,
  RecordTTLSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourceLimitExceededSchema,
  SOASchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314CreatepublicdnsnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Createpublicdnsnamespace = new Elysia()
  .model({
    CreatePublicDnsNamespaceRequest: CreatePublicDnsNamespaceRequestSchema,
    CreatePublicDnsNamespaceResponse: CreatePublicDnsNamespaceResponseSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceAlreadyExists: NamespaceAlreadyExistsSchema,
    NamespaceNamePublic: NamespaceNamePublicSchema,
    OperationId: OperationIdSchema,
    PublicDnsNamespaceProperties: PublicDnsNamespacePropertiesSchema,
    PublicDnsPropertiesMutable: PublicDnsPropertiesMutableSchema,
    RecordTTL: RecordTTLSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    SOA: SOASchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314CreatepublicdnsnamespaceModel.CreatePublicDnsNamespaceHeaders,
      body: 'CreatePublicDnsNamespaceRequest',
      response: {
        200: 'CreatePublicDnsNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceAlreadyExists',
        482: 'ResourceLimitExceeded',
        483: 'DuplicateRequest',
        484: 'TooManyTagsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. You can discover instances that were registered with a public DNS namespace by using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p> <important> <p>The <code>CreatePublicDnsNamespace</code> API operation is not supported in the Amazon Web Services GovCloud (US) Regions.</p> </important>',
        operationId: 'CreatePublicDnsNamespace',
      },
    },
  )
