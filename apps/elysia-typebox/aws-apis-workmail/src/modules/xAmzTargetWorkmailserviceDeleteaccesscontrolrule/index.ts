import { Elysia } from 'elysia'
import {
  AccessControlRuleNameSchema,
  DeleteAccessControlRuleRequestSchema,
  DeleteAccessControlRuleResponseSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteaccesscontrolruleModel } from './model'

export const xAmzTargetWorkmailserviceDeleteaccesscontrolrule = new Elysia()
  .model({
    AccessControlRuleName: AccessControlRuleNameSchema,
    DeleteAccessControlRuleRequest: DeleteAccessControlRuleRequestSchema,
    DeleteAccessControlRuleResponse: DeleteAccessControlRuleResponseSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteAccessControlRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteaccesscontrolruleModel.DeleteAccessControlRuleHeaders,
    body: 'DeleteAccessControlRuleRequest',
    response: {
      200: 'DeleteAccessControlRuleResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an access control rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
      operationId: 'DeleteAccessControlRule',
    },
  })
