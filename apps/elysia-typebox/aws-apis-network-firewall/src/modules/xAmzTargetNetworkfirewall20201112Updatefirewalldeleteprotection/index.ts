import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceOwnerCheckExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateFirewallDeleteProtectionRequestSchema,
  UpdateFirewallDeleteProtectionResponseSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdatefirewalldeleteprotectionModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updatefirewalldeleteprotection = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceOwnerCheckException: ResourceOwnerCheckExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFirewallDeleteProtectionRequest: UpdateFirewallDeleteProtectionRequestSchema,
    UpdateFirewallDeleteProtectionResponse: UpdateFirewallDeleteProtectionResponseSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdatefirewalldeleteprotectionModel.UpdateFirewallDeleteProtectionHeaders,
      body: 'UpdateFirewallDeleteProtectionRequest',
      response: {
        200: 'UpdateFirewallDeleteProtectionResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
        485: 'ResourceOwnerCheckException',
      },
      detail: {
        tags: [],
        description:
          "Modifies the flag, <code>DeleteProtection</code>, which indicates whether it is possible to delete the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. ",
        operationId: 'UpdateFirewallDeleteProtection',
      },
    },
  )
