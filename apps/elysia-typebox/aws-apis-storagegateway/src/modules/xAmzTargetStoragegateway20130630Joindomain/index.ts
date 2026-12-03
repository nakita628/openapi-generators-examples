import { Elysia } from 'elysia'
import {
  ActiveDirectoryStatusSchema,
  DomainNameSchema,
  DomainUserNameSchema,
  DomainUserPasswordSchema,
  GatewayARNSchema,
  HostSchema,
  HostsSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  JoinDomainInputSchema,
  JoinDomainOutputSchema,
  OrganizationalUnitSchema,
  TimeoutInSecondsSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630JoindomainModel } from './model'

export const xAmzTargetStoragegateway20130630Joindomain = new Elysia()
  .model({
    ActiveDirectoryStatus: ActiveDirectoryStatusSchema,
    DomainName: DomainNameSchema,
    DomainUserName: DomainUserNameSchema,
    DomainUserPassword: DomainUserPasswordSchema,
    GatewayARN: GatewayARNSchema,
    Host: HostSchema,
    Hosts: HostsSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    JoinDomainInput: JoinDomainInputSchema,
    JoinDomainOutput: JoinDomainOutputSchema,
    OrganizationalUnit: OrganizationalUnitSchema,
    TimeoutInSeconds: TimeoutInSecondsSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.JoinDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630JoindomainModel.JoinDomainHeaders,
    body: 'JoinDomainInput',
    response: {
      200: 'JoinDomainOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol.',
      operationId: 'JoinDomain',
    },
  })
