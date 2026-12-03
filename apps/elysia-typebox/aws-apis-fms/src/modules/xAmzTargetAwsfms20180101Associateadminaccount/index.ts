import { Elysia, t } from 'elysia'
import {
  AWSAccountIdSchema,
  AssociateAdminAccountRequestSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101AssociateadminaccountModel } from './model'

export const xAmzTargetAwsfms20180101Associateadminaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AssociateAdminAccountRequest: AssociateAdminAccountRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101AssociateadminaccountModel.AssociateAdminAccountHeaders,
    body: 'AssociateAdminAccountRequest',
    response: {
      200: t.Void(),
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect.</p> <p>For information about working with Firewall Manager administrator accounts, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
      operationId: 'AssociateAdminAccount',
    },
  })
