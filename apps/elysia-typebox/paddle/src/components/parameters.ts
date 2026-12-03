import { t } from 'elysia'
import {
  AdjustmentActionQuerySchema,
  AdjustmentStatusQuerySchema,
  CatalogTypeQueryEnumSchema,
  CheckoutDomainApprovalStatusQuerySchema,
  ClientTokensStatusQuerySchema,
  CollectionModeQuerySchema,
  CollectionModeSchema,
  CustomerIdSchema,
  DiscountIncludeEnumSchema,
  DiscountModeQueryEnumSchema,
  DiscountStatusQueryEnumSchema,
  DispositionSchema,
  DurationIntervalSchema,
  EventTypeNameSchema,
  MetricEntitySchema,
  MetricsExploreCursorSchema,
  NotificationSettingTrafficSourceSchema,
  NotificationStatusQueryEnumSchema,
  PriceIncludeEnumSchema,
  PriceListIncludeEnumSchema,
  ProductIncludeEnumSchema,
  ReportStatusQueryEnumSchema,
  ScheduledChangeActionQuerySchema,
  SimulationsRunIncludeEnumSchema,
  StatusQuerySchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionStatusQuerySchema,
  TaxCategoryQueryEnumSchema,
  TransactionIncludeQuerySchema,
  TransactionOriginQuerySchema,
  TransactionStatusQuerySchema,
  VerificationTypeSchema,
} from './schemas'

export const FilterIdParamParamsSchema = t.Array(t.String())

export const PaginationParamsAfterParamsSchema = t.String()

export const PaginationParamsPerPageParamsSchema = t.Integer({ maximum: 200, default: 50 })

export const ListAddressesQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const DefaultStatusQueryParamsSchema = t.Array(StatusQuerySchema, { default: ['active'] })

export const ListAddressesQueryParamsSearchParamsSchema = t.String({ maxLength: 100 })

export const CustomerIdPathParamParamsSchema = CustomerIdSchema

export const SkipCountHeaderParamsSchema = t.String()

export const AddressIdPathParamParamsSchema = t.String()

export const ListAdjustmentsQueryParamsActionParamsSchema = t.Array(AdjustmentActionQuerySchema, {
  title: 'AdjustmentActionQuery',
})

export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = t.Array(t.String())

export const ListAdjustmentsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListAdjustmentsQueryParamsPerPageParamsSchema = t.Integer({ maximum: 50, default: 10 })

export const ListAdjustmentsQueryParamsStatusParamsSchema = t.Array(AdjustmentStatusQuerySchema)

export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = t.Array(t.String())

export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = t.Array(t.String())

export const AdjustmentIdPathParamParamsSchema = t.String()

export const GetCreditNoteParamsParamsSchema = DispositionSchema

export const ListBusinessesQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListBusinessesQueryParamsSearchParamsSchema = t.String({ maxLength: 100 })

export const BusinessIdPathParamParamsSchema = t.String()

export const ListCheckoutDomainsQueryParamsDomainParamsSchema = t.String()

export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListCheckoutDomainsQueryParamsStatusParamsSchema = t.Array(
  CheckoutDomainApprovalStatusQuerySchema,
)

export const DomainIdPathParamParamsSchema = t.String()

export const ListClientTokensQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListClientTokensQueryParamsStatusParamsSchema = t.Array(
  ClientTokensStatusQuerySchema,
  { default: ['active'] },
)

export const ClientTokenIdPathParamParamsSchema = t.String()

export const ListCustomersQueryParamsEmailParamsSchema = t.Array(t.String(), { maxItems: 100 })

export const ListCustomersQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListCustomersQueryParamsSearchParamsSchema = t.String({ maxLength: 100 })

export const ListCreditBalancesQueryParamsParamsSchema = t.Array(t.String())

export const ListDiscountGroupsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const DiscountGroupIdPathParamParamsSchema = t.String({ pattern: '^dsg_[a-z\\d]{26}$' })

export const DiscountIncludeQueryParamsSchema = t.Array(DiscountIncludeEnumSchema)

export const ListDiscountsQueryParamsCodeParamsSchema = t.Array(t.String())

export const ListDiscountsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const DiscountStatusQueryParamsSchema = t.Array(DiscountStatusQueryEnumSchema, {
  default: ['active'],
})

export const DiscountModeQueryParamsSchema = DiscountModeQueryEnumSchema

export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = t.Array(t.String())

export const DiscountIdPathParamParamsSchema = t.String({ pattern: '^dsc_[a-z\\d]{26}$' })

export const ListEventsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListEventsQueryParamsEventTypeParamsSchema = t.Array(EventTypeNameSchema)

export const ListEventsQueryParamsFilterParamsSchema = t.String()

export const ListEventsQueryParamsToParamsSchema = t.String()

export const ListEventsQueryParamsFromParamsSchema = t.String()

export const MetricsExploreEntitiesQueryParamsParamsSchema = MetricEntitySchema

export const MetricsExploreQueryParamsParamsSchema = MetricsExploreCursorSchema

export const MetricsQueryParamsFromParamsSchema = t.Date()

export const MetricsQueryParamsToParamsSchema = t.Date()

export const ListNotificationSettingsQueryParamsPerPageParamsSchema = t.Integer({
  maximum: 200,
  default: 200,
})

