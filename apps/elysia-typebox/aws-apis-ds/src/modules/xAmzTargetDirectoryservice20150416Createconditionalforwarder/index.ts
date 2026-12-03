import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateConditionalForwarderRequestSchema,
  CreateConditionalForwarderResultSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DnsIpAddrsSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  IpAddrSchema,
  RemoteDomainNameSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreateconditionalforwarderModel } from './model'

export const xAmzTargetDirectoryservice20150416Createconditionalforwarder = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateConditionalForwarderRequest: CreateConditionalForwarderRequestSchema,
    CreateConditionalForwarderResult: CreateConditionalForwarderResultSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DnsIpAddrs: DnsIpAddrsSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddr: IpAddrSchema,
    RemoteDomainName: RemoteDomainNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416CreateconditionalforwarderModel.CreateConditionalForwarderHeaders,
      body: 'CreateConditionalForwarderRequest',
      response: {
        200: 'CreateConditionalForwarderResult',
        480: 'EntityAlreadyExistsException',
        481: 'EntityDoesNotExistException',
        482: 'DirectoryUnavailableException',
        483: 'InvalidParameterException',
        484: 'UnsupportedOperationException',
        485: 'ClientException',
        486: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain.',
        operationId: 'CreateConditionalForwarder',
      },
    },
  )
