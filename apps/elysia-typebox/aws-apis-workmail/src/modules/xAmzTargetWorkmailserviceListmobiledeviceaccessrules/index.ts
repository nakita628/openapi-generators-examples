import { Elysia } from 'elysia'
import {
  DeviceModelSchema,
  DeviceModelListSchema,
  DeviceOperatingSystemSchema,
  DeviceOperatingSystemListSchema,
  DeviceTypeSchema,
  DeviceTypeListSchema,
  DeviceUserAgentSchema,
  DeviceUserAgentListSchema,
  InvalidParameterExceptionSchema,
  ListMobileDeviceAccessRulesRequestSchema,
  ListMobileDeviceAccessRulesResponseSchema,
  MobileDeviceAccessRuleSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  MobileDeviceAccessRuleIdSchema,
  MobileDeviceAccessRuleNameSchema,
  MobileDeviceAccessRulesListSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListmobiledeviceaccessrulesModel } from './model'

export const xAmzTargetWorkmailserviceListmobiledeviceaccessrules = new Elysia()
  .model({
    DeviceModel: DeviceModelSchema,
    DeviceModelList: DeviceModelListSchema,
    DeviceOperatingSystem: DeviceOperatingSystemSchema,
    DeviceOperatingSystemList: DeviceOperatingSystemListSchema,
    DeviceType: DeviceTypeSchema,
    DeviceTypeList: DeviceTypeListSchema,
    DeviceUserAgent: DeviceUserAgentSchema,
    DeviceUserAgentList: DeviceUserAgentListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListMobileDeviceAccessRulesRequest: ListMobileDeviceAccessRulesRequestSchema,
    ListMobileDeviceAccessRulesResponse: ListMobileDeviceAccessRulesResponseSchema,
    MobileDeviceAccessRule: MobileDeviceAccessRuleSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    MobileDeviceAccessRuleId: MobileDeviceAccessRuleIdSchema,
    MobileDeviceAccessRuleName: MobileDeviceAccessRuleNameSchema,
    MobileDeviceAccessRulesList: MobileDeviceAccessRulesListSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceListmobiledeviceaccessrulesModel.ListMobileDeviceAccessRulesHeaders,
    body: 'ListMobileDeviceAccessRulesRequest',
    response: {
      200: 'ListMobileDeviceAccessRulesResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Lists the mobile device access rules for the specified WorkMail organization.',
      operationId: 'ListMobileDeviceAccessRules',
    },
  })
