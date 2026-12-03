import { Elysia } from 'elysia'
import {
  CreateMobileDeviceAccessRuleRequestSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
  DeviceModelSchema,
  DeviceModelListSchema,
  DeviceOperatingSystemSchema,
  DeviceOperatingSystemListSchema,
  DeviceTypeSchema,
  DeviceTypeListSchema,
  DeviceUserAgentSchema,
  DeviceUserAgentListSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  MobileDeviceAccessRuleIdSchema,
  MobileDeviceAccessRuleNameSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreatemobiledeviceaccessruleModel } from './model'

export const xAmzTargetWorkmailserviceCreatemobiledeviceaccessrule = new Elysia()
  .model({
    CreateMobileDeviceAccessRuleRequest: CreateMobileDeviceAccessRuleRequestSchema,
    CreateMobileDeviceAccessRuleResponse: CreateMobileDeviceAccessRuleResponseSchema,
    DeviceModel: DeviceModelSchema,
    DeviceModelList: DeviceModelListSchema,
    DeviceOperatingSystem: DeviceOperatingSystemSchema,
    DeviceOperatingSystemList: DeviceOperatingSystemListSchema,
    DeviceType: DeviceTypeSchema,
    DeviceTypeList: DeviceTypeListSchema,
    DeviceUserAgent: DeviceUserAgentSchema,
    DeviceUserAgentList: DeviceUserAgentListSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    MobileDeviceAccessRuleId: MobileDeviceAccessRuleIdSchema,
    MobileDeviceAccessRuleName: MobileDeviceAccessRuleNameSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceCreatemobiledeviceaccessruleModel.CreateMobileDeviceAccessRuleHeaders,
    body: 'CreateMobileDeviceAccessRuleRequest',
    response: {
      200: 'CreateMobileDeviceAccessRuleResponse',
      480: 'InvalidParameterException',
      481: 'LimitExceededException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new mobile device access rule for the specified WorkMail organization.',
      operationId: 'CreateMobileDeviceAccessRule',
    },
  })