export const ListNotificationSettingsQueryParamsOrderByParamsSchema = t.String({
  default: 'id[DESC]',
})

export const ListNotificationSettingsQueryParamsActiveParamsSchema = t.Boolean()

export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema =
  NotificationSettingTrafficSourceSchema

export const NotificationSettingIdPathParamParamsSchema = t.String()

export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = t.Array(t.String())

export const ListNotificationsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListNotificationsQueryParamsSearchParamsSchema = t.String({ maxLength: 100 })

export const NotificationStatusQueryParamsSchema = t.Array(NotificationStatusQueryEnumSchema)

export const ListNotificationsQueryParamsFilterParamsSchema = t.String()

export const ListNotificationsQueryParamsToParamsSchema = t.String()

export const ListNotificationsQueryParamsFromParamsSchema = t.String()

export const NotificationIdPathParamParamsSchema = t.String()

export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = t.Array(t.String())

export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = t.String({
  default: 'id[DESC]',
})

export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema = t.Boolean()

export const PaymentMethodIdPathParamParamsSchema = t.String()

export const PriceListIncludeQueryParamsSchema = t.Array(PriceListIncludeEnumSchema)

export const ListPricesQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListPricesQueryParamsProductIdParamsSchema = t.Array(t.String())

export const ListPricesQueryParamsRecurringParamsSchema = t.Boolean()

export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema = DurationIntervalSchema

export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const CatalogTypeQueryParamsSchema = CatalogTypeQueryEnumSchema

export const PriceIncludeQueryParamsSchema = t.Array(PriceIncludeEnumSchema)

export const PriceIdPathParamParamsSchema = t.String()

export const ProductIncludeQueryParamsSchema = t.Array(ProductIncludeEnumSchema)

export const ListProductsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const TaxCategoryQueryParamsSchema = t.Array(TaxCategoryQueryEnumSchema)

export const ProductIdPathParamParamsSchema = t.String()

export const ListReportsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ReportStatusQueryParamsSchema = t.Array(ReportStatusQueryEnumSchema)

export const ReportIdPathParamParamsSchema = t.String()

export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = t.Array(t.String())

export const ListSimulationsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const SimulationIdPathParamParamsSchema = t.String()

export const SimulationsRunIncludeQueryParamsSchema = t.Array(SimulationsRunIncludeEnumSchema)

export const ListSimulationRunsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const SimulationRunIdPathParamParamsSchema = t.String()

export const ListSimulationEventsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const SimulationEventIdPathParamParamsSchema = t.String()

export const ListSubscriptionHistoryQueryParamsActionParamsSchema = t.Array(
  SubscriptionHistoryActionQuerySchema,
)

export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = t.Array(
  SubscriptionHistorySourceQuerySchema,
)

export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = t.Array(
  SubscriptionHistoryActorTypeQuerySchema,
)

export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = t.Array(t.String())

export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = t.Array(
  SubscriptionHistoryReasonQuerySchema,
)

export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = t.String()

export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = t.String({
  default: 'id[DESC]',
})

export const ListSubscriptionsQueryParamsAddressIdParamsSchema = t.Array(t.String())

export const ListSubscriptionsQueryParamsCollectionModeParamsSchema = CollectionModeQuerySchema

export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = t.Array(t.String())

export const ListSubscriptionsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListSubscriptionsQueryParamsPriceIdParamsSchema = t.Array(t.String())

export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = t.Array(
  ScheduledChangeActionQuerySchema,
)

export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = t.Union([
  t.Array(t.String()),
  t.Null(),
])

export const ListSubscriptionsQueryParamsStatusParamsSchema = t.Array(SubscriptionStatusQuerySchema)

export const SubscriptionIncludeQueryParamsSchema = t.Array(SubscriptionIncludeEnumSchema)

export const SubscriptionIdPathParamParamsSchema = t.String()

export const TransactionIdPathParamParamsSchema = t.String()

export const BaseTransactionParamsParamsSchema = t.Array(TransactionIncludeQuerySchema)

export const ListTransactionsQueryParamsBilledAtParamsSchema = t.String()

export const ListTransactionsQueryParamsCollectionModeParamsSchema = CollectionModeSchema

export const ListTransactionsQueryParamsCreatedAtParamsSchema = t.String()

export const ListTransactionsQueryParamsCustomerIdParamsSchema = t.Array(t.String())

export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = t.Array(t.String())

export const ListTransactionsQueryParamsOriginParamsSchema = t.Array(TransactionOriginQuerySchema)

export const ListTransactionsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const ListTransactionsQueryParamsStatusParamsSchema = t.Array(TransactionStatusQuerySchema)

export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = t.Union([
  t.Array(t.String()),
  t.Null(),
])

export const ListTransactionsQueryParamsPerPageParamsSchema = t.Integer({
  maximum: 30,
  default: 30,
})

export const ListTransactionsQueryParamsUpdatedAtParamsSchema = t.String()

export const GetInvoicePdfParamsParamsSchema = DispositionSchema

export const ListVerificationsQueryParamsVerificationTypeParamsSchema = VerificationTypeSchema

export const ListVerificationsQueryParamsOrderByParamsSchema = t.String({ default: 'id[DESC]' })

export const PaddleSignatureHeaderParamsSchema = t.String({ title: 'Paddle Signature' })
