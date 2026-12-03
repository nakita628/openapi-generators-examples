import { Elysia, t } from 'elysia'
import {
  DisassociateAdminAccountRequestSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DisassociateadminaccountModel } from './model'

export const xAmzTargetAwsfms20180101Disassociateadminaccount = new Elysia()
  .model({
    DisassociateAdminAccountRequest: DisassociateAdminAccountRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101DisassociateadminaccountModel.DisassociateAdminAccountHeaders,
    body: 'DisassociateAdminAccountRequest',
    response: {
      200: t.Void(),
      480: 'InvalidOperationException',
      481: 'ResourceNotFoundException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a <a>PutAdminAccount</a> request. To set an account as a default administrator account, you must submit an <a>AssociateAdminAccount</a> request.</p> <p>Disassociation of the default administrator account follows the first in, last out principle. If you are the default administrator, all Firewall Manager administrators within the organization must first disassociate their accounts before you can disassociate your account.</p>',
      operationId: 'DisassociateAdminAccount',
    },
  })
