import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  ConditionalForwarderSchema,
  ConditionalForwardersSchema,
  DescribeConditionalForwardersRequestSchema,
  DescribeConditionalForwardersResultSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DnsIpAddrsSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  IpAddrSchema,
  RemoteDomainNameSchema,
  RemoteDomainNamesSchema,
  ReplicationScopeSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeconditionalforwardersModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeconditionalforwarders = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    ConditionalForwarder: ConditionalForwarderSchema,
    ConditionalForwarders: ConditionalForwardersSchema,
    DescribeConditionalForwardersRequest: DescribeConditionalForwardersRequestSchema,
    DescribeConditionalForwardersResult: DescribeConditionalForwardersResultSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DnsIpAddrs: DnsIpAddrsSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddr: IpAddrSchema,
    RemoteDomainName: RemoteDomainNameSchema,
    RemoteDomainNames: RemoteDomainNamesSchema,
    ReplicationScope: ReplicationScopeSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DescribeconditionalforwardersModel.DescribeConditionalForwardersHeaders,
      body: 'DescribeConditionalForwardersRequest',
      response: {
        200: 'DescribeConditionalForwardersResult',
        480: 'EntityDoesNotExistException',
        481: 'DirectoryUnavailableException',
        482: 'InvalidParameterException',
        483: 'UnsupportedOperationException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Obtains information about the conditional forwarders for this account.</p> <p>If no input parameters are provided for RemoteDomainNames, this request describes all conditional forwarders for the specified directory ID.</p>',
        operationId: 'DescribeConditionalForwarders',
      },
    },
  )
