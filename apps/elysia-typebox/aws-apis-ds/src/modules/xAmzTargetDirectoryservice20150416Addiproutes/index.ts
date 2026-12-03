import { Elysia } from 'elysia'
import {
  AddIpRoutesRequestSchema,
  AddIpRoutesResultSchema,
  CidrIpSchema,
  ClientExceptionSchema,
  DescriptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  IpRouteSchema,
  IpRouteLimitExceededExceptionSchema,
  IpRoutesSchema,
  ServiceExceptionSchema,
  UpdateSecurityGroupForDirectoryControllersSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416AddiproutesModel } from './model'

export const xAmzTargetDirectoryservice20150416Addiproutes = new Elysia()
  .model({
    AddIpRoutesRequest: AddIpRoutesRequestSchema,
    AddIpRoutesResult: AddIpRoutesResultSchema,
    CidrIp: CidrIpSchema,
    ClientException: ClientExceptionSchema,
    Description: DescriptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpRoute: IpRouteSchema,
    IpRouteLimitExceededException: IpRouteLimitExceededExceptionSchema,
    IpRoutes: IpRoutesSchema,
    ServiceException: ServiceExceptionSchema,
    UpdateSecurityGroupForDirectoryControllers: UpdateSecurityGroupForDirectoryControllersSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.AddIpRoutes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416AddiproutesModel.AddIpRoutesHeaders,
    body: 'AddIpRoutesRequest',
    response: {
      200: 'AddIpRoutesResult',
      480: 'EntityDoesNotExistException',
      481: 'EntityAlreadyExistsException',
      482: 'InvalidParameterException',
      483: 'DirectoryUnavailableException',
      484: 'IpRouteLimitExceededException',
      485: 'ClientException',
      486: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. <i>AddIpRoutes</i> adds this address block. You can also use <i>AddIpRoutes</i> to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. </p> <p>Before you call <i>AddIpRoutes</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>AddIpRoutes</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      operationId: 'AddIpRoutes',
    },
  })
