import { Elysia } from 'elysia'
import {
  CreatePrivateDnsNamespaceRequestSchema,
  CreatePrivateDnsNamespaceResponseSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceAlreadyExistsSchema,
  NamespaceNamePrivateSchema,
  OperationIdSchema,
  PrivateDnsNamespacePropertiesSchema,
  PrivateDnsPropertiesMutableSchema,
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
import { XAmzTargetRoute53autonamingV20170314CreateprivatednsnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Createprivatednsnamespace = new Elysia()
  .model({
    CreatePrivateDnsNamespaceRequest: CreatePrivateDnsNamespaceRequestSchema,
    CreatePrivateDnsNamespaceResponse: CreatePrivateDnsNamespaceResponseSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceAlreadyExists: NamespaceAlreadyExistsSchema,
    NamespaceNamePrivate: NamespaceNamePrivateSchema,
    OperationId: OperationIdSchema,
    PrivateDnsNamespaceProperties: PrivateDnsNamespacePropertiesSchema,
    PrivateDnsPropertiesMutable: PrivateDnsPropertiesMutableSchema,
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
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314CreateprivatednsnamespaceModel.CreatePrivateDnsNamespaceHeaders,
      body: 'CreatePrivateDnsNamespaceRequest',
      response: {
        200: 'CreatePrivateDnsNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceAlreadyExists',
        482: 'ResourceLimitExceeded',
        483: 'DuplicateRequest',
        484: 'TooManyTagsException',
      },
      detail: {
        tags: [],
        description:
          'Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. Service instances that are registered using a private DNS namespace can be discovered using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.',
        operationId: 'CreatePrivateDnsNamespace',
      },
    },
  )
