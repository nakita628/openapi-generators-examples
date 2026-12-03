import { Elysia } from 'elysia'
import {
  DeviceModelSchema,
  DeviceOperatingSystemSchema,
  DeviceTypeSchema,
  DeviceUserAgentSchema,
  GetMobileDeviceAccessEffectRequestSchema,
  GetMobileDeviceAccessEffectResponseSchema,
  InvalidParameterExceptionSchema,
  MobileDeviceAccessMatchedRuleSchema,
  MobileDeviceAccessMatchedRuleListSchema,
  MobileDeviceAccessRuleEffectSchema,
  MobileDeviceAccessRuleIdSchema,
  MobileDeviceAccessRuleNameSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetmobiledeviceaccesseffectModel } from './model'

export const xAmzTargetWorkmailserviceGetmobiledeviceaccesseffect = new Elysia()
  .model({
    DeviceModel: DeviceModelSchema,
    DeviceOperatingSystem: DeviceOperatingSystemSchema,
    DeviceType: DeviceTypeSchema,
    DeviceUserAgent: DeviceUserAgentSchema,
    GetMobileDeviceAccessEffectRequest: GetMobileDeviceAccessEffectRequestSchema,
    GetMobileDeviceAccessEffectResponse: GetMobileDeviceAccessEffectResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MobileDeviceAccessMatchedRule: MobileDeviceAccessMatchedRuleSchema,
    MobileDeviceAccessMatchedRuleList: MobileDeviceAccessMatchedRuleListSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    MobileDeviceAccessRuleId: MobileDeviceAccessRuleIdSchema,
    MobileDeviceAccessRuleName: MobileDeviceAccessRuleNameSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceGetmobiledeviceaccesseffectModel.GetMobileDeviceAccessEffectHeaders,
    body: 'GetMobileDeviceAccessEffectRequest',
    response: {
      200: 'GetMobileDeviceAccessEffectResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        "Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes.",
      operationId: 'GetMobileDeviceAccessEffect',
    },
  })
