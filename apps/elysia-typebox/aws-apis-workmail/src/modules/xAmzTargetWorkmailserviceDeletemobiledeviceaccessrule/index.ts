import { Elysia } from 'elysia'
import {
  DeleteMobileDeviceAccessRuleRequestSchema,
  DeleteMobileDeviceAccessRuleResponseSchema,
  InvalidParameterExceptionSchema,
  MobileDeviceAccessRuleIdSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeletemobiledeviceaccessruleModel } from './model'

export const xAmzTargetWorkmailserviceDeletemobiledeviceaccessrule = new Elysia()
  .model({
    DeleteMobileDeviceAccessRuleRequest: DeleteMobileDeviceAccessRuleRequestSchema,
    DeleteMobileDeviceAccessRuleResponse: DeleteMobileDeviceAccessRuleResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MobileDeviceAccessRuleId: MobileDeviceAccessRuleIdSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceDeletemobiledeviceaccessruleModel.DeleteMobileDeviceAccessRuleHeaders,
    body: 'DeleteMobileDeviceAccessRuleRequest',
    response: {
      200: 'DeleteMobileDeviceAccessRuleResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a mobile device access rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
      operationId: 'DeleteMobileDeviceAccessRule',
    },
  })
