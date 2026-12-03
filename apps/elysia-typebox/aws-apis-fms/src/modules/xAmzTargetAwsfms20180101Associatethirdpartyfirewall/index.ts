import { Elysia } from 'elysia'
import {
  AssociateThirdPartyFirewallRequestSchema,
  AssociateThirdPartyFirewallResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThirdPartyFirewallSchema,
  ThirdPartyFirewallAssociationStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101AssociatethirdpartyfirewallModel } from './model'

export const xAmzTargetAwsfms20180101Associatethirdpartyfirewall = new Elysia()
  .model({
    AssociateThirdPartyFirewallRequest: AssociateThirdPartyFirewallRequestSchema,
    AssociateThirdPartyFirewallResponse: AssociateThirdPartyFirewallResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThirdPartyFirewall: ThirdPartyFirewallSchema,
    ThirdPartyFirewallAssociationStatus: ThirdPartyFirewallAssociationStatusSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsfms20180101AssociatethirdpartyfirewallModel.AssociateThirdPartyFirewallHeaders,
    body: 'AssociateThirdPartyFirewallRequest',
    response: {
      200: 'AssociateThirdPartyFirewallResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        "Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account.",
      operationId: 'AssociateThirdPartyFirewall',
    },
  })
