import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddUsagesReminderEventSchema,
  AlertStatusChangedEventSchema,
  AttachedItemCreatedEventSchema,
  AttachedItemDeletedEventSchema,
  AttachedItemUpdatedEventSchema,
  AuthorizationSucceededEventSchema,
  AuthorizationVoidedEventSchema,
  BusinessEntityCreatedEventSchema,
  BusinessEntityDeletedEventSchema,
  BusinessEntityUpdatedEventSchema,
  BusinessRuleActivatedEventSchema,
  BusinessRuleCreatedEventSchema,
  BusinessRuleDeactivatedEventSchema,
  BusinessRuleDeletedEventSchema,
  BusinessRuleReleasedEventSchema,
  BusinessRuleUpdatedEventSchema,
  BusinessRulesetActivatedEventSchema,
  BusinessRulesetCreatedEventSchema,
  BusinessRulesetDeactivatedEventSchema,
  BusinessRulesetDeletedEventSchema,
  BusinessRulesetUpdatedEventSchema,
  CardAddedEventSchema,
  CardDeletedEventSchema,
  CardExpiredEventSchema,
  CardExpiryReminderEventSchema,
  CardUpdatedEventSchema,
  ChargebackInitiatedEventSchema,
  ChargebackLostEventSchema,
  ChargebackWonEventSchema,
  CollectionsDisputeCreatedEventSchema,
  CollectionsDisputeResolvedEventSchema,
  CollectionsDisputeUpdatedEventSchema,
  CollectionsDisputeWithdrawnEventSchema,
  CollectionsPaymentPromiseBrokenEventSchema,
  CollectionsPaymentPromiseCancelledEventSchema,
  CollectionsPaymentPromiseCreatedEventSchema,
  CollectionsPaymentPromiseFulfilledEventSchema,
  CollectionsPaymentPromiseUpdatedEventSchema,
  CollectionsReminderSequenceCompletedEventSchema,
  CollectionsReminderSequenceCreatedEventSchema,
  CollectionsReminderSequencePausedEventSchema,
  CollectionsReminderSequenceResumedEventSchema,
  ContractTermCancelledEventSchema,
  ContractTermCompletedEventSchema,
  ContractTermCreatedEventSchema,
  ContractTermRenewedEventSchema,
  ContractTermTerminatedEventSchema,
  CouponCodesAddedEventSchema,
  CouponCodesDeletedEventSchema,
  CouponCodesUpdatedEventSchema,
  CouponCreatedEventSchema,
  CouponDeletedEventSchema,
  CouponSetCreatedEventSchema,
  CouponSetDeletedEventSchema,
  CouponSetUpdatedEventSchema,
  CouponUpdatedEventSchema,
  CreditNoteCreatedEventSchema,
  CreditNoteCreatedWithBackdatingEventSchema,
  CreditNoteDeletedEventSchema,
  CreditNoteUpdatedEventSchema,
  CustomerBusinessEntityChangedEventSchema,
  CustomerChangedEventSchema,
  CustomerCreatedEventSchema,
  CustomerDeletedEventSchema,
  CustomerEntitlementsUpdatedEventSchema,
  CustomerMovedInEventSchema,
  CustomerMovedOutEventSchema,
  DifferentialPriceCreatedEventSchema,
  DifferentialPriceDeletedEventSchema,
  DifferentialPriceUpdatedEventSchema,
  DunningUpdatedEventSchema,
  EinvoiceCreatedEventSchema,
  EinvoiceUpdatedEventSchema,
  EmailMessageReceivedEventSchema,
  EntitlementOverridesAutoRemovedEventSchema,
  EntitlementOverridesRemovedEventSchema,
  EntitlementOverridesUpdatedEventSchema,
  FeatureActivatedEventSchema,
  FeatureArchivedEventSchema,
  FeatureCreatedEventSchema,
  FeatureDeletedEventSchema,
  FeatureReactivatedEventSchema,
  FeatureUpdatedEventSchema,
  GiftCancelledEventSchema,
  GiftClaimedEventSchema,
  GiftExpiredEventSchema,
  GiftScheduledEventSchema,
  GiftUnclaimedEventSchema,
  GiftUpdatedEventSchema,
  GrantBlocksCreatedEventSchema,
  GrantBlocksUpdatedEventSchema,
  HierarchyCreatedEventSchema,
  HierarchyDeletedEventSchema,
  InvoiceDeletedEventSchema,
  InvoiceGeneratedEventSchema,
  InvoiceGeneratedWithBackdatingEventSchema,
  InvoiceUpdatedEventSchema,
  ItemCreatedEventSchema,
  ItemDeletedEventSchema,
  ItemEntitlementsRemovedEventSchema,
  ItemEntitlementsUpdatedEventSchema,
  ItemFamilyCreatedEventSchema,
  ItemFamilyDeletedEventSchema,
  ItemFamilyUpdatedEventSchema,
  ItemPriceCreatedEventSchema,
  ItemPriceDeletedEventSchema,
  ItemPriceEntitlementsRemovedEventSchema,
  ItemPriceEntitlementsUpdatedEventSchema,
  ItemPriceUpdatedEventSchema,
  ItemUpdatedEventSchema,
  LedgerAccountBalanceUpdatedEventSchema,
  LedgerUpdatedEventSchema,
  MrrUpdatedEventSchema,
  NetdPaymentDueReminderEventSchema,
  OmnichannelOneTimeOrderCreatedEventSchema,
  OmnichannelOneTimeOrderItemCancelledEventSchema,
  OmnichannelSubscriptionCreatedEventSchema,
  OmnichannelSubscriptionImportedEventSchema,
  OmnichannelSubscriptionItemCancellationScheduledEventSchema,
  OmnichannelSubscriptionItemCancelledEventSchema,
  OmnichannelSubscriptionItemChangeScheduledEventSchema,
  OmnichannelSubscriptionItemChangedEventSchema,
  OmnichannelSubscriptionItemDowngradeScheduledEventSchema,
  OmnichannelSubscriptionItemDowngradedEventSchema,
  OmnichannelSubscriptionItemDunningExpiredEventSchema,
  OmnichannelSubscriptionItemDunningStartedEventSchema,
  OmnichannelSubscriptionItemExpiredEventSchema,
  OmnichannelSubscriptionItemGracePeriodExpiredEventSchema,
  OmnichannelSubscriptionItemGracePeriodStartedEventSchema,
  OmnichannelSubscriptionItemMrrUpdatedEventSchema,
  OmnichannelSubscriptionItemPauseScheduledEventSchema,
  OmnichannelSubscriptionItemPausedEventSchema,
  OmnichannelSubscriptionItemReactivatedEventSchema,
  OmnichannelSubscriptionItemRecoveredEventSchema,
  OmnichannelSubscriptionItemRenewedEventSchema,
  OmnichannelSubscriptionItemResubscribedEventSchema,
  OmnichannelSubscriptionItemResumedEventSchema,
  OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema,
  OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema,
  OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema,
  OmnichannelSubscriptionItemUpdatedEventSchema,
  OmnichannelSubscriptionItemUpgradedEventSchema,
  OmnichannelSubscriptionMovedInEventSchema,
  OmnichannelTransactionCreatedEventSchema,
  OrderCancelledEventSchema,
  OrderCreatedEventSchema,
  OrderDeletedEventSchema,
  OrderDeliveredEventSchema,
  OrderReadyToProcessEventSchema,
  OrderReadyToShipEventSchema,
  OrderResentEventSchema,
  OrderReturnedEventSchema,
  OrderUpdatedEventSchema,
  OrganizationDetailsCreatedEventSchema,
  OrganizationDetailsUpdatedEventSchema,
  PaymentDueReminderEventSchema,
  PaymentFailedEventSchema,
  PaymentInitiatedEventSchema,
  PaymentIntentCreatedEventSchema,
  PaymentIntentUpdatedEventSchema,
  PaymentRefundedEventSchema,
  PaymentScheduleSchemeCreatedEventSchema,
  PaymentScheduleSchemeDeletedEventSchema,
  PaymentSchedulesCancelledEventSchema,
  PaymentSchedulesCreatedEventSchema,
  PaymentSchedulesUpdatedEventSchema,
  PaymentSourceAddedEventSchema,
  PaymentSourceBusinessEntityChangedEventSchema,
  PaymentSourceDeletedEventSchema,
  PaymentSourceExpiredEventSchema,
  PaymentSourceExpiringEventSchema,
  PaymentSourceLocallyDeletedEventSchema,
  PaymentSourceUpdatedEventSchema,
  PaymentSucceededEventSchema,
  PendingInvoiceCreatedEventSchema,
  PendingInvoiceUpdatedEventSchema,
  PriceRampCreatedEventSchema,
  PriceRampDeletedEventSchema,
  PriceRampUpdatedEventSchema,
  PriceVariantCreatedEventSchema,
  PriceVariantDeletedEventSchema,
  PriceVariantUpdatedEventSchema,
  PrivateNoteAddedEventSchema,
  ProductCreatedEventSchema,
  ProductDeletedEventSchema,
  ProductUpdatedEventSchema,
  PromotionalCreditsAddedEventSchema,
  PromotionalCreditsDeductedEventSchema,
  PurchaseCreatedEventSchema,
  QuoteCreatedEventSchema,
  QuoteDeletedEventSchema,
  QuoteUpdatedEventSchema,
  RecordPurchaseFailedEventSchema,
  RefundFailedEventSchema,
  RefundInitiatedEventSchema,
  RuleCreatedEventSchema,
  RuleDeletedEventSchema,
  RuleUpdatedEventSchema,
  SalesOrderCreatedEventSchema,
  SalesOrderUpdatedEventSchema,
  SubscriptionActivatedEventSchema,
  SubscriptionActivatedWithBackdatingEventSchema,
  SubscriptionAdvanceInvoiceScheduleAddedEventSchema,
  SubscriptionAdvanceInvoiceScheduleRemovedEventSchema,
  SubscriptionAdvanceInvoiceScheduleUpdatedEventSchema,
  SubscriptionBusinessEntityChangedEventSchema,
  SubscriptionCanceledWithBackdatingEventSchema,
  SubscriptionCancellationReminderEventSchema,
  SubscriptionCancellationScheduledEventSchema,
  SubscriptionCancelledEventSchema,
  SubscriptionChangedEventSchema,
  SubscriptionChangedWithBackdatingEventSchema,
  SubscriptionChangesScheduledEventSchema,
  SubscriptionCreatedEventSchema,
  SubscriptionCreatedWithBackdatingEventSchema,
  SubscriptionDeletedEventSchema,
  SubscriptionEntitlementsCreatedEventSchema,
  SubscriptionEntitlementsUpdatedEventSchema,
  SubscriptionItemsRenewedEventSchema,
  SubscriptionMovedInEventSchema,
  SubscriptionMovedOutEventSchema,
  SubscriptionMovementFailedEventSchema,
  SubscriptionPauseScheduledEventSchema,
  SubscriptionPausedEventSchema,
  SubscriptionRampAppliedEventSchema,
  SubscriptionRampCreatedEventSchema,
  SubscriptionRampDeletedEventSchema,
  SubscriptionRampDraftedEventSchema,
  SubscriptionRampUpdatedEventSchema,
  SubscriptionReactivatedEventSchema,
  SubscriptionReactivatedWithBackdatingEventSchema,
  SubscriptionRenewalReminderEventSchema,
  SubscriptionRenewedEventSchema,
  SubscriptionResumedEventSchema,
  SubscriptionResumptionScheduledEventSchema,
  SubscriptionScheduledCancellationRemovedEventSchema,
  SubscriptionScheduledChangesRemovedEventSchema,
  SubscriptionScheduledPauseRemovedEventSchema,
  SubscriptionScheduledResumptionRemovedEventSchema,
  SubscriptionShippingAddressUpdatedEventSchema,
  SubscriptionStartedEventSchema,
  SubscriptionTrialEndReminderEventSchema,
  SubscriptionTrialExtendedEventSchema,
  TaxWithheldDeletedEventSchema,
  TaxWithheldRecordedEventSchema,
  TaxWithheldRefundedEventSchema,
  TokenConsumedEventSchema,
  TokenCreatedEventSchema,
  TokenExpiredEventSchema,
  TransactionCreatedEventSchema,
  TransactionDeletedEventSchema,
  TransactionUpdatedEventSchema,
  UnbilledChargesCreatedEventSchema,
  UnbilledChargesDeletedEventSchema,
  UnbilledChargesInvoicedEventSchema,
  UnbilledChargesVoidedEventSchema,
  UsageFileIngestedEventSchema,
  VariantCreatedEventSchema,
  VariantDeletedEventSchema,
  VariantUpdatedEventSchema,
  VaultTokenCreatedEventSchema,
  VaultTokenDeletedEventSchema,
  VaultTokenUpdatedEventSchema,
  VirtualBankAccountAddedEventSchema,
  VirtualBankAccountDeletedEventSchema,
  VirtualBankAccountUpdatedEventSchema,
  VoucherCreateFailedEventSchema,
  VoucherCreatedEventSchema,
  VoucherExpiredEventSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/subscription_pause_scheduled',
    describeRoute({
      summary: 'Triggered when the subscription is scheduled to pause.',
      description: 'Triggered when the subscription is scheduled to pause.\n',
      operationId: 'onSubscription_pause_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionPauseScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_business_entity_changed',
    describeRoute({
      summary: "Triggered when a customer's business entity is changed",
      operationId: 'onCustomer_business_entity_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerBusinessEntityChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_advance_invoice_schedule_added',
    describeRoute({
      summary: 'Triggered when advance invoice is scheduled for a subscription.',
      description: 'Triggered when advance invoice is scheduled for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SubscriptionAdvanceInvoiceScheduleAddedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_expired',
    describeRoute({
      summary: 'Triggered when a gift expires.',
      description: 'Triggered when a gift expires.\n',
      operationId: 'onGift_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tax_withheld_deleted',
    describeRoute({
      summary: 'Triggered when a tax withheld is deleted.',
      description: 'Triggered when a tax withheld is deleted.\n',
      operationId: 'onTax_withheld_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TaxWithheldDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unbilled_charges_deleted',
    describeRoute({
      summary: 'Triggered when unbilled charges are deleted',
      description: 'Triggered when unbilled charges are deleted\n',
      operationId: 'onUnbilled_charges_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(UnbilledChargesDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_updated',
    describeRoute({
      summary: 'Triggered when a coupon is changed.',
      description: 'Triggered when a coupon is changed.\n',
      operationId: 'onCoupon_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grant_blocks_created',
    describeRoute({
      summary: 'Triggered when one or more grant blocks are created for a subscription unit.',
      description:
        'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are created for a subscription unit.\nThe event content includes the created `grant_blocks`.\n',
      operationId: 'onGrant_blocks_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GrantBlocksCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargeback_lost',
    describeRoute({
      summary:
        "Triggered when a chargeback is resolved in the customer's favour. This can be the first event for a dispute if the gateway reports it as already lost.",
      operationId: 'onChargeback_lostWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ChargebackLostEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product_updated',
    describeRoute({
      summary: 'Triggered when a product resource is updated successfully',
      operationId: 'onProduct_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(ProductUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_ramp_updated',
    describeRoute({
      summary: 'Triggered when a price ramp is updated.',
      operationId: 'onPrice_ramp_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceRampUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_reactivated',
    describeRoute({
      summary: "Triggered when an omnichannel subscription item's refund is reversed",
      description: "Triggered when an omnichannel subscription item's refund is reversed.\n",
      operationId: 'onOmnichannel_subscription_item_reactivatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemReactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_renewed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is renewed',
      description: 'Triggered when an omnichannel subscription item is renewed.\n',
      operationId: 'onOmnichannel_subscription_item_renewedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemRenewedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unbilled_charges_created',
    describeRoute({
      summary: 'Triggered when unbilled charges are created',
      description: 'Triggered when unbilled charges are created\n',
      operationId: 'onUnbilled_charges_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(UnbilledChargesCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_resumed',
    describeRoute({
      summary: 'Triggered when the subscription is resumed.',
      description: 'Triggered when the subscription is resumed.\n',
      operationId: 'onSubscription_resumedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionResumedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_one_time_order_item_cancelled',
    describeRoute({
      summary: 'Triggered when an omnichannel one time order item is cancelled',
      operationId: 'onOmnichannel_one_time_order_item_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelOneTimeOrderItemCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_cancelled',
    describeRoute({
      summary:
        "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.",
      description:
        "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.\n",
      operationId: 'onSubscription_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_deleted',
    describeRoute({
      summary: 'Triggered when a business rule is deleted',
      operationId: 'onBusiness_rule_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_entitlements_removed',
    describeRoute({
      summary: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.',
      description: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.\n',
      operationId: 'onItem_entitlements_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemEntitlementsRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_entity_created',
    describeRoute({
      summary: 'Triggered when a business entity is created',
      description: 'Triggered when a business entity is created\n',
      operationId: 'onBusiness_entity_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessEntityCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_set_updated',
    describeRoute({
      summary: 'Triggered when a coupon set is updated.',
      description: 'Triggered when a coupon set is updated.\n',
      operationId: 'onCoupon_set_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponSetUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/differential_price_updated',
    describeRoute({
      summary: 'Triggered when a differential price is updated.',
      description: 'Triggered when a differential price is updated.\n',
      operationId: 'onDifferential_price_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(DifferentialPriceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_paused',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is paused',
      description: 'Triggered when an omnichannel subscription item is paused.\n',
      operationId: 'onOmnichannel_subscription_item_pausedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemPausedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entitlement_overrides_removed',
    describeRoute({
      summary:
        'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.',
      description:
        'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.\n',
      operationId: 'onEntitlement_overrides_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EntitlementOverridesRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_activated_with_backdating',
    describeRoute({
      summary:
        'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.',
      description:
        'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.\n',
      operationId: 'onSubscription_activated_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionActivatedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_trial_end_reminder',
    describeRoute({
      summary: "Triggered 6 days prior to the trial period's end date.",
      description: "Triggered 6 days prior to the trial period's end date.\n",
      operationId: 'onSubscription_trial_end_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionTrialEndReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_shipping_address_updated',
    describeRoute({
      summary: 'Triggered when shipping address is added or updated for a subscription.',
      description: 'Triggered when shipping address is added or updated for a subscription.\n',
      operationId: 'onSubscription_shipping_address_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionShippingAddressUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voucher_create_failed',
    describeRoute({
      summary: 'Triggered when the Payment voucher Creation fails.',
      description: 'Triggered when the Payment voucher Creation fails.\n',
      operationId: 'onVoucher_create_failedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VoucherCreateFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_claimed',
    describeRoute({
      summary: 'Triggered when a gift is claimed.',
      description: 'Triggered when a gift is claimed.\n',
      operationId: 'onGift_claimedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftClaimedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_deleted',
    describeRoute({
      summary: 'Triggered when a customer is deleted.',
      description: 'Triggered when a customer is deleted.\n',
      operationId: 'onCustomer_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/refund_initiated',
    describeRoute({
      summary: 'Triggered when a refund is initiated via direct debit.',
      description:
        'Triggered when a refund is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
      operationId: 'onRefund_initiatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RefundInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_generated_with_backdating',
    describeRoute({
      summary:
        'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.',
      description:
        'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.\n',
      operationId: 'onInvoice_generated_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceGeneratedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_transaction_created',
    describeRoute({
      summary: 'Triggered when an omnichannel transaction is created',
      description: 'Triggered when an omnichannel transaction is created.\n',
      operationId: 'onOmnichannel_transaction_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelTransactionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/add_usages_reminder',
    describeRoute({
      summary: 'Triggered on one day before term end of every month.',
      description: 'Triggered on one day before term end of every month.\n',
      operationId: 'onAdd_usages_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AddUsagesReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voucher_created',
    describeRoute({
      summary: 'Triggered when a Payment voucher is created.',
      description: 'Triggered when a Payment voucher is created.\n',
      operationId: 'onVoucher_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VoucherCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_updated',
    describeRoute({
      summary: 'Triggered when a rule is updated',
      operationId: 'onRule_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RuleUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_schedules_created',
    describeRoute({
      summary: 'Event triggered when payment schedules are created for an invoice.',
      operationId: 'onPayment_schedules_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSchedulesCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_activated',
    describeRoute({
      summary: 'Triggered when a `feature` status transitions to `active` for the first time.',
      description:
        'Triggered when a `feature` status transitions to `active` for the first time.\n',
      operationId: 'onFeature_activatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureActivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_locally_deleted',
    describeRoute({
      summary: 'Triggered when a payment source is deleted at Chargebee.',
      description: 'Triggered when a payment source is deleted at Chargebee.\n',
      operationId: 'onPayment_source_locally_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceLocallyDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_generated',
    describeRoute({
      summary:
        'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.',
      description:
        'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.\n',
      operationId: 'onInvoice_generatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceGeneratedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voucher_expired',
    describeRoute({
      summary: 'Triggered when a Payment voucher is Expired.',
      description: 'Triggered when a Payment voucher is Expired.\n',
      operationId: 'onVoucher_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VoucherExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization_succeeded',
    describeRoute({
      summary: 'Triggered when a authorization transaction is created.',
      description: 'Triggered when a authorization transaction is created.\n',
      operationId: 'onAuthorization_succeededWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AuthorizationSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_scheduled',
    describeRoute({
      summary: 'Triggered when a new gift is created.',
      description: 'Triggered when a new gift is created.\n',
      operationId: 'onGift_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_changes_scheduled',
    describeRoute({
      summary:
        'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.',
      description:
        'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.\n',
      operationId: 'onSubscription_changes_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChangesScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_changed_with_backdating',
    describeRoute({
      summary:
        'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.',
      description:
        'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.\n',
      operationId: 'onSubscription_changed_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChangedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variant_created',
    describeRoute({
      summary: 'Triggered when a product variant resource is created successfully',
      operationId: 'onVariant_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(VariantCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_changed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is changed',
      description: 'Triggered when an omnichannel subscription item is changed.\n',
      operationId: 'onOmnichannel_subscription_item_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_unclaimed',
    describeRoute({
      summary: 'Triggered when a new gift is unclaimed and is ready to be claimed.',
      description: 'Triggered when a new gift is unclaimed and is ready to be claimed.\n',
      operationId: 'onGift_unclaimedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftUnclaimedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtual_bank_account_added',
    describeRoute({
      summary: 'Triggered when a virtual bank account is added.',
      description: 'Triggered when a virtual bank account is added.\n',
      operationId: 'onVirtual_bank_account_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VirtualBankAccountAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_intent_created',
    describeRoute({
      summary: 'Triggered when a payment intent is created.',
      description: 'Triggered when a payment intent is created.\n',
      operationId: 'onPayment_intent_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentIntentCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_updated',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is updated',
      description: 'Triggered when an omnichannel subscription item is updated.\n',
      operationId: 'onOmnichannel_subscription_item_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_created_with_backdating',
    describeRoute({
      summary:
        'Triggered when a credit note is created such that generated_at is a value in the past.',
      description:
        'Triggered when a credit note is created such that generated_at is a value in the past.\n',
      operationId: 'onCredit_note_created_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CreditNoteCreatedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contract_term_terminated',
    describeRoute({
      summary: 'Triggered when contract term is terminated.',
      description: 'Triggered when contract term is terminated.\n',
      operationId: 'onContract_term_terminatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ContractTermTerminatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_family_updated',
    describeRoute({
      summary: 'Triggered when an item family is updated.',
      description: 'Triggered when an item family is updated.\n',
      operationId: 'onItem_family_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemFamilyUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_created',
    describeRoute({
      summary: 'Triggered when an order is generated.',
      description: 'Triggered when an order is generated.\n',
      operationId: 'onOrder_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/refund_failed',
    describeRoute({
      summary: 'Triggered when a refund attempt fails at the gateway.',
      description: 'Triggered when a refund attempt fails at the gateway.\n',
      operationId: 'onRefund_failedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RefundFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_variant_deleted',
    describeRoute({
      summary: 'Triggered when a price variant is deleted.',
      description: 'Triggered when a price variant resource is deleted successfully\n',
      operationId: 'onPrice_variant_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceVariantDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alert_status_changed',
    describeRoute({
      summary: 'Triggered when the status for an alert changes',
      description:
        "Triggered when an alert's runtime status for a subscription changes between `IN_ALARM` and `WITHIN_LIMIT`.\nThis indicates a change in the subscription's usage relative to the alert threshold and applies only to usage-based billing.\n",
      operationId: 'onAlert_status_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AlertStatusChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_movement_failed',
    describeRoute({
      summary: 'Triggered when a subscription movement failed',
      description:
        'Triggered when the subscription movement fails during moving in or out of a subscription from one customer to another asynchronously.\n',
      operationId: 'onSubscription_movement_failedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionMovementFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_ruleset_updated',
    describeRoute({
      summary: 'Triggered when a business ruleset is updated',
      operationId: 'onBusiness_ruleset_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRulesetUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_moved_in',
    describeRoute({
      summary: 'Triggered when a customer is copied from another site.',
      description: 'Triggered when a customer is copied from another site.\n',
      operationId: 'onCustomer_moved_inWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerMovedInEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_advance_invoice_schedule_updated',
    describeRoute({
      summary: 'Triggered when scheduled advance invoice is updated for a subscription.',
      description: 'Triggered when scheduled advance invoice is updated for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SubscriptionAdvanceInvoiceScheduleUpdatedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_deleted',
    describeRoute({
      summary: 'Triggered when an item is deleted.',
      description: 'Triggered when an item is deleted.\n',
      operationId: 'onItem_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_ramp_drafted',
    describeRoute({
      summary: 'Triggered when a ramp is drafted.',
      description: 'Triggered when a ramp is moved to draft status.\n',
      operationId: 'onSubscription_ramp_draftedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRampDraftedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargeback_initiated',
    describeRoute({
      summary: 'Triggered when a chargeback is raised against a payment.',
      operationId: 'onChargeback_initiatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ChargebackInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_created',
    describeRoute({
      summary: 'Triggered when a business rule is created',
      operationId: 'onBusiness_rule_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault_token_updated',
    describeRoute({
      summary: 'Triggered when a vaulted payment method row is updated',
      operationId: 'onVault_token_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VaultTokenUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dunning_updated',
    describeRoute({
      summary: 'Triggered when dunning is paused for an invoice',
      operationId: 'onDunning_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(DunningUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/einvoice_created',
    describeRoute({
      summary: 'Triggered when an e-invoice is created for an invoice or credit note.',
      description: 'Triggered when an e-invoice is created for an invoice or credit note.\n',
      operationId: 'onEinvoice_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EinvoiceCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_recovered',
    describeRoute({
      summary:
        'Triggered when an omnichannel subscription item is recovered from grace period or dunning',
      description:
        'Triggered when an omnichannel subscription item recovers from a billing issue and is active again.\n',
      operationId: 'onOmnichannel_subscription_item_recoveredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemRecoveredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_entitlements_updated',
    describeRoute({
      summary:
        'One or more `item_entitlement`s were added or updated for an `item` or a `feature`.',
      description: 'One or more `entitlement`s were added or updated for an `item`.\n',
      operationId: 'onItem_entitlements_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemEntitlementsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/token_consumed',
    describeRoute({
      summary: 'Triggered when a nonce is consumed.',
      description: 'Triggered when a nonce is consumed.\n',
      operationId: 'onToken_consumedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TokenConsumedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hierarchy_deleted',
    describeRoute({
      summary: 'Triggered when a hierarchy is deleted.',
      description: 'Triggered when a hierarchy is deleted.\n',
      operationId: 'onHierarchy_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(HierarchyDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault_token_deleted',
    describeRoute({
      summary: 'Triggered when a vaulted payment method is soft-deleted from the vault',
      operationId: 'onVault_token_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VaultTokenDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_cancellation_scheduled',
    describeRoute({
      summary: 'Triggered when subscription is scheduled to cancel at end of current term.',
      description: 'Triggered when subscription is scheduled to cancel at end of current term.\n',
      operationId: 'onSubscription_cancellation_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCancellationScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_renewed',
    describeRoute({
      summary: 'Triggered when the subscription is renewed from the current term.',
      description: 'Triggered when the subscription is renewed from the current term.\n',
      operationId: 'onSubscription_renewedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRenewedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_updated',
    describeRoute({
      summary:
        'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.',
      description:
        'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.\n',
      operationId: 'onFeature_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_payment_promise_fulfilled',
    describeRoute({
      summary: 'Triggered when a collections payment promise is fulfilled.',
      description:
        'Triggered when a collections payment promise is fulfilled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_fulfilledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsPaymentPromiseFulfilledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_deleted',
    describeRoute({
      summary: 'Triggered when a `feature` is deleted.',
      description: 'Triggered when a `feature` is deleted.\n',
      operationId: 'onFeature_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_family_created',
    describeRoute({
      summary: 'Triggered when an item family is created.',
      description: 'Triggered when an item family is created.\n',
      operationId: 'onItem_family_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemFamilyCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_scheduled_change_removed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item scheduled change is removed',
      description: 'Triggered when an omnichannel subscription item scheduled change is removed.\n',
      operationId: 'onOmnichannel_subscription_item_scheduled_change_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_resumed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is resumed',
      description: 'Triggered when an omnichannel subscription item is resumed.\n',
      operationId: 'onOmnichannel_subscription_item_resumedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemResumedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_dispute_resolved',
    describeRoute({
      summary: 'Triggered when a collections dispute is resolved.',
      description:
        'Triggered when a collections dispute is resolved.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_resolvedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsDisputeResolvedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/purchase_created',
    describeRoute({
      summary: 'Triggered when a purchase resource is created successfully',
      description: 'Triggered when a purchase resource is created successfully\n',
      operationId: 'onPurchase_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PurchaseCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entitlement_overrides_updated',
    describeRoute({
      summary: 'One or more `entitlement_override`s for a subscription were added or updated.',
      description:
        'One or more `entitlement_override`s for a subscription were added or updated.\n',
      operationId: 'onEntitlement_overrides_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EntitlementOverridesUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_family_deleted',
    describeRoute({
      summary: 'Triggered when an item family is deleted.',
      description: 'Triggered when an item family is deleted.\n',
      operationId: 'onItem_family_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemFamilyDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_resumption_scheduled',
    describeRoute({
      summary: 'Triggered when the subscription is scheduled to resume.',
      description: 'Triggered when the subscription is scheduled to resume.\n',
      operationId: 'onSubscription_resumption_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionResumptionScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_reactivated',
    describeRoute({
      summary:
        'Triggered when a `feature` status transitions to `active` for the second time or more.',
      description:
        'Triggered when a `feature` status transitions to `active` for the second time or more.\n',
      operationId: 'onFeature_reactivatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureReactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_codes_deleted',
    describeRoute({
      summary: 'Triggered when coupon codes are deleted in coupon set.',
      description: 'Triggered when coupon codes are deleted in coupon set.\n',
      operationId: 'onCoupon_codes_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponCodesDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_expired',
    describeRoute({
      summary: 'Triggered when the card for a customer has expired.',
      description: 'Triggered when the card for a customer has expired.\n',
      operationId: 'onCard_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CardExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_updated',
    describeRoute({
      summary: 'Triggered when a credit note is updated.',
      description: 'Triggered when a credit note is updated.\n',
      operationId: 'onCredit_note_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CreditNoteUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_downgraded',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is downgraded',
      description: 'Triggered when an omnichannel subscription item is downgraded.\n',
      operationId: 'onOmnichannel_subscription_item_downgradedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemDowngradedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_ruleset_deactivated',
    describeRoute({
      summary: 'Triggered when a business ruleset is deactivated',
      operationId: 'onBusiness_ruleset_deactivatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRulesetDeactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_variant_updated',
    describeRoute({
      summary: 'Triggered when a price variant is updated.',
      description: 'Triggered when a price variant resource is updated successfully\n',
      operationId: 'onPrice_variant_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceVariantUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_dispute_updated',
    describeRoute({
      summary: 'Triggered when a collections dispute is updated.',
      description:
        'Triggered when a collections dispute is updated.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsDisputeUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_credits_deducted',
    describeRoute({
      summary: 'Triggered when promotional credit is deducted.',
      description: 'Triggered when promotional credit is deducted.\n',
      operationId: 'onPromotional_credits_deductedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PromotionalCreditsDeductedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_ramp_applied',
    describeRoute({
      summary: 'Triggered when a ramp is applied.',
      description: 'Triggered when a ramp is executed successfully.\n',
      operationId: 'onSubscription_ramp_appliedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRampAppliedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_ruleset_deleted',
    describeRoute({
      summary: 'Triggered when a business ruleset is deleted',
      operationId: 'onBusiness_ruleset_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRulesetDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_paused',
    describeRoute({
      summary: 'Triggered when the subscription is paused.',
      description: 'Triggered when the subscription is paused.\n',
      operationId: 'onSubscription_pausedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionPausedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_ready_to_process',
    describeRoute({
      summary: "Triggered when an order reaches it's order date.",
      description: "Triggered when an order reaches it's order date.\n",
      operationId: 'onOrder_ready_to_processWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderReadyToProcessEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_created',
    describeRoute({
      summary: 'Triggered when a `feature` is created.',
      description: 'Triggered when a `feature` is created.\n',
      operationId: 'onFeature_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_deleted',
    describeRoute({
      summary: 'Triggered when a transaction is deleted.',
      description: 'Triggered when a transaction is deleted.\n',
      operationId: 'onTransaction_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TransactionDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_created',
    describeRoute({
      summary: 'Triggered when a credit note is created.',
      description: 'Triggered when a credit note is created.\n',
      operationId: 'onCredit_note_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CreditNoteCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_resubscribed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is resubscribed',
      description: 'Triggered when an omnichannel subscription item is resubscribed.\n',
      operationId: 'onOmnichannel_subscription_item_resubscribedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemResubscribedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/record_purchase_failed',
    describeRoute({
      summary: 'Triggered when an omnichannel record purchase is failed',
      description:
        'Triggered when the record a purchase API fails to create an omnichannel subscription.\n',
      operationId: 'onRecord_purchase_failedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RecordPurchaseFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_created',
    describeRoute({
      summary: 'Triggered when an item is created.',
      description: 'Triggered when an item is created.\n',
      operationId: 'onItem_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_ruleset_created',
    describeRoute({
      summary: 'Triggered when a business ruleset is created',
      operationId: 'onBusiness_ruleset_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRulesetCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_updated',
    describeRoute({
      summary:
        'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.',
      description:
        'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.\n',
      operationId: 'onTransaction_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TransactionUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_payment_promise_updated',
    describeRoute({
      summary: 'Triggered when a collections payment promise is updated.',
      description:
        'Triggered when a collections payment promise is updated.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsPaymentPromiseUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variant_deleted',
    describeRoute({
      summary: 'Triggered when a product variant resource is deleted successfully',
      operationId: 'onVariant_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(VariantDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mrr_updated',
    describeRoute({
      summary: 'Triggered when either of MRR or CMRR is changed.',
      description: 'Triggered when either of MRR or CMRR is changed.\n',
      operationId: 'onMrr_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(MrrUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unbilled_charges_invoiced',
    describeRoute({
      summary: 'Triggered when unbilled charges are invoiced',
      description: 'Triggered when unbilled charges are invoiced\n',
      operationId: 'onUnbilled_charges_invoicedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(UnbilledChargesInvoicedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargeback_won',
    describeRoute({
      summary:
        "Triggered when a chargeback is resolved in the merchant's favour. This can be the first event for a dispute if the gateway reports it as already won.",
      operationId: 'onChargeback_wonWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ChargebackWonEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_price_updated',
    describeRoute({
      summary: 'Triggered when an item price is updated.',
      description: 'Triggered when an item price is updated.\n',
      operationId: 'onItem_price_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemPriceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_codes_updated',
    describeRoute({
      summary: 'Triggered when coupon codes are updated in coupon set.',
      description: 'Triggered when coupon codes are updated in coupon set.\n',
      operationId: 'onCoupon_codes_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponCodesUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtual_bank_account_updated',
    describeRoute({
      summary: 'Triggered when the virtual bank account is updated.',
      description: 'Triggered when the virtual bank account is updated.\n',
      operationId: 'onVirtual_bank_account_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VirtualBankAccountUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contract_term_created',
    describeRoute({
      summary: 'Triggered when contract term is created.',
      description: 'Triggered when contract term is created.\n',
      operationId: 'onContract_term_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ContractTermCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_changed',
    describeRoute({
      summary: "Triggered when the subscription's recurring items are changed.",
      description: "Triggered when the subscription's recurring items are changed.\n",
      operationId: 'onSubscription_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_failed',
    describeRoute({
      summary: 'Triggered when the payment collection fails.',
      description: 'Triggered when the payment collection fails.\n',
      operationId: 'onPayment_failedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_deleted',
    describeRoute({
      summary: 'Triggered when a credit note is deleted.',
      description: 'Triggered when a credit note is deleted.\n',
      operationId: 'onCredit_note_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CreditNoteDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tax_withheld_refunded',
    describeRoute({
      summary: 'Triggered when a tax withheld is refunded.',
      description: 'Triggered when a tax withheld is refunded.\n',
      operationId: 'onTax_withheld_refundedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TaxWithheldRefundedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contract_term_completed',
    describeRoute({
      summary: 'Triggered when contract term is completed.',
      description: 'Triggered when contract term is completed.\n',
      operationId: 'onContract_term_completedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ContractTermCompletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_schedules_updated',
    describeRoute({
      summary: 'Event triggered when payment schedules are updated.',
      operationId: 'onPayment_schedules_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSchedulesUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_expired',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item expires',
      description: 'Triggered when an omnichannel subscription item is expired.\n',
      operationId: 'onOmnichannel_subscription_item_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_updated',
    describeRoute({
      summary: 'Triggered when the card is updated for a customer.',
      description: 'Triggered when the card is updated for a customer.\n',
      operationId: 'onCard_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CardUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_ramp_created',
    describeRoute({
      summary: 'Triggered when a price ramp is created.',
      operationId: 'onPrice_ramp_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceRampCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_reminder_sequence_created',
    describeRoute({
      summary: 'Triggered when a collections reminder sequence is created.',
      description:
        'Triggered when a collections reminder sequence is created.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsReminderSequenceCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_created',
    describeRoute({
      summary: 'Triggered when a customer is created.',
      description: 'Triggered when a customer is created.\n',
      operationId: 'onCustomer_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_renewal_reminder',
    describeRoute({
      summary: "Triggered 3 days before each subscription's renewal.",
      description: "Triggered 3 days before each subscription's renewal.\n",
      operationId: 'onSubscription_renewal_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRenewalReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_mrr_updated',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item mrr is updated',
      description:
        'Triggered when the MRR (Monthly Recurring Revenue) computed for an omnichannel subscription item changes, for example due to a renewal, a price or offer change, or a status transition that affects revenue.\nEach occurrence delivers a new immutable [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics) snapshot.\nThe event content includes the related [`omnichannel_subscription`](/docs/api/omnichannel_subscriptions), [`omnichannel_subscription_item`](/docs/api/omnichannel_subscription_items), and [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics).\n',
      operationId: 'onOmnichannel_subscription_item_mrr_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemMrrUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/netd_payment_due_reminder',
    describeRoute({
      summary: "Sent when a invoice's due period is about to end",
      operationId: 'onNetd_payment_due_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(NetdPaymentDueReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_due_reminder',
    describeRoute({
      summary:
        'Triggered when an invoice in payment_due or not_paid [status](https://apidocs.chargebee.com/docs/api/invoices/invoice-object#status) remains unpaid for a configured number of days after its due date.',
      operationId: 'onPayment_due_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentDueReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_delivered',
    describeRoute({
      summary: 'Triggered when an order is delivered.',
      description: 'Triggered when an order is delivered.\n',
      operationId: 'onOrder_deliveredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderDeliveredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_cancellation_scheduled',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is scheduled for cancellation',
      description:
        'Triggered when an omnichannel subscription item is scheduled for cancellation.\n',
      operationId: 'onOmnichannel_subscription_item_cancellation_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemCancellationScheduledEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_grace_period_expired',
    describeRoute({
      summary: "Triggered when an omnichannel subscription item's grace period has expired",
      description: "Triggered when an omnichannel subscription item's grace period has expired.\n",
      operationId: 'onOmnichannel_subscription_item_grace_period_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemGracePeriodExpiredEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_codes_added',
    describeRoute({
      summary: 'Triggered when coupon codes are added in coupon set.',
      description: 'Triggered when coupon codes are added in coupon set.\n',
      operationId: 'onCoupon_codes_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponCodesAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_message_received',
    describeRoute({
      summary: 'Triggered when an inbound email message is received in Billing Desk.',
      description:
        'Triggered when an inbound email message is received in Billing Desk.\nThe event content includes `email_message`.\n',
      operationId: 'onEmail_message_receivedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EmailMessageReceivedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_cancelled',
    describeRoute({
      summary: 'Triggered when gift is cancelled.',
      description: 'Triggered when gift is cancelled.\n',
      operationId: 'onGift_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_cancelled',
    describeRoute({
      summary: 'Triggered when an order is cancelled.',
      description: 'Triggered when an order is cancelled.\n',
      operationId: 'onOrder_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_deleted',
    describeRoute({
      summary: 'Triggered when a coupon is deleted.',
      description: 'Triggered when a coupon is deleted.\n',
      operationId: 'onCoupon_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_scheduled_changes_removed',
    describeRoute({
      summary: 'Triggered when scheduled change for the subscription is removed.',
      description: 'Triggered when scheduled change for the subscription is removed.\n',
      operationId: 'onSubscription_scheduled_changes_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionScheduledChangesRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pending_invoice_created',
    describeRoute({
      summary:
        'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the “Notify for Pending Invoices” option is enabled.',
      description:
        'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the "Notify for Pending Invoices" option is enabled.\n',
      operationId: 'onPending_invoice_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PendingInvoiceCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_payment_promise_broken',
    describeRoute({
      summary: 'Triggered when a collections payment promise is broken.',
      description:
        'Triggered when a collections payment promise is marked as broken.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_brokenWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsPaymentPromiseBrokenEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product_deleted',
    describeRoute({
      summary: 'Triggered when a product resource is deleted successfully',
      operationId: 'onProduct_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(ProductDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entitlement_overrides_auto_removed',
    describeRoute({
      summary:
        'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.',
      description:
        'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.\n',
      operationId: 'onEntitlement_overrides_auto_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EntitlementOverridesAutoRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_ramp_deleted',
    describeRoute({
      summary: 'Triggered when a price ramp is deleted.',
      operationId: 'onPrice_ramp_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceRampDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_ruleset_activated',
    describeRoute({
      summary: 'Triggered when a business ruleset is activated',
      operationId: 'onBusiness_ruleset_activatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRulesetActivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_upgraded',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is upgraded',
      description: 'Triggered when an omnichannel subscription item is upgraded.\n',
      operationId: 'onOmnichannel_subscription_item_upgradedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemUpgradedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_business_entity_changed',
    describeRoute({
      summary: "Triggered when a subscription's business entity is changed",
      operationId: 'onSubscription_business_entity_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionBusinessEntityChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_one_time_order_created',
    describeRoute({
      summary: 'Triggered when an omnichannel one time order is created',
      operationId: 'onOmnichannel_one_time_order_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelOneTimeOrderCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_payment_promise_created',
    describeRoute({
      summary: 'Triggered when a collections payment promise is created.',
      description:
        'Triggered when a collections payment promise is created.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsPaymentPromiseCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_deleted',
    describeRoute({
      summary: 'Triggered when a payment source is deleted.',
      description: 'Triggered when a payment source is deleted.\n',
      operationId: 'onPayment_source_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_cancelled',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is cancelled',
      description: 'Triggered when an omnichannel subscription item is cancelled.\n',
      operationId: 'onOmnichannel_subscription_item_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionItemCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_deleted',
    describeRoute({
      summary: 'Event triggered when a new quote is deleted.',
      description: 'Event triggered when a new quote is deleted.\n',
      operationId: 'onQuote_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(QuoteDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_updated',
    describeRoute({
      summary:
        'Triggered when you make the following changes to a pending invoice - add a charge, add a non-recurring addon, or delete a line item.',
      description:
        'Triggered when changes are made to a finalized invoice, including voiding, deletion, invoice address updates, status changes, and payment changes such as applying or removing a payment, applying or removing a credit, and credit note creation. `pending_invoice_updated` is triggered for changes specific to pending invoices; invoice_updated covers all other invoice changes.\n',
      operationId: 'onInvoice_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private_note_added',
    describeRoute({
      summary: 'Triggered when a private note is added in Billing Desk.',
      description:
        'Triggered when a private note is added in Billing Desk.\nThe event content includes `private_note`.\n',
      operationId: 'onPrivate_note_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PrivateNoteAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_advance_invoice_schedule_removed',
    describeRoute({
      summary: 'Triggered when scheduled advance invoice is removed for a subscription.',
      description: 'Triggered when scheduled advance invoice is removed for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SubscriptionAdvanceInvoiceScheduleRemovedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_deleted',
    describeRoute({
      summary: 'Triggered when a card is deleted for a customer.',
      description: 'Triggered when a card is deleted for a customer.\n',
      operationId: 'onCard_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CardDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_ready_to_ship',
    describeRoute({
      summary: "Triggered when an order reaches it's shipping date.",
      description: "Triggered when an order reaches it's shipping date.\n",
      operationId: 'onOrder_ready_to_shipWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderReadyToShipEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variant_updated',
    describeRoute({
      summary: 'Triggered when a product variant resource is updated successfully',
      operationId: 'onVariant_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(VariantUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_moved_out',
    describeRoute({
      summary: 'Triggered when a subscription moved to other customer',
      description:
        'Triggered when the subscription is moving out from one customer to another asynchronously.\n',
      operationId: 'onSubscription_moved_outWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionMovedOutEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_schedule_scheme_created',
    describeRoute({
      summary: 'Event triggered when a new payment schedule scheme is created',
      operationId: 'onPayment_schedule_scheme_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentScheduleSchemeCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_entity_updated',
    describeRoute({
      summary: 'Triggered when a business entity is changed',
      description: 'Triggered when a business entity is changed\n',
      operationId: 'onBusiness_entity_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessEntityUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_scheduled_resumption_removed',
    describeRoute({
      summary: 'Triggered when scheduled resumption is removed for the subscription.',
      description: 'Triggered when scheduled resumption is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_resumption_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionScheduledResumptionRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiated',
    describeRoute({
      summary: 'Triggered when a payment is initiated via direct debit.',
      description:
        'Triggered when a payment is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
      operationId: 'onPayment_initiatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_archived',
    describeRoute({
      summary: 'Triggered when a `feature` status transitions to `archived`.',
      description: 'Triggered when a `feature` status transitions to `archived`.\n',
      operationId: 'onFeature_archivedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureArchivedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_reactivated_with_backdating',
    describeRoute({
      summary:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.',
      description:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.\n',
      operationId: 'onSubscription_reactivated_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionReactivatedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_imported',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription is imported',
      description: 'Triggered when an omnichannel subscription is imported.\n',
      operationId: 'onOmnichannel_subscription_importedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionImportedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/token_expired',
    describeRoute({
      summary: 'Triggered when a nonce is expired.',
      description: 'Triggered when a nonce is expired.\n',
      operationId: 'onToken_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TokenExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_added',
    describeRoute({
      summary: 'Triggered when a card is added for a customer.',
      description: 'Triggered when a card is added for a customer.\n',
      operationId: 'onCard_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CardAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_created',
    describeRoute({
      summary: 'Triggered when a coupon is created.',
      description: 'Triggered when a coupon is created.\n',
      operationId: 'onCoupon_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_deleted',
    describeRoute({
      summary: 'Triggered when a rule is deleted',
      operationId: 'onRule_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RuleDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_dispute_created',
    describeRoute({
      summary: 'Triggered when a collections dispute is created.',
      description:
        'Triggered when a collections dispute is created.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsDisputeCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_price_entitlements_updated',
    describeRoute({
      summary:
        'One or more `item_price_entitlement`s were added or updated for an `item_price` or a `feature`.',
      description: 'One or more `entitlement`s were added or updated for an `item_price`.\n',
      operationId: 'onItem_price_entitlements_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemPriceEntitlementsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_price_deleted',
    describeRoute({
      summary: 'Triggered when an item price is deleted.',
      description: 'Triggered when an item price is deleted.\n',
      operationId: 'onItem_price_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemPriceDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/virtual_bank_account_deleted',
    describeRoute({
      summary: 'Triggered when a virtual bank account is deleted.',
      description: 'Triggered when a virtual bank account is deleted.\n',
      operationId: 'onVirtual_bank_account_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VirtualBankAccountDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_schedule_scheme_deleted',
    describeRoute({
      summary: 'Event triggered when a payment schedule scheme is deleted',
      operationId: 'onPayment_schedule_scheme_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentScheduleSchemeDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_created',
    describeRoute({
      summary: 'Triggered when a new subscription is created.',
      description: 'Triggered when a new subscription is created.\n',
      operationId: 'onSubscription_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_entitlements_created',
    describeRoute({
      summary:
        'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
      description:
        'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
      operationId: 'onSubscription_entitlements_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionEntitlementsCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_returned',
    describeRoute({
      summary: 'Triggered when an order is returned.',
      description: 'Triggered when an order is returned.\n',
      operationId: 'onOrder_returnedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderReturnedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_deleted',
    describeRoute({
      summary: 'Triggered when a subscription is deleted.',
      description: 'Triggered when a subscription is deleted.\n',
      operationId: 'onSubscription_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_added',
    describeRoute({
      summary: 'Triggered when a payment source is added.',
      description: 'Triggered when a payment source is added.\n',
      operationId: 'onPayment_source_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_moved_in',
    describeRoute({
      summary: 'Triggered when a subscription moved from other customer',
      description:
        'Triggered when the subscription is moving in from one customer to another asynchronously.\n',
      operationId: 'onSubscription_moved_inWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionMovedInEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ledger_updated',
    describeRoute({
      summary: 'Triggered when a batch of ledger operations is persisted for a subscription unit.',
      description:
        'Triggered when a batch of [ledger operations](/docs/api/ledger_operations) is persisted for a subscription unit.\nThe event content includes the related `ledger_operations`, `ledger_account_balance`, `grant_blocks`, and `ledger_entries`.\n',
      operationId: 'onLedger_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(LedgerUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_payment_promise_cancelled',
    describeRoute({
      summary: 'Triggered when a collections payment promise is cancelled.',
      description:
        'Triggered when a collections payment promise is cancelled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsPaymentPromiseCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_price_created',
    describeRoute({
      summary: 'Triggered when an item price is created.',
      description: 'Triggered when an item price is created.\n',
      operationId: 'onItem_price_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemPriceCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_scheduled_cancellation_removed',
    describeRoute({
      summary: 'Triggered when scheduled cancellation is removed for the subscription.',
      description: 'Triggered when scheduled cancellation is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_cancellation_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SubscriptionScheduledCancellationRemovedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_refunded',
    describeRoute({
      summary: 'Triggered when a payment refund is made.',
      description: 'Triggered when a payment refund is made.\n',
      operationId: 'onPayment_refundedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentRefundedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_file_ingested',
    describeRoute({
      summary: 'Triggered when a usage file is ingested',
      operationId: 'onUsage_file_ingestedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(UsageFileIngestedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product_created',
    describeRoute({
      summary: 'Triggered when a product resource is created successfully',
      operationId: 'onProduct_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(ProductCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_moved_in',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription is moved to another customer',
      description: 'Triggered when an omnichannel subscription is moved to another customer\n',
      operationId: 'onOmnichannel_subscription_moved_inWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionMovedInEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/differential_price_created',
    describeRoute({
      summary: 'Triggered when a differential price is created.',
      description: 'Triggered when a differential price is created.\n',
      operationId: 'onDifferential_price_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(DifferentialPriceCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_created',
    describeRoute({
      summary: 'Triggered when a transaction is recorded.',
      description: 'Triggered when a transaction is recorded.\n',
      operationId: 'onTransaction_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TransactionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_downgrade_scheduled',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item downgrade is scheduled',
      operationId: 'onOmnichannel_subscription_item_downgrade_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemDowngradeScheduledEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_succeeded',
    describeRoute({
      summary: 'Triggered when the payment is successfully collected.',
      description: 'Triggered when the payment is successfully collected.\n',
      operationId: 'onPayment_succeededWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_canceled_with_backdating',
    describeRoute({
      summary:
        'Triggered when a subscription is canceled with cancel_at set to a value in the past.',
      description:
        'Triggered when a subscription is canceled with cancel_at set to a value in the past.\n',
      operationId: 'onSubscription_canceled_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCanceledWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unbilled_charges_voided',
    describeRoute({
      summary: 'Triggered when unbilled charges are voided',
      description: 'Triggered when unbilled charges are voided\n',
      operationId: 'onUnbilled_charges_voidedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(UnbilledChargesVoidedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_created',
    describeRoute({
      summary: 'Event triggered when a new quote is generated.',
      description: 'Event triggered when a new quote is generated.\n',
      operationId: 'onQuote_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(QuoteCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_set_deleted',
    describeRoute({
      summary: 'Triggered when a coupon set is deleted.',
      description: 'Triggered when a coupon set is deleted.\n',
      operationId: 'onCoupon_set_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponSetDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attached_item_created',
    describeRoute({
      summary: 'Triggered when an attached item is created.',
      description: 'Triggered when an attached item is created.\n',
      operationId: 'onAttached_item_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AttachedItemCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales_order_created',
    describeRoute({
      summary: 'Triggered when a new sales order is created.',
      operationId: 'onSales_order_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SalesOrderCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_changed',
    describeRoute({
      summary: 'Triggered when a customer is changed.',
      description:
        'Triggered when customer details are changed, and the payment method role of a customer is updated.\n',
      operationId: 'onCustomer_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_started',
    describeRoute({
      summary: "Triggered when a 'future' subscription gets started.",
      description: "Triggered when a 'future' subscription gets started.\n",
      operationId: 'onSubscription_startedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionStartedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_details_updated',
    describeRoute({
      summary: 'Triggered when an organization address is updated',
      operationId: 'onOrganization_details_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationDetailsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_activated',
    describeRoute({
      summary: 'Triggered after the subscription has been moved from "Trial" to "Active" state.',
      description:
        'Triggered after the subscription has been moved from "Trial" to "Active" state.\n',
      operationId: 'onSubscription_activatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionActivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_expiring',
    describeRoute({
      summary:
        "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.",
      description:
        "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.\n",
      operationId: 'onPayment_source_expiringWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceExpiringEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_reactivated',
    describeRoute({
      summary:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.',
      description:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.\n',
      operationId: 'onSubscription_reactivatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionReactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_updated',
    describeRoute({
      summary: 'Triggered when an order is updated.',
      description: 'Triggered when an order is updated.\n',
      operationId: 'onOrder_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_dispute_withdrawn',
    describeRoute({
      summary: 'Triggered when a collections dispute is withdrawn.',
      description:
        'Triggered when a collections dispute is withdrawn.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_withdrawnWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsDisputeWithdrawnEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_scheduled_pause_removed',
    describeRoute({
      summary: 'Triggered when scheduled pause is removed for the subscription.',
      description: 'Triggered when scheduled pause is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_pause_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionScheduledPauseRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_cancellation_reminder',
    describeRoute({
      summary: 'Triggered 6 days prior to the scheduled cancellation date.',
      description: 'Triggered 6 days prior to the scheduled cancellation date.\n',
      operationId: 'onSubscription_cancellation_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCancellationReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_created_with_backdating',
    describeRoute({
      summary:
        'Triggered when a subscription is created and the value of subscription.started_at is in the past.',
      description:
        'Triggered when a subscription is created and the value of subscription.started_at is in the past.\n',
      operationId: 'onSubscription_created_with_backdatingWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCreatedWithBackdatingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_ramp_created',
    describeRoute({
      summary: 'Triggered when a ramp is created.',
      description: 'Triggered when a ramp is created.\n',
      operationId: 'onSubscription_ramp_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRampCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_deleted',
    describeRoute({
      summary: 'Triggered when an order is deleted.',
      description: 'Triggered when an order is deleted.\n',
      operationId: 'onOrder_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_pause_scheduled',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item is scheduled for pause.',
      description: 'Triggered when an omnichannel subscription item is scheduled for pause.\n',
      operationId: 'onOmnichannel_subscription_item_pause_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemPauseScheduledEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gift_updated',
    describeRoute({
      summary: 'Triggered when a gift is updated.',
      description: 'Triggered when a gift is updated.\n',
      operationId: 'onGift_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GiftUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_trial_extended',
    describeRoute({
      summary: 'Trial Extension',
      description: 'Trial Extension\n',
      operationId: 'onSubscription_trial_extendedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionTrialExtendedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_grace_period_started',
    describeRoute({
      summary: "Triggered when an omnichannel subscription item's grace period has started",
      description: 'Triggered when an omnichannel subscription item has entered a grace period.\n',
      operationId: 'onOmnichannel_subscription_item_grace_period_startedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemGracePeriodStartedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_expiry_reminder',
    describeRoute({
      summary:
        "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.",
      description:
        "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.\n",
      operationId: 'onCard_expiry_reminderWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CardExpiryReminderEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/token_created',
    describeRoute({
      summary: 'Triggered when a nonce is created.',
      description: 'Triggered when a nonce is created.\n',
      operationId: 'onToken_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TokenCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_reminder_sequence_paused',
    describeRoute({
      summary: 'Triggered when a collections reminder sequence is paused.',
      description:
        'Triggered when a collections reminder sequence is paused.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_pausedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsReminderSequencePausedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_business_entity_changed',
    describeRoute({
      summary: "Triggered when a payment source's business entity is changed",
      operationId: 'onPayment_source_business_entity_changedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceBusinessEntityChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_credits_added',
    describeRoute({
      summary: 'Triggered when promotional credit is added.',
      description: 'Triggered when promotional credit is added.\n',
      operationId: 'onPromotional_credits_addedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PromotionalCreditsAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_ramp_updated',
    describeRoute({
      summary: 'Triggered when a subscription ramp is updated.',
      description: 'Triggered when a ramp is updated.\n',
      operationId: 'onSubscription_ramp_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRampUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_deactivated',
    describeRoute({
      summary: 'Triggered when a business rule is deactivated',
      operationId: 'onBusiness_rule_deactivatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleDeactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ledger_account_balance_updated',
    describeRoute({
      summary: 'Triggered when a ledger account balance changes for a subscription unit.',
      description:
        'Triggered when a [ledger account balance](/docs/api/ledger_account_balances) changes for a subscription unit.\nThe event content includes the updated `ledger_account_balance`.\n',
      operationId: 'onLedger_account_balance_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(LedgerAccountBalanceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault_token_created',
    describeRoute({
      summary: 'Triggered when a vaulted payment method is created for orchestrator vaulting',
      operationId: 'onVault_token_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(VaultTokenCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/einvoice_updated',
    describeRoute({
      summary:
        'Triggered when an e-invoice is updated (for example when its status or provider responses change).',
      description:
        'Triggered when an e-invoice is updated (for example when its status or provider responses change).\n',
      operationId: 'onEinvoice_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(EinvoiceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_entitlements_updated',
    describeRoute({
      summary: 'Triggered when entitlements for the list of customers got updated.',
      description: 'Triggered when a `customer_entitlement` is updated.\n',
      operationId: 'onCustomer_entitlements_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerEntitlementsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_expired',
    describeRoute({
      summary: 'Triggered when the payment source for a customer has expired.',
      description: 'Triggered when the payment source for a customer has expired.\n',
      operationId: 'onPayment_source_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_moved_out',
    describeRoute({
      summary: 'Triggered when a customer is copied to another site.',
      description: 'Triggered when a customer is copied to another site.\n',
      operationId: 'onCustomer_moved_outWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerMovedOutEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_released',
    describeRoute({
      summary: 'Triggered when a business rule is released',
      operationId: 'onBusiness_rule_releasedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleReleasedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_entitlements_updated',
    describeRoute({
      summary:
        'Triggered on subscription update, alongside the subscription_updated event whenever the subscription has subscription_entitlements updated. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
      description:
        'Triggered on subscription change, alongside the subscription_changed event whenever there are updates to a subscription\'s entitlements resulting from modifications to its recurring and non recurring items. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
      operationId: 'onSubscription_entitlements_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionEntitlementsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_dunning_expired',
    describeRoute({
      summary: "Triggered when an omnichannel subscription item's dunning has expired",
      description:
        "Triggered when an omnichannel subscription item's dunning period has expired.\n",
      operationId: 'onOmnichannel_subscription_item_dunning_expiredWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemDunningExpiredEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hierarchy_created',
    describeRoute({
      summary: 'Triggered when a hierarchy is created.',
      description: 'Triggered when a hierarchy is created.\n',
      operationId: 'onHierarchy_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(HierarchyCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attached_item_deleted',
    describeRoute({
      summary: 'Triggered when an attached item is deleted.',
      description: 'Triggered when an attached item is deleted.\n',
      operationId: 'onAttached_item_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AttachedItemDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_scheduled_cancellation_removed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item scheduled cancellation is removed',
      description:
        'Triggered when an omnichannel subscription item scheduled cancellation is removed.\n',
      operationId: 'onOmnichannel_subscription_item_scheduled_cancellation_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_updated',
    describeRoute({
      summary: 'Triggered when an item is updated.',
      description: 'Triggered when an item is updated.\n',
      operationId: 'onItem_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_reminder_sequence_resumed',
    describeRoute({
      summary: 'Triggered when a collections reminder sequence is resumed.',
      description:
        'Triggered when a collections reminder sequence is resumed.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_resumedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsReminderSequenceResumedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_set_created',
    describeRoute({
      summary: 'Triggered when a coupon set is created.',
      description: 'Triggered when a coupon set is created.\n',
      operationId: 'onCoupon_set_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CouponSetCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_intent_updated',
    describeRoute({
      summary: 'Triggered when a payment intent is updated.',
      description: 'Triggered when a payment intent is updated.\n',
      operationId: 'onPayment_intent_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentIntentUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_resent',
    describeRoute({
      summary: 'Triggered when an order is resent.',
      description: 'Triggered when an order is resent.\n',
      operationId: 'onOrder_resentWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrderResentEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_scheduled_downgrade_removed',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item scheduled downgrade is removed',
      operationId: 'onOmnichannel_subscription_item_scheduled_downgrade_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: true,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_created',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription is created',
      description: 'Triggered when an omnichannel subscription is created.\n',
      operationId: 'onOmnichannel_subscription_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OmnichannelSubscriptionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tax_withheld_recorded',
    describeRoute({
      summary: 'Triggered when a tax withheld is recorded for an invoice.',
      description: 'Triggered when a tax withheld is recorded for an invoice.\n',
      operationId: 'onTax_withheld_recordedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(TaxWithheldRecordedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price_variant_created',
    describeRoute({
      summary: 'Triggered when a price variant is created.',
      description: 'Triggered when a price variant resource is created successfully\n',
      operationId: 'onPrice_variant_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PriceVariantCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_details_created',
    describeRoute({
      summary: 'Triggered when an organization address is created',
      operationId: 'onOrganization_details_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationDetailsCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/differential_price_deleted',
    describeRoute({
      summary: 'Triggered when a differential price is deleted.',
      description: 'Triggered when a differential price is deleted.\n',
      operationId: 'onDifferential_price_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(DifferentialPriceDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_activated',
    describeRoute({
      summary: 'Triggered when a business rule is activated',
      operationId: 'onBusiness_rule_activatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleActivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_items_renewed',
    describeRoute({
      summary: 'Triggered when one or more Subscription Items are renewed',
      description: 'Triggered when one or more subscription items are renewed.\n',
      operationId: 'onSubscription_items_renewedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionItemsRenewedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_schedules_cancelled',
    describeRoute({
      summary:
        'Event triggered when remaining unpaid payment schedules are cancelled for an invoice.',
      operationId: 'onPayment_schedules_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSchedulesCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rule_created',
    describeRoute({
      summary: 'Triggered when a rule is created',
      operationId: 'onRule_createdWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(RuleCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contract_term_cancelled',
    describeRoute({
      summary: 'Triggered when contract term is cancelled.',
      description: 'Triggered when contract term is cancelled.\n',
      operationId: 'onContract_term_cancelledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ContractTermCancelledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contract_term_renewed',
    describeRoute({
      summary: 'Triggered when a contract term is renewed.',
      description: 'Triggered when a contract term is renewed.\n',
      operationId: 'onContract_term_renewedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ContractTermRenewedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_deleted',
    describeRoute({
      summary: 'Event triggered when an invoice is deleted.',
      description: 'Event triggered when an invoice is deleted.\n',
      operationId: 'onInvoice_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_rule_updated',
    describeRoute({
      summary: 'Triggered when a business rule is updated',
      operationId: 'onBusiness_rule_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessRuleUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item_price_entitlements_removed',
    describeRoute({
      summary:
        'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.',
      description:
        'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.\n',
      operationId: 'onItem_price_entitlements_removedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(ItemPriceEntitlementsRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales_order_updated',
    describeRoute({
      summary: 'Triggered when a sales order is updated.',
      operationId: 'onSales_order_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SalesOrderUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_dunning_started',
    describeRoute({
      summary: "Triggered when an omnichannel subscription item's dunning has started",
      description:
        'Triggered when an omnichannel subscription item has entered a dunning period.\n',
      operationId: 'onOmnichannel_subscription_item_dunning_startedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemDunningStartedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/omnichannel_subscription_item_change_scheduled',
    describeRoute({
      summary: 'Triggered when an omnichannel subscription item change is scheduled',
      description: 'Triggered when an omnichannel subscription item change is scheduled.\n',
      operationId: 'onOmnichannel_subscription_item_change_scheduledWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(OmnichannelSubscriptionItemChangeScheduledEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pending_invoice_updated',
    describeRoute({
      summary:
        "Triggered when you make the following changes to the invoice - void, delete, invoice address update, status change, payment changes - apply payment / remove payment, credit apply/remove, credit note creation, and so on. 'Invoice_updated' is triggered for all changes made to the invoice except for the changes which trigger 'pending_invoice_updated'.",
      description:
        'Triggered when you make the following changes to a pending invoice: add a charge, add a non-recurring addon, or delete a line item.\n',
      operationId: 'onPending_invoice_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PendingInvoiceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_updated',
    describeRoute({
      summary: 'Triggered when a quote is updated.',
      description: 'Triggered when a quote is updated.\n',
      operationId: 'onQuote_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(QuoteUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attached_item_updated',
    describeRoute({
      summary: 'Triggered when an attached item is updated.',
      description: 'Triggered when an attached item is updated.\n',
      operationId: 'onAttached_item_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AttachedItemUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_source_updated',
    describeRoute({
      summary:
        'Triggered when the payment source is updated and also when a role is assigned to it.',
      description: 'Triggered when the payment source is updated.\n',
      operationId: 'onPayment_source_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentSourceUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_entity_deleted',
    describeRoute({
      summary: 'Triggered when a business entity is deleted',
      description: 'Triggered when a business entity is deleted\n',
      operationId: 'onBusiness_entity_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessEntityDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grant_blocks_updated',
    describeRoute({
      summary: 'Triggered when one or more grant blocks are updated for a subscription unit.',
      description:
        'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are updated for a subscription unit.\nThe event content includes the updated `grant_blocks`.\n',
      operationId: 'onGrant_blocks_updatedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GrantBlocksUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization_voided',
    describeRoute({
      summary:
        'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.',
      description:
        'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.\n',
      operationId: 'onAuthorization_voidedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(AuthorizationVoidedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections_reminder_sequence_completed',
    describeRoute({
      summary: 'Triggered when a collections reminder sequence is completed.',
      description:
        'Triggered when a collections reminder sequence is completed.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_completedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionsReminderSequenceCompletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_ramp_deleted',
    describeRoute({
      summary: 'Triggered when a ramp is deleted.',
      description: 'Triggered when a ramp is deleted.\n',
      operationId: 'onSubscription_ramp_deletedWebhook',
      responses: { '200': { description: 'Webhook received successfully' } },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRampDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
