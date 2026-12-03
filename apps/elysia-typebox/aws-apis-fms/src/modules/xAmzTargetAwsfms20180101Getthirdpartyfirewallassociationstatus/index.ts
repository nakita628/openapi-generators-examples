import { Elysia } from 'elysia'
import {
  GetThirdPartyFirewallAssociationStatusRequestSchema,
  GetThirdPartyFirewallAssociationStatusResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  MarketplaceSubscriptionOnboardingStatusSchema,
  ResourceNotFoundExceptionSchema,
  ThirdPartyFirewallSchema,
  ThirdPartyFirewallAssociationStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetthirdpartyfirewallassociationstatusModel } from './model'

export const xAmzTargetAwsfms20180101Getthirdpartyfirewallassociationstatus = new Elysia()
  .model({
    GetThirdPartyFirewallAssociationStatusRequest:
      GetThirdPartyFirewallAssociationStatusRequestSchema,
    GetThirdPartyFirewallAssociationStatusResponse:
      GetThirdPartyFirewallAssociationStatusResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    MarketplaceSubscriptionOnboardingStatus: MarketplaceSubscriptionOnboardingStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThirdPartyFirewall: ThirdPartyFirewallSchema,
    ThirdPartyFirewallAssociationStatus: ThirdPartyFirewallAssociationStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsfms20180101GetthirdpartyfirewallassociationstatusModel.GetThirdPartyFirewallAssociationStatusHeaders,
      body: 'GetThirdPartyFirewallAssociationStatusRequest',
      response: {
        200: 'GetThirdPartyFirewallAssociationStatusResponse',
        480: 'InvalidOperationException',
        481: 'InvalidInputException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant.',
        operationId: 'GetThirdPartyFirewallAssociationStatus',
      },
    },
  )
