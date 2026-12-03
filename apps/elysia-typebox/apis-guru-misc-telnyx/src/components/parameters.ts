import { t } from 'elysia'
import {
  ActivationStatusSchema,
  PortabilityStatusSchema,
  PortingOrderStatusSchema,
} from './schemas'

export const AssociatedRecordTypeParamsSchema = t.UnionEnum(['account', 'phone_number'], {
  example: 'phone_number',
  default: undefined,
})

export const BillingGroupIdParamsSchema = t.String({ format: 'uuid' })

export const CallControlIdParamsSchema = t.String()

export const ChannelTypeIdParamsSchema = t.UnionEnum(['webhook', 'sms', 'email', 'voice'], {
  example: 'webhook',
  default: undefined,
})

export const DocReqsActionFilterParamsSchema = t.UnionEnum(['ordering', 'porting'], {
  example: 'porting',
  default: undefined,
})

export const DocReqsCountryFilterParamsSchema = t.String({ example: 'US' })

export const DocReqsPhoneNumberTypeFilterParamsSchema = t.UnionEnum(
  ['local', 'national', 'toll-free'],
  { example: 'local', default: undefined },
)

export const DocReqsRequirementIdParamsSchema = t.String({ format: 'uuid' })

export const DocReqsRequirementTypeIdParamsSchema = t.String({ format: 'uuid' })

export const DocReqsRequirementTypeNameFilterParamsSchema = t.String({ example: 'utility bill' })

export const DocReqsRequirementTypesSortParamsSchema = t.UnionEnum(
  ['created_at', 'name', 'updated_at'],
  { example: 'country_code', default: undefined },
)

export const DocReqsRequirementsSortParamsSchema = t.UnionEnum(
  ['action', 'country_code', 'locality', 'phone_number_type'],
  { example: 'country_code', default: undefined },
)

export const DocServiceDocumentIdFilterParamsSchema = t.String({
  format: 'uuid',
  example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
})

export const FilterAddressBookParamsSchema = t.String({ default: 'null' })

export const FilterAddressByAdministrativeAreaParamsSchema = t.String({ example: 'IL' })

export const FilterAddressByCountryCodeParamsSchema = t.String({ example: 'US' })

export const FilterAddressByExtendedAddressParamsSchema = t.String({ example: 'Suite 504' })

export const FilterAddressByIdParamsSchema = t.String({ example: '1293384261075731499' })

export const FilterAddressByLocalityParamsSchema = t.String({ example: 'Chicago' })

export const FilterAddressByPostalCodeParamsSchema = t.String({ example: '60654' })

export const FilterAddressByStreetAddressParamsSchema = t.String({ example: '311 W Superior St' })

export const FilterApplicationNameParamsSchema = t.String({ default: 'null' })

export const FilterBasicStatusLifecycleParamsSchema = t.UnionEnum(
  ['in-progress', 'completed', 'failed'],
  { example: 'in-progress', default: undefined },
)

export const FilterByActivationStatusParamsSchema = ActivationStatusSchema

export const FilterByPhoneNumberParamsSchema = t.String()

export const FilterByPortabilityStatusParamsSchema = PortabilityStatusSchema

export const FilterByPortingOrderIDParamsSchema = t.String({ format: 'uuid' })

export const FilterByPortingOrderStatusParamsSchema = PortingOrderStatusSchema

export const FilterCallEventStatusParamsSchema = t.UnionEnum(['delivered', 'failed'], {
  example: 'delivered',
  default: undefined,
})

export const FilterCallEventTimestampEqualToParamsSchema = t.String({
  example: '2019-03-29T11:10:00Z',
})

export const FilterCallEventTimestampGreaterThanParamsSchema = t.String({
  example: '2019-03-29T11:10:00Z',
})

export const FilterCallEventTimestampGreaterThanOrEqualToParamsSchema = t.String({
  example: '2019-03-29T11:10:00Z',
})

export const FilterCallEventTimestampLessThanParamsSchema = t.String({
  example: '2019-03-29T11:10:00Z',
})

export const FilterCallEventTimestampLessThanOrEqualToParamsSchema = t.String({
  example: '2019-03-29T11:10:00Z',
})

export const FilterCallEventTypeParamsSchema = t.UnionEnum(['command', 'webhook'], {
  example: 'webhook',
  default: undefined,
})

export const FilterCallLegIdParamsSchema = t.String({ format: 'uuid' })

export const FilterCallSessionIdParamsSchema = t.String({ format: 'uuid' })

export const FilterConferenceNameParamsSchema = t.String()

export const FilterConnectionNameParamsSchema = t.String({ default: null })

export const FilterCostByAmountParamsSchema = t.String({ example: '2.53' })

export const FilterCostByCurrencyParamsSchema = t.String({ example: 'USD' })

export const FilterCreatedAtParamsSchema = t.String({ example: '2018-02-02T22:25:27.521Z' })

export const FilterCustomerReferenceContainsParamsSchema = t.String()

export const FilterCustomerReferenceEqualsParamsSchema = t.String()

export const FilterEmailContainsParamsSchema = t.String({ default: 'null' })

export const FilterEmailEqParamsSchema = t.String({ default: 'null' })

