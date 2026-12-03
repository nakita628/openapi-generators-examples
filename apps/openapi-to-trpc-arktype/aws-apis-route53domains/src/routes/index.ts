import { initTRPC } from '@trpc/server'
import { XAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountRouter } from './x-amz-target-route53-domains-v20140515-accept-domain-transfer-from-another-aws-account'
import { XAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainRouter } from './x-amz-target-route53-domains-v20140515-associate-delegation-signer-to-domain'
import { XAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountRouter } from './x-amz-target-route53-domains-v20140515-cancel-domain-transfer-to-another-aws-account'
import { XAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityRouter } from './x-amz-target-route53-domains-v20140515-check-domain-availability'
import { XAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityRouter } from './x-amz-target-route53-domains-v20140515-check-domain-transferability'
import { XAmzTargetRoute53DomainsV20140515DeleteDomainRouter } from './x-amz-target-route53-domains-v20140515-delete-domain'
import { XAmzTargetRoute53DomainsV20140515DeleteTagsForDomainRouter } from './x-amz-target-route53-domains-v20140515-delete-tags-for-domain'
import { XAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewRouter } from './x-amz-target-route53-domains-v20140515-disable-domain-auto-renew'
import { XAmzTargetRoute53DomainsV20140515DisableDomainTransferLockRouter } from './x-amz-target-route53-domains-v20140515-disable-domain-transfer-lock'
import { XAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainRouter } from './x-amz-target-route53-domains-v20140515-disassociate-delegation-signer-from-domain'
import { XAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewRouter } from './x-amz-target-route53-domains-v20140515-enable-domain-auto-renew'
import { XAmzTargetRoute53DomainsV20140515EnableDomainTransferLockRouter } from './x-amz-target-route53-domains-v20140515-enable-domain-transfer-lock'
import { XAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusRouter } from './x-amz-target-route53-domains-v20140515-get-contact-reachability-status'
import { XAmzTargetRoute53DomainsV20140515GetDomainDetailRouter } from './x-amz-target-route53-domains-v20140515-get-domain-detail'
import { XAmzTargetRoute53DomainsV20140515GetDomainSuggestionsRouter } from './x-amz-target-route53-domains-v20140515-get-domain-suggestions'
import { XAmzTargetRoute53DomainsV20140515GetOperationDetailRouter } from './x-amz-target-route53-domains-v20140515-get-operation-detail'
import { XAmzTargetRoute53DomainsV20140515ListDomainsRouter } from './x-amz-target-route53-domains-v20140515-list-domains'
import { XAmzTargetRoute53DomainsV20140515ListOperationsRouter } from './x-amz-target-route53-domains-v20140515-list-operations'
import { XAmzTargetRoute53DomainsV20140515ListPricesRouter } from './x-amz-target-route53-domains-v20140515-list-prices'
import { XAmzTargetRoute53DomainsV20140515ListTagsForDomainRouter } from './x-amz-target-route53-domains-v20140515-list-tags-for-domain'
import { XAmzTargetRoute53DomainsV20140515PushDomainRouter } from './x-amz-target-route53-domains-v20140515-push-domain'
import { XAmzTargetRoute53DomainsV20140515RegisterDomainRouter } from './x-amz-target-route53-domains-v20140515-register-domain'
import { XAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountRouter } from './x-amz-target-route53-domains-v20140515-reject-domain-transfer-from-another-aws-account'
import { XAmzTargetRoute53DomainsV20140515RenewDomainRouter } from './x-amz-target-route53-domains-v20140515-renew-domain'
import { XAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailRouter } from './x-amz-target-route53-domains-v20140515-resend-contact-reachability-email'
import { XAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationRouter } from './x-amz-target-route53-domains-v20140515-resend-operation-authorization'
import { XAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeRouter } from './x-amz-target-route53-domains-v20140515-retrieve-domain-auth-code'
import { XAmzTargetRoute53DomainsV20140515TransferDomainRouter } from './x-amz-target-route53-domains-v20140515-transfer-domain'
import { XAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountRouter } from './x-amz-target-route53-domains-v20140515-transfer-domain-to-another-aws-account'
import { XAmzTargetRoute53DomainsV20140515UpdateDomainContactRouter } from './x-amz-target-route53-domains-v20140515-update-domain-contact'
import { XAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyRouter } from './x-amz-target-route53-domains-v20140515-update-domain-contact-privacy'
import { XAmzTargetRoute53DomainsV20140515UpdateDomainNameserversRouter } from './x-amz-target-route53-domains-v20140515-update-domain-nameservers'
import { XAmzTargetRoute53DomainsV20140515UpdateTagsForDomainRouter } from './x-amz-target-route53-domains-v20140515-update-tags-for-domain'
import { XAmzTargetRoute53DomainsV20140515ViewBillingRouter } from './x-amz-target-route53-domains-v20140515-view-billing'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount:
    XAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountRouter,
  XAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain:
    XAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainRouter,
  XAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount:
    XAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountRouter,
  XAmzTargetRoute53DomainsV20140515CheckDomainAvailability:
    XAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityRouter,
  XAmzTargetRoute53DomainsV20140515CheckDomainTransferability:
    XAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityRouter,
  XAmzTargetRoute53DomainsV20140515DeleteDomain:
    XAmzTargetRoute53DomainsV20140515DeleteDomainRouter,
  XAmzTargetRoute53DomainsV20140515DeleteTagsForDomain:
    XAmzTargetRoute53DomainsV20140515DeleteTagsForDomainRouter,
  XAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew:
    XAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewRouter,
  XAmzTargetRoute53DomainsV20140515DisableDomainTransferLock:
    XAmzTargetRoute53DomainsV20140515DisableDomainTransferLockRouter,
  XAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain:
    XAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainRouter,
  XAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew:
    XAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewRouter,
  XAmzTargetRoute53DomainsV20140515EnableDomainTransferLock:
    XAmzTargetRoute53DomainsV20140515EnableDomainTransferLockRouter,
  XAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus:
    XAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusRouter,
  XAmzTargetRoute53DomainsV20140515GetDomainDetail:
    XAmzTargetRoute53DomainsV20140515GetDomainDetailRouter,
  XAmzTargetRoute53DomainsV20140515GetDomainSuggestions:
    XAmzTargetRoute53DomainsV20140515GetDomainSuggestionsRouter,
  XAmzTargetRoute53DomainsV20140515GetOperationDetail:
    XAmzTargetRoute53DomainsV20140515GetOperationDetailRouter,
  XAmzTargetRoute53DomainsV20140515ListDomains: XAmzTargetRoute53DomainsV20140515ListDomainsRouter,
  XAmzTargetRoute53DomainsV20140515ListOperations:
    XAmzTargetRoute53DomainsV20140515ListOperationsRouter,
  XAmzTargetRoute53DomainsV20140515ListPrices: XAmzTargetRoute53DomainsV20140515ListPricesRouter,
  XAmzTargetRoute53DomainsV20140515ListTagsForDomain:
    XAmzTargetRoute53DomainsV20140515ListTagsForDomainRouter,
  XAmzTargetRoute53DomainsV20140515PushDomain: XAmzTargetRoute53DomainsV20140515PushDomainRouter,
  XAmzTargetRoute53DomainsV20140515RegisterDomain:
    XAmzTargetRoute53DomainsV20140515RegisterDomainRouter,
  XAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount:
    XAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountRouter,
  XAmzTargetRoute53DomainsV20140515RenewDomain: XAmzTargetRoute53DomainsV20140515RenewDomainRouter,
  XAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail:
    XAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailRouter,
  XAmzTargetRoute53DomainsV20140515ResendOperationAuthorization:
    XAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationRouter,
  XAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode:
    XAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeRouter,
  XAmzTargetRoute53DomainsV20140515TransferDomain:
    XAmzTargetRoute53DomainsV20140515TransferDomainRouter,
  XAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount:
    XAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountRouter,
  XAmzTargetRoute53DomainsV20140515UpdateDomainContact:
    XAmzTargetRoute53DomainsV20140515UpdateDomainContactRouter,
  XAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacy:
    XAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyRouter,
  XAmzTargetRoute53DomainsV20140515UpdateDomainNameservers:
    XAmzTargetRoute53DomainsV20140515UpdateDomainNameserversRouter,
  XAmzTargetRoute53DomainsV20140515UpdateTagsForDomain:
    XAmzTargetRoute53DomainsV20140515UpdateTagsForDomainRouter,
  XAmzTargetRoute53DomainsV20140515ViewBilling: XAmzTargetRoute53DomainsV20140515ViewBillingRouter,
})
