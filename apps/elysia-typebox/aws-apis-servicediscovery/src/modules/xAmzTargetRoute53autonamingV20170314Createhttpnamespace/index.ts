import { Elysia } from 'elysia'
import {
  CreateHttpNamespaceRequestSchema,
  CreateHttpNamespaceResponseSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  NamespaceAlreadyExistsSchema,
  NamespaceNameHttpSchema,
  OperationIdSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314CreatehttpnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Createhttpnamespace = new Elysia()
  .model({
    CreateHttpNamespaceRequest: CreateHttpNamespaceRequestSchema,
    CreateHttpNamespaceResponse: CreateHttpNamespaceResponseSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceAlreadyExists: NamespaceAlreadyExistsSchema,
    NamespaceNameHttp: NamespaceNameHttpSchema,
    OperationId: OperationIdSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314CreatehttpnamespaceModel.CreateHttpNamespaceHeaders,
      body: 'CreateHttpNamespaceRequest',
      response: {
        200: 'CreateHttpNamespaceResponse',
        480: 'InvalidInput',
        481: 'NamespaceAlreadyExists',
        482: 'ResourceLimitExceeded',
        483: 'DuplicateRequest',
        484: 'TooManyTagsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a <code>DiscoverInstances</code> request but can\'t be discovered using DNS.</p> <p>For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p>',
        operationId: 'CreateHttpNamespace',
      },
    },
  )
