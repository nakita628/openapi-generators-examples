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
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  MobileDeviceAccessRuleDescriptionSchema,
  MobileDeviceAccessRuleEffectSchema,
  MobileDeviceAccessRuleIdSchema,
  MobileDeviceAccessRuleNameSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UpdateMobileDeviceAccessRuleRequestSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdatemobiledeviceaccessruleModel } from './model'

export const xAmzTargetWorkmailserviceUpdatemobiledeviceaccessrule = new Elysia()
  .model({
    DeviceModel: DeviceModelSchema,
    DeviceModelList: DeviceModelListSchema,
    DeviceOperatingSystem: DeviceOperatingSystemSchema,
    DeviceOperatingSystemList: DeviceOperatingSystemListSchema,
    DeviceType: DeviceTypeSchema,
    DeviceTypeList: DeviceTypeListSchema,
    DeviceUserAgent: DeviceUserAgentSchema,
    DeviceUserAgentList: DeviceUserAgentListSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MobileDeviceAccessRuleDescription: MobileDeviceAccessRuleDescriptionSchema,
    MobileDeviceAccessRuleEffect: MobileDeviceAccessRuleEffectSchema,
    MobileDeviceAccessRuleId: MobileDeviceAccessRuleIdSchema,
    MobileDeviceAccessRuleName: MobileDeviceAccessRuleNameSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UpdateMobileDeviceAccessRuleRequest: UpdateMobileDeviceAccessRuleRequestSchema,
    UpdateMobileDeviceAccessRuleResponse: UpdateMobileDeviceAccessRuleResponseSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceUpdatemobiledeviceaccessruleModel.UpdateMobileDeviceAccessRuleHeaders,
    body: 'UpdateMobileDeviceAccessRuleRequest',
    response: {
      200: 'UpdateMobileDeviceAccessRuleResponse',
      480: 'InvalidParameterException',
      481: 'EntityNotFoundException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Updates a mobile device access rule for the specified WorkMail organization.',
      operationId: 'UpdateMobileDeviceAccessRule',
    },
  })
