import { Elysia } from 'elysia'
import {
  AssociateFirewallPolicyRequestSchema,
  AssociateFirewallPolicyResponseSchema,
  InternalServerErrorSchema,
  InvalidOperationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112AssociatefirewallpolicyModel } from './model'

export const xAmzTargetNetworkfirewall20201112Associatefirewallpolicy = new Elysia()
  .model({
    AssociateFirewallPolicyRequest: AssociateFirewallPolicyRequestSchema,
    AssociateFirewallPolicyResponse: AssociateFirewallPolicyResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112AssociatefirewallpolicyModel.AssociateFirewallPolicyHeaders,
      body: 'AssociateFirewallPolicyRequest',
      response: {
        200: 'AssociateFirewallPolicyResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
        485: 'InvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Associates a <a>FirewallPolicy</a> to a <a>Firewall</a>. </p> <p>A firewall policy defines how to monitor and manage your VPC network traffic, using a collection of inspection rule groups and other settings. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
        operationId: 'AssociateFirewallPolicy',
      },
    },
  )
