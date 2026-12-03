import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateTrustRequestSchema,
  CreateTrustResultSchema,
  DirectoryIdSchema,
  DnsIpAddrsSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  IpAddrSchema,
  RemoteDomainNameSchema,
  SelectiveAuthSchema,
  ServiceExceptionSchema,
  TrustDirectionSchema,
  TrustIdSchema,
  TrustPasswordSchema,
  TrustTypeSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatetrustModel } from './model'

export const xAmzTargetDirectoryservice20150416Createtrust = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateTrustRequest: CreateTrustRequestSchema,
    CreateTrustResult: CreateTrustResultSchema,
    DirectoryId: DirectoryIdSchema,
    DnsIpAddrs: DnsIpAddrsSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddr: IpAddrSchema,
    RemoteDomainName: RemoteDomainNameSchema,
    SelectiveAuth: SelectiveAuthSchema,
    ServiceException: ServiceExceptionSchema,
    TrustDirection: TrustDirectionSchema,
    TrustId: TrustIdSchema,
    TrustPassword: TrustPasswordSchema,
    TrustType: TrustTypeSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.CreateTrust', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416CreatetrustModel.CreateTrustHeaders,
    body: 'CreateTrustRequest',
    response: {
      200: 'CreateTrustResult',
      480: 'EntityAlreadyExistsException',
      481: 'EntityDoesNotExistException',
      482: 'InvalidParameterException',
      483: 'ClientException',
      484: 'ServiceException',
      485: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain. You can create either a forest trust or an external trust.</p>',
      operationId: 'CreateTrust',
    },
  })
