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
  UpdateFirewallPolicyChangeProtectionRequestSchema,
  UpdateFirewallPolicyChangeProtectionResponseSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdatefirewallpolicychangeprotectionModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updatefirewallpolicychangeprotection = new Elysia()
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
    UpdateFirewallPolicyChangeProtectionRequest: UpdateFirewallPolicyChangeProtectionRequestSchema,
    UpdateFirewallPolicyChangeProtectionResponse:
      UpdateFirewallPolicyChangeProtectionResponseSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdatefirewallpolicychangeprotectionModel.UpdateFirewallPolicyChangeProtectionHeaders,
      body: 'UpdateFirewallPolicyChangeProtectionRequest',
      response: {
        200: 'UpdateFirewallPolicyChangeProtectionResponse',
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
          "Modifies the flag, <code>ChangeProtection</code>, which indicates whether it is possible to change the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use.",
        operationId: 'UpdateFirewallPolicyChangeProtection',
      },
    },
  )
