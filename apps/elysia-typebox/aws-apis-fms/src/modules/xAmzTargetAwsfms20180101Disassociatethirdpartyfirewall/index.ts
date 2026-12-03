import { Elysia } from 'elysia'
import {
  DisassociateThirdPartyFirewallRequestSchema,
  DisassociateThirdPartyFirewallResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThirdPartyFirewallSchema,
  ThirdPartyFirewallAssociationStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel } from './model'

export const xAmzTargetAwsfms20180101Disassociatethirdpartyfirewall = new Elysia()
  .model({
    DisassociateThirdPartyFirewallRequest: DisassociateThirdPartyFirewallRequestSchema,
    DisassociateThirdPartyFirewallResponse: DisassociateThirdPartyFirewallResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThirdPartyFirewall: ThirdPartyFirewallSchema,
    ThirdPartyFirewallAssociationStatus: ThirdPartyFirewallAssociationStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsfms20180101DisassociatethirdpartyfirewallModel.DisassociateThirdPartyFirewallHeaders,
      body: 'DisassociateThirdPartyFirewallRequest',
      response: {
        200: 'DisassociateThirdPartyFirewallResponse',
        480: 'InvalidOperationException',
        481: 'InvalidInputException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call <code>DisassociateThirdPartyFirewall</code>, the third-party firewall vendor deletes all of the firewalls that are associated with the account.',
        operationId: 'DisassociateThirdPartyFirewall',
      },
    },
  )
