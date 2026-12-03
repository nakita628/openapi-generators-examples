import { Elysia } from 'elysia'
import {
  AssociateFileSystemInputSchema,
  AssociateFileSystemOutputSchema,
  AuditDestinationARNSchema,
  CacheAttributesSchema,
  CacheStaleTimeoutInSecondsSchema,
  ClientTokenSchema,
  DomainUserNameSchema,
  DomainUserPasswordSchema,
  EndpointNetworkConfigurationSchema,
  FileSystemAssociationARNSchema,
  FileSystemLocationARNSchema,
  GatewayARNSchema,
  IPV4AddressSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  IpAddressListSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AssociatefilesystemModel } from './model'

export const xAmzTargetStoragegateway20130630Associatefilesystem = new Elysia()
  .model({
    AssociateFileSystemInput: AssociateFileSystemInputSchema,
    AssociateFileSystemOutput: AssociateFileSystemOutputSchema,
    AuditDestinationARN: AuditDestinationARNSchema,
    CacheAttributes: CacheAttributesSchema,
    CacheStaleTimeoutInSeconds: CacheStaleTimeoutInSecondsSchema,
    ClientToken: ClientTokenSchema,
    DomainUserName: DomainUserNameSchema,
    DomainUserPassword: DomainUserPasswordSchema,
    EndpointNetworkConfiguration: EndpointNetworkConfigurationSchema,
    FileSystemAssociationARN: FileSystemAssociationARNSchema,
    FileSystemLocationARN: FileSystemLocationARNSchema,
    GatewayARN: GatewayARNSchema,
    IPV4Address: IPV4AddressSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    IpAddressList: IpAddressListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AssociatefilesystemModel.AssociateFileSystemHeaders,
    body: 'AssociateFileSystemInput',
    response: {
      200: 'AssociateFileSystemOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type.',
      operationId: 'AssociateFileSystem',
    },
  })