export const FilterInnerOutboundVoiceProfileIdParamsSchema = t.String({
  example: '1293384261075731499',
})

export const FilterNameParamsSchema = t.String()

export const FilterOutboundVoiceProfileIdParamsSchema = t.String({ example: '1293384261075731499' })

export const FilterQuantityParamsSchema = t.Integer({ maximum: 9007199254740991, example: 21 })

export const FilterQuantityLessThanParamsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 21,
})

export const FilterResourceIdParamsSchema = t.String()

export const FilterSIMCardGroupIdParamsSchema = t.String({
  format: 'uuid',
  example: '47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9',
})

export const FilterSipUsernameParamsSchema = t.String()

export const FilterStatusParamsSchema = t.String()

export const FilterStreetAddressParamsSchema = t.String({ default: 'null' })

export const FilterUpdatedAtParamsSchema = t.String({ example: '2018-02-02T22:25:27.521Z' })

export const FilterUsedAsEmergencyParamsSchema = t.String({ default: 'null' })

export const FqdnIdParamsSchema = t.String({ example: '1517907029795014409' })

export const IdParamsSchema = t.String({ format: 'uuid' })

export const IncludeOTAUpdatesParamsSchema = t.Boolean({ example: true, default: false })

export const IncludeSIMCardGroupParamsSchema = t.Boolean({ example: true, default: false })

export const IntIdParamsSchema = t.String({ example: '1293384261075731499' })

export const IpIdParamsSchema = t.String({
  format: 'uuid',
  example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
})

export const LedgerBillingGroupReportIdParamsSchema = t.String({ format: 'uuid' })

export const LinkedRecordTypeFilterParamsSchema = t.String({ example: 'porting_order' })

export const LinkedResourceIdFilterParamsSchema = t.String({
  format: 'uuid',
  example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
})

export const MediaNameParamsSchema = t.String()

export const MessagingProfileIdParamsSchema = t.String({ format: 'uuid' })

export const MessagingProfileMetricParamsSchema = t.String({ format: 'uuid' })

export const MessagingProfileMetricTimeFrameParamsSchema = t.UnionEnum(
  ['1h', '3h', '24h', '3d', '7d', '30d'],
  { default: '24h' },
)

export const NameFilterParamsSchema = t.String({ example: 'office-profile' })

export const NotificationChannelIdParamsSchema = t.String({
  example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
})

export const NotificationEventConditionIdParamsSchema = t.String({
  example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
})

export const NotificationProfileIdParamsSchema = t.String({
  example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
})

export const NumberLookupTypeParamsSchema = t.UnionEnum(['carrier', 'caller-name'], {
  default: undefined,
})

export const OptionalTagParamsSchema = t.String()

export const PageNumberParamsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  default: 1,
})

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 250, default: 20 })

export const PathCommentIDParamsSchema = t.String()

export const PathPhoneNumberParamsSchema = t.String()

export const PathPortingOrderIDParamsSchema = t.String({ format: 'uuid' })

export const PathPortingOrdersActivationJobIDParamsSchema = t.String({ format: 'uuid' })

export const PhoneNumberParamsSchema = t.String({ example: '+18665552368' })

export const QueryIncludePhoneNumbersParamsSchema = t.Boolean({ default: true })

export const RequiredTagParamsSchema = t.String()

export const ResourceIdParamsSchema = t.String({
  format: 'uuid',
  example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
})

export const SIMCardIdParamsSchema = t.String({
  format: 'uuid',
  example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
})

export const ShortCodeIdParamsSchema = t.String({ format: 'uuid' })

export const SortParamsSchema = t.UnionEnum(['created_at', 'email'], {
  example: 'email',
  default: 'created_at',
})

export const SortAddressParamsSchema = t.UnionEnum(
  ['created_at', 'first_name', 'last_name', 'business_name', 'street_address'],
  { example: 'street_address', default: 'created_at' },
)

export const SortAuthenticationProviderParamsSchema = t.UnionEnum(
  [
    'name',
    '-name',
    'short_name',
    '-short_name',
    'active',
    '-active',
    'created_at',
    '-created_at',
    'updated_at',
    '-updated_at',
  ],
  { example: 'name', default: '-created_at' },
)

export const SortConnectionParamsSchema = t.UnionEnum(['created_at', 'connection_name', 'active'], {
  example: 'connection_name',
  default: 'created_at',
})

export const SortOutboundVoiceProfileParamsSchema = t.UnionEnum(
  [
    'enabled',
    '-enabled',
    'created_at',
    '-created_at',
    'name',
    '-name',
    'service_plan',
    '-service_plan',
    'traffic_type',
    '-traffic_type',
    'usage_payment_method',
    '-usage_payment_method',
  ],
  { example: 'name', default: '-created_at' },
)

export const StatusParamsSchema = t.UnionEnum(
  [
    'enabled',
    'enable-received',
    'enable-pending',
    'enable-submtited',
    'delete-received',
    'delete-pending',
    'delete-submitted',
    'deleted',
  ],
  { example: 'enable-received', default: undefined },
)

export const IdParamsSchema = t.String({ example: '1293384261075731499' })
