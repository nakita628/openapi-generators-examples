import { Elysia, t } from 'elysia'
import {
  AddUsagesReminderEventSchema,
  AdvanceInvoiceScheduleSchema,
  AlertSchema,
  AlertStatusSchema,
  AlertStatusChangedEventSchema,
  AttachedItemSchema,
  AttachedItemCreatedEventSchema,
  AttachedItemDeletedEventSchema,
  AttachedItemUpdatedEventSchema,
  AttributeSchema,
  AuthorizationSucceededEventSchema,
  AuthorizationVoidedEventSchema,
  BusinessEntitySchema,
  BusinessEntityCreatedEventSchema,
  BusinessEntityDeletedEventSchema,
  BusinessEntityTransferSchema,
  BusinessEntityUpdatedEventSchema,
  BusinessRuleSchema,
  BusinessRuleActivatedEventSchema,
  BusinessRuleCreatedEventSchema,
  BusinessRuleDeactivatedEventSchema,
  BusinessRuleDeletedEventSchema,
  BusinessRuleReleasedEventSchema,
  BusinessRuleUpdatedEventSchema,
  BusinessRulesetSchema,
  BusinessRulesetActivatedEventSchema,
  BusinessRulesetCreatedEventSchema,
  BusinessRulesetDeactivatedEventSchema,
  BusinessRulesetDeletedEventSchema,
  BusinessRulesetUpdatedEventSchema,
  CardSchema,
  CardAddedEventSchema,
  CardDeletedEventSchema,
  CardExpiredEventSchema,
  CardExpiryReminderEventSchema,
  CardUpdatedEventSchema,
  ChargebackInitiatedEventSchema,
  ChargebackLostEventSchema,
  ChargebackWonEventSchema,
  CollectionsDisputeSchema,
  CollectionsDisputeCreatedEventSchema,
  CollectionsDisputeResolvedEventSchema,
  CollectionsDisputeUpdatedEventSchema,
  CollectionsDisputeWithdrawnEventSchema,
  CollectionsPaymentPromiseSchema,
  CollectionsPaymentPromiseBrokenEventSchema,
  CollectionsPaymentPromiseCancelledEventSchema,
  CollectionsPaymentPromiseCreatedEventSchema,
  CollectionsPaymentPromiseFulfilledEventSchema,
  CollectionsPaymentPromiseUpdatedEventSchema,
  CollectionsReminderSequenceSchema,
  CollectionsReminderSequenceCompletedEventSchema,
  CollectionsReminderSequenceCreatedEventSchema,
  CollectionsReminderSequencePausedEventSchema,
  CollectionsReminderSequenceResumedEventSchema,
  ContractTermSchema,
  ContractTermCancelledEventSchema,
  ContractTermCompletedEventSchema,
  ContractTermCreatedEventSchema,
  ContractTermRenewedEventSchema,
  ContractTermTerminatedEventSchema,
  CouponSchema,
  CouponCodeSchema,
  CouponCodesAddedEventSchema,
  CouponCodesDeletedEventSchema,
  CouponCodesUpdatedEventSchema,
  CouponCreatedEventSchema,
  CouponDeletedEventSchema,
  CouponSetSchema,
  CouponSetCreatedEventSchema,
  CouponSetDeletedEventSchema,
  CouponSetUpdatedEventSchema,
  CouponUpdatedEventSchema,
  CreditNoteSchema,
  CreditNoteCreatedEventSchema,
  CreditNoteCreatedWithBackdatingEventSchema,
  CreditNoteDeletedEventSchema,
  CreditNoteUpdatedEventSchema,
  CustomerSchema,
  CustomerBusinessEntityChangedEventSchema,
  CustomerChangedEventSchema,
  CustomerCreatedEventSchema,
  CustomerDeletedEventSchema,
  CustomerEntitlementsUpdatedEventSchema,
  CustomerMovedInEventSchema,
  CustomerMovedOutEventSchema,
  DifferentialPriceSchema,
  DifferentialPriceCreatedEventSchema,
  DifferentialPriceDeletedEventSchema,
  DifferentialPriceUpdatedEventSchema,
  DisputeSchema,
  DunningUpdatedEventSchema,
  EinvoiceSchema,
  EinvoiceCreatedEventSchema,
  EinvoiceUpdatedEventSchema,
  EmailMessageSchema,
  EmailMessageReceivedEventSchema,
  EntitlementOverridesAutoRemovedEventSchema,
  EntitlementOverridesRemovedEventSchema,
  EntitlementOverridesUpdatedEventSchema,
  FeatureSchema,
  FeatureActivatedEventSchema,
  FeatureArchivedEventSchema,
  FeatureCreatedEventSchema,
  FeatureDeletedEventSchema,
  FeatureReactivatedEventSchema,
  FeatureUpdatedEventSchema,
  GiftSchema,
  GiftCancelledEventSchema,
  GiftClaimedEventSchema,
  GiftExpiredEventSchema,
  GiftScheduledEventSchema,
  GiftUnclaimedEventSchema,
  GiftUpdatedEventSchema,
  GrantBlockSchema,
  GrantBlocksCreatedEventSchema,
  GrantBlocksUpdatedEventSchema,
  HierarchyCreatedEventSchema,
  HierarchyDeletedEventSchema,
  ImpactedCustomerSchema,
  ImpactedItemSchema,
  ImpactedItemPriceSchema,
  ImpactedSubscriptionSchema,
  InvoiceSchema,
  InvoiceDeletedEventSchema,
  InvoiceGeneratedEventSchema,
  InvoiceGeneratedWithBackdatingEventSchema,
  InvoiceUpdatedEventSchema,
  ItemSchema,
  ItemCreatedEventSchema,
  ItemDeletedEventSchema,
  ItemEntitlementsRemovedEventSchema,
  ItemEntitlementsUpdatedEventSchema,
  ItemFamilySchema,
  ItemFamilyCreatedEventSchema,
  ItemFamilyDeletedEventSchema,
  ItemFamilyUpdatedEventSchema,
  ItemPriceSchema,
  ItemPriceCreatedEventSchema,
  ItemPriceDeletedEventSchema,
  ItemPriceEntitlementsRemovedEventSchema,
  ItemPriceEntitlementsUpdatedEventSchema,
  ItemPriceUpdatedEventSchema,
  ItemUpdatedEventSchema,
  LedgerAccountBalanceSchema,
  LedgerAccountBalanceUpdatedEventSchema,
  LedgerEntrySchema,
  LedgerOperationSchema,
  LedgerUpdatedEventSchema,
  MetadataSchema,
  MrrUpdatedEventSchema,
  NetdPaymentDueReminderEventSchema,
  OmnichannelOneTimeOrderSchema,
  OmnichannelOneTimeOrderCreatedEventSchema,
  OmnichannelOneTimeOrderItemSchema,
  OmnichannelOneTimeOrderItemCancelledEventSchema,
  OmnichannelSubscriptionSchema,
  OmnichannelSubscriptionCreatedEventSchema,
  OmnichannelSubscriptionImportedEventSchema,
  OmnichannelSubscriptionItemSchema,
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
  OmnichannelSubscriptionItemMetricSchema,
  OmnichannelSubscriptionItemMrrUpdatedEventSchema,
  OmnichannelSubscriptionItemPauseScheduledEventSchema,
  OmnichannelSubscriptionItemPausedEventSchema,
  OmnichannelSubscriptionItemReactivatedEventSchema,
  OmnichannelSubscriptionItemRecoveredEventSchema,
  OmnichannelSubscriptionItemRenewedEventSchema,
  OmnichannelSubscriptionItemResubscribedEventSchema,
  OmnichannelSubscriptionItemResumedEventSchema,
  OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema,
  OmnichannelSubscriptionItemScheduledChangeSchema,
  OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema,
  OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema,
  OmnichannelSubscriptionItemUpdatedEventSchema,
  OmnichannelSubscriptionItemUpgradedEventSchema,
  OmnichannelSubscriptionMovedInEventSchema,
  OmnichannelTransactionSchema,
  OmnichannelTransactionCreatedEventSchema,
  OrderSchema,
  OrderCancelledEventSchema,
  OrderCreatedEventSchema,
  OrderDeletedEventSchema,
  OrderDeliveredEventSchema,
  OrderReadyToProcessEventSchema,
  OrderReadyToShipEventSchema,
  OrderResentEventSchema,
  OrderReturnedEventSchema,
  OrderUpdatedEventSchema,
  OrganizationDetailSchema,
  OrganizationDetailsCreatedEventSchema,
  OrganizationDetailsUpdatedEventSchema,
  PaymentDueReminderEventSchema,
  PaymentFailedEventSchema,
  PaymentInitiatedEventSchema,
  PaymentIntentSchema,
  PaymentIntentCreatedEventSchema,
  PaymentIntentUpdatedEventSchema,
  PaymentRefundedEventSchema,
  PaymentScheduleSchema,
  PaymentScheduleSchemeSchema,
  PaymentScheduleSchemeCreatedEventSchema,
  PaymentScheduleSchemeDeletedEventSchema,
  PaymentSchedulesCancelledEventSchema,
  PaymentSchedulesCreatedEventSchema,
  PaymentSchedulesUpdatedEventSchema,
  PaymentSourceSchema,
  PaymentSourceAddedEventSchema,
  PaymentSourceBusinessEntityChangedEventSchema,
  PaymentSourceDeletedEventSchema,
  PaymentSourceExpiredEventSchema,
  PaymentSourceExpiringEventSchema,
  PaymentSourceLocallyDeletedEventSchema,
  PaymentSourceUpdatedEventSchema,
  PaymentSucceededEventSchema,
  PaymentVoucherSchema,
  PendingInvoiceCreatedEventSchema,
  PendingInvoiceUpdatedEventSchema,
  PriceRampSchema,
  PriceRampCreatedEventSchema,
  PriceRampDeletedEventSchema,
  PriceRampUpdatedEventSchema,
  PriceVariantSchema,
  PriceVariantCreatedEventSchema,
  PriceVariantDeletedEventSchema,
  PriceVariantUpdatedEventSchema,
  PrivateNoteSchema,
  PrivateNoteAddedEventSchema,
  ProductSchema,
  ProductCreatedEventSchema,
  ProductDeletedEventSchema,
  ProductUpdatedEventSchema,
  PromotionalCreditSchema,
  PromotionalCreditsAddedEventSchema,
  PromotionalCreditsDeductedEventSchema,
  PurchaseSchema,
  PurchaseCreatedEventSchema,
  QuoteSchema,
  QuoteCreatedEventSchema,
  QuoteDeletedEventSchema,
  QuoteUpdatedEventSchema,
  RampSchema,
  RampIntervalSchema,
  RecordPurchaseFailedEventSchema,
  RecordedPurchaseSchema,
  RefundFailedEventSchema,
  RefundInitiatedEventSchema,
  RuleSchema,
  RuleCreatedEventSchema,
  RuleDeletedEventSchema,
  RuleUpdatedEventSchema,
  SalesOrderSchema,
  SalesOrderCreatedEventSchema,
  SalesOrderUpdatedEventSchema,
  SubscriptionSchema,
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
  SubscriptionEntitlementsCreatedDetailSchema,
  SubscriptionEntitlementsCreatedEventSchema,
  SubscriptionEntitlementsUpdatedDetailSchema,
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
  TaxWithheldSchema,
  TaxWithheldDeletedEventSchema,
  TaxWithheldRecordedEventSchema,
  TaxWithheldRefundedEventSchema,
  TokenSchema,
  TokenConsumedEventSchema,
  TokenCreatedEventSchema,
  TokenExpiredEventSchema,
  TransactionSchema,
  TransactionCreatedEventSchema,
  TransactionDeletedEventSchema,
  TransactionUpdatedEventSchema,
  UnbilledChargeSchema,
  UnbilledChargesCreatedEventSchema,
  UnbilledChargesDeletedEventSchema,
  UnbilledChargesInvoicedEventSchema,
  UnbilledChargesVoidedEventSchema,
  UsageFileSchema,
  UsageFileIngestedEventSchema,
  UsageReminderInfoSchema,
  VariantSchema,
  VariantCreatedEventSchema,
  VariantDeletedEventSchema,
  VariantUpdatedEventSchema,
  VaultTokenCreatedEventSchema,
  VaultTokenDeletedEventSchema,
  VaultTokenUpdatedEventSchema,
  VaultedPaymentMethodSchema,
  VirtualBankAccountSchema,
  VirtualBankAccountAddedEventSchema,
  VirtualBankAccountDeletedEventSchema,
  VirtualBankAccountUpdatedEventSchema,
  VoucherCreateFailedEventSchema,
  VoucherCreatedEventSchema,
  VoucherExpiredEventSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AddUsagesReminderEvent: AddUsagesReminderEventSchema,
    AdvanceInvoiceSchedule: AdvanceInvoiceScheduleSchema,
    Alert: AlertSchema,
    AlertStatus: AlertStatusSchema,
    AlertStatusChangedEvent: AlertStatusChangedEventSchema,
    AttachedItem: AttachedItemSchema,
    AttachedItemCreatedEvent: AttachedItemCreatedEventSchema,
    AttachedItemDeletedEvent: AttachedItemDeletedEventSchema,
    AttachedItemUpdatedEvent: AttachedItemUpdatedEventSchema,
    Attribute: AttributeSchema,
    AuthorizationSucceededEvent: AuthorizationSucceededEventSchema,
    AuthorizationVoidedEvent: AuthorizationVoidedEventSchema,
    BusinessEntity: BusinessEntitySchema,
    BusinessEntityCreatedEvent: BusinessEntityCreatedEventSchema,
    BusinessEntityDeletedEvent: BusinessEntityDeletedEventSchema,
    BusinessEntityTransfer: BusinessEntityTransferSchema,
    BusinessEntityUpdatedEvent: BusinessEntityUpdatedEventSchema,
    BusinessRule: BusinessRuleSchema,
    BusinessRuleActivatedEvent: BusinessRuleActivatedEventSchema,
    BusinessRuleCreatedEvent: BusinessRuleCreatedEventSchema,
    BusinessRuleDeactivatedEvent: BusinessRuleDeactivatedEventSchema,
    BusinessRuleDeletedEvent: BusinessRuleDeletedEventSchema,
    BusinessRuleReleasedEvent: BusinessRuleReleasedEventSchema,
    BusinessRuleUpdatedEvent: BusinessRuleUpdatedEventSchema,
    BusinessRuleset: BusinessRulesetSchema,
    BusinessRulesetActivatedEvent: BusinessRulesetActivatedEventSchema,
    BusinessRulesetCreatedEvent: BusinessRulesetCreatedEventSchema,
    BusinessRulesetDeactivatedEvent: BusinessRulesetDeactivatedEventSchema,
    BusinessRulesetDeletedEvent: BusinessRulesetDeletedEventSchema,
    BusinessRulesetUpdatedEvent: BusinessRulesetUpdatedEventSchema,
    Card: CardSchema,
    CardAddedEvent: CardAddedEventSchema,
    CardDeletedEvent: CardDeletedEventSchema,
    CardExpiredEvent: CardExpiredEventSchema,
    CardExpiryReminderEvent: CardExpiryReminderEventSchema,
    CardUpdatedEvent: CardUpdatedEventSchema,
    ChargebackInitiatedEvent: ChargebackInitiatedEventSchema,
    ChargebackLostEvent: ChargebackLostEventSchema,
    ChargebackWonEvent: ChargebackWonEventSchema,
    CollectionsDispute: CollectionsDisputeSchema,
    CollectionsDisputeCreatedEvent: CollectionsDisputeCreatedEventSchema,
    CollectionsDisputeResolvedEvent: CollectionsDisputeResolvedEventSchema,
    CollectionsDisputeUpdatedEvent: CollectionsDisputeUpdatedEventSchema,
    CollectionsDisputeWithdrawnEvent: CollectionsDisputeWithdrawnEventSchema,
    CollectionsPaymentPromise: CollectionsPaymentPromiseSchema,
    CollectionsPaymentPromiseBrokenEvent: CollectionsPaymentPromiseBrokenEventSchema,
    CollectionsPaymentPromiseCancelledEvent: CollectionsPaymentPromiseCancelledEventSchema,
    CollectionsPaymentPromiseCreatedEvent: CollectionsPaymentPromiseCreatedEventSchema,
    CollectionsPaymentPromiseFulfilledEvent: CollectionsPaymentPromiseFulfilledEventSchema,
    CollectionsPaymentPromiseUpdatedEvent: CollectionsPaymentPromiseUpdatedEventSchema,
    CollectionsReminderSequence: CollectionsReminderSequenceSchema,
    CollectionsReminderSequenceCompletedEvent: CollectionsReminderSequenceCompletedEventSchema,
    CollectionsReminderSequenceCreatedEvent: CollectionsReminderSequenceCreatedEventSchema,
    CollectionsReminderSequencePausedEvent: CollectionsReminderSequencePausedEventSchema,
    CollectionsReminderSequenceResumedEvent: CollectionsReminderSequenceResumedEventSchema,
    ContractTerm: ContractTermSchema,
    ContractTermCancelledEvent: ContractTermCancelledEventSchema,
    ContractTermCompletedEvent: ContractTermCompletedEventSchema,
    ContractTermCreatedEvent: ContractTermCreatedEventSchema,
    ContractTermRenewedEvent: ContractTermRenewedEventSchema,
    ContractTermTerminatedEvent: ContractTermTerminatedEventSchema,
    Coupon: CouponSchema,
    CouponCode: CouponCodeSchema,
    CouponCodesAddedEvent: CouponCodesAddedEventSchema,
    CouponCodesDeletedEvent: CouponCodesDeletedEventSchema,
    CouponCodesUpdatedEvent: CouponCodesUpdatedEventSchema,
    CouponCreatedEvent: CouponCreatedEventSchema,
    CouponDeletedEvent: CouponDeletedEventSchema,
    CouponSet: CouponSetSchema,
    CouponSetCreatedEvent: CouponSetCreatedEventSchema,
    CouponSetDeletedEvent: CouponSetDeletedEventSchema,
    CouponSetUpdatedEvent: CouponSetUpdatedEventSchema,
    CouponUpdatedEvent: CouponUpdatedEventSchema,
    CreditNote: CreditNoteSchema,
    CreditNoteCreatedEvent: CreditNoteCreatedEventSchema,
    CreditNoteCreatedWithBackdatingEvent: CreditNoteCreatedWithBackdatingEventSchema,
    CreditNoteDeletedEvent: CreditNoteDeletedEventSchema,
    CreditNoteUpdatedEvent: CreditNoteUpdatedEventSchema,
    Customer: CustomerSchema,
    CustomerBusinessEntityChangedEvent: CustomerBusinessEntityChangedEventSchema,
    CustomerChangedEvent: CustomerChangedEventSchema,
    CustomerCreatedEvent: CustomerCreatedEventSchema,
    CustomerDeletedEvent: CustomerDeletedEventSchema,
    CustomerEntitlementsUpdatedEvent: CustomerEntitlementsUpdatedEventSchema,
    CustomerMovedInEvent: CustomerMovedInEventSchema,
    CustomerMovedOutEvent: CustomerMovedOutEventSchema,
    DifferentialPrice: DifferentialPriceSchema,
    DifferentialPriceCreatedEvent: DifferentialPriceCreatedEventSchema,
    DifferentialPriceDeletedEvent: DifferentialPriceDeletedEventSchema,
    DifferentialPriceUpdatedEvent: DifferentialPriceUpdatedEventSchema,
    Dispute: DisputeSchema,
    DunningUpdatedEvent: DunningUpdatedEventSchema,
    Einvoice: EinvoiceSchema,
    EinvoiceCreatedEvent: EinvoiceCreatedEventSchema,
    EinvoiceUpdatedEvent: EinvoiceUpdatedEventSchema,
    EmailMessage: EmailMessageSchema,
    EmailMessageReceivedEvent: EmailMessageReceivedEventSchema,
    EntitlementOverridesAutoRemovedEvent: EntitlementOverridesAutoRemovedEventSchema,
    EntitlementOverridesRemovedEvent: EntitlementOverridesRemovedEventSchema,
    EntitlementOverridesUpdatedEvent: EntitlementOverridesUpdatedEventSchema,
    Feature: FeatureSchema,
    FeatureActivatedEvent: FeatureActivatedEventSchema,
    FeatureArchivedEvent: FeatureArchivedEventSchema,
    FeatureCreatedEvent: FeatureCreatedEventSchema,
    FeatureDeletedEvent: FeatureDeletedEventSchema,
    FeatureReactivatedEvent: FeatureReactivatedEventSchema,
    FeatureUpdatedEvent: FeatureUpdatedEventSchema,
    Gift: GiftSchema,
    GiftCancelledEvent: GiftCancelledEventSchema,
    GiftClaimedEvent: GiftClaimedEventSchema,
    GiftExpiredEvent: GiftExpiredEventSchema,
    GiftScheduledEvent: GiftScheduledEventSchema,
    GiftUnclaimedEvent: GiftUnclaimedEventSchema,
    GiftUpdatedEvent: GiftUpdatedEventSchema,
    GrantBlock: GrantBlockSchema,
    GrantBlocksCreatedEvent: GrantBlocksCreatedEventSchema,
    GrantBlocksUpdatedEvent: GrantBlocksUpdatedEventSchema,
    HierarchyCreatedEvent: HierarchyCreatedEventSchema,
    HierarchyDeletedEvent: HierarchyDeletedEventSchema,
    ImpactedCustomer: ImpactedCustomerSchema,
    ImpactedItem: ImpactedItemSchema,
    ImpactedItemPrice: ImpactedItemPriceSchema,
    ImpactedSubscription: ImpactedSubscriptionSchema,
    Invoice: InvoiceSchema,
    InvoiceDeletedEvent: InvoiceDeletedEventSchema,
    InvoiceGeneratedEvent: InvoiceGeneratedEventSchema,
    InvoiceGeneratedWithBackdatingEvent: InvoiceGeneratedWithBackdatingEventSchema,
    InvoiceUpdatedEvent: InvoiceUpdatedEventSchema,
    Item: ItemSchema,
    ItemCreatedEvent: ItemCreatedEventSchema,
    ItemDeletedEvent: ItemDeletedEventSchema,
    ItemEntitlementsRemovedEvent: ItemEntitlementsRemovedEventSchema,
    ItemEntitlementsUpdatedEvent: ItemEntitlementsUpdatedEventSchema,
    ItemFamily: ItemFamilySchema,
    ItemFamilyCreatedEvent: ItemFamilyCreatedEventSchema,
    ItemFamilyDeletedEvent: ItemFamilyDeletedEventSchema,
    ItemFamilyUpdatedEvent: ItemFamilyUpdatedEventSchema,
    ItemPrice: ItemPriceSchema,
    ItemPriceCreatedEvent: ItemPriceCreatedEventSchema,
    ItemPriceDeletedEvent: ItemPriceDeletedEventSchema,
    ItemPriceEntitlementsRemovedEvent: ItemPriceEntitlementsRemovedEventSchema,
    ItemPriceEntitlementsUpdatedEvent: ItemPriceEntitlementsUpdatedEventSchema,
    ItemPriceUpdatedEvent: ItemPriceUpdatedEventSchema,
    ItemUpdatedEvent: ItemUpdatedEventSchema,
    LedgerAccountBalance: LedgerAccountBalanceSchema,
    LedgerAccountBalanceUpdatedEvent: LedgerAccountBalanceUpdatedEventSchema,
    LedgerEntry: LedgerEntrySchema,
    LedgerOperation: LedgerOperationSchema,
    LedgerUpdatedEvent: LedgerUpdatedEventSchema,
    Metadata: MetadataSchema,
    MrrUpdatedEvent: MrrUpdatedEventSchema,
    NetdPaymentDueReminderEvent: NetdPaymentDueReminderEventSchema,
    OmnichannelOneTimeOrder: OmnichannelOneTimeOrderSchema,
    OmnichannelOneTimeOrderCreatedEvent: OmnichannelOneTimeOrderCreatedEventSchema,
    OmnichannelOneTimeOrderItem: OmnichannelOneTimeOrderItemSchema,
    OmnichannelOneTimeOrderItemCancelledEvent: OmnichannelOneTimeOrderItemCancelledEventSchema,
    OmnichannelSubscription: OmnichannelSubscriptionSchema,
    OmnichannelSubscriptionCreatedEvent: OmnichannelSubscriptionCreatedEventSchema,
    OmnichannelSubscriptionImportedEvent: OmnichannelSubscriptionImportedEventSchema,
    OmnichannelSubscriptionItem: OmnichannelSubscriptionItemSchema,
    OmnichannelSubscriptionItemCancellationScheduledEvent:
      OmnichannelSubscriptionItemCancellationScheduledEventSchema,
    OmnichannelSubscriptionItemCancelledEvent: OmnichannelSubscriptionItemCancelledEventSchema,
    OmnichannelSubscriptionItemChangeScheduledEvent:
      OmnichannelSubscriptionItemChangeScheduledEventSchema,
    OmnichannelSubscriptionItemChangedEvent: OmnichannelSubscriptionItemChangedEventSchema,
    OmnichannelSubscriptionItemDowngradeScheduledEvent:
      OmnichannelSubscriptionItemDowngradeScheduledEventSchema,
    OmnichannelSubscriptionItemDowngradedEvent: OmnichannelSubscriptionItemDowngradedEventSchema,
    OmnichannelSubscriptionItemDunningExpiredEvent:
      OmnichannelSubscriptionItemDunningExpiredEventSchema,
    OmnichannelSubscriptionItemDunningStartedEvent:
      OmnichannelSubscriptionItemDunningStartedEventSchema,
    OmnichannelSubscriptionItemExpiredEvent: OmnichannelSubscriptionItemExpiredEventSchema,
    OmnichannelSubscriptionItemGracePeriodExpiredEvent:
      OmnichannelSubscriptionItemGracePeriodExpiredEventSchema,
    OmnichannelSubscriptionItemGracePeriodStartedEvent:
      OmnichannelSubscriptionItemGracePeriodStartedEventSchema,
    OmnichannelSubscriptionItemMetric: OmnichannelSubscriptionItemMetricSchema,
    OmnichannelSubscriptionItemMrrUpdatedEvent: OmnichannelSubscriptionItemMrrUpdatedEventSchema,
    OmnichannelSubscriptionItemPauseScheduledEvent:
      OmnichannelSubscriptionItemPauseScheduledEventSchema,
    OmnichannelSubscriptionItemPausedEvent: OmnichannelSubscriptionItemPausedEventSchema,
    OmnichannelSubscriptionItemReactivatedEvent: OmnichannelSubscriptionItemReactivatedEventSchema,
    OmnichannelSubscriptionItemRecoveredEvent: OmnichannelSubscriptionItemRecoveredEventSchema,
    OmnichannelSubscriptionItemRenewedEvent: OmnichannelSubscriptionItemRenewedEventSchema,
    OmnichannelSubscriptionItemResubscribedEvent:
      OmnichannelSubscriptionItemResubscribedEventSchema,
    OmnichannelSubscriptionItemResumedEvent: OmnichannelSubscriptionItemResumedEventSchema,
    OmnichannelSubscriptionItemScheduledCancellationRemovedEvent:
      OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema,
    OmnichannelSubscriptionItemScheduledChange: OmnichannelSubscriptionItemScheduledChangeSchema,
    OmnichannelSubscriptionItemScheduledChangeRemovedEvent:
      OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema,
    OmnichannelSubscriptionItemScheduledDowngradeRemovedEvent:
      OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema,
    OmnichannelSubscriptionItemUpdatedEvent: OmnichannelSubscriptionItemUpdatedEventSchema,
    OmnichannelSubscriptionItemUpgradedEvent: OmnichannelSubscriptionItemUpgradedEventSchema,
    OmnichannelSubscriptionMovedInEvent: OmnichannelSubscriptionMovedInEventSchema,
    OmnichannelTransaction: OmnichannelTransactionSchema,
    OmnichannelTransactionCreatedEvent: OmnichannelTransactionCreatedEventSchema,
    Order: OrderSchema,
    OrderCancelledEvent: OrderCancelledEventSchema,
    OrderCreatedEvent: OrderCreatedEventSchema,
    OrderDeletedEvent: OrderDeletedEventSchema,
    OrderDeliveredEvent: OrderDeliveredEventSchema,
    OrderReadyToProcessEvent: OrderReadyToProcessEventSchema,
    OrderReadyToShipEvent: OrderReadyToShipEventSchema,
    OrderResentEvent: OrderResentEventSchema,
    OrderReturnedEvent: OrderReturnedEventSchema,
    OrderUpdatedEvent: OrderUpdatedEventSchema,
    OrganizationDetail: OrganizationDetailSchema,
    OrganizationDetailsCreatedEvent: OrganizationDetailsCreatedEventSchema,
    OrganizationDetailsUpdatedEvent: OrganizationDetailsUpdatedEventSchema,
    PaymentDueReminderEvent: PaymentDueReminderEventSchema,
    PaymentFailedEvent: PaymentFailedEventSchema,
    PaymentInitiatedEvent: PaymentInitiatedEventSchema,
    PaymentIntent: PaymentIntentSchema,
    PaymentIntentCreatedEvent: PaymentIntentCreatedEventSchema,
    PaymentIntentUpdatedEvent: PaymentIntentUpdatedEventSchema,
    PaymentRefundedEvent: PaymentRefundedEventSchema,
    PaymentSchedule: PaymentScheduleSchema,
    PaymentScheduleScheme: PaymentScheduleSchemeSchema,
    PaymentScheduleSchemeCreatedEvent: PaymentScheduleSchemeCreatedEventSchema,
    PaymentScheduleSchemeDeletedEvent: PaymentScheduleSchemeDeletedEventSchema,
    PaymentSchedulesCancelledEvent: PaymentSchedulesCancelledEventSchema,
    PaymentSchedulesCreatedEvent: PaymentSchedulesCreatedEventSchema,
    PaymentSchedulesUpdatedEvent: PaymentSchedulesUpdatedEventSchema,
    PaymentSource: PaymentSourceSchema,
    PaymentSourceAddedEvent: PaymentSourceAddedEventSchema,
    PaymentSourceBusinessEntityChangedEvent: PaymentSourceBusinessEntityChangedEventSchema,
    PaymentSourceDeletedEvent: PaymentSourceDeletedEventSchema,
    PaymentSourceExpiredEvent: PaymentSourceExpiredEventSchema,
    PaymentSourceExpiringEvent: PaymentSourceExpiringEventSchema,
    PaymentSourceLocallyDeletedEvent: PaymentSourceLocallyDeletedEventSchema,
    PaymentSourceUpdatedEvent: PaymentSourceUpdatedEventSchema,
    PaymentSucceededEvent: PaymentSucceededEventSchema,
    PaymentVoucher: PaymentVoucherSchema,
    PendingInvoiceCreatedEvent: PendingInvoiceCreatedEventSchema,
    PendingInvoiceUpdatedEvent: PendingInvoiceUpdatedEventSchema,
    PriceRamp: PriceRampSchema,
    PriceRampCreatedEvent: PriceRampCreatedEventSchema,
    PriceRampDeletedEvent: PriceRampDeletedEventSchema,
    PriceRampUpdatedEvent: PriceRampUpdatedEventSchema,
    PriceVariant: PriceVariantSchema,
    PriceVariantCreatedEvent: PriceVariantCreatedEventSchema,
    PriceVariantDeletedEvent: PriceVariantDeletedEventSchema,
    PriceVariantUpdatedEvent: PriceVariantUpdatedEventSchema,
    PrivateNote: PrivateNoteSchema,
    PrivateNoteAddedEvent: PrivateNoteAddedEventSchema,
    Product: ProductSchema,
    ProductCreatedEvent: ProductCreatedEventSchema,
    ProductDeletedEvent: ProductDeletedEventSchema,
    ProductUpdatedEvent: ProductUpdatedEventSchema,
    PromotionalCredit: PromotionalCreditSchema,
    PromotionalCreditsAddedEvent: PromotionalCreditsAddedEventSchema,
    PromotionalCreditsDeductedEvent: PromotionalCreditsDeductedEventSchema,
    Purchase: PurchaseSchema,
    PurchaseCreatedEvent: PurchaseCreatedEventSchema,
    Quote: QuoteSchema,
    QuoteCreatedEvent: QuoteCreatedEventSchema,
    QuoteDeletedEvent: QuoteDeletedEventSchema,
    QuoteUpdatedEvent: QuoteUpdatedEventSchema,
    Ramp: RampSchema,
    RampInterval: RampIntervalSchema,
    RecordPurchaseFailedEvent: RecordPurchaseFailedEventSchema,
    RecordedPurchase: RecordedPurchaseSchema,
    RefundFailedEvent: RefundFailedEventSchema,
    RefundInitiatedEvent: RefundInitiatedEventSchema,
    Rule: RuleSchema,
    RuleCreatedEvent: RuleCreatedEventSchema,
    RuleDeletedEvent: RuleDeletedEventSchema,
    RuleUpdatedEvent: RuleUpdatedEventSchema,
    SalesOrder: SalesOrderSchema,
    SalesOrderCreatedEvent: SalesOrderCreatedEventSchema,
    SalesOrderUpdatedEvent: SalesOrderUpdatedEventSchema,
    Subscription: SubscriptionSchema,
    SubscriptionActivatedEvent: SubscriptionActivatedEventSchema,
    SubscriptionActivatedWithBackdatingEvent: SubscriptionActivatedWithBackdatingEventSchema,
    SubscriptionAdvanceInvoiceScheduleAddedEvent:
      SubscriptionAdvanceInvoiceScheduleAddedEventSchema,
    SubscriptionAdvanceInvoiceScheduleRemovedEvent:
      SubscriptionAdvanceInvoiceScheduleRemovedEventSchema,
    SubscriptionAdvanceInvoiceScheduleUpdatedEvent:
      SubscriptionAdvanceInvoiceScheduleUpdatedEventSchema,
    SubscriptionBusinessEntityChangedEvent: SubscriptionBusinessEntityChangedEventSchema,
    SubscriptionCanceledWithBackdatingEvent: SubscriptionCanceledWithBackdatingEventSchema,
    SubscriptionCancellationReminderEvent: SubscriptionCancellationReminderEventSchema,
    SubscriptionCancellationScheduledEvent: SubscriptionCancellationScheduledEventSchema,
    SubscriptionCancelledEvent: SubscriptionCancelledEventSchema,
    SubscriptionChangedEvent: SubscriptionChangedEventSchema,
    SubscriptionChangedWithBackdatingEvent: SubscriptionChangedWithBackdatingEventSchema,
    SubscriptionChangesScheduledEvent: SubscriptionChangesScheduledEventSchema,
    SubscriptionCreatedEvent: SubscriptionCreatedEventSchema,
    SubscriptionCreatedWithBackdatingEvent: SubscriptionCreatedWithBackdatingEventSchema,
    SubscriptionDeletedEvent: SubscriptionDeletedEventSchema,
    SubscriptionEntitlementsCreatedDetail: SubscriptionEntitlementsCreatedDetailSchema,
    SubscriptionEntitlementsCreatedEvent: SubscriptionEntitlementsCreatedEventSchema,
    SubscriptionEntitlementsUpdatedDetail: SubscriptionEntitlementsUpdatedDetailSchema,
    SubscriptionEntitlementsUpdatedEvent: SubscriptionEntitlementsUpdatedEventSchema,
    SubscriptionItemsRenewedEvent: SubscriptionItemsRenewedEventSchema,
    SubscriptionMovedInEvent: SubscriptionMovedInEventSchema,
    SubscriptionMovedOutEvent: SubscriptionMovedOutEventSchema,
    SubscriptionMovementFailedEvent: SubscriptionMovementFailedEventSchema,
    SubscriptionPauseScheduledEvent: SubscriptionPauseScheduledEventSchema,
    SubscriptionPausedEvent: SubscriptionPausedEventSchema,
    SubscriptionRampAppliedEvent: SubscriptionRampAppliedEventSchema,
    SubscriptionRampCreatedEvent: SubscriptionRampCreatedEventSchema,
    SubscriptionRampDeletedEvent: SubscriptionRampDeletedEventSchema,
    SubscriptionRampDraftedEvent: SubscriptionRampDraftedEventSchema,
    SubscriptionRampUpdatedEvent: SubscriptionRampUpdatedEventSchema,
    SubscriptionReactivatedEvent: SubscriptionReactivatedEventSchema,
    SubscriptionReactivatedWithBackdatingEvent: SubscriptionReactivatedWithBackdatingEventSchema,
    SubscriptionRenewalReminderEvent: SubscriptionRenewalReminderEventSchema,
    SubscriptionRenewedEvent: SubscriptionRenewedEventSchema,
    SubscriptionResumedEvent: SubscriptionResumedEventSchema,
    SubscriptionResumptionScheduledEvent: SubscriptionResumptionScheduledEventSchema,
    SubscriptionScheduledCancellationRemovedEvent:
      SubscriptionScheduledCancellationRemovedEventSchema,
    SubscriptionScheduledChangesRemovedEvent: SubscriptionScheduledChangesRemovedEventSchema,
    SubscriptionScheduledPauseRemovedEvent: SubscriptionScheduledPauseRemovedEventSchema,
    SubscriptionScheduledResumptionRemovedEvent: SubscriptionScheduledResumptionRemovedEventSchema,
    SubscriptionShippingAddressUpdatedEvent: SubscriptionShippingAddressUpdatedEventSchema,
    SubscriptionStartedEvent: SubscriptionStartedEventSchema,
    SubscriptionTrialEndReminderEvent: SubscriptionTrialEndReminderEventSchema,
    SubscriptionTrialExtendedEvent: SubscriptionTrialExtendedEventSchema,
    TaxWithheld: TaxWithheldSchema,
    TaxWithheldDeletedEvent: TaxWithheldDeletedEventSchema,
    TaxWithheldRecordedEvent: TaxWithheldRecordedEventSchema,
    TaxWithheldRefundedEvent: TaxWithheldRefundedEventSchema,
    Token: TokenSchema,
    TokenConsumedEvent: TokenConsumedEventSchema,
    TokenCreatedEvent: TokenCreatedEventSchema,
    TokenExpiredEvent: TokenExpiredEventSchema,
    Transaction: TransactionSchema,
    TransactionCreatedEvent: TransactionCreatedEventSchema,
    TransactionDeletedEvent: TransactionDeletedEventSchema,
    TransactionUpdatedEvent: TransactionUpdatedEventSchema,
    UnbilledCharge: UnbilledChargeSchema,
    UnbilledChargesCreatedEvent: UnbilledChargesCreatedEventSchema,
    UnbilledChargesDeletedEvent: UnbilledChargesDeletedEventSchema,
    UnbilledChargesInvoicedEvent: UnbilledChargesInvoicedEventSchema,
    UnbilledChargesVoidedEvent: UnbilledChargesVoidedEventSchema,
    UsageFile: UsageFileSchema,
    UsageFileIngestedEvent: UsageFileIngestedEventSchema,
    UsageReminderInfo: UsageReminderInfoSchema,
    Variant: VariantSchema,
    VariantCreatedEvent: VariantCreatedEventSchema,
    VariantDeletedEvent: VariantDeletedEventSchema,
    VariantUpdatedEvent: VariantUpdatedEventSchema,
    VaultTokenCreatedEvent: VaultTokenCreatedEventSchema,
    VaultTokenDeletedEvent: VaultTokenDeletedEventSchema,
    VaultTokenUpdatedEvent: VaultTokenUpdatedEventSchema,
    VaultedPaymentMethod: VaultedPaymentMethodSchema,
    VirtualBankAccount: VirtualBankAccountSchema,
    VirtualBankAccountAddedEvent: VirtualBankAccountAddedEventSchema,
    VirtualBankAccountDeletedEvent: VirtualBankAccountDeletedEventSchema,
    VirtualBankAccountUpdatedEvent: VirtualBankAccountUpdatedEventSchema,
    VoucherCreateFailedEvent: VoucherCreateFailedEventSchema,
    VoucherCreatedEvent: VoucherCreatedEventSchema,
    VoucherExpiredEvent: VoucherExpiredEventSchema,
  })
  .post('/webhooks/subscription_pause_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionPauseScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the subscription is scheduled to pause.',
      description: 'Triggered when the subscription is scheduled to pause.\n',
      operationId: 'onSubscription_pause_scheduledWebhook',
    },
  })
  .post('/webhooks/customer_business_entity_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerBusinessEntityChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when a customer's business entity is changed",
      operationId: 'onCustomer_business_entity_changedWebhook',
    },
  })
  .post('/webhooks/subscription_advance_invoice_schedule_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionAdvanceInvoiceScheduleAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when advance invoice is scheduled for a subscription.',
      description: 'Triggered when advance invoice is scheduled for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_addedWebhook',
    },
  })
  .post('/webhooks/gift_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a gift expires.',
      description: 'Triggered when a gift expires.\n',
      operationId: 'onGift_expiredWebhook',
    },
  })
  .post('/webhooks/tax_withheld_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxWithheldDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a tax withheld is deleted.',
      description: 'Triggered when a tax withheld is deleted.\n',
      operationId: 'onTax_withheld_deletedWebhook',
    },
  })
  .post('/webhooks/unbilled_charges_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnbilledChargesDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when unbilled charges are deleted',
      description: 'Triggered when unbilled charges are deleted\n',
      operationId: 'onUnbilled_charges_deletedWebhook',
    },
  })
  .post('/webhooks/coupon_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon is changed.',
      description: 'Triggered when a coupon is changed.\n',
      operationId: 'onCoupon_updatedWebhook',
    },
  })
  .post('/webhooks/grant_blocks_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantBlocksCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when one or more grant blocks are created for a subscription unit.',
      description:
        'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are created for a subscription unit.\nThe event content includes the created `grant_blocks`.\n',
      operationId: 'onGrant_blocks_createdWebhook',
    },
  })
  .post('/webhooks/chargeback_lost', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChargebackLostEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when a chargeback is resolved in the customer's favour. This can be the first event for a dispute if the gateway reports it as already lost.",
      operationId: 'onChargeback_lostWebhook',
    },
  })
  .post('/webhooks/product_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product resource is updated successfully',
      operationId: 'onProduct_updatedWebhook',
    },
  })
  .post('/webhooks/price_ramp_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceRampUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price ramp is updated.',
      operationId: 'onPrice_ramp_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_reactivated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemReactivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an omnichannel subscription item's refund is reversed",
      description: "Triggered when an omnichannel subscription item's refund is reversed.\n",
      operationId: 'onOmnichannel_subscription_item_reactivatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_renewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemRenewedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is renewed',
      description: 'Triggered when an omnichannel subscription item is renewed.\n',
      operationId: 'onOmnichannel_subscription_item_renewedWebhook',
    },
  })
  .post('/webhooks/unbilled_charges_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnbilledChargesCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when unbilled charges are created',
      description: 'Triggered when unbilled charges are created\n',
      operationId: 'onUnbilled_charges_createdWebhook',
    },
  })
  .post('/webhooks/subscription_resumed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionResumedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the subscription is resumed.',
      description: 'Triggered when the subscription is resumed.\n',
      operationId: 'onSubscription_resumedWebhook',
    },
  })
  .post('/webhooks/omnichannel_one_time_order_item_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelOneTimeOrderItemCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel one time order item is cancelled',
      operationId: 'onOmnichannel_one_time_order_item_cancelledWebhook',
    },
  })
  .post('/webhooks/subscription_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.",
      description:
        "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.\n",
      operationId: 'onSubscription_cancelledWebhook',
    },
  })
  .post('/webhooks/business_rule_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is deleted',
      operationId: 'onBusiness_rule_deletedWebhook',
    },
  })
  .post('/webhooks/item_entitlements_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemEntitlementsRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.',
      description: 'One or more `item_entitlement`s were removed for an `item` or a `feature`.\n',
      operationId: 'onItem_entitlements_removedWebhook',
    },
  })
  .post('/webhooks/business_entity_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessEntityCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business entity is created',
      description: 'Triggered when a business entity is created\n',
      operationId: 'onBusiness_entity_createdWebhook',
    },
  })
  .post('/webhooks/coupon_set_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponSetUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon set is updated.',
      description: 'Triggered when a coupon set is updated.\n',
      operationId: 'onCoupon_set_updatedWebhook',
    },
  })
  .post('/webhooks/differential_price_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DifferentialPriceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a differential price is updated.',
      description: 'Triggered when a differential price is updated.\n',
      operationId: 'onDifferential_price_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_paused', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemPausedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is paused',
      description: 'Triggered when an omnichannel subscription item is paused.\n',
      operationId: 'onOmnichannel_subscription_item_pausedWebhook',
    },
  })
  .post('/webhooks/entitlement_overrides_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntitlementOverridesRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.',
      description:
        'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.\n',
      operationId: 'onEntitlement_overrides_removedWebhook',
    },
  })
  .post('/webhooks/subscription_activated_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionActivatedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.',
      description:
        'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.\n',
      operationId: 'onSubscription_activated_with_backdatingWebhook',
    },
  })
  .post('/webhooks/subscription_trial_end_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionTrialEndReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered 6 days prior to the trial period's end date.",
      description: "Triggered 6 days prior to the trial period's end date.\n",
      operationId: 'onSubscription_trial_end_reminderWebhook',
    },
  })
  .post('/webhooks/subscription_shipping_address_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionShippingAddressUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when shipping address is added or updated for a subscription.',
      description: 'Triggered when shipping address is added or updated for a subscription.\n',
      operationId: 'onSubscription_shipping_address_updatedWebhook',
    },
  })
  .post('/webhooks/voucher_create_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VoucherCreateFailedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the Payment voucher Creation fails.',
      description: 'Triggered when the Payment voucher Creation fails.\n',
      operationId: 'onVoucher_create_failedWebhook',
    },
  })
  .post('/webhooks/gift_claimed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftClaimedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a gift is claimed.',
      description: 'Triggered when a gift is claimed.\n',
      operationId: 'onGift_claimedWebhook',
    },
  })
  .post('/webhooks/customer_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a customer is deleted.',
      description: 'Triggered when a customer is deleted.\n',
      operationId: 'onCustomer_deletedWebhook',
    },
  })
  .post('/webhooks/refund_initiated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundInitiatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a refund is initiated via direct debit.',
      description:
        'Triggered when a refund is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
      operationId: 'onRefund_initiatedWebhook',
    },
  })
  .post('/webhooks/invoice_generated_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceGeneratedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.',
      description:
        'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.\n',
      operationId: 'onInvoice_generated_with_backdatingWebhook',
    },
  })
  .post('/webhooks/omnichannel_transaction_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelTransactionCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel transaction is created',
      description: 'Triggered when an omnichannel transaction is created.\n',
      operationId: 'onOmnichannel_transaction_createdWebhook',
    },
  })
  .post('/webhooks/add_usages_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddUsagesReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered on one day before term end of every month.',
      description: 'Triggered on one day before term end of every month.\n',
      operationId: 'onAdd_usages_reminderWebhook',
    },
  })
  .post('/webhooks/voucher_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VoucherCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a Payment voucher is created.',
      description: 'Triggered when a Payment voucher is created.\n',
      operationId: 'onVoucher_createdWebhook',
    },
  })
  .post('/webhooks/rule_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RuleUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a rule is updated',
      operationId: 'onRule_updatedWebhook',
    },
  })
  .post('/webhooks/payment_schedules_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSchedulesCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when payment schedules are created for an invoice.',
      operationId: 'onPayment_schedules_createdWebhook',
    },
  })
  .post('/webhooks/feature_activated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureActivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a `feature` status transitions to `active` for the first time.',
      description:
        'Triggered when a `feature` status transitions to `active` for the first time.\n',
      operationId: 'onFeature_activatedWebhook',
    },
  })
  .post('/webhooks/payment_source_locally_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceLocallyDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment source is deleted at Chargebee.',
      description: 'Triggered when a payment source is deleted at Chargebee.\n',
      operationId: 'onPayment_source_locally_deletedWebhook',
    },
  })
  .post('/webhooks/invoice_generated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceGeneratedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.',
      description:
        'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.\n',
      operationId: 'onInvoice_generatedWebhook',
    },
  })
  .post('/webhooks/voucher_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VoucherExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a Payment voucher is Expired.',
      description: 'Triggered when a Payment voucher is Expired.\n',
      operationId: 'onVoucher_expiredWebhook',
    },
  })
  .post('/webhooks/authorization_succeeded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationSucceededEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a authorization transaction is created.',
      description: 'Triggered when a authorization transaction is created.\n',
      operationId: 'onAuthorization_succeededWebhook',
    },
  })
  .post('/webhooks/gift_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a new gift is created.',
      description: 'Triggered when a new gift is created.\n',
      operationId: 'onGift_scheduledWebhook',
    },
  })
  .post('/webhooks/subscription_changes_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionChangesScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.',
      description:
        'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.\n',
      operationId: 'onSubscription_changes_scheduledWebhook',
    },
  })
  .post('/webhooks/subscription_changed_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionChangedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.',
      description:
        'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.\n',
      operationId: 'onSubscription_changed_with_backdatingWebhook',
    },
  })
  .post('/webhooks/variant_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VariantCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product variant resource is created successfully',
      operationId: 'onVariant_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is changed',
      description: 'Triggered when an omnichannel subscription item is changed.\n',
      operationId: 'onOmnichannel_subscription_item_changedWebhook',
    },
  })
  .post('/webhooks/gift_unclaimed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftUnclaimedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a new gift is unclaimed and is ready to be claimed.',
      description: 'Triggered when a new gift is unclaimed and is ready to be claimed.\n',
      operationId: 'onGift_unclaimedWebhook',
    },
  })
  .post('/webhooks/virtual_bank_account_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VirtualBankAccountAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a virtual bank account is added.',
      description: 'Triggered when a virtual bank account is added.\n',
      operationId: 'onVirtual_bank_account_addedWebhook',
    },
  })
  .post('/webhooks/payment_intent_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentIntentCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment intent is created.',
      description: 'Triggered when a payment intent is created.\n',
      operationId: 'onPayment_intent_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is updated',
      description: 'Triggered when an omnichannel subscription item is updated.\n',
      operationId: 'onOmnichannel_subscription_item_updatedWebhook',
    },
  })
  .post('/webhooks/credit_note_created_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteCreatedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a credit note is created such that generated_at is a value in the past.',
      description:
        'Triggered when a credit note is created such that generated_at is a value in the past.\n',
      operationId: 'onCredit_note_created_with_backdatingWebhook',
    },
  })
  .post('/webhooks/contract_term_terminated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContractTermTerminatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when contract term is terminated.',
      description: 'Triggered when contract term is terminated.\n',
      operationId: 'onContract_term_terminatedWebhook',
    },
  })
  .post('/webhooks/item_family_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemFamilyUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item family is updated.',
      description: 'Triggered when an item family is updated.\n',
      operationId: 'onItem_family_updatedWebhook',
    },
  })
  .post('/webhooks/order_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is generated.',
      description: 'Triggered when an order is generated.\n',
      operationId: 'onOrder_createdWebhook',
    },
  })
  .post('/webhooks/refund_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundFailedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a refund attempt fails at the gateway.',
      description: 'Triggered when a refund attempt fails at the gateway.\n',
      operationId: 'onRefund_failedWebhook',
    },
  })
  .post('/webhooks/price_variant_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceVariantDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price variant is deleted.',
      description: 'Triggered when a price variant resource is deleted successfully\n',
      operationId: 'onPrice_variant_deletedWebhook',
    },
  })
  .post('/webhooks/alert_status_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlertStatusChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the status for an alert changes',
      description:
        "Triggered when an alert's runtime status for a subscription changes between `IN_ALARM` and `WITHIN_LIMIT`.\nThis indicates a change in the subscription's usage relative to the alert threshold and applies only to usage-based billing.\n",
      operationId: 'onAlert_status_changedWebhook',
    },
  })
  .post('/webhooks/subscription_movement_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionMovementFailedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a subscription movement failed',
      description:
        'Triggered when the subscription movement fails during moving in or out of a subscription from one customer to another asynchronously.\n',
      operationId: 'onSubscription_movement_failedWebhook',
    },
  })
  .post('/webhooks/business_ruleset_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRulesetUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business ruleset is updated',
      operationId: 'onBusiness_ruleset_updatedWebhook',
    },
  })
  .post('/webhooks/customer_moved_in', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerMovedInEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a customer is copied from another site.',
      description: 'Triggered when a customer is copied from another site.\n',
      operationId: 'onCustomer_moved_inWebhook',
    },
  })
  .post('/webhooks/subscription_advance_invoice_schedule_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionAdvanceInvoiceScheduleUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled advance invoice is updated for a subscription.',
      description: 'Triggered when scheduled advance invoice is updated for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_updatedWebhook',
    },
  })
  .post('/webhooks/item_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item is deleted.',
      description: 'Triggered when an item is deleted.\n',
      operationId: 'onItem_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_ramp_drafted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRampDraftedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a ramp is drafted.',
      description: 'Triggered when a ramp is moved to draft status.\n',
      operationId: 'onSubscription_ramp_draftedWebhook',
    },
  })
  .post('/webhooks/chargeback_initiated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChargebackInitiatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a chargeback is raised against a payment.',
      operationId: 'onChargeback_initiatedWebhook',
    },
  })
  .post('/webhooks/business_rule_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is created',
      operationId: 'onBusiness_rule_createdWebhook',
    },
  })
  .post('/webhooks/vault_token_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultTokenUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a vaulted payment method row is updated',
      operationId: 'onVault_token_updatedWebhook',
    },
  })
  .post('/webhooks/dunning_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DunningUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when dunning is paused for an invoice',
      operationId: 'onDunning_updatedWebhook',
    },
  })
  .post('/webhooks/einvoice_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EinvoiceCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an e-invoice is created for an invoice or credit note.',
      description: 'Triggered when an e-invoice is created for an invoice or credit note.\n',
      operationId: 'onEinvoice_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_recovered', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemRecoveredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when an omnichannel subscription item is recovered from grace period or dunning',
      description:
        'Triggered when an omnichannel subscription item recovers from a billing issue and is active again.\n',
      operationId: 'onOmnichannel_subscription_item_recoveredWebhook',
    },
  })
  .post('/webhooks/item_entitlements_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemEntitlementsUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'One or more `item_entitlement`s were added or updated for an `item` or a `feature`.',
      description: 'One or more `entitlement`s were added or updated for an `item`.\n',
      operationId: 'onItem_entitlements_updatedWebhook',
    },
  })
  .post('/webhooks/token_consumed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenConsumedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a nonce is consumed.',
      description: 'Triggered when a nonce is consumed.\n',
      operationId: 'onToken_consumedWebhook',
    },
  })
  .post('/webhooks/hierarchy_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HierarchyDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a hierarchy is deleted.',
      description: 'Triggered when a hierarchy is deleted.\n',
      operationId: 'onHierarchy_deletedWebhook',
    },
  })
  .post('/webhooks/vault_token_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultTokenDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a vaulted payment method is soft-deleted from the vault',
      operationId: 'onVault_token_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_cancellation_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCancellationScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when subscription is scheduled to cancel at end of current term.',
      description: 'Triggered when subscription is scheduled to cancel at end of current term.\n',
      operationId: 'onSubscription_cancellation_scheduledWebhook',
    },
  })
  .post('/webhooks/subscription_renewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRenewedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the subscription is renewed from the current term.',
      description: 'Triggered when the subscription is renewed from the current term.\n',
      operationId: 'onSubscription_renewedWebhook',
    },
  })
  .post('/webhooks/feature_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.',
      description:
        'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.\n',
      operationId: 'onFeature_updatedWebhook',
    },
  })
  .post('/webhooks/collections_payment_promise_fulfilled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsPaymentPromiseFulfilledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections payment promise is fulfilled.',
      description:
        'Triggered when a collections payment promise is fulfilled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_fulfilledWebhook',
    },
  })
  .post('/webhooks/feature_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a `feature` is deleted.',
      description: 'Triggered when a `feature` is deleted.\n',
      operationId: 'onFeature_deletedWebhook',
    },
  })
  .post('/webhooks/item_family_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemFamilyCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item family is created.',
      description: 'Triggered when an item family is created.\n',
      operationId: 'onItem_family_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_scheduled_change_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemScheduledChangeRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item scheduled change is removed',
      description: 'Triggered when an omnichannel subscription item scheduled change is removed.\n',
      operationId: 'onOmnichannel_subscription_item_scheduled_change_removedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_resumed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemResumedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is resumed',
      description: 'Triggered when an omnichannel subscription item is resumed.\n',
      operationId: 'onOmnichannel_subscription_item_resumedWebhook',
    },
  })
  .post('/webhooks/collections_dispute_resolved', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsDisputeResolvedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections dispute is resolved.',
      description:
        'Triggered when a collections dispute is resolved.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_resolvedWebhook',
    },
  })
  .post('/webhooks/purchase_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PurchaseCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a purchase resource is created successfully',
      description: 'Triggered when a purchase resource is created successfully\n',
      operationId: 'onPurchase_createdWebhook',
    },
  })
  .post('/webhooks/entitlement_overrides_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntitlementOverridesUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'One or more `entitlement_override`s for a subscription were added or updated.',
      description:
        'One or more `entitlement_override`s for a subscription were added or updated.\n',
      operationId: 'onEntitlement_overrides_updatedWebhook',
    },
  })
  .post('/webhooks/item_family_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemFamilyDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item family is deleted.',
      description: 'Triggered when an item family is deleted.\n',
      operationId: 'onItem_family_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_resumption_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionResumptionScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the subscription is scheduled to resume.',
      description: 'Triggered when the subscription is scheduled to resume.\n',
      operationId: 'onSubscription_resumption_scheduledWebhook',
    },
  })
  .post('/webhooks/feature_reactivated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureReactivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a `feature` status transitions to `active` for the second time or more.',
      description:
        'Triggered when a `feature` status transitions to `active` for the second time or more.\n',
      operationId: 'onFeature_reactivatedWebhook',
    },
  })
  .post('/webhooks/coupon_codes_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponCodesDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when coupon codes are deleted in coupon set.',
      description: 'Triggered when coupon codes are deleted in coupon set.\n',
      operationId: 'onCoupon_codes_deletedWebhook',
    },
  })
  .post('/webhooks/card_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the card for a customer has expired.',
      description: 'Triggered when the card for a customer has expired.\n',
      operationId: 'onCard_expiredWebhook',
    },
  })
  .post('/webhooks/credit_note_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a credit note is updated.',
      description: 'Triggered when a credit note is updated.\n',
      operationId: 'onCredit_note_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_downgraded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemDowngradedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is downgraded',
      description: 'Triggered when an omnichannel subscription item is downgraded.\n',
      operationId: 'onOmnichannel_subscription_item_downgradedWebhook',
    },
  })
  .post('/webhooks/business_ruleset_deactivated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRulesetDeactivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business ruleset is deactivated',
      operationId: 'onBusiness_ruleset_deactivatedWebhook',
    },
  })
  .post('/webhooks/price_variant_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceVariantUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price variant is updated.',
      description: 'Triggered when a price variant resource is updated successfully\n',
      operationId: 'onPrice_variant_updatedWebhook',
    },
  })
  .post('/webhooks/collections_dispute_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsDisputeUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections dispute is updated.',
      description:
        'Triggered when a collections dispute is updated.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_updatedWebhook',
    },
  })
  .post('/webhooks/promotional_credits_deducted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromotionalCreditsDeductedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when promotional credit is deducted.',
      description: 'Triggered when promotional credit is deducted.\n',
      operationId: 'onPromotional_credits_deductedWebhook',
    },
  })
  .post('/webhooks/subscription_ramp_applied', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRampAppliedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a ramp is applied.',
      description: 'Triggered when a ramp is executed successfully.\n',
      operationId: 'onSubscription_ramp_appliedWebhook',
    },
  })
  .post('/webhooks/business_ruleset_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRulesetDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business ruleset is deleted',
      operationId: 'onBusiness_ruleset_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_paused', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionPausedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the subscription is paused.',
      description: 'Triggered when the subscription is paused.\n',
      operationId: 'onSubscription_pausedWebhook',
    },
  })
  .post('/webhooks/order_ready_to_process', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderReadyToProcessEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an order reaches it's order date.",
      description: "Triggered when an order reaches it's order date.\n",
      operationId: 'onOrder_ready_to_processWebhook',
    },
  })
  .post('/webhooks/feature_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a `feature` is created.',
      description: 'Triggered when a `feature` is created.\n',
      operationId: 'onFeature_createdWebhook',
    },
  })
  .post('/webhooks/transaction_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a transaction is deleted.',
      description: 'Triggered when a transaction is deleted.\n',
      operationId: 'onTransaction_deletedWebhook',
    },
  })
  .post('/webhooks/credit_note_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a credit note is created.',
      description: 'Triggered when a credit note is created.\n',
      operationId: 'onCredit_note_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_resubscribed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemResubscribedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is resubscribed',
      description: 'Triggered when an omnichannel subscription item is resubscribed.\n',
      operationId: 'onOmnichannel_subscription_item_resubscribedWebhook',
    },
  })
  .post('/webhooks/record_purchase_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecordPurchaseFailedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel record purchase is failed',
      description:
        'Triggered when the record a purchase API fails to create an omnichannel subscription.\n',
      operationId: 'onRecord_purchase_failedWebhook',
    },
  })
  .post('/webhooks/item_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item is created.',
      description: 'Triggered when an item is created.\n',
      operationId: 'onItem_createdWebhook',
    },
  })
  .post('/webhooks/business_ruleset_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRulesetCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business ruleset is created',
      operationId: 'onBusiness_ruleset_createdWebhook',
    },
  })
  .post('/webhooks/transaction_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.',
      description:
        'Triggered when a transaction is updated. E.g. (1) When a transaction is removed, (2) or when an excess payment is applied on an invoice, (3) or when amount_capturable gets updated.\n',
      operationId: 'onTransaction_updatedWebhook',
    },
  })
  .post('/webhooks/collections_payment_promise_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsPaymentPromiseUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections payment promise is updated.',
      description:
        'Triggered when a collections payment promise is updated.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_updatedWebhook',
    },
  })
  .post('/webhooks/variant_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VariantDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product variant resource is deleted successfully',
      operationId: 'onVariant_deletedWebhook',
    },
  })
  .post('/webhooks/mrr_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MrrUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when either of MRR or CMRR is changed.',
      description: 'Triggered when either of MRR or CMRR is changed.\n',
      operationId: 'onMrr_updatedWebhook',
    },
  })
  .post('/webhooks/unbilled_charges_invoiced', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnbilledChargesInvoicedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when unbilled charges are invoiced',
      description: 'Triggered when unbilled charges are invoiced\n',
      operationId: 'onUnbilled_charges_invoicedWebhook',
    },
  })
  .post('/webhooks/chargeback_won', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChargebackWonEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when a chargeback is resolved in the merchant's favour. This can be the first event for a dispute if the gateway reports it as already won.",
      operationId: 'onChargeback_wonWebhook',
    },
  })
  .post('/webhooks/item_price_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item price is updated.',
      description: 'Triggered when an item price is updated.\n',
      operationId: 'onItem_price_updatedWebhook',
    },
  })
  .post('/webhooks/coupon_codes_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponCodesUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when coupon codes are updated in coupon set.',
      description: 'Triggered when coupon codes are updated in coupon set.\n',
      operationId: 'onCoupon_codes_updatedWebhook',
    },
  })
  .post('/webhooks/virtual_bank_account_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VirtualBankAccountUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the virtual bank account is updated.',
      description: 'Triggered when the virtual bank account is updated.\n',
      operationId: 'onVirtual_bank_account_updatedWebhook',
    },
  })
  .post('/webhooks/contract_term_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContractTermCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when contract term is created.',
      description: 'Triggered when contract term is created.\n',
      operationId: 'onContract_term_createdWebhook',
    },
  })
  .post('/webhooks/subscription_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when the subscription's recurring items are changed.",
      description: "Triggered when the subscription's recurring items are changed.\n",
      operationId: 'onSubscription_changedWebhook',
    },
  })
  .post('/webhooks/payment_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentFailedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the payment collection fails.',
      description: 'Triggered when the payment collection fails.\n',
      operationId: 'onPayment_failedWebhook',
    },
  })
  .post('/webhooks/credit_note_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a credit note is deleted.',
      description: 'Triggered when a credit note is deleted.\n',
      operationId: 'onCredit_note_deletedWebhook',
    },
  })
  .post('/webhooks/tax_withheld_refunded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxWithheldRefundedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a tax withheld is refunded.',
      description: 'Triggered when a tax withheld is refunded.\n',
      operationId: 'onTax_withheld_refundedWebhook',
    },
  })
  .post('/webhooks/contract_term_completed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContractTermCompletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when contract term is completed.',
      description: 'Triggered when contract term is completed.\n',
      operationId: 'onContract_term_completedWebhook',
    },
  })
  .post('/webhooks/payment_schedules_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSchedulesUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when payment schedules are updated.',
      operationId: 'onPayment_schedules_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item expires',
      description: 'Triggered when an omnichannel subscription item is expired.\n',
      operationId: 'onOmnichannel_subscription_item_expiredWebhook',
    },
  })
  .post('/webhooks/card_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the card is updated for a customer.',
      description: 'Triggered when the card is updated for a customer.\n',
      operationId: 'onCard_updatedWebhook',
    },
  })
  .post('/webhooks/price_ramp_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceRampCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price ramp is created.',
      operationId: 'onPrice_ramp_createdWebhook',
    },
  })
  .post('/webhooks/collections_reminder_sequence_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsReminderSequenceCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections reminder sequence is created.',
      description:
        'Triggered when a collections reminder sequence is created.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_createdWebhook',
    },
  })
  .post('/webhooks/customer_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a customer is created.',
      description: 'Triggered when a customer is created.\n',
      operationId: 'onCustomer_createdWebhook',
    },
  })
  .post('/webhooks/subscription_renewal_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRenewalReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered 3 days before each subscription's renewal.",
      description: "Triggered 3 days before each subscription's renewal.\n",
      operationId: 'onSubscription_renewal_reminderWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_mrr_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemMrrUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item mrr is updated',
      description:
        'Triggered when the MRR (Monthly Recurring Revenue) computed for an omnichannel subscription item changes, for example due to a renewal, a price or offer change, or a status transition that affects revenue.\nEach occurrence delivers a new immutable [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics) snapshot.\nThe event content includes the related [`omnichannel_subscription`](/docs/api/omnichannel_subscriptions), [`omnichannel_subscription_item`](/docs/api/omnichannel_subscription_items), and [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics).\n',
      operationId: 'onOmnichannel_subscription_item_mrr_updatedWebhook',
    },
  })
  .post('/webhooks/netd_payment_due_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetdPaymentDueReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Sent when a invoice's due period is about to end",
      operationId: 'onNetd_payment_due_reminderWebhook',
    },
  })
  .post('/webhooks/payment_due_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentDueReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when an invoice in payment_due or not_paid [status](https://apidocs.chargebee.com/docs/api/invoices/invoice-object#status) remains unpaid for a configured number of days after its due date.',
      operationId: 'onPayment_due_reminderWebhook',
    },
  })
  .post('/webhooks/order_delivered', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderDeliveredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is delivered.',
      description: 'Triggered when an order is delivered.\n',
      operationId: 'onOrder_deliveredWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_cancellation_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemCancellationScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is scheduled for cancellation',
      description:
        'Triggered when an omnichannel subscription item is scheduled for cancellation.\n',
      operationId: 'onOmnichannel_subscription_item_cancellation_scheduledWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_grace_period_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemGracePeriodExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an omnichannel subscription item's grace period has expired",
      description: "Triggered when an omnichannel subscription item's grace period has expired.\n",
      operationId: 'onOmnichannel_subscription_item_grace_period_expiredWebhook',
    },
  })
  .post('/webhooks/coupon_codes_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponCodesAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when coupon codes are added in coupon set.',
      description: 'Triggered when coupon codes are added in coupon set.\n',
      operationId: 'onCoupon_codes_addedWebhook',
    },
  })
  .post('/webhooks/email_message_received', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailMessageReceivedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an inbound email message is received in Billing Desk.',
      description:
        'Triggered when an inbound email message is received in Billing Desk.\nThe event content includes `email_message`.\n',
      operationId: 'onEmail_message_receivedWebhook',
    },
  })
  .post('/webhooks/gift_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when gift is cancelled.',
      description: 'Triggered when gift is cancelled.\n',
      operationId: 'onGift_cancelledWebhook',
    },
  })
  .post('/webhooks/order_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is cancelled.',
      description: 'Triggered when an order is cancelled.\n',
      operationId: 'onOrder_cancelledWebhook',
    },
  })
  .post('/webhooks/coupon_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon is deleted.',
      description: 'Triggered when a coupon is deleted.\n',
      operationId: 'onCoupon_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_scheduled_changes_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionScheduledChangesRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled change for the subscription is removed.',
      description: 'Triggered when scheduled change for the subscription is removed.\n',
      operationId: 'onSubscription_scheduled_changes_removedWebhook',
    },
  })
  .post('/webhooks/pending_invoice_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PendingInvoiceCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the “Notify for Pending Invoices” option is enabled.',
      description:
        'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the "Notify for Pending Invoices" option is enabled.\n',
      operationId: 'onPending_invoice_createdWebhook',
    },
  })
  .post('/webhooks/collections_payment_promise_broken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsPaymentPromiseBrokenEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections payment promise is broken.',
      description:
        'Triggered when a collections payment promise is marked as broken.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_brokenWebhook',
    },
  })
  .post('/webhooks/product_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product resource is deleted successfully',
      operationId: 'onProduct_deletedWebhook',
    },
  })
  .post('/webhooks/entitlement_overrides_auto_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EntitlementOverridesAutoRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.',
      description:
        'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.\n',
      operationId: 'onEntitlement_overrides_auto_removedWebhook',
    },
  })
  .post('/webhooks/price_ramp_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceRampDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price ramp is deleted.',
      operationId: 'onPrice_ramp_deletedWebhook',
    },
  })
  .post('/webhooks/business_ruleset_activated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRulesetActivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business ruleset is activated',
      operationId: 'onBusiness_ruleset_activatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_upgraded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemUpgradedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is upgraded',
      description: 'Triggered when an omnichannel subscription item is upgraded.\n',
      operationId: 'onOmnichannel_subscription_item_upgradedWebhook',
    },
  })
  .post('/webhooks/subscription_business_entity_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionBusinessEntityChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when a subscription's business entity is changed",
      operationId: 'onSubscription_business_entity_changedWebhook',
    },
  })
  .post('/webhooks/omnichannel_one_time_order_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelOneTimeOrderCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel one time order is created',
      operationId: 'onOmnichannel_one_time_order_createdWebhook',
    },
  })
  .post('/webhooks/collections_payment_promise_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsPaymentPromiseCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections payment promise is created.',
      description:
        'Triggered when a collections payment promise is created.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_createdWebhook',
    },
  })
  .post('/webhooks/payment_source_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment source is deleted.',
      description: 'Triggered when a payment source is deleted.\n',
      operationId: 'onPayment_source_deletedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is cancelled',
      description: 'Triggered when an omnichannel subscription item is cancelled.\n',
      operationId: 'onOmnichannel_subscription_item_cancelledWebhook',
    },
  })
  .post('/webhooks/quote_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when a new quote is deleted.',
      description: 'Event triggered when a new quote is deleted.\n',
      operationId: 'onQuote_deletedWebhook',
    },
  })
  .post('/webhooks/invoice_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when you make the following changes to a pending invoice - add a charge, add a non-recurring addon, or delete a line item.',
      description:
        'Triggered when changes are made to a finalized invoice, including voiding, deletion, invoice address updates, status changes, and payment changes such as applying or removing a payment, applying or removing a credit, and credit note creation. `pending_invoice_updated` is triggered for changes specific to pending invoices; invoice_updated covers all other invoice changes.\n',
      operationId: 'onInvoice_updatedWebhook',
    },
  })
  .post('/webhooks/private_note_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateNoteAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a private note is added in Billing Desk.',
      description:
        'Triggered when a private note is added in Billing Desk.\nThe event content includes `private_note`.\n',
      operationId: 'onPrivate_note_addedWebhook',
    },
  })
  .post('/webhooks/subscription_advance_invoice_schedule_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionAdvanceInvoiceScheduleRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled advance invoice is removed for a subscription.',
      description: 'Triggered when scheduled advance invoice is removed for a subscription.\n',
      operationId: 'onSubscription_advance_invoice_schedule_removedWebhook',
    },
  })
  .post('/webhooks/card_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a card is deleted for a customer.',
      description: 'Triggered when a card is deleted for a customer.\n',
      operationId: 'onCard_deletedWebhook',
    },
  })
  .post('/webhooks/order_ready_to_ship', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderReadyToShipEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an order reaches it's shipping date.",
      description: "Triggered when an order reaches it's shipping date.\n",
      operationId: 'onOrder_ready_to_shipWebhook',
    },
  })
  .post('/webhooks/variant_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VariantUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product variant resource is updated successfully',
      operationId: 'onVariant_updatedWebhook',
    },
  })
  .post('/webhooks/subscription_moved_out', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionMovedOutEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a subscription moved to other customer',
      description:
        'Triggered when the subscription is moving out from one customer to another asynchronously.\n',
      operationId: 'onSubscription_moved_outWebhook',
    },
  })
  .post('/webhooks/payment_schedule_scheme_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentScheduleSchemeCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when a new payment schedule scheme is created',
      operationId: 'onPayment_schedule_scheme_createdWebhook',
    },
  })
  .post('/webhooks/business_entity_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessEntityUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business entity is changed',
      description: 'Triggered when a business entity is changed\n',
      operationId: 'onBusiness_entity_updatedWebhook',
    },
  })
  .post('/webhooks/subscription_scheduled_resumption_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionScheduledResumptionRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled resumption is removed for the subscription.',
      description: 'Triggered when scheduled resumption is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_resumption_removedWebhook',
    },
  })
  .post('/webhooks/payment_initiated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentInitiatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment is initiated via direct debit.',
      description:
        'Triggered when a payment is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
      operationId: 'onPayment_initiatedWebhook',
    },
  })
  .post('/webhooks/feature_archived', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureArchivedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a `feature` status transitions to `archived`.',
      description: 'Triggered when a `feature` status transitions to `archived`.\n',
      operationId: 'onFeature_archivedWebhook',
    },
  })
  .post('/webhooks/subscription_reactivated_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionReactivatedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.',
      description:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.\n',
      operationId: 'onSubscription_reactivated_with_backdatingWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_imported', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionImportedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription is imported',
      description: 'Triggered when an omnichannel subscription is imported.\n',
      operationId: 'onOmnichannel_subscription_importedWebhook',
    },
  })
  .post('/webhooks/token_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a nonce is expired.',
      description: 'Triggered when a nonce is expired.\n',
      operationId: 'onToken_expiredWebhook',
    },
  })
  .post('/webhooks/card_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a card is added for a customer.',
      description: 'Triggered when a card is added for a customer.\n',
      operationId: 'onCard_addedWebhook',
    },
  })
  .post('/webhooks/coupon_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon is created.',
      description: 'Triggered when a coupon is created.\n',
      operationId: 'onCoupon_createdWebhook',
    },
  })
  .post('/webhooks/rule_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RuleDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a rule is deleted',
      operationId: 'onRule_deletedWebhook',
    },
  })
  .post('/webhooks/collections_dispute_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsDisputeCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections dispute is created.',
      description:
        'Triggered when a collections dispute is created.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_createdWebhook',
    },
  })
  .post('/webhooks/item_price_entitlements_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceEntitlementsUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'One or more `item_price_entitlement`s were added or updated for an `item_price` or a `feature`.',
      description: 'One or more `entitlement`s were added or updated for an `item_price`.\n',
      operationId: 'onItem_price_entitlements_updatedWebhook',
    },
  })
  .post('/webhooks/item_price_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item price is deleted.',
      description: 'Triggered when an item price is deleted.\n',
      operationId: 'onItem_price_deletedWebhook',
    },
  })
  .post('/webhooks/virtual_bank_account_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VirtualBankAccountDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a virtual bank account is deleted.',
      description: 'Triggered when a virtual bank account is deleted.\n',
      operationId: 'onVirtual_bank_account_deletedWebhook',
    },
  })
  .post('/webhooks/payment_schedule_scheme_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentScheduleSchemeDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when a payment schedule scheme is deleted',
      operationId: 'onPayment_schedule_scheme_deletedWebhook',
    },
  })
  .post('/webhooks/subscription_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a new subscription is created.',
      description: 'Triggered when a new subscription is created.\n',
      operationId: 'onSubscription_createdWebhook',
    },
  })
  .post('/webhooks/subscription_entitlements_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionEntitlementsCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
      description:
        'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
      operationId: 'onSubscription_entitlements_createdWebhook',
    },
  })
  .post('/webhooks/order_returned', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderReturnedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is returned.',
      description: 'Triggered when an order is returned.\n',
      operationId: 'onOrder_returnedWebhook',
    },
  })
  .post('/webhooks/subscription_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a subscription is deleted.',
      description: 'Triggered when a subscription is deleted.\n',
      operationId: 'onSubscription_deletedWebhook',
    },
  })
  .post('/webhooks/payment_source_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment source is added.',
      description: 'Triggered when a payment source is added.\n',
      operationId: 'onPayment_source_addedWebhook',
    },
  })
  .post('/webhooks/subscription_moved_in', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionMovedInEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a subscription moved from other customer',
      description:
        'Triggered when the subscription is moving in from one customer to another asynchronously.\n',
      operationId: 'onSubscription_moved_inWebhook',
    },
  })
  .post('/webhooks/ledger_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LedgerUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a batch of ledger operations is persisted for a subscription unit.',
      description:
        'Triggered when a batch of [ledger operations](/docs/api/ledger_operations) is persisted for a subscription unit.\nThe event content includes the related `ledger_operations`, `ledger_account_balance`, `grant_blocks`, and `ledger_entries`.\n',
      operationId: 'onLedger_updatedWebhook',
    },
  })
  .post('/webhooks/collections_payment_promise_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsPaymentPromiseCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections payment promise is cancelled.',
      description:
        'Triggered when a collections payment promise is cancelled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
      operationId: 'onCollections_payment_promise_cancelledWebhook',
    },
  })
  .post('/webhooks/item_price_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item price is created.',
      description: 'Triggered when an item price is created.\n',
      operationId: 'onItem_price_createdWebhook',
    },
  })
  .post('/webhooks/subscription_scheduled_cancellation_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionScheduledCancellationRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled cancellation is removed for the subscription.',
      description: 'Triggered when scheduled cancellation is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_cancellation_removedWebhook',
    },
  })
  .post('/webhooks/payment_refunded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentRefundedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment refund is made.',
      description: 'Triggered when a payment refund is made.\n',
      operationId: 'onPayment_refundedWebhook',
    },
  })
  .post('/webhooks/usage_file_ingested', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsageFileIngestedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a usage file is ingested',
      operationId: 'onUsage_file_ingestedWebhook',
    },
  })
  .post('/webhooks/product_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a product resource is created successfully',
      operationId: 'onProduct_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_moved_in', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionMovedInEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription is moved to another customer',
      description: 'Triggered when an omnichannel subscription is moved to another customer\n',
      operationId: 'onOmnichannel_subscription_moved_inWebhook',
    },
  })
  .post('/webhooks/differential_price_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DifferentialPriceCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a differential price is created.',
      description: 'Triggered when a differential price is created.\n',
      operationId: 'onDifferential_price_createdWebhook',
    },
  })
  .post('/webhooks/transaction_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a transaction is recorded.',
      description: 'Triggered when a transaction is recorded.\n',
      operationId: 'onTransaction_createdWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_downgrade_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemDowngradeScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item downgrade is scheduled',
      operationId: 'onOmnichannel_subscription_item_downgrade_scheduledWebhook',
    },
  })
  .post('/webhooks/payment_succeeded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSucceededEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the payment is successfully collected.',
      description: 'Triggered when the payment is successfully collected.\n',
      operationId: 'onPayment_succeededWebhook',
    },
  })
  .post('/webhooks/subscription_canceled_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCanceledWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a subscription is canceled with cancel_at set to a value in the past.',
      description:
        'Triggered when a subscription is canceled with cancel_at set to a value in the past.\n',
      operationId: 'onSubscription_canceled_with_backdatingWebhook',
    },
  })
  .post('/webhooks/unbilled_charges_voided', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnbilledChargesVoidedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when unbilled charges are voided',
      description: 'Triggered when unbilled charges are voided\n',
      operationId: 'onUnbilled_charges_voidedWebhook',
    },
  })
  .post('/webhooks/quote_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when a new quote is generated.',
      description: 'Event triggered when a new quote is generated.\n',
      operationId: 'onQuote_createdWebhook',
    },
  })
  .post('/webhooks/coupon_set_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponSetDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon set is deleted.',
      description: 'Triggered when a coupon set is deleted.\n',
      operationId: 'onCoupon_set_deletedWebhook',
    },
  })
  .post('/webhooks/attached_item_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachedItemCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an attached item is created.',
      description: 'Triggered when an attached item is created.\n',
      operationId: 'onAttached_item_createdWebhook',
    },
  })
  .post('/webhooks/sales_order_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesOrderCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a new sales order is created.',
      operationId: 'onSales_order_createdWebhook',
    },
  })
  .post('/webhooks/customer_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a customer is changed.',
      description:
        'Triggered when customer details are changed, and the payment method role of a customer is updated.\n',
      operationId: 'onCustomer_changedWebhook',
    },
  })
  .post('/webhooks/subscription_started', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionStartedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when a 'future' subscription gets started.",
      description: "Triggered when a 'future' subscription gets started.\n",
      operationId: 'onSubscription_startedWebhook',
    },
  })
  .post('/webhooks/organization_details_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationDetailsUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an organization address is updated',
      operationId: 'onOrganization_details_updatedWebhook',
    },
  })
  .post('/webhooks/subscription_activated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionActivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered after the subscription has been moved from "Trial" to "Active" state.',
      description:
        'Triggered after the subscription has been moved from "Trial" to "Active" state.\n',
      operationId: 'onSubscription_activatedWebhook',
    },
  })
  .post('/webhooks/payment_source_expiring', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceExpiringEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.",
      description:
        "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.\n",
      operationId: 'onPayment_source_expiringWebhook',
    },
  })
  .post('/webhooks/subscription_reactivated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionReactivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.',
      description:
        'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.\n',
      operationId: 'onSubscription_reactivatedWebhook',
    },
  })
  .post('/webhooks/order_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is updated.',
      description: 'Triggered when an order is updated.\n',
      operationId: 'onOrder_updatedWebhook',
    },
  })
  .post('/webhooks/collections_dispute_withdrawn', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsDisputeWithdrawnEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections dispute is withdrawn.',
      description:
        'Triggered when a collections dispute is withdrawn.\nThe event content includes `collections_dispute`.\n',
      operationId: 'onCollections_dispute_withdrawnWebhook',
    },
  })
  .post('/webhooks/subscription_scheduled_pause_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionScheduledPauseRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when scheduled pause is removed for the subscription.',
      description: 'Triggered when scheduled pause is removed for the subscription.\n',
      operationId: 'onSubscription_scheduled_pause_removedWebhook',
    },
  })
  .post('/webhooks/subscription_cancellation_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCancellationReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered 6 days prior to the scheduled cancellation date.',
      description: 'Triggered 6 days prior to the scheduled cancellation date.\n',
      operationId: 'onSubscription_cancellation_reminderWebhook',
    },
  })
  .post('/webhooks/subscription_created_with_backdating', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCreatedWithBackdatingEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a subscription is created and the value of subscription.started_at is in the past.',
      description:
        'Triggered when a subscription is created and the value of subscription.started_at is in the past.\n',
      operationId: 'onSubscription_created_with_backdatingWebhook',
    },
  })
  .post('/webhooks/subscription_ramp_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRampCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a ramp is created.',
      description: 'Triggered when a ramp is created.\n',
      operationId: 'onSubscription_ramp_createdWebhook',
    },
  })
  .post('/webhooks/order_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is deleted.',
      description: 'Triggered when an order is deleted.\n',
      operationId: 'onOrder_deletedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_pause_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemPauseScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item is scheduled for pause.',
      description: 'Triggered when an omnichannel subscription item is scheduled for pause.\n',
      operationId: 'onOmnichannel_subscription_item_pause_scheduledWebhook',
    },
  })
  .post('/webhooks/gift_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GiftUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a gift is updated.',
      description: 'Triggered when a gift is updated.\n',
      operationId: 'onGift_updatedWebhook',
    },
  })
  .post('/webhooks/subscription_trial_extended', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionTrialExtendedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Trial Extension',
      description: 'Trial Extension\n',
      operationId: 'onSubscription_trial_extendedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_grace_period_started', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemGracePeriodStartedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an omnichannel subscription item's grace period has started",
      description: 'Triggered when an omnichannel subscription item has entered a grace period.\n',
      operationId: 'onOmnichannel_subscription_item_grace_period_startedWebhook',
    },
  })
  .post('/webhooks/card_expiry_reminder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardExpiryReminderEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.",
      description:
        "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.\n",
      operationId: 'onCard_expiry_reminderWebhook',
    },
  })
  .post('/webhooks/token_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a nonce is created.',
      description: 'Triggered when a nonce is created.\n',
      operationId: 'onToken_createdWebhook',
    },
  })
  .post('/webhooks/collections_reminder_sequence_paused', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsReminderSequencePausedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections reminder sequence is paused.',
      description:
        'Triggered when a collections reminder sequence is paused.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_pausedWebhook',
    },
  })
  .post('/webhooks/payment_source_business_entity_changed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceBusinessEntityChangedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when a payment source's business entity is changed",
      operationId: 'onPayment_source_business_entity_changedWebhook',
    },
  })
  .post('/webhooks/promotional_credits_added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromotionalCreditsAddedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when promotional credit is added.',
      description: 'Triggered when promotional credit is added.\n',
      operationId: 'onPromotional_credits_addedWebhook',
    },
  })
  .post('/webhooks/subscription_ramp_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRampUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a subscription ramp is updated.',
      description: 'Triggered when a ramp is updated.\n',
      operationId: 'onSubscription_ramp_updatedWebhook',
    },
  })
  .post('/webhooks/business_rule_deactivated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleDeactivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is deactivated',
      operationId: 'onBusiness_rule_deactivatedWebhook',
    },
  })
  .post('/webhooks/ledger_account_balance_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LedgerAccountBalanceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a ledger account balance changes for a subscription unit.',
      description:
        'Triggered when a [ledger account balance](/docs/api/ledger_account_balances) changes for a subscription unit.\nThe event content includes the updated `ledger_account_balance`.\n',
      operationId: 'onLedger_account_balance_updatedWebhook',
    },
  })
  .post('/webhooks/vault_token_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultTokenCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a vaulted payment method is created for orchestrator vaulting',
      operationId: 'onVault_token_createdWebhook',
    },
  })
  .post('/webhooks/einvoice_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EinvoiceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when an e-invoice is updated (for example when its status or provider responses change).',
      description:
        'Triggered when an e-invoice is updated (for example when its status or provider responses change).\n',
      operationId: 'onEinvoice_updatedWebhook',
    },
  })
  .post('/webhooks/customer_entitlements_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerEntitlementsUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when entitlements for the list of customers got updated.',
      description: 'Triggered when a `customer_entitlement` is updated.\n',
      operationId: 'onCustomer_entitlements_updatedWebhook',
    },
  })
  .post('/webhooks/payment_source_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when the payment source for a customer has expired.',
      description: 'Triggered when the payment source for a customer has expired.\n',
      operationId: 'onPayment_source_expiredWebhook',
    },
  })
  .post('/webhooks/customer_moved_out', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerMovedOutEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a customer is copied to another site.',
      description: 'Triggered when a customer is copied to another site.\n',
      operationId: 'onCustomer_moved_outWebhook',
    },
  })
  .post('/webhooks/business_rule_released', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleReleasedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is released',
      operationId: 'onBusiness_rule_releasedWebhook',
    },
  })
  .post('/webhooks/subscription_entitlements_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionEntitlementsUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered on subscription update, alongside the subscription_updated event whenever the subscription has subscription_entitlements updated. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
      description:
        'Triggered on subscription change, alongside the subscription_changed event whenever there are updates to a subscription\'s entitlements resulting from modifications to its recurring and non recurring items. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
      operationId: 'onSubscription_entitlements_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_dunning_expired', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemDunningExpiredEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an omnichannel subscription item's dunning has expired",
      description:
        "Triggered when an omnichannel subscription item's dunning period has expired.\n",
      operationId: 'onOmnichannel_subscription_item_dunning_expiredWebhook',
    },
  })
  .post('/webhooks/hierarchy_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HierarchyCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a hierarchy is created.',
      description: 'Triggered when a hierarchy is created.\n',
      operationId: 'onHierarchy_createdWebhook',
    },
  })
  .post('/webhooks/attached_item_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachedItemDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an attached item is deleted.',
      description: 'Triggered when an attached item is deleted.\n',
      operationId: 'onAttached_item_deletedWebhook',
    },
  })
  .post(
    '/webhooks/omnichannel_subscription_item_scheduled_cancellation_removed',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'OmnichannelSubscriptionItemScheduledCancellationRemovedEvent',
      response: { 200: t.Void() },
      detail: {
        tags: [],
        summary:
          'Triggered when an omnichannel subscription item scheduled cancellation is removed',
        description:
          'Triggered when an omnichannel subscription item scheduled cancellation is removed.\n',
        operationId: 'onOmnichannel_subscription_item_scheduled_cancellation_removedWebhook',
      },
    },
  )
  .post('/webhooks/item_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an item is updated.',
      description: 'Triggered when an item is updated.\n',
      operationId: 'onItem_updatedWebhook',
    },
  })
  .post('/webhooks/collections_reminder_sequence_resumed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsReminderSequenceResumedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections reminder sequence is resumed.',
      description:
        'Triggered when a collections reminder sequence is resumed.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_resumedWebhook',
    },
  })
  .post('/webhooks/coupon_set_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponSetCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a coupon set is created.',
      description: 'Triggered when a coupon set is created.\n',
      operationId: 'onCoupon_set_createdWebhook',
    },
  })
  .post('/webhooks/payment_intent_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentIntentUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a payment intent is updated.',
      description: 'Triggered when a payment intent is updated.\n',
      operationId: 'onPayment_intent_updatedWebhook',
    },
  })
  .post('/webhooks/order_resent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderResentEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an order is resent.',
      description: 'Triggered when an order is resent.\n',
      operationId: 'onOrder_resentWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_scheduled_downgrade_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemScheduledDowngradeRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item scheduled downgrade is removed',
      operationId: 'onOmnichannel_subscription_item_scheduled_downgrade_removedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription is created',
      description: 'Triggered when an omnichannel subscription is created.\n',
      operationId: 'onOmnichannel_subscription_createdWebhook',
    },
  })
  .post('/webhooks/tax_withheld_recorded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxWithheldRecordedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a tax withheld is recorded for an invoice.',
      description: 'Triggered when a tax withheld is recorded for an invoice.\n',
      operationId: 'onTax_withheld_recordedWebhook',
    },
  })
  .post('/webhooks/price_variant_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PriceVariantCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a price variant is created.',
      description: 'Triggered when a price variant resource is created successfully\n',
      operationId: 'onPrice_variant_createdWebhook',
    },
  })
  .post('/webhooks/organization_details_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationDetailsCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an organization address is created',
      operationId: 'onOrganization_details_createdWebhook',
    },
  })
  .post('/webhooks/differential_price_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DifferentialPriceDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a differential price is deleted.',
      description: 'Triggered when a differential price is deleted.\n',
      operationId: 'onDifferential_price_deletedWebhook',
    },
  })
  .post('/webhooks/business_rule_activated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleActivatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is activated',
      operationId: 'onBusiness_rule_activatedWebhook',
    },
  })
  .post('/webhooks/subscription_items_renewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionItemsRenewedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when one or more Subscription Items are renewed',
      description: 'Triggered when one or more subscription items are renewed.\n',
      operationId: 'onSubscription_items_renewedWebhook',
    },
  })
  .post('/webhooks/payment_schedules_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSchedulesCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Event triggered when remaining unpaid payment schedules are cancelled for an invoice.',
      operationId: 'onPayment_schedules_cancelledWebhook',
    },
  })
  .post('/webhooks/rule_created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RuleCreatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a rule is created',
      operationId: 'onRule_createdWebhook',
    },
  })
  .post('/webhooks/contract_term_cancelled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContractTermCancelledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when contract term is cancelled.',
      description: 'Triggered when contract term is cancelled.\n',
      operationId: 'onContract_term_cancelledWebhook',
    },
  })
  .post('/webhooks/contract_term_renewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContractTermRenewedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a contract term is renewed.',
      description: 'Triggered when a contract term is renewed.\n',
      operationId: 'onContract_term_renewedWebhook',
    },
  })
  .post('/webhooks/invoice_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event triggered when an invoice is deleted.',
      description: 'Event triggered when an invoice is deleted.\n',
      operationId: 'onInvoice_deletedWebhook',
    },
  })
  .post('/webhooks/business_rule_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessRuleUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business rule is updated',
      operationId: 'onBusiness_rule_updatedWebhook',
    },
  })
  .post('/webhooks/item_price_entitlements_removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceEntitlementsRemovedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.',
      description:
        'One or more `item_price_entitlement`s were removed for an `item_price` or a `feature`.\n',
      operationId: 'onItem_price_entitlements_removedWebhook',
    },
  })
  .post('/webhooks/sales_order_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesOrderUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a sales order is updated.',
      operationId: 'onSales_order_updatedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_dunning_started', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemDunningStartedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Triggered when an omnichannel subscription item's dunning has started",
      description:
        'Triggered when an omnichannel subscription item has entered a dunning period.\n',
      operationId: 'onOmnichannel_subscription_item_dunning_startedWebhook',
    },
  })
  .post('/webhooks/omnichannel_subscription_item_change_scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OmnichannelSubscriptionItemChangeScheduledEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an omnichannel subscription item change is scheduled',
      description: 'Triggered when an omnichannel subscription item change is scheduled.\n',
      operationId: 'onOmnichannel_subscription_item_change_scheduledWebhook',
    },
  })
  .post('/webhooks/pending_invoice_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PendingInvoiceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        "Triggered when you make the following changes to the invoice - void, delete, invoice address update, status change, payment changes - apply payment / remove payment, credit apply/remove, credit note creation, and so on. 'Invoice_updated' is triggered for all changes made to the invoice except for the changes which trigger 'pending_invoice_updated'.",
      description:
        'Triggered when you make the following changes to a pending invoice: add a charge, add a non-recurring addon, or delete a line item.\n',
      operationId: 'onPending_invoice_updatedWebhook',
    },
  })
  .post('/webhooks/quote_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a quote is updated.',
      description: 'Triggered when a quote is updated.\n',
      operationId: 'onQuote_updatedWebhook',
    },
  })
  .post('/webhooks/attached_item_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachedItemUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when an attached item is updated.',
      description: 'Triggered when an attached item is updated.\n',
      operationId: 'onAttached_item_updatedWebhook',
    },
  })
  .post('/webhooks/payment_source_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentSourceUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when the payment source is updated and also when a role is assigned to it.',
      description: 'Triggered when the payment source is updated.\n',
      operationId: 'onPayment_source_updatedWebhook',
    },
  })
  .post('/webhooks/business_entity_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessEntityDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a business entity is deleted',
      description: 'Triggered when a business entity is deleted\n',
      operationId: 'onBusiness_entity_deletedWebhook',
    },
  })
  .post('/webhooks/grant_blocks_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantBlocksUpdatedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when one or more grant blocks are updated for a subscription unit.',
      description:
        'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are updated for a subscription unit.\nThe event content includes the updated `grant_blocks`.\n',
      operationId: 'onGrant_blocks_updatedWebhook',
    },
  })
  .post('/webhooks/authorization_voided', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorizationVoidedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary:
        'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.',
      description:
        'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.\n',
      operationId: 'onAuthorization_voidedWebhook',
    },
  })
  .post('/webhooks/collections_reminder_sequence_completed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionsReminderSequenceCompletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a collections reminder sequence is completed.',
      description:
        'Triggered when a collections reminder sequence is completed.\nThe event content includes `collections_reminder_sequence`.\n',
      operationId: 'onCollections_reminder_sequence_completedWebhook',
    },
  })
  .post('/webhooks/subscription_ramp_deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionRampDeletedEvent',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Triggered when a ramp is deleted.',
      description: 'Triggered when a ramp is deleted.\n',
      operationId: 'onSubscription_ramp_deletedWebhook',
    },
  })
