import { Elysia } from 'elysia'
import {
  AuditDestinationARNSchema,
  CacheAttributesSchema,
  CacheStaleTimeoutInSecondsSchema,
  DescribeFileSystemAssociationsInputSchema,
  DescribeFileSystemAssociationsOutputSchema,
  EndpointNetworkConfigurationSchema,
  FileSystemAssociationARNSchema,
  FileSystemAssociationARNListSchema,
  FileSystemAssociationInfoSchema,
  FileSystemAssociationInfoListSchema,
  FileSystemAssociationStatusSchema,
  FileSystemAssociationStatusDetailSchema,
  FileSystemAssociationStatusDetailsSchema,
  FileSystemAssociationSyncErrorCodeSchema,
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
import { XAmzTargetStoragegateway20130630DescribefilesystemassociationsModel } from './model'

export const xAmzTargetStoragegateway20130630Describefilesystemassociations = new Elysia()
  .model({
    AuditDestinationARN: AuditDestinationARNSchema,
    CacheAttributes: CacheAttributesSchema,
    CacheStaleTimeoutInSeconds: CacheStaleTimeoutInSecondsSchema,
    DescribeFileSystemAssociationsInput: DescribeFileSystemAssociationsInputSchema,
    DescribeFileSystemAssociationsOutput: DescribeFileSystemAssociationsOutputSchema,
    EndpointNetworkConfiguration: EndpointNetworkConfigurationSchema,
    FileSystemAssociationARN: FileSystemAssociationARNSchema,
    FileSystemAssociationARNList: FileSystemAssociationARNListSchema,
    FileSystemAssociationInfo: FileSystemAssociationInfoSchema,
    FileSystemAssociationInfoList: FileSystemAssociationInfoListSchema,
    FileSystemAssociationStatus: FileSystemAssociationStatusSchema,
    FileSystemAssociationStatusDetail: FileSystemAssociationStatusDetailSchema,
    FileSystemAssociationStatusDetails: FileSystemAssociationStatusDetailsSchema,
    FileSystemAssociationSyncErrorCode: FileSystemAssociationSyncErrorCodeSchema,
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
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribefilesystemassociationsModel.DescribeFileSystemAssociationsHeaders,
      body: 'DescribeFileSystemAssociationsInput',
      response: {
        200: 'DescribeFileSystemAssociationsOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Gets the file system association information. This operation is only supported for FSx File Gateways.',
        operationId: 'DescribeFileSystemAssociations',
      },
    },
  )
