import { t } from 'elysia'
import {
  AddonOrderBySchema,
  AppTypeSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileOrderBySchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerSubscriptionOrderBySchema,
  EntitlementOrderBySchema,
  FeatureOrderBySchema,
  GrantOrderBySchema,
  InvoiceExpandSchema,
  InvoiceOrderBySchema,
  InvoiceStatusSchema,
  MeterOrderBySchema,
  NotificationChannelOrderBySchema,
  NotificationEventOrderBySchema,
  NotificationRuleOrderBySchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonOrderBySchema,
  PlanOrderBySchema,
  SortOrderSchema,
  WindowSizeSchema,
} from './schemas'

export const AddonOrderByOrderingOrderParamsSchema = SortOrderSchema

export const AddonOrderByOrderingOrderByParamsSchema = AddonOrderBySchema

export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema = SortOrderSchema

export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema =
  BillingProfileCustomerOverrideOrderBySchema

export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema = t.Array(
  t.String({
    pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
    example: '01G65Z755AFWAKHE12NY0CQ9FH',
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
  }),
)

export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = t.Array(
  t.String({
    pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
    example: '01G65Z755AFWAKHE12NY0CQ9FH',
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
  }),
)

export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = t.String()

export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = t.String()

export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema = t.String()

export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  t.Boolean()

export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = t.Array(
  BillingProfileCustomerOverrideExpandSchema,
)

export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema = t.Boolean({
  default: true,
})

export const BillingProfileOrderByOrderingOrderParamsSchema = SortOrderSchema

export const BillingProfileOrderByOrderingOrderByParamsSchema = BillingProfileOrderBySchema

export const CursorPaginationCursorParamsSchema = t.String()

export const CursorPaginationLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  default: 100,
})

export const CustomerOrderByOrderingOrderParamsSchema = SortOrderSchema

export const CustomerOrderByOrderingOrderByParamsSchema = CustomerOrderBySchema

export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = SortOrderSchema

export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema =
  CustomerSubscriptionOrderBySchema

export const EntitlementOrderByOrderingOrderParamsSchema = SortOrderSchema

export const EntitlementOrderByOrderingOrderByParamsSchema = EntitlementOrderBySchema

export const FeatureOrderByOrderingOrderParamsSchema = SortOrderSchema

export const FeatureOrderByOrderingOrderByParamsSchema = FeatureOrderBySchema

export const GrantOrderByOrderingOrderParamsSchema = SortOrderSchema

export const GrantOrderByOrderingOrderByParamsSchema = GrantOrderBySchema

export const InvoiceListParamsCreatedAfterParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsCreatedBeforeParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsCustomersParamsSchema = t.Array(
  t.String({
    pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
    example: '01G65Z755AFWAKHE12NY0CQ9FH',
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
  }),
)

export const InvoiceListParamsExpandParamsSchema = t.Array(InvoiceExpandSchema)

export const InvoiceListParamsExtendedStatusesParamsSchema = t.Array(t.String())

export const InvoiceListParamsIncludeDeletedParamsSchema = t.Boolean()

export const InvoiceListParamsIssuedAfterParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsIssuedBeforeParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsPeriodStartAfterParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsPeriodStartBeforeParamsSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
})

export const InvoiceListParamsStatusesParamsSchema = t.Array(InvoiceStatusSchema)

export const InvoiceOrderByOrderingOrderParamsSchema = SortOrderSchema

export const InvoiceOrderByOrderingOrderByParamsSchema = InvoiceOrderBySchema

export const LimitOffsetLimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 100 })

export const LimitOffsetOffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const MarketplaceApiKeyInstallRequestTypeParamsSchema = AppTypeSchema

export const MarketplaceInstallRequestTypeParamsSchema = AppTypeSchema

export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = AppTypeSchema

export const MeterOrderByOrderingOrderParamsSchema = SortOrderSchema

export const MeterOrderByOrderingOrderByParamsSchema = MeterOrderBySchema

export const MeterQueryAdvancedMeterGroupByFiltersParamsSchema = t.Unknown()

export const MeterQueryClientIdParamsSchema = t.String({ minLength: 1, maxLength: 36 })

export const MeterQueryFilterCustomerIdParamsSchema = t.Array(t.String(), { maxItems: 100 })

export const MeterQueryFilterGroupByParamsSchema = t.Record(t.String(), t.String())

export const MeterQueryFromParamsSchema = t.Date({ example: '2023-01-01T01:01:01.001Z' })

export const MeterQueryGroupByParamsSchema = t.Array(t.String())

export const MeterQuerySubjectParamsSchema = t.Array(t.String())

export const MeterQueryToParamsSchema = t.Date({ example: '2023-01-01T01:01:01.001Z' })

export const MeterQueryWindowSizeParamsSchema = WindowSizeSchema

export const MeterQueryWindowTimeZoneParamsSchema = t.String({ default: 'UTC' })

export const NotificationChannelOrderByOrderingOrderParamsSchema = SortOrderSchema

export const NotificationChannelOrderByOrderingOrderByParamsSchema =
  NotificationChannelOrderBySchema

export const NotificationEventOrderByOrderingOrderParamsSchema = SortOrderSchema

export const NotificationEventOrderByOrderingOrderByParamsSchema = NotificationEventOrderBySchema

export const NotificationRuleOrderByOrderingOrderParamsSchema = SortOrderSchema

export const NotificationRuleOrderByOrderingOrderByParamsSchema = NotificationRuleOrderBySchema

export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema =
  OAuth2AuthorizationCodeGrantErrorTypeSchema

export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = t.String()

export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = t.String()

export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = t.String()

export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = t.String()

export const PaginationPageParamsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  default: 1,
})

export const PaginationPageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 100 })

export const PlanAddonOrderByOrderingOrderParamsSchema = SortOrderSchema

export const PlanAddonOrderByOrderingOrderByParamsSchema = PlanAddonOrderBySchema

export const PlanOrderByOrderingOrderParamsSchema = SortOrderSchema

export const PlanOrderByOrderingOrderByParamsSchema = PlanOrderBySchema

export const ListCustomerAppDataParamsTypeParamsSchema = AppTypeSchema

export const QueryCustomerGetParamsSchema = t.Array(CustomerExpandSchema)

export const QueryCustomerListExpandParamsSchema = t.Array(CustomerExpandSchema)

export const QueryCustomerListIncludeDeletedParamsSchema = t.Boolean({ default: false })

export const QueryCustomerListKeyParamsSchema = t.String()

export const QueryCustomerListNameParamsSchema = t.String()

export const QueryCustomerListPlanKeyParamsSchema = t.String()

export const QueryCustomerListPrimaryEmailParamsSchema = t.String()

export const QueryCustomerListSubjectParamsSchema = t.String()

export const QueryMeterListIncludeDeletedParamsSchema = t.Boolean({ default: false })
