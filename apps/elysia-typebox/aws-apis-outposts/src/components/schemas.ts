import { t } from 'elysia'

export const CancelOrderOutputSchema = t.Object({})

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const OutpostIdOnlySchema = t.String({
  pattern: '^op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 20,
})

export const OrderIdSchema = t.String({ pattern: 'oo-[a-f0-9]{17}$', minLength: 1, maxLength: 20 })

export const OrderStatusSchema = t.UnionEnum(
  [
    'RECEIVED',
    'PENDING',
    'PROCESSING',
    'INSTALLING',
    'FULFILLED',
    'CANCELLED',
    'PREPARING',
    'IN_PROGRESS',
    'COMPLETED',
    'ERROR',
  ],
  { default: undefined },
)

export const SkuCodeSchema = t.String({ pattern: 'OR-[A-Z0-9]{7}', minLength: 1, maxLength: 10 })

export const LineItemIdSchema = t.String({ pattern: 'ooi-[a-f0-9]{17}' })

export const LineItemQuantitySchema = t.Integer({ minimum: 1, maximum: 20 })

export const LineItemStatusSchema = t.UnionEnum(
  [
    'PREPARING',
    'BUILDING',
    'SHIPPED',
    'DELIVERED',
    'INSTALLING',
    'INSTALLED',
    'ERROR',
    'CANCELLED',
    'REPLACED',
  ],
  { default: undefined },
)

export const TrackingIdSchema = t.String({ pattern: '^[a-zA-Z0-9]+$', minLength: 6, maxLength: 42 })

export const ShipmentCarrierSchema = t.UnionEnum(['DHL', 'DBS', 'FEDEX', 'UPS'], {
  default: undefined,
})

export const ShipmentInformationSchema = t.Object(
  {
    ShipmentTrackingNumber: t.Optional(t.Intersect([TrackingIdSchema, t.Unknown()])),
    ShipmentCarrier: t.Optional(t.Intersect([ShipmentCarrierSchema, t.Unknown()])),
  },
  { description: ' Information about a line item shipment. ' },
)

export const AssetIdSchema = t.String({ pattern: '^(\\w+)$', minLength: 1, maxLength: 100 })

export const MacAddressSchema = t.String({
  pattern: '^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$',
  minLength: 17,
  maxLength: 17,
})

export const MacAddressListSchema = t.Array(MacAddressSchema)

export const LineItemAssetInformationSchema = t.Object(
  {
    AssetId: t.Optional(t.Intersect([AssetIdSchema, t.Unknown()])),
    MacAddressList: t.Optional(t.Intersect([MacAddressListSchema, t.Unknown()])),
  },
  { description: ' Information about a line item asset. ' },
)

export const LineItemAssetInformationListSchema = t.Array(LineItemAssetInformationSchema)

export const LineItemSchema = t.Object(
  {
    CatalogItemId: t.Optional(t.Intersect([SkuCodeSchema, t.Unknown()])),
    LineItemId: t.Optional(t.Intersect([LineItemIdSchema, t.Unknown()])),
    Quantity: t.Optional(t.Intersect([LineItemQuantitySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([LineItemStatusSchema, t.Unknown()])),
    ShipmentInformation: t.Optional(t.Intersect([ShipmentInformationSchema, t.Unknown()])),
    AssetInformationList: t.Optional(
      t.Intersect([LineItemAssetInformationListSchema, t.Unknown()]),
    ),
    PreviousLineItemId: t.Optional(t.Intersect([LineItemIdSchema, t.Unknown()])),
    PreviousOrderId: t.Optional(t.Intersect([OrderIdSchema, t.Unknown()])),
  },
  { description: 'Information about a line item.' },
)

export const LineItemListDefinitionSchema = t.Array(LineItemSchema)

export const PaymentOptionSchema = t.UnionEnum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'], {
  default: undefined,
})

export const ISO8601TimestampSchema = t.Date()

export const PaymentTermSchema = t.UnionEnum(['THREE_YEARS', 'ONE_YEAR'], { default: undefined })

export const OrderTypeSchema = t.UnionEnum(['OUTPOST', 'REPLACEMENT'], { default: undefined })

