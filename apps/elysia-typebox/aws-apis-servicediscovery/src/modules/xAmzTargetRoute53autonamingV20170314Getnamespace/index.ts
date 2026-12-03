import { Elysia } from 'elysia'
import {
  ArnSchema,
  DnsPropertiesSchema,
  GetNamespaceRequestSchema,
  GetNamespaceResponseSchema,
  HttpPropertiesSchema,
  InvalidInputSchema,
  NamespaceSchema,
  NamespaceNameSchema,
  NamespaceNotFoundSchema,
  NamespacePropertiesSchema,
  NamespaceTypeSchema,
  RecordTTLSchema,
  ResourceCountSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  SOASchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314GetnamespaceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Getnamespace = new Elysia()
  .model({
    Arn: ArnSchema,
    DnsProperties: DnsPropertiesSchema,
    GetNamespaceRequest: GetNamespaceRequestSchema,
    GetNamespaceResponse: GetNamespaceResponseSchema,
    HttpProperties: HttpPropertiesSchema,
    InvalidInput: InvalidInputSchema,
    Namespace: NamespaceSchema,
    NamespaceName: NamespaceNameSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    NamespaceProperties: NamespacePropertiesSchema,
    NamespaceType: NamespaceTypeSchema,
    RecordTTL: RecordTTLSchema,
    ResourceCount: ResourceCountSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    SOA: SOASchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314GetnamespaceModel.GetNamespaceHeaders,
    body: 'GetNamespaceRequest',
    response: { 200: 'GetNamespaceResponse', 480: 'InvalidInput', 481: 'NamespaceNotFound' },
    detail: {
      tags: [],
      description: 'Gets information about a namespace.',
      operationId: 'GetNamespace',
    },
  })
