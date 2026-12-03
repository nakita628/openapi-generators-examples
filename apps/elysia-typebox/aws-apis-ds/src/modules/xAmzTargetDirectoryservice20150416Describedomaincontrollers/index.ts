import { Elysia } from 'elysia'
import {
  AvailabilityZoneSchema,
  ClientExceptionSchema,
  DescribeDomainControllersRequestSchema,
  DescribeDomainControllersResultSchema,
  DirectoryIdSchema,
  DomainControllerSchema,
  DomainControllerIdSchema,
  DomainControllerIdsSchema,
  DomainControllerStatusSchema,
  DomainControllerStatusReasonSchema,
  DomainControllersSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  IpAddrSchema,
  LastUpdatedDateTimeSchema,
  LaunchTimeSchema,
  LimitSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  SubnetIdSchema,
  UnsupportedOperationExceptionSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribedomaincontrollersModel } from './model'

export const xAmzTargetDirectoryservice20150416Describedomaincontrollers = new Elysia()
  .model({
    AvailabilityZone: AvailabilityZoneSchema,
    ClientException: ClientExceptionSchema,
    DescribeDomainControllersRequest: DescribeDomainControllersRequestSchema,
    DescribeDomainControllersResult: DescribeDomainControllersResultSchema,
    DirectoryId: DirectoryIdSchema,
    DomainController: DomainControllerSchema,
    DomainControllerId: DomainControllerIdSchema,
    DomainControllerIds: DomainControllerIdsSchema,
    DomainControllerStatus: DomainControllerStatusSchema,
    DomainControllerStatusReason: DomainControllerStatusReasonSchema,
    DomainControllers: DomainControllersSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddr: IpAddrSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    LaunchTime: LaunchTimeSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    SubnetId: SubnetIdSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    VpcId: VpcIdSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDirectoryservice20150416DescribedomaincontrollersModel.DescribeDomainControllersQuery,
      headers:
        XAmzTargetDirectoryservice20150416DescribedomaincontrollersModel.DescribeDomainControllersHeaders,
      body: 'DescribeDomainControllersRequest',
      response: {
        200: 'DescribeDomainControllersResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterException',
        483: 'ClientException',
        484: 'ServiceException',
        485: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: 'Provides information about any domain controllers in your directory.',
        operationId: 'DescribeDomainControllers',
      },
    },
  )
