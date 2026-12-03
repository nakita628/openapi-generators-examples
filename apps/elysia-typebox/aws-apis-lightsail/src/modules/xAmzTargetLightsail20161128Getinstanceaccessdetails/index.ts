import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetInstanceAccessDetailsRequestSchema,
  GetInstanceAccessDetailsResultSchema,
  HostKeyAttributesSchema,
  HostKeysListSchema,
  InstanceAccessDetailsSchema,
  InstanceAccessProtocolSchema,
  InvalidInputExceptionSchema,
  IpAddressSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  PasswordDataSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetinstanceaccessdetailsModel } from './model'

export const xAmzTargetLightsail20161128Getinstanceaccessdetails = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetInstanceAccessDetailsRequest: GetInstanceAccessDetailsRequestSchema,
    GetInstanceAccessDetailsResult: GetInstanceAccessDetailsResultSchema,
    HostKeyAttributes: HostKeyAttributesSchema,
    HostKeysList: HostKeysListSchema,
    InstanceAccessDetails: InstanceAccessDetailsSchema,
    InstanceAccessProtocol: InstanceAccessProtocolSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IpAddress: IpAddressSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    PasswordData: PasswordDataSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128GetinstanceaccessdetailsModel.GetInstanceAccessDetailsHeaders,
    body: 'GetInstanceAccessDetailsRequest',
    response: {
      200: 'GetInstanceAccessDetailsResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'AccountSetupInProgressException',
      486: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns temporary SSH keys you can use to connect to a specific virtual private server, or <i>instance</i>.</p> <p>The <code>get instance access details</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      operationId: 'GetInstanceAccessDetails',
    },
  })