export const OrderSchema = t.Object(
  {
    OutpostId: t.Optional(t.Intersect([OutpostIdOnlySchema, t.Unknown()])),
    OrderId: t.Optional(t.Intersect([OrderIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OrderStatusSchema, t.Unknown()])),
    LineItems: t.Optional(t.Intersect([LineItemListDefinitionSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    OrderSubmissionDate: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
    OrderFulfilledDate: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
    PaymentTerm: t.Optional(t.Intersect([PaymentTermSchema, t.Unknown()])),
    OrderType: t.Optional(t.Intersect([OrderTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an order.' },
)

export const CreateOrderOutputSchema = t.Object({
  Order: t.Optional(t.Intersect([OrderSchema, t.Unknown()])),
})

export const LineItemRequestSchema = t.Object(
  {
    CatalogItemId: t.Optional(t.Intersect([SkuCodeSchema, t.Unknown()])),
    Quantity: t.Optional(t.Intersect([LineItemQuantitySchema, t.Unknown()])),
  },
  { description: 'Information about a line item request.' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const OutpostIdSchema = t.String({
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 180,
})

export const OwnerIdSchema = t.String({
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: 'The Amazon Web Services account ID of the Outpost owner.',
})

export const OutpostArnSchema = t.String({
  pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 255,
  description: 'The Amazon Resource Name (ARN) of the Outpost.',
})

export const SiteIdSchema = t.String({
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
  minLength: 1,
  maxLength: 255,
  description: 'The ID of the site.',
})

export const OutpostNameSchema = t.String({
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 255,
  description: 'The name of the Outpost.',
})

export const OutpostDescriptionSchema = t.String({
  pattern: '^[\\S ]*$',
  minLength: 0,
  maxLength: 1000,
  description: 'The description of the Outpost.',
})

export const LifeCycleStatusSchema = t.String({
  pattern: '^[ A-Za-z]+$',
  minLength: 1,
  maxLength: 20,
  description: 'The life cycle status.',
})

export const AvailabilityZoneSchema = t.String({
  pattern: '^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$',
  minLength: 1,
  maxLength: 1000,
  description: 'The Availability Zone.',
})

export const AvailabilityZoneIdSchema = t.String({
  pattern: '^[a-zA-Z]+\\d-[a-zA-Z]+\\d$',
  minLength: 1,
  maxLength: 255,
  description: 'The ID of the Availability Zone.',
})

export const TagValueSchema = t.String({ pattern: '^[\\S \\n]+$', maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const SiteArnSchema = t.String({
  pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/(os-[a-f0-9]{17})$',
  minLength: 1,
  maxLength: 255,
  description: 'The Amazon Resource Name (ARN) of the site.',
})

export const SupportedHardwareTypeSchema = t.UnionEnum(['RACK', 'SERVER'], { default: undefined })

export const OutpostSchema = t.Object(
  {
    OutpostId: t.Optional(t.Intersect([OutpostIdSchema, t.Unknown()])),
    OwnerId: t.Optional(OwnerIdSchema),
    OutpostArn: t.Optional(OutpostArnSchema),
    SiteId: t.Optional(SiteIdSchema),
    Name: t.Optional(OutpostNameSchema),
    Description: t.Optional(OutpostDescriptionSchema),
    LifeCycleStatus: t.Optional(LifeCycleStatusSchema),
    AvailabilityZone: t.Optional(AvailabilityZoneSchema),
    AvailabilityZoneId: t.Optional(AvailabilityZoneIdSchema),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    SiteArn: t.Optional(SiteArnSchema),
    SupportedHardwareType: t.Optional(t.Intersect([SupportedHardwareTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an Outpost.' },
)

export const CreateOutpostOutputSchema = t.Object({ Outpost: t.Optional(OutpostSchema) })

export const AccountIdSchema = t.String({
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: 'The ID of the Amazon Web Services account.',
})

export const SiteNameSchema = t.String({
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 1000,
  description: 'The name of the site.',
})

export const SiteDescriptionSchema = t.String({
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 1001,
  description: 'The description of the site.',
})

export const SiteNotesSchema = t.String({ pattern: '^[\\S \\n]+$', minLength: 1, maxLength: 2000 })

export const CountryCodeSchema = t.String({ pattern: '^[A-Z]{2}$', minLength: 2, maxLength: 2 })

export const StateOrRegionSchema = t.String({
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 50,
})

export const CitySchema = t.String({ pattern: '^\\S[\\S ]*$', minLength: 1, maxLength: 50 })

export const PowerDrawKvaSchema = t.UnionEnum(
  ['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA'],
  { default: undefined },
)

export const PowerPhaseSchema = t.UnionEnum(['SINGLE_PHASE', 'THREE_PHASE'], { default: undefined })

export const PowerConnectorSchema = t.UnionEnum(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W'], {
  default: undefined,
})

export const PowerFeedDropSchema = t.UnionEnum(['ABOVE_RACK', 'BELOW_RACK'], { default: undefined })

export const UplinkGbpsSchema = t.UnionEnum(
  ['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G'],
  { default: undefined },
)

export const UplinkCountSchema = t.UnionEnum(
  [
    'UPLINK_COUNT_1',
    'UPLINK_COUNT_2',
    'UPLINK_COUNT_3',
    'UPLINK_COUNT_4',
    'UPLINK_COUNT_5',
    'UPLINK_COUNT_6',
    'UPLINK_COUNT_7',
    'UPLINK_COUNT_8',
    'UPLINK_COUNT_12',
    'UPLINK_COUNT_16',
  ],
  { default: undefined },
)

export const FiberOpticCableTypeSchema = t.UnionEnum(['SINGLE_MODE', 'MULTI_MODE'], {
  default: undefined,
})

export const OpticalStandardSchema = t.UnionEnum(
  [
    'OPTIC_10GBASE_SR',
    'OPTIC_10GBASE_IR',
    'OPTIC_10GBASE_LR',
    'OPTIC_40GBASE_SR',
    'OPTIC_40GBASE_ESR',
    'OPTIC_40GBASE_IR4_LR4L',
    'OPTIC_40GBASE_LR4',
    'OPTIC_100GBASE_SR4',
    'OPTIC_100GBASE_CWDM4',
    'OPTIC_100GBASE_LR4',
    'OPTIC_100G_PSM4_MSA',
    'OPTIC_1000BASE_LX',
    'OPTIC_1000BASE_SX',
  ],
  { default: undefined },
)

export const MaximumSupportedWeightLbsSchema = t.UnionEnum(
  ['NO_LIMIT', 'MAX_1400_LBS', 'MAX_1600_LBS', 'MAX_1800_LBS', 'MAX_2000_LBS'],
  { default: undefined },
)

export const RackPhysicalPropertiesSchema = t.Object(
  {
    PowerDrawKva: t.Optional(t.Intersect([PowerDrawKvaSchema, t.Unknown()])),
    PowerPhase: t.Optional(t.Intersect([PowerPhaseSchema, t.Unknown()])),
    PowerConnector: t.Optional(t.Intersect([PowerConnectorSchema, t.Unknown()])),
    PowerFeedDrop: t.Optional(t.Intersect([PowerFeedDropSchema, t.Unknown()])),
    UplinkGbps: t.Optional(t.Intersect([UplinkGbpsSchema, t.Unknown()])),
    UplinkCount: t.Optional(t.Intersect([UplinkCountSchema, t.Unknown()])),
    FiberOpticCableType: t.Optional(t.Intersect([FiberOpticCableTypeSchema, t.Unknown()])),
    OpticalStandard: t.Optional(t.Intersect([OpticalStandardSchema, t.Unknown()])),
    MaximumSupportedWeightLbs: t.Optional(
      t.Intersect([MaximumSupportedWeightLbsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
  },
)

export const SiteSchema = t.Object(
  {
    SiteId: t.Optional(SiteIdSchema),
    AccountId: t.Optional(AccountIdSchema),
    Name: t.Optional(SiteNameSchema),
    Description: t.Optional(SiteDescriptionSchema),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    SiteArn: t.Optional(SiteArnSchema),
    Notes: t.Optional(t.Intersect([SiteNotesSchema, t.Unknown()])),
    OperatingAddressCountryCode: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
    OperatingAddressStateOrRegion: t.Optional(t.Intersect([StateOrRegionSchema, t.Unknown()])),
    OperatingAddressCity: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
    RackPhysicalProperties: t.Optional(t.Intersect([RackPhysicalPropertiesSchema, t.Unknown()])),
  },
  { description: 'Information about a site.' },
)

export const CreateSiteOutputSchema = t.Object({ Site: t.Optional(SiteSchema) })

export const ContactNameSchema = t.String({ pattern: '^\\S[\\S ]*$', minLength: 1, maxLength: 255 })

export const ContactPhoneNumberSchema = t.String({
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 20,
})

export const AddressLine1Schema = t.String({
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 180,
})

export const AddressLine2Schema = t.String({ pattern: '^\\S[\\S ]*$', minLength: 0, maxLength: 60 })

export const AddressLine3Schema = t.String({ pattern: '^\\S[\\S ]*$', minLength: 0, maxLength: 60 })

export const DistrictOrCountySchema = t.String({
  pattern: '^\\S[\\S ]*',
  minLength: 1,
  maxLength: 60,
})

export const PostalCodeSchema = t.String({
  pattern: '^[a-zA-Z0-9 -]+$',
  minLength: 1,
  maxLength: 20,
})

export const MunicipalitySchema = t.String({
  pattern: '^\\S[\\S ]*$',
  minLength: 0,
  maxLength: 180,
})

export const DeleteOutpostOutputSchema = t.Object({})

export const DeleteSiteOutputSchema = t.Object({})

export const CatalogItemStatusSchema = t.UnionEnum(['AVAILABLE', 'DISCONTINUED'], {
  default: undefined,
})

export const FamilySchema = t.String({ pattern: '[a-z0-9]+', minLength: 1, maxLength: 10 })

export const MaxSizeSchema = t.String()

export const QuantitySchema = t.String()

export const EC2CapacitySchema = t.Object(
  {
    Family: t.Optional(t.Intersect([FamilySchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([MaxSizeSchema, t.Unknown()])),
    Quantity: t.Optional(t.Intersect([QuantitySchema, t.Unknown()])),
  },
  { description: ' Information about EC2 capacity. ' },
)

export const EC2CapacityListDefinitionSchema = t.Array(EC2CapacitySchema)

export const CatalogItemPowerKvaSchema = t.Number({ format: 'float' })

export const CatalogItemWeightLbsSchema = t.Integer({ maximum: 9007199254740991 })

export const SupportedUplinkGbpsSchema = t.Integer({ maximum: 9007199254740991 })

export const SupportedUplinkGbpsListDefinitionSchema = t.Array(SupportedUplinkGbpsSchema)

export const SupportedStorageEnumSchema = t.UnionEnum(['EBS', 'S3'], { default: undefined })

export const SupportedStorageListSchema = t.Array(SupportedStorageEnumSchema)

export const CatalogItemSchema = t.Object(
  {
    CatalogItemId: t.Optional(t.Intersect([SkuCodeSchema, t.Unknown()])),
    ItemStatus: t.Optional(t.Intersect([CatalogItemStatusSchema, t.Unknown()])),
    EC2Capacities: t.Optional(t.Intersect([EC2CapacityListDefinitionSchema, t.Unknown()])),
    PowerKva: t.Optional(t.Intersect([CatalogItemPowerKvaSchema, t.Unknown()])),
    WeightLbs: t.Optional(t.Intersect([CatalogItemWeightLbsSchema, t.Unknown()])),
    SupportedUplinkGbps: t.Optional(
      t.Intersect([SupportedUplinkGbpsListDefinitionSchema, t.Unknown()]),
    ),
    SupportedStorage: t.Optional(t.Intersect([SupportedStorageListSchema, t.Unknown()])),
  },
  { description: ' Information about a catalog item. ' },
)

export const GetCatalogItemOutputSchema = t.Object({
  CatalogItem: t.Optional(t.Intersect([CatalogItemSchema, t.Unknown()])),
})

export const ConnectionIdSchema = t.String({
  pattern: '^[a-zA-Z0-9+/=]{1,1024}$',
  minLength: 1,
  maxLength: 1024,
})

export const WireGuardPublicKeySchema = t.String({
  pattern: '^[a-zA-Z0-9/+]{43}=$',
  minLength: 44,
  maxLength: 44,
})

export const ServerEndpointSchema = t.String({
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}:[0-9]{1,5}$',
  minLength: 9,
  maxLength: 21,
})

export const CIDRSchema = t.String({
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}/[0-9]{1,2}$',
  minLength: 9,
  maxLength: 18,
})

export const CIDRListSchema = t.Array(CIDRSchema)

export const ConnectionDetailsSchema = t.Object(
  {
    ClientPublicKey: t.Optional(t.Intersect([WireGuardPublicKeySchema, t.Unknown()])),
    ServerPublicKey: t.Optional(t.Intersect([WireGuardPublicKeySchema, t.Unknown()])),
    ServerEndpoint: t.Optional(t.Intersect([ServerEndpointSchema, t.Unknown()])),
    ClientTunnelAddress: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    ServerTunnelAddress: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    AllowedIps: t.Optional(t.Intersect([CIDRListSchema, t.Unknown()])),
  },
  { description: ' Information about a connection. ' },
)

export const GetConnectionResponseSchema = t.Object({
  ConnectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
  ConnectionDetails: t.Optional(t.Intersect([ConnectionDetailsSchema, t.Unknown()])),
})

export const GetOrderOutputSchema = t.Object({ Order: t.Optional(OrderSchema) })

export const GetOutpostOutputSchema = t.Object({ Outpost: t.Optional(OutpostSchema) })

export const InstanceTypeSchema = t.String({ description: 'The instance type.' })

export const InstanceTypeItemSchema = t.Object(
  { InstanceType: t.Optional(InstanceTypeSchema) },
  { description: 'Information about an instance type.' },
)

export const InstanceTypeListDefinitionSchema = t.Array(InstanceTypeItemSchema, {
  description: 'Information about the instance types.',
})

export const TokenSchema = t.String({
  pattern: '^(\\d+)##(\\S+)$',
  minLength: 1,
  maxLength: 2048,
  description: 'The pagination token.',
})

export const GetOutpostInstanceTypesOutputSchema = t.Object({
  InstanceTypes: t.Optional(InstanceTypeListDefinitionSchema),
  NextToken: t.Optional(TokenSchema),
  OutpostId: t.Optional(t.Intersect([OutpostIdSchema, t.Unknown()])),
  OutpostArn: t.Optional(OutpostArnSchema),
})

export const GetSiteOutputSchema = t.Object({ Site: t.Optional(SiteSchema) })

export const AddressTypeSchema = t.UnionEnum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'], {
  default: undefined,
})

export const AddressSchema = t.Object(
  {
    ContactName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    ContactPhoneNumber: t.Optional(t.Intersect([ContactPhoneNumberSchema, t.Unknown()])),
    AddressLine1: t.Intersect([AddressLine1Schema, t.Unknown()]),
    AddressLine2: t.Optional(t.Intersect([AddressLine2Schema, t.Unknown()])),
    AddressLine3: t.Optional(t.Intersect([AddressLine3Schema, t.Unknown()])),
    City: t.Intersect([CitySchema, t.Unknown()]),
    StateOrRegion: t.Intersect([StateOrRegionSchema, t.Unknown()]),
    DistrictOrCounty: t.Optional(t.Intersect([DistrictOrCountySchema, t.Unknown()])),
    PostalCode: t.Intersect([PostalCodeSchema, t.Unknown()]),
    CountryCode: t.Intersect([CountryCodeSchema, t.Unknown()]),
    Municipality: t.Optional(t.Intersect([MunicipalitySchema, t.Unknown()])),
  },
  { description: ' Information about an address. ' },
)

export const GetSiteAddressOutputSchema = t.Object({
  SiteId: t.Optional(SiteIdSchema),
  AddressType: t.Optional(t.Intersect([AddressTypeSchema, t.Unknown()])),
  Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
})

export const RackIdSchema = t.String({ pattern: '^[\\S \\n]+$', minLength: 5, maxLength: 20 })

export const AssetTypeSchema = t.Literal('COMPUTE')

export const HostIdSchema = t.String({ pattern: '^[A-Za-z0-9-]*$', minLength: 1, maxLength: 50 })

export const ComputeAssetStateSchema = t.UnionEnum(['ACTIVE', 'ISOLATED', 'RETIRING'], {
  default: undefined,
})

export const ComputeAttributesSchema = t.Object(
  {
    HostId: t.Optional(t.Intersect([HostIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ComputeAssetStateSchema, t.Unknown()])),
  },
  { description: ' Information about compute hardware assets. ' },
)

export const RackElevationSchema = t.Number({ format: 'float', minimum: 0, maximum: 99 })

export const AssetLocationSchema = t.Object(
  { RackElevation: t.Optional(t.Intersect([RackElevationSchema, t.Unknown()])) },
  { description: ' Information about the position of the asset in a rack. ' },
)

export const AssetInfoSchema = t.Object(
  {
    AssetId: t.Optional(t.Intersect([AssetIdSchema, t.Unknown()])),
    RackId: t.Optional(t.Intersect([RackIdSchema, t.Unknown()])),
    AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
    ComputeAttributes: t.Optional(t.Intersect([ComputeAttributesSchema, t.Unknown()])),
    AssetLocation: t.Optional(t.Intersect([AssetLocationSchema, t.Unknown()])),
  },
  { description: ' Information about hardware assets. ' },
)

export const AssetListDefinitionSchema = t.Array(AssetInfoSchema)

export const ListAssetsOutputSchema = t.Object({
  Assets: t.Optional(t.Intersect([AssetListDefinitionSchema, t.Unknown()])),
  NextToken: t.Optional(TokenSchema),
})

export const AssetStateSchema = t.UnionEnum(['ACTIVE', 'RETIRING'], { default: undefined })

export const CatalogItemListDefinitionSchema = t.Array(CatalogItemSchema)

export const ListCatalogItemsOutputSchema = t.Object({
  CatalogItems: t.Optional(t.Intersect([CatalogItemListDefinitionSchema, t.Unknown()])),
  NextToken: t.Optional(TokenSchema),
})

export const CatalogItemClassSchema = t.UnionEnum(['RACK', 'SERVER'], { default: undefined })

export const LineItemStatusCountsSchema = t.Record(t.String(), LineItemQuantitySchema)

export const OrderSummarySchema = t.Object(
  {
    OutpostId: t.Optional(t.Intersect([OutpostIdOnlySchema, t.Unknown()])),
    OrderId: t.Optional(t.Intersect([OrderIdSchema, t.Unknown()])),
    OrderType: t.Optional(t.Intersect([OrderTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OrderStatusSchema, t.Unknown()])),
    LineItemCountsByStatus: t.Optional(t.Intersect([LineItemStatusCountsSchema, t.Unknown()])),
    OrderSubmissionDate: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
    OrderFulfilledDate: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
  },
  { description: ' A summary of line items in your order. ' },
)

export const OrderSummaryListDefinitionSchema = t.Array(OrderSummarySchema)

export const ListOrdersOutputSchema = t.Object({
  Orders: t.Optional(t.Intersect([OrderSummaryListDefinitionSchema, t.Unknown()])),
  NextToken: t.Optional(TokenSchema),
})

export const OutpostListDefinitionSchema = t.Array(OutpostSchema, {
  description: 'Information about the Outposts.',
})

export const ListOutpostsOutputSchema = t.Object({
  Outposts: t.Optional(OutpostListDefinitionSchema),
  NextToken: t.Optional(TokenSchema),
})

export const SiteListDefinitionSchema = t.Array(SiteSchema, {
  description: 'Information about the sites.',
})

export const ListSitesOutputSchema = t.Object({
  Sites: t.Optional(SiteListDefinitionSchema),
  NextToken: t.Optional(TokenSchema),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const UnderlayIpAddressSchema = t.String({
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}$',
  minLength: 7,
  maxLength: 15,
})

export const StartConnectionResponseSchema = t.Object({
  ConnectionId: t.Optional(t.Intersect([ConnectionIdSchema, t.Unknown()])),
  UnderlayIpAddress: t.Optional(t.Intersect([UnderlayIpAddressSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateOutpostOutputSchema = t.Object({ Outpost: t.Optional(OutpostSchema) })

export const UpdateSiteOutputSchema = t.Object({ Site: t.Optional(SiteSchema) })

export const UpdateSiteAddressOutputSchema = t.Object({
  AddressType: t.Optional(t.Intersect([AddressTypeSchema, t.Unknown()])),
  Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
})

export const UpdateSiteRackPhysicalPropertiesOutputSchema = t.Object({
  Site: t.Optional(SiteSchema),
})

export const ArnSchema = t.String({
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:([a-z\\d-]+)/)[a-z]{2,8}-[a-f0-9]{17}$',
  maxLength: 1011,
})

export const AvailabilityZoneIdListSchema = t.Array(AvailabilityZoneIdSchema, {
  minItems: 1,
  maxItems: 5,
})

export const AvailabilityZoneListSchema = t.Array(AvailabilityZoneSchema, {
  minItems: 1,
  maxItems: 5,
})

export const CancelOrderInputSchema = t.Object({}, { title: 'CancelOrderInput' })

export const CatalogItemClassListSchema = t.Array(CatalogItemClassSchema)

export const CityListSchema = t.Array(CitySchema)

export const CountryCodeListSchema = t.Array(CountryCodeSchema)

export const OutpostIdentifierSchema = t.String({
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 180,
})

export const LineItemRequestListDefinitionSchema = t.Array(LineItemRequestSchema, {
  minItems: 1,
  maxItems: 20,
})

export const CreateOrderInputSchema = t.Object(
  {
    OutpostIdentifier: t.Intersect([OutpostIdentifierSchema, t.Unknown()]),
    LineItems: t.Intersect([LineItemRequestListDefinitionSchema, t.Unknown()]),
    PaymentOption: t.Intersect([PaymentOptionSchema, t.Unknown()]),
    PaymentTerm: t.Optional(t.Intersect([PaymentTermSchema, t.Unknown()])),
  },
  { title: 'CreateOrderInput' },
)

export const CreateOutpostInputSchema = t.Object(
  {
    Name: OutpostNameSchema,
    Description: t.Optional(OutpostDescriptionSchema),
    SiteId: t.Intersect([SiteIdSchema, t.Unknown()]),
    AvailabilityZone: t.Optional(AvailabilityZoneSchema),
    AvailabilityZoneId: t.Optional(AvailabilityZoneIdSchema),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    SupportedHardwareType: t.Optional(t.Intersect([SupportedHardwareTypeSchema, t.Unknown()])),
  },
  { title: 'CreateOutpostInput' },
)

export const CreateSiteInputSchema = t.Object(
  {
    Name: SiteNameSchema,
    Description: t.Optional(SiteDescriptionSchema),
    Notes: t.Optional(t.Intersect([SiteNotesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    OperatingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    ShippingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    RackPhysicalProperties: t.Optional(t.Intersect([RackPhysicalPropertiesSchema, t.Unknown()])),
  },
  { title: 'CreateSiteInput' },
)

export const DeleteOutpostInputSchema = t.Object({}, { title: 'DeleteOutpostInput' })

export const DeleteSiteInputSchema = t.Object({}, { title: 'DeleteSiteInput' })

export const DeviceSerialNumberSchema = t.String({
  pattern: '^(\\w+)$',
  minLength: 1,
  maxLength: 100,
})

export const EC2FamilyListSchema = t.Array(FamilySchema)

export const GetCatalogItemInputSchema = t.Object({}, { title: 'GetCatalogItemInput' })

export const GetConnectionRequestSchema = t.Object({}, { title: 'GetConnectionRequest' })

export const GetOrderInputSchema = t.Object({}, { title: 'GetOrderInput' })

export const GetOutpostInputSchema = t.Object({}, { title: 'GetOutpostInput' })

export const MaxResults1000Schema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'The maximum page size.',
})

export const GetOutpostInstanceTypesInputSchema = t.Object(
  {},
  { title: 'GetOutpostInstanceTypesInput' },
)

export const GetSiteAddressInputSchema = t.Object({}, { title: 'GetSiteAddressInput' })

export const GetSiteInputSchema = t.Object({}, { title: 'GetSiteInput' })

export const HostIdListSchema = t.Array(HostIdSchema)

export const LifeCycleStatusListSchema = t.Array(LifeCycleStatusSchema, {
  minItems: 1,
  maxItems: 5,
})

export const StatusListSchema = t.Array(AssetStateSchema, { minItems: 1, maxItems: 2 })

export const ListAssetsInputSchema = t.Object({}, { title: 'ListAssetsInput' })

export const ListCatalogItemsInputSchema = t.Object({}, { title: 'ListCatalogItemsInput' })

export const ListOrdersInputSchema = t.Object({}, { title: 'ListOrdersInput' })

export const ListOutpostsInputSchema = t.Object({}, { title: 'ListOutpostsInput' })

export const StateOrRegionListSchema = t.Array(StateOrRegionSchema)

export const ListSitesInputSchema = t.Object({}, { title: 'ListSitesInput' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const NetworkInterfaceDeviceIndexSchema = t.Integer({ minimum: 0, maximum: 1 })

export const StartConnectionRequestSchema = t.Object(
  {
    DeviceSerialNumber: t.Intersect([DeviceSerialNumberSchema, t.Unknown()]),
    AssetId: t.Intersect([AssetIdSchema, t.Unknown()]),
    ClientPublicKey: t.Intersect([WireGuardPublicKeySchema, t.Unknown()]),
    NetworkInterfaceDeviceIndex: t.Intersect([NetworkInterfaceDeviceIndexSchema, t.Unknown()]),
  },
  { title: 'StartConnectionRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateOutpostInputSchema = t.Object(
  {
    Name: t.Optional(OutpostNameSchema),
    Description: t.Optional(OutpostDescriptionSchema),
    SupportedHardwareType: t.Optional(t.Intersect([SupportedHardwareTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateOutpostInput' },
)

export const UpdateSiteAddressInputSchema = t.Object(
  {
    AddressType: t.Intersect([AddressTypeSchema, t.Unknown()]),
    Address: t.Intersect([AddressSchema, t.Unknown()]),
  },
  { title: 'UpdateSiteAddressInput' },
)

export const UpdateSiteInputSchema = t.Object(
  {
    Name: t.Optional(SiteNameSchema),
    Description: t.Optional(SiteDescriptionSchema),
    Notes: t.Optional(t.Intersect([SiteNotesSchema, t.Unknown()])),
  },
  { title: 'UpdateSiteInput' },
)

export const UpdateSiteRackPhysicalPropertiesInputSchema = t.Object(
  {
    PowerDrawKva: t.Optional(t.Intersect([PowerDrawKvaSchema, t.Unknown()])),
    PowerPhase: t.Optional(t.Intersect([PowerPhaseSchema, t.Unknown()])),
    PowerConnector: t.Optional(t.Intersect([PowerConnectorSchema, t.Unknown()])),
    PowerFeedDrop: t.Optional(t.Intersect([PowerFeedDropSchema, t.Unknown()])),
    UplinkGbps: t.Optional(t.Intersect([UplinkGbpsSchema, t.Unknown()])),
    UplinkCount: t.Optional(t.Intersect([UplinkCountSchema, t.Unknown()])),
    FiberOpticCableType: t.Optional(t.Intersect([FiberOpticCableTypeSchema, t.Unknown()])),
    OpticalStandard: t.Optional(t.Intersect([OpticalStandardSchema, t.Unknown()])),
    MaximumSupportedWeightLbs: t.Optional(
      t.Intersect([MaximumSupportedWeightLbsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSiteRackPhysicalPropertiesInput' },
)
