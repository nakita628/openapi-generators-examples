import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DnsIpAddrsSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  IpAddrSchema,
  RemoteDomainNameSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UpdateConditionalForwarderRequestSchema,
  UpdateConditionalForwarderResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdateconditionalforwarderModel } from './model'

export const xAmzTargetDirectoryservice20150416Updateconditionalforwarder = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DnsIpAddrs: DnsIpAddrsSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddr: IpAddrSchema,
    RemoteDomainName: RemoteDomainNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UpdateConditionalForwarderRequest: UpdateConditionalForwarderRequestSchema,
    UpdateConditionalForwarderResult: UpdateConditionalForwarderResultSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416UpdateconditionalforwarderModel.UpdateConditionalForwarderHeaders,
      body: 'UpdateConditionalForwarderRequest',
      response: {
        200: 'UpdateConditionalForwarderResult',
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
          'Updates a conditional forwarder that has been set up for your Amazon Web Services directory.',
        operationId: 'UpdateConditionalForwarder',
      },
    },
  )
