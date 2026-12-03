import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CancelOrderOutputSchema = Type.Object({}, { ref: 'CancelOrderOutput' })

export type CancelOrderOutput = Static<typeof CancelOrderOutputSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const OutpostIdOnlySchema = Type.String({
  ref: 'OutpostIdOnly',
  pattern: '^op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 20,
})

export type OutpostIdOnly = Static<typeof OutpostIdOnlySchema>

export const OrderIdSchema = Type.String({
  ref: 'OrderId',
  pattern: 'oo-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 20,
})

export type OrderId = Static<typeof OrderIdSchema>

export const OrderStatusSchema = Type.Union(
  [
    Type.Literal('RECEIVED'),
    Type.Literal('PENDING'),
    Type.Literal('PROCESSING'),
    Type.Literal('INSTALLING'),
    Type.Literal('FULFILLED'),
    Type.Literal('CANCELLED'),
    Type.Literal('PREPARING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'OrderStatus' },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const SkuCodeSchema = Type.String({
  ref: 'SkuCode',
  pattern: 'OR-[A-Z0-9]{7}',
  minLength: 1,
  maxLength: 10,
})

export type SkuCode = Static<typeof SkuCodeSchema>

export const LineItemIdSchema = Type.String({ ref: 'LineItemId', pattern: 'ooi-[a-f0-9]{17}' })

export type LineItemId = Static<typeof LineItemIdSchema>

export const LineItemQuantitySchema = Type.Integer({
  ref: 'LineItemQuantity',
  minimum: 1,
  maximum: 20,
})

export type LineItemQuantity = Static<typeof LineItemQuantitySchema>

export const LineItemStatusSchema = Type.Union(
  [
    Type.Literal('PREPARING'),
    Type.Literal('BUILDING'),
    Type.Literal('SHIPPED'),
    Type.Literal('DELIVERED'),
    Type.Literal('INSTALLING'),
    Type.Literal('INSTALLED'),
    Type.Literal('ERROR'),
    Type.Literal('CANCELLED'),
    Type.Literal('REPLACED'),
  ],
  { ref: 'LineItemStatus' },
)

export type LineItemStatus = Static<typeof LineItemStatusSchema>

export const TrackingIdSchema = Type.String({
  ref: 'TrackingId',
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 6,
  maxLength: 42,
})

export type TrackingId = Static<typeof TrackingIdSchema>

export const ShipmentCarrierSchema = Type.Union(
  [Type.Literal('DHL'), Type.Literal('DBS'), Type.Literal('FEDEX'), Type.Literal('UPS')],
  { ref: 'ShipmentCarrier' },
)

export type ShipmentCarrier = Static<typeof ShipmentCarrierSchema>

export const ShipmentInformationSchema = Type.Object(
  {
    ShipmentTrackingNumber: Type.Optional(
      Type.Intersect([
        TrackingIdSchema,
        Type.Any({ description: ' The tracking number of the shipment. ' }),
      ]),
    ),
    ShipmentCarrier: Type.Optional(
      Type.Intersect([
        ShipmentCarrierSchema,
        Type.Any({ description: ' The carrier of the shipment. ' }),
      ]),
    ),
  },
  { ref: 'ShipmentInformation', description: ' Information about a line item shipment. ' },
)

export type ShipmentInformation = Static<typeof ShipmentInformationSchema>

export const AssetIdSchema = Type.String({
  ref: 'AssetId',
  pattern: '^(\\w+)$',
  minLength: 1,
  maxLength: 100,
})

export type AssetId = Static<typeof AssetIdSchema>

export const MacAddressSchema = Type.String({
  ref: 'MacAddress',
  pattern: '^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$',
  minLength: 17,
  maxLength: 17,
})

export type MacAddress = Static<typeof MacAddressSchema>

export const MacAddressListSchema = Type.Array(MacAddressSchema, { ref: 'MacAddressList' })

export type MacAddressList = Static<typeof MacAddressListSchema>

export const LineItemAssetInformationSchema = Type.Object(
  {
    AssetId: Type.Optional(
      Type.Intersect([AssetIdSchema, Type.Any({ description: ' The ID of the asset. ' })]),
    ),
    MacAddressList: Type.Optional(
      Type.Intersect([
        MacAddressListSchema,
        Type.Any({ description: ' The MAC addresses of the asset. ' }),
      ]),
    ),
  },
  { ref: 'LineItemAssetInformation', description: ' Information about a line item asset. ' },
)

export type LineItemAssetInformation = Static<typeof LineItemAssetInformationSchema>

export const LineItemAssetInformationListSchema = Type.Array(LineItemAssetInformationSchema, {
  ref: 'LineItemAssetInformationList',
})

export type LineItemAssetInformationList = Static<typeof LineItemAssetInformationListSchema>

export const LineItemSchema = Type.Object(
  {
    CatalogItemId: Type.Optional(
      Type.Intersect([SkuCodeSchema, Type.Any({ description: ' The ID of the catalog item. ' })]),
    ),
    LineItemId: Type.Optional(
      Type.Intersect([LineItemIdSchema, Type.Any({ description: 'The ID of the line item.' })]),
    ),
    Quantity: Type.Optional(
      Type.Intersect([
        LineItemQuantitySchema,
        Type.Any({ description: 'The quantity of the line item.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LineItemStatusSchema,
        Type.Any({ description: 'The status of the line item.' }),
      ]),
    ),
    ShipmentInformation: Type.Optional(
      Type.Intersect([
        ShipmentInformationSchema,
        Type.Any({ description: ' Information about a line item shipment. ' }),
      ]),
    ),
    AssetInformationList: Type.Optional(
      Type.Intersect([
        LineItemAssetInformationListSchema,
        Type.Any({ description: ' Information about assets. ' }),
      ]),
    ),
    PreviousLineItemId: Type.Optional(
      Type.Intersect([
        LineItemIdSchema,
        Type.Any({ description: 'The ID of the previous line item.' }),
      ]),
    ),
    PreviousOrderId: Type.Optional(
      Type.Intersect([OrderIdSchema, Type.Any({ description: 'The ID of the previous order.' })]),
    ),
  },
  { ref: 'LineItem', description: 'Information about a line item.' },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineItemListDefinitionSchema = Type.Array(LineItemSchema, {
  ref: 'LineItemListDefinition',
})

export type LineItemListDefinition = Static<typeof LineItemListDefinitionSchema>

export const PaymentOptionSchema = Type.Union(
  [Type.Literal('ALL_UPFRONT'), Type.Literal('NO_UPFRONT'), Type.Literal('PARTIAL_UPFRONT')],
  { ref: 'PaymentOption' },
)

export type PaymentOption = Static<typeof PaymentOptionSchema>

export const ISO8601TimestampSchema = Type.String({ ref: 'ISO8601Timestamp', format: 'date-time' })

export type ISO8601Timestamp = Static<typeof ISO8601TimestampSchema>

export const PaymentTermSchema = Type.Union(
  [Type.Literal('THREE_YEARS'), Type.Literal('ONE_YEAR')],
  { ref: 'PaymentTerm' },
)

export type PaymentTerm = Static<typeof PaymentTermSchema>

export const OrderTypeSchema = Type.Union([Type.Literal('OUTPOST'), Type.Literal('REPLACEMENT')], {
  ref: 'OrderType',
})

export type OrderType = Static<typeof OrderTypeSchema>

export const OrderSchema = Type.Object(
  {
    OutpostId: Type.Optional(
      Type.Intersect([
        OutpostIdOnlySchema,
        Type.Any({ description: ' The ID of the Outpost in the order. ' }),
      ]),
    ),
    OrderId: Type.Optional(
      Type.Intersect([OrderIdSchema, Type.Any({ description: 'The ID of the order.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrderStatusSchema,
        Type.Any({
          description:
            '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. To get more details, see the line item status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following status are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
        }),
      ]),
    ),
    LineItems: Type.Optional(
      Type.Intersect([
        LineItemListDefinitionSchema,
        Type.Any({ description: 'The line items for the order' }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        PaymentOptionSchema,
        Type.Any({ description: 'The payment option for the order.' }),
      ]),
    ),
    OrderSubmissionDate: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({ description: 'The submission date for the order.' }),
      ]),
    ),
    OrderFulfilledDate: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({ description: 'The fulfillment date of the order.' }),
      ]),
    ),
    PaymentTerm: Type.Optional(
      Type.Intersect([PaymentTermSchema, Type.Any({ description: 'The payment term.' })]),
    ),
    OrderType: Type.Optional(
      Type.Intersect([OrderTypeSchema, Type.Any({ description: 'The type of order.' })]),
    ),
  },
  { ref: 'Order', description: 'Information about an order.' },
)

export type Order = Static<typeof OrderSchema>

export const CreateOrderOutputSchema = Type.Object(
  {
    Order: Type.Optional(
      Type.Intersect([OrderSchema, Type.Any({ description: 'Information about this order.' })]),
    ),
  },
  { ref: 'CreateOrderOutput' },
)

export type CreateOrderOutput = Static<typeof CreateOrderOutputSchema>

export const LineItemRequestSchema = Type.Object(
  {
    CatalogItemId: Type.Optional(
      Type.Intersect([SkuCodeSchema, Type.Any({ description: 'The ID of the catalog item.' })]),
    ),
    Quantity: Type.Optional(
      Type.Intersect([
        LineItemQuantitySchema,
        Type.Any({ description: 'The quantity of a line item request.' }),
      ]),
    ),
  },
  { ref: 'LineItemRequest', description: 'Information about a line item request.' },
)

export type LineItemRequest = Static<typeof LineItemRequestSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const OutpostIdSchema = Type.String({
  ref: 'OutpostId',
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 180,
})

export type OutpostId = Static<typeof OutpostIdSchema>

export const OwnerIdSchema = Type.String({
  ref: 'OwnerId',
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: 'The Amazon Web Services account ID of the Outpost owner.',
})

export type OwnerId = Static<typeof OwnerIdSchema>

export const OutpostArnSchema = Type.String({
  ref: 'OutpostArn',
  pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 255,
  description: 'The Amazon Resource Name (ARN) of the Outpost.',
})

export type OutpostArn = Static<typeof OutpostArnSchema>

export const SiteIdSchema = Type.String({
  ref: 'SiteId',
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
  minLength: 1,
  maxLength: 255,
  description: 'The ID of the site.',
})

export type SiteId = Static<typeof SiteIdSchema>

export const OutpostNameSchema = Type.String({
  ref: 'OutpostName',
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 255,
  description: 'The name of the Outpost.',
})

export type OutpostName = Static<typeof OutpostNameSchema>

export const OutpostDescriptionSchema = Type.String({
  ref: 'OutpostDescription',
  pattern: '^[\\S ]*$',
  minLength: 0,
  maxLength: 1000,
  description: 'The description of the Outpost.',
})

export type OutpostDescription = Static<typeof OutpostDescriptionSchema>

export const LifeCycleStatusSchema = Type.String({
  ref: 'LifeCycleStatus',
  pattern: '^[ A-Za-z]+$',
  minLength: 1,
  maxLength: 20,
  description: 'The life cycle status.',
})

export type LifeCycleStatus = Static<typeof LifeCycleStatusSchema>

export const AvailabilityZoneSchema = Type.String({
  ref: 'AvailabilityZone',
  pattern: '^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$',
  minLength: 1,
  maxLength: 1000,
  description: 'The Availability Zone.',
})

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZoneIdSchema = Type.String({
  ref: 'AvailabilityZoneId',
  pattern: '^[a-zA-Z]+\\d-[a-zA-Z]+\\d$',
  minLength: 1,
  maxLength: 255,
  description: 'The ID of the Availability Zone.',
})

export type AvailabilityZoneId = Static<typeof AvailabilityZoneIdSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[\\S \\n]+$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const SiteArnSchema = Type.String({
  ref: 'SiteArn',
  pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/(os-[a-f0-9]{17})$',
  minLength: 1,
  maxLength: 255,
  description: 'The Amazon Resource Name (ARN) of the site.',
})

export type SiteArn = Static<typeof SiteArnSchema>

export const SupportedHardwareTypeSchema = Type.Union(
  [Type.Literal('RACK'), Type.Literal('SERVER')],
  { ref: 'SupportedHardwareType' },
)

export type SupportedHardwareType = Static<typeof SupportedHardwareTypeSchema>

export const OutpostSchema = Type.Object(
  {
    OutpostId: Type.Optional(
      Type.Intersect([OutpostIdSchema, Type.Any({ description: ' The ID of the Outpost. ' })]),
    ),
    OwnerId: Type.Optional(OwnerIdSchema),
    OutpostArn: Type.Optional(OutpostArnSchema),
    SiteId: Type.Optional(SiteIdSchema),
    Name: Type.Optional(OutpostNameSchema),
    Description: Type.Optional(OutpostDescriptionSchema),
    LifeCycleStatus: Type.Optional(LifeCycleStatusSchema),
    AvailabilityZone: Type.Optional(AvailabilityZoneSchema),
    AvailabilityZoneId: Type.Optional(AvailabilityZoneIdSchema),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The Outpost tags.' })]),
    ),
    SiteArn: Type.Optional(SiteArnSchema),
    SupportedHardwareType: Type.Optional(
      Type.Intersect([
        SupportedHardwareTypeSchema,
        Type.Any({ description: ' The hardware type. ' }),
      ]),
    ),
  },
  { ref: 'Outpost', description: 'Information about an Outpost.' },
)

export type Outpost = Static<typeof OutpostSchema>

export const CreateOutpostOutputSchema = Type.Object(
  { Outpost: Type.Optional(OutpostSchema) },
  { ref: 'CreateOutpostOutput' },
)

export type CreateOutpostOutput = Static<typeof CreateOutpostOutputSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: 'The ID of the Amazon Web Services account.',
})

export type AccountId = Static<typeof AccountIdSchema>

export const SiteNameSchema = Type.String({
  ref: 'SiteName',
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 1000,
  description: 'The name of the site.',
})

export type SiteName = Static<typeof SiteNameSchema>

export const SiteDescriptionSchema = Type.String({
  ref: 'SiteDescription',
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 1001,
  description: 'The description of the site.',
})

export type SiteDescription = Static<typeof SiteDescriptionSchema>

export const SiteNotesSchema = Type.String({
  ref: 'SiteNotes',
  pattern: '^[\\S \\n]+$',
  minLength: 1,
  maxLength: 2000,
})

export type SiteNotes = Static<typeof SiteNotesSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const StateOrRegionSchema = Type.String({
  ref: 'StateOrRegion',
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 50,
})

export type StateOrRegion = Static<typeof StateOrRegionSchema>

export const CitySchema = Type.String({
  ref: 'City',
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 50,
})

export type City = Static<typeof CitySchema>

export const PowerDrawKvaSchema = Type.Union(
  [
    Type.Literal('POWER_5_KVA'),
    Type.Literal('POWER_10_KVA'),
    Type.Literal('POWER_15_KVA'),
    Type.Literal('POWER_30_KVA'),
  ],
  { ref: 'PowerDrawKva' },
)

export type PowerDrawKva = Static<typeof PowerDrawKvaSchema>

export const PowerPhaseSchema = Type.Union(
  [Type.Literal('SINGLE_PHASE'), Type.Literal('THREE_PHASE')],
  { ref: 'PowerPhase' },
)

export type PowerPhase = Static<typeof PowerPhaseSchema>

export const PowerConnectorSchema = Type.Union(
  [
    Type.Literal('L6_30P'),
    Type.Literal('IEC309'),
    Type.Literal('AH530P7W'),
    Type.Literal('AH532P6W'),
  ],
  { ref: 'PowerConnector' },
)

export type PowerConnector = Static<typeof PowerConnectorSchema>

export const PowerFeedDropSchema = Type.Union(
  [Type.Literal('ABOVE_RACK'), Type.Literal('BELOW_RACK')],
  { ref: 'PowerFeedDrop' },
)

export type PowerFeedDrop = Static<typeof PowerFeedDropSchema>

export const UplinkGbpsSchema = Type.Union(
  [
    Type.Literal('UPLINK_1G'),
    Type.Literal('UPLINK_10G'),
    Type.Literal('UPLINK_40G'),
    Type.Literal('UPLINK_100G'),
  ],
  { ref: 'UplinkGbps' },
)

export type UplinkGbps = Static<typeof UplinkGbpsSchema>

export const UplinkCountSchema = Type.Union(
  [
    Type.Literal('UPLINK_COUNT_1'),
    Type.Literal('UPLINK_COUNT_2'),
    Type.Literal('UPLINK_COUNT_3'),
    Type.Literal('UPLINK_COUNT_4'),
    Type.Literal('UPLINK_COUNT_5'),
    Type.Literal('UPLINK_COUNT_6'),
    Type.Literal('UPLINK_COUNT_7'),
    Type.Literal('UPLINK_COUNT_8'),
    Type.Literal('UPLINK_COUNT_12'),
    Type.Literal('UPLINK_COUNT_16'),
  ],
  { ref: 'UplinkCount' },
)

export type UplinkCount = Static<typeof UplinkCountSchema>

export const FiberOpticCableTypeSchema = Type.Union(
  [Type.Literal('SINGLE_MODE'), Type.Literal('MULTI_MODE')],
  { ref: 'FiberOpticCableType' },
)

export type FiberOpticCableType = Static<typeof FiberOpticCableTypeSchema>

export const OpticalStandardSchema = Type.Union(
  [
    Type.Literal('OPTIC_10GBASE_SR'),
    Type.Literal('OPTIC_10GBASE_IR'),
    Type.Literal('OPTIC_10GBASE_LR'),
    Type.Literal('OPTIC_40GBASE_SR'),
    Type.Literal('OPTIC_40GBASE_ESR'),
    Type.Literal('OPTIC_40GBASE_IR4_LR4L'),
    Type.Literal('OPTIC_40GBASE_LR4'),
    Type.Literal('OPTIC_100GBASE_SR4'),
    Type.Literal('OPTIC_100GBASE_CWDM4'),
    Type.Literal('OPTIC_100GBASE_LR4'),
    Type.Literal('OPTIC_100G_PSM4_MSA'),
    Type.Literal('OPTIC_1000BASE_LX'),
    Type.Literal('OPTIC_1000BASE_SX'),
  ],
  { ref: 'OpticalStandard' },
)

export type OpticalStandard = Static<typeof OpticalStandardSchema>

export const MaximumSupportedWeightLbsSchema = Type.Union(
  [
    Type.Literal('NO_LIMIT'),
    Type.Literal('MAX_1400_LBS'),
    Type.Literal('MAX_1600_LBS'),
    Type.Literal('MAX_1800_LBS'),
    Type.Literal('MAX_2000_LBS'),
  ],
  { ref: 'MaximumSupportedWeightLbs' },
)

export type MaximumSupportedWeightLbs = Static<typeof MaximumSupportedWeightLbsSchema>

export const RackPhysicalPropertiesSchema = Type.Object(
  {
    PowerDrawKva: Type.Optional(
      Type.Intersect([
        PowerDrawKvaSchema,
        Type.Any({
          description: 'The power draw available at the hardware placement position for the rack. ',
        }),
      ]),
    ),
    PowerPhase: Type.Optional(
      Type.Intersect([
        PowerPhaseSchema,
        Type.Any({ description: 'The power option that you can provide for hardware.' }),
      ]),
    ),
    PowerConnector: Type.Optional(
      Type.Intersect([
        PowerConnectorSchema,
        Type.Any({ description: 'The power connector for the hardware. ' }),
      ]),
    ),
    PowerFeedDrop: Type.Optional(
      Type.Intersect([
        PowerFeedDropSchema,
        Type.Any({ description: 'The position of the power feed.' }),
      ]),
    ),
    UplinkGbps: Type.Optional(
      Type.Intersect([
        UplinkGbpsSchema,
        Type.Any({
          description: 'The uplink speed the rack supports for the connection to the Region. ',
        }),
      ]),
    ),
    UplinkCount: Type.Optional(
      Type.Intersect([
        UplinkCountSchema,
        Type.Any({ description: 'The number of uplinks each Outpost network device.' }),
      ]),
    ),
    FiberOpticCableType: Type.Optional(
      Type.Intersect([
        FiberOpticCableTypeSchema,
        Type.Any({ description: 'The type of fiber used to attach the Outpost to the network. ' }),
      ]),
    ),
    OpticalStandard: Type.Optional(
      Type.Intersect([
        OpticalStandardSchema,
        Type.Any({
          description:
            'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
        }),
      ]),
    ),
    MaximumSupportedWeightLbs: Type.Optional(
      Type.Intersect([
        MaximumSupportedWeightLbsSchema,
        Type.Any({
          description:
            'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
        }),
      ]),
    ),
  },
  {
    ref: 'RackPhysicalProperties',
    description:
      ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
  },
)

export type RackPhysicalProperties = Static<typeof RackPhysicalPropertiesSchema>

export const SiteSchema = Type.Object(
  {
    SiteId: Type.Optional(SiteIdSchema),
    AccountId: Type.Optional(AccountIdSchema),
    Name: Type.Optional(SiteNameSchema),
    Description: Type.Optional(SiteDescriptionSchema),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The site tags.' })]),
    ),
    SiteArn: Type.Optional(SiteArnSchema),
    Notes: Type.Optional(
      Type.Intersect([SiteNotesSchema, Type.Any({ description: ' Notes about a site. ' })]),
    ),
    OperatingAddressCountryCode: Type.Optional(
      Type.Intersect([
        CountryCodeSchema,
        Type.Any({
          description:
            ' The ISO-3166 two-letter country code where the hardware is installed and powered on. ',
        }),
      ]),
    ),
    OperatingAddressStateOrRegion: Type.Optional(
      Type.Intersect([
        StateOrRegionSchema,
        Type.Any({
          description: ' State or region where the hardware is installed and powered on. ',
        }),
      ]),
    ),
    OperatingAddressCity: Type.Optional(
      Type.Intersect([
        CitySchema,
        Type.Any({ description: ' City where the hardware is installed and powered on. ' }),
      ]),
    ),
    RackPhysicalProperties: Type.Optional(
      Type.Intersect([
        RackPhysicalPropertiesSchema,
        Type.Any({
          description:
            ' Information about the physical and logistical details for a rack at the site. ',
        }),
      ]),
    ),
  },
  { ref: 'Site', description: 'Information about a site.' },
)

export type Site = Static<typeof SiteSchema>

export const CreateSiteOutputSchema = Type.Object(
  { Site: Type.Optional(SiteSchema) },
  { ref: 'CreateSiteOutput' },
)

export type CreateSiteOutput = Static<typeof CreateSiteOutputSchema>

export const ContactNameSchema = Type.String({
  ref: 'ContactName',
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 255,
})

export type ContactName = Static<typeof ContactNameSchema>

export const ContactPhoneNumberSchema = Type.String({
  ref: 'ContactPhoneNumber',
  pattern: '^[\\S ]+$',
  minLength: 1,
  maxLength: 20,
})

export type ContactPhoneNumber = Static<typeof ContactPhoneNumberSchema>

export const AddressLine1Schema = Type.String({
  ref: 'AddressLine1',
  pattern: '^\\S[\\S ]*$',
  minLength: 1,
  maxLength: 180,
})

export type AddressLine1 = Static<typeof AddressLine1Schema>

export const AddressLine2Schema = Type.String({
  ref: 'AddressLine2',
  pattern: '^\\S[\\S ]*$',
  minLength: 0,
  maxLength: 60,
})

export type AddressLine2 = Static<typeof AddressLine2Schema>

export const AddressLine3Schema = Type.String({
  ref: 'AddressLine3',
  pattern: '^\\S[\\S ]*$',
  minLength: 0,
  maxLength: 60,
})

export type AddressLine3 = Static<typeof AddressLine3Schema>

export const DistrictOrCountySchema = Type.String({
  ref: 'DistrictOrCounty',
  pattern: '^\\S[\\S ]*',
  minLength: 1,
  maxLength: 60,
})

export type DistrictOrCounty = Static<typeof DistrictOrCountySchema>

export const PostalCodeSchema = Type.String({
  ref: 'PostalCode',
  pattern: '^[a-zA-Z0-9 -]+$',
  minLength: 1,
  maxLength: 20,
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const MunicipalitySchema = Type.String({
  ref: 'Municipality',
  pattern: '^\\S[\\S ]*$',
  minLength: 0,
  maxLength: 180,
})

export type Municipality = Static<typeof MunicipalitySchema>

export const DeleteOutpostOutputSchema = Type.Object({}, { ref: 'DeleteOutpostOutput' })

export type DeleteOutpostOutput = Static<typeof DeleteOutpostOutputSchema>

export const DeleteSiteOutputSchema = Type.Object({}, { ref: 'DeleteSiteOutput' })

export type DeleteSiteOutput = Static<typeof DeleteSiteOutputSchema>

export const CatalogItemStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('DISCONTINUED')],
  { ref: 'CatalogItemStatus' },
)

export type CatalogItemStatus = Static<typeof CatalogItemStatusSchema>

export const FamilySchema = Type.String({
  ref: 'Family',
  pattern: '[a-z0-9]+',
  minLength: 1,
  maxLength: 10,
})

export type Family = Static<typeof FamilySchema>

export const MaxSizeSchema = Type.String({ ref: 'MaxSize' })

export type MaxSize = Static<typeof MaxSizeSchema>

export const QuantitySchema = Type.String({ ref: 'Quantity' })

export type Quantity = Static<typeof QuantitySchema>

export const EC2CapacitySchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([
        FamilySchema,
        Type.Any({ description: ' The family of the EC2 capacity. ' }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        MaxSizeSchema,
        Type.Any({ description: ' The maximum size of the EC2 capacity. ' }),
      ]),
    ),
    Quantity: Type.Optional(
      Type.Intersect([
        QuantitySchema,
        Type.Any({ description: ' The quantity of the EC2 capacity. ' }),
      ]),
    ),
  },
  { ref: 'EC2Capacity', description: ' Information about EC2 capacity. ' },
)

export type EC2Capacity = Static<typeof EC2CapacitySchema>

export const EC2CapacityListDefinitionSchema = Type.Array(EC2CapacitySchema, {
  ref: 'EC2CapacityListDefinition',
})

export type EC2CapacityListDefinition = Static<typeof EC2CapacityListDefinitionSchema>

export const CatalogItemPowerKvaSchema = Type.Number({ ref: 'CatalogItemPowerKva' })

export type CatalogItemPowerKva = Static<typeof CatalogItemPowerKvaSchema>

export const CatalogItemWeightLbsSchema = Type.Integer({ ref: 'CatalogItemWeightLbs' })

export type CatalogItemWeightLbs = Static<typeof CatalogItemWeightLbsSchema>

export const SupportedUplinkGbpsSchema = Type.Integer({ ref: 'SupportedUplinkGbps' })

export type SupportedUplinkGbps = Static<typeof SupportedUplinkGbpsSchema>

export const SupportedUplinkGbpsListDefinitionSchema = Type.Array(SupportedUplinkGbpsSchema, {
  ref: 'SupportedUplinkGbpsListDefinition',
})

export type SupportedUplinkGbpsListDefinition = Static<
  typeof SupportedUplinkGbpsListDefinitionSchema
>

export const SupportedStorageEnumSchema = Type.Union([Type.Literal('EBS'), Type.Literal('S3')], {
  ref: 'SupportedStorageEnum',
})

export type SupportedStorageEnum = Static<typeof SupportedStorageEnumSchema>

export const SupportedStorageListSchema = Type.Array(SupportedStorageEnumSchema, {
  ref: 'SupportedStorageList',
})

export type SupportedStorageList = Static<typeof SupportedStorageListSchema>

export const CatalogItemSchema = Type.Object(
  {
    CatalogItemId: Type.Optional(
      Type.Intersect([SkuCodeSchema, Type.Any({ description: ' The ID of the catalog item. ' })]),
    ),
    ItemStatus: Type.Optional(
      Type.Intersect([
        CatalogItemStatusSchema,
        Type.Any({ description: ' The status of a catalog item. ' }),
      ]),
    ),
    EC2Capacities: Type.Optional(
      Type.Intersect([
        EC2CapacityListDefinitionSchema,
        Type.Any({ description: ' Information about the EC2 capacity of an item. ' }),
      ]),
    ),
    PowerKva: Type.Optional(
      Type.Intersect([
        CatalogItemPowerKvaSchema,
        Type.Any({ description: ' Information about the power draw of an item. ' }),
      ]),
    ),
    WeightLbs: Type.Optional(
      Type.Intersect([
        CatalogItemWeightLbsSchema,
        Type.Any({ description: ' The weight of the item in pounds. ' }),
      ]),
    ),
    SupportedUplinkGbps: Type.Optional(
      Type.Intersect([
        SupportedUplinkGbpsListDefinitionSchema,
        Type.Any({
          description:
            ' The uplink speed this catalog item requires for the connection to the Region. ',
        }),
      ]),
    ),
    SupportedStorage: Type.Optional(
      Type.Intersect([
        SupportedStorageListSchema,
        Type.Any({ description: ' The supported storage options for the catalog item. ' }),
      ]),
    ),
  },
  { ref: 'CatalogItem', description: ' Information about a catalog item. ' },
)

export type CatalogItem = Static<typeof CatalogItemSchema>

export const GetCatalogItemOutputSchema = Type.Object(
  {
    CatalogItem: Type.Optional(
      Type.Intersect([
        CatalogItemSchema,
        Type.Any({ description: 'Information about this catalog item.' }),
      ]),
    ),
  },
  { ref: 'GetCatalogItemOutput' },
)

export type GetCatalogItemOutput = Static<typeof GetCatalogItemOutputSchema>

export const ConnectionIdSchema = Type.String({
  ref: 'ConnectionId',
  pattern: '^[a-zA-Z0-9+/=]{1,1024}$',
  minLength: 1,
  maxLength: 1024,
})

export type ConnectionId = Static<typeof ConnectionIdSchema>

export const WireGuardPublicKeySchema = Type.String({
  ref: 'WireGuardPublicKey',
  pattern: '^[a-zA-Z0-9/+]{43}=$',
  minLength: 44,
  maxLength: 44,
})

export type WireGuardPublicKey = Static<typeof WireGuardPublicKeySchema>

export const ServerEndpointSchema = Type.String({
  ref: 'ServerEndpoint',
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}:[0-9]{1,5}$',
  minLength: 9,
  maxLength: 21,
})

export type ServerEndpoint = Static<typeof ServerEndpointSchema>

export const CIDRSchema = Type.String({
  ref: 'CIDR',
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}/[0-9]{1,2}$',
  minLength: 9,
  maxLength: 18,
})

export type CIDR = Static<typeof CIDRSchema>

export const CIDRListSchema = Type.Array(CIDRSchema, { ref: 'CIDRList' })

export type CIDRList = Static<typeof CIDRListSchema>

export const ConnectionDetailsSchema = Type.Object(
  {
    ClientPublicKey: Type.Optional(
      Type.Intersect([
        WireGuardPublicKeySchema,
        Type.Any({ description: ' The public key of the client. ' }),
      ]),
    ),
    ServerPublicKey: Type.Optional(
      Type.Intersect([
        WireGuardPublicKeySchema,
        Type.Any({ description: ' The public key of the server. ' }),
      ]),
    ),
    ServerEndpoint: Type.Optional(
      Type.Intersect([
        ServerEndpointSchema,
        Type.Any({ description: ' The endpoint for the server. ' }),
      ]),
    ),
    ClientTunnelAddress: Type.Optional(
      Type.Intersect([CIDRSchema, Type.Any({ description: ' The client tunnel address. ' })]),
    ),
    ServerTunnelAddress: Type.Optional(
      Type.Intersect([CIDRSchema, Type.Any({ description: ' The server tunnel address. ' })]),
    ),
    AllowedIps: Type.Optional(
      Type.Intersect([CIDRListSchema, Type.Any({ description: ' The allowed IP addresses. ' })]),
    ),
  },
  { ref: 'ConnectionDetails', description: ' Information about a connection. ' },
)

export type ConnectionDetails = Static<typeof ConnectionDetailsSchema>

export const GetConnectionResponseSchema = Type.Object(
  {
    ConnectionId: Type.Optional(
      Type.Intersect([
        ConnectionIdSchema,
        Type.Any({ description: ' The ID of the connection. ' }),
      ]),
    ),
    ConnectionDetails: Type.Optional(
      Type.Intersect([
        ConnectionDetailsSchema,
        Type.Any({ description: ' Information about the connection. ' }),
      ]),
    ),
  },
  { ref: 'GetConnectionResponse' },
)

export type GetConnectionResponse = Static<typeof GetConnectionResponseSchema>

export const GetOrderOutputSchema = Type.Object(
  { Order: Type.Optional(OrderSchema) },
  { ref: 'GetOrderOutput' },
)

export type GetOrderOutput = Static<typeof GetOrderOutputSchema>

export const GetOutpostOutputSchema = Type.Object(
  { Outpost: Type.Optional(OutpostSchema) },
  { ref: 'GetOutpostOutput' },
)

export type GetOutpostOutput = Static<typeof GetOutpostOutputSchema>

export const InstanceTypeSchema = Type.String({
  ref: 'InstanceType',
  description: 'The instance type.',
})

export type InstanceType = Static<typeof InstanceTypeSchema>

export const InstanceTypeItemSchema = Type.Object(
  { InstanceType: Type.Optional(InstanceTypeSchema) },
  { ref: 'InstanceTypeItem', description: 'Information about an instance type.' },
)

export type InstanceTypeItem = Static<typeof InstanceTypeItemSchema>

export const InstanceTypeListDefinitionSchema = Type.Array(InstanceTypeItemSchema, {
  ref: 'InstanceTypeListDefinition',
  description: 'Information about the instance types.',
})

export type InstanceTypeListDefinition = Static<typeof InstanceTypeListDefinitionSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^(\\d+)##(\\S+)$',
  minLength: 1,
  maxLength: 2048,
  description: 'The pagination token.',
})

export type Token = Static<typeof TokenSchema>

export const GetOutpostInstanceTypesOutputSchema = Type.Object(
  {
    InstanceTypes: Type.Optional(InstanceTypeListDefinitionSchema),
    NextToken: Type.Optional(TokenSchema),
    OutpostId: Type.Optional(
      Type.Intersect([OutpostIdSchema, Type.Any({ description: ' The ID of the Outpost. ' })]),
    ),
    OutpostArn: Type.Optional(OutpostArnSchema),
  },
  { ref: 'GetOutpostInstanceTypesOutput' },
)

export type GetOutpostInstanceTypesOutput = Static<typeof GetOutpostInstanceTypesOutputSchema>

export const GetSiteOutputSchema = Type.Object(
  { Site: Type.Optional(SiteSchema) },
  { ref: 'GetSiteOutput' },
)

export type GetSiteOutput = Static<typeof GetSiteOutputSchema>

export const AddressTypeSchema = Type.Union(
  [Type.Literal('SHIPPING_ADDRESS'), Type.Literal('OPERATING_ADDRESS')],
  { ref: 'AddressType' },
)

export type AddressType = Static<typeof AddressTypeSchema>

export const AddressSchema = Type.Object(
  {
    ContactName: Type.Optional(
      Type.Intersect([ContactNameSchema, Type.Any({ description: 'The name of the contact.' })]),
    ),
    ContactPhoneNumber: Type.Optional(
      Type.Intersect([
        ContactPhoneNumberSchema,
        Type.Any({ description: 'The phone number of the contact.' }),
      ]),
    ),
    AddressLine1: Type.Intersect([
      AddressLine1Schema,
      Type.Any({ description: 'The first line of the address.' }),
    ]),
    AddressLine2: Type.Optional(
      Type.Intersect([
        AddressLine2Schema,
        Type.Any({ description: 'The second line of the address.' }),
      ]),
    ),
    AddressLine3: Type.Optional(
      Type.Intersect([
        AddressLine3Schema,
        Type.Any({ description: 'The third line of the address.' }),
      ]),
    ),
    City: Type.Intersect([CitySchema, Type.Any({ description: 'The city for the address.' })]),
    StateOrRegion: Type.Intersect([
      StateOrRegionSchema,
      Type.Any({ description: 'The state for the address.' }),
    ]),
    DistrictOrCounty: Type.Optional(
      Type.Intersect([
        DistrictOrCountySchema,
        Type.Any({ description: 'The district or county for the address.' }),
      ]),
    ),
    PostalCode: Type.Intersect([
      PostalCodeSchema,
      Type.Any({ description: 'The postal code for the address.' }),
    ]),
    CountryCode: Type.Intersect([
      CountryCodeSchema,
      Type.Any({ description: 'The ISO-3166 two-letter country code for the address.' }),
    ]),
    Municipality: Type.Optional(
      Type.Intersect([
        MunicipalitySchema,
        Type.Any({ description: 'The municipality for the address.' }),
      ]),
    ),
  },
  { ref: 'Address', description: ' Information about an address. ' },
)

export type Address = Static<typeof AddressSchema>

export const GetSiteAddressOutputSchema = Type.Object(
  {
    SiteId: Type.Optional(SiteIdSchema),
    AddressType: Type.Optional(
      Type.Intersect([
        AddressTypeSchema,
        Type.Any({ description: 'The type of the address you receive. ' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({ description: ' Information about the address. ' }),
      ]),
    ),
  },
  { ref: 'GetSiteAddressOutput' },
)

export type GetSiteAddressOutput = Static<typeof GetSiteAddressOutputSchema>

export const RackIdSchema = Type.String({
  ref: 'RackId',
  pattern: '^[\\S \\n]+$',
  minLength: 5,
  maxLength: 20,
})

export type RackId = Static<typeof RackIdSchema>

export const AssetTypeSchema = Type.Literal('COMPUTE', { ref: 'AssetType' })

export type AssetType = Static<typeof AssetTypeSchema>

export const HostIdSchema = Type.String({
  ref: 'HostId',
  pattern: '^[A-Za-z0-9-]*$',
  minLength: 1,
  maxLength: 50,
})

export type HostId = Static<typeof HostIdSchema>

export const ComputeAssetStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('ISOLATED'), Type.Literal('RETIRING')],
  { ref: 'ComputeAssetState' },
)

export type ComputeAssetState = Static<typeof ComputeAssetStateSchema>

export const ComputeAttributesSchema = Type.Object(
  {
    HostId: Type.Optional(
      Type.Intersect([
        HostIdSchema,
        Type.Any({ description: ' The host ID of the Dedicated Host on the asset. ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ComputeAssetStateSchema,
        Type.Any({
          description:
            "<p>The state.</p> <ul> <li> <p>ACTIVE - The asset is available and can provide capacity for new compute resources.</p> </li> <li> <p>ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute resources. Existing compute resources on the asset are not affected.</p> </li> <li> <p>RETIRING - The underlying hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web Services sends notifications for resources that must be stopped before the asset can be replaced.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'ComputeAttributes', description: ' Information about compute hardware assets. ' },
)

export type ComputeAttributes = Static<typeof ComputeAttributesSchema>

export const RackElevationSchema = Type.Number({ ref: 'RackElevation', minimum: 0, maximum: 99 })

export type RackElevation = Static<typeof RackElevationSchema>

export const AssetLocationSchema = Type.Object(
  {
    RackElevation: Type.Optional(
      Type.Intersect([
        RackElevationSchema,
        Type.Any({ description: ' The position of an asset in a rack measured in rack units. ' }),
      ]),
    ),
  },
  { ref: 'AssetLocation', description: ' Information about the position of the asset in a rack. ' },
)

export type AssetLocation = Static<typeof AssetLocationSchema>

export const AssetInfoSchema = Type.Object(
  {
    AssetId: Type.Optional(
      Type.Intersect([AssetIdSchema, Type.Any({ description: ' The ID of the asset. ' })]),
    ),
    RackId: Type.Optional(
      Type.Intersect([RackIdSchema, Type.Any({ description: ' The rack ID of the asset. ' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([AssetTypeSchema, Type.Any({ description: ' The type of the asset. ' })]),
    ),
    ComputeAttributes: Type.Optional(
      Type.Intersect([
        ComputeAttributesSchema,
        Type.Any({ description: ' Information about compute hardware assets. ' }),
      ]),
    ),
    AssetLocation: Type.Optional(
      Type.Intersect([
        AssetLocationSchema,
        Type.Any({ description: ' The position of an asset in a rack. ' }),
      ]),
    ),
  },
  { ref: 'AssetInfo', description: ' Information about hardware assets. ' },
)

export type AssetInfo = Static<typeof AssetInfoSchema>

export const AssetListDefinitionSchema = Type.Array(AssetInfoSchema, { ref: 'AssetListDefinition' })

export type AssetListDefinition = Static<typeof AssetListDefinitionSchema>

export const ListAssetsOutputSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([
        AssetListDefinitionSchema,
        Type.Any({ description: 'Information about the hardware assets.' }),
      ]),
    ),
    NextToken: Type.Optional(TokenSchema),
  },
  { ref: 'ListAssetsOutput' },
)

export type ListAssetsOutput = Static<typeof ListAssetsOutputSchema>

export const AssetStateSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('RETIRING')], {
  ref: 'AssetState',
})

export type AssetState = Static<typeof AssetStateSchema>

export const CatalogItemListDefinitionSchema = Type.Array(CatalogItemSchema, {
  ref: 'CatalogItemListDefinition',
})

export type CatalogItemListDefinition = Static<typeof CatalogItemListDefinitionSchema>

export const ListCatalogItemsOutputSchema = Type.Object(
  {
    CatalogItems: Type.Optional(
      Type.Intersect([
        CatalogItemListDefinitionSchema,
        Type.Any({ description: 'Information about the catalog items.' }),
      ]),
    ),
    NextToken: Type.Optional(TokenSchema),
  },
  { ref: 'ListCatalogItemsOutput' },
)

export type ListCatalogItemsOutput = Static<typeof ListCatalogItemsOutputSchema>

export const CatalogItemClassSchema = Type.Union([Type.Literal('RACK'), Type.Literal('SERVER')], {
  ref: 'CatalogItemClass',
})

export type CatalogItemClass = Static<typeof CatalogItemClassSchema>

export const LineItemStatusCountsSchema = Type.Record(Type.String(), LineItemQuantitySchema, {
  ref: 'LineItemStatusCounts',
})

export type LineItemStatusCounts = Static<typeof LineItemStatusCountsSchema>

export const OrderSummarySchema = Type.Object(
  {
    OutpostId: Type.Optional(
      Type.Intersect([OutpostIdOnlySchema, Type.Any({ description: ' The ID of the Outpost. ' })]),
    ),
    OrderId: Type.Optional(
      Type.Intersect([OrderIdSchema, Type.Any({ description: ' The ID of the order. ' })]),
    ),
    OrderType: Type.Optional(
      Type.Intersect([OrderTypeSchema, Type.Any({ description: 'The type of order.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrderStatusSchema,
        Type.Any({
          description:
            '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and is being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. For more information, see the <code>LineItem</code> status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following statuses are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
        }),
      ]),
    ),
    LineItemCountsByStatus: Type.Optional(
      Type.Intersect([
        LineItemStatusCountsSchema,
        Type.Any({ description: ' The status of all line items in the order. ' }),
      ]),
    ),
    OrderSubmissionDate: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({ description: ' The submission date for the order. ' }),
      ]),
    ),
    OrderFulfilledDate: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({ description: ' The fulfilment date for the order. ' }),
      ]),
    ),
  },
  { ref: 'OrderSummary', description: ' A summary of line items in your order. ' },
)

export type OrderSummary = Static<typeof OrderSummarySchema>

export const OrderSummaryListDefinitionSchema = Type.Array(OrderSummarySchema, {
  ref: 'OrderSummaryListDefinition',
})

export type OrderSummaryListDefinition = Static<typeof OrderSummaryListDefinitionSchema>

export const ListOrdersOutputSchema = Type.Object(
  {
    Orders: Type.Optional(
      Type.Intersect([
        OrderSummaryListDefinitionSchema,
        Type.Any({ description: ' Information about the orders. ' }),
      ]),
    ),
    NextToken: Type.Optional(TokenSchema),
  },
  { ref: 'ListOrdersOutput' },
)

export type ListOrdersOutput = Static<typeof ListOrdersOutputSchema>

export const OutpostListDefinitionSchema = Type.Array(OutpostSchema, {
  ref: 'outpostListDefinition',
  description: 'Information about the Outposts.',
})

export type OutpostListDefinition = Static<typeof OutpostListDefinitionSchema>

export const ListOutpostsOutputSchema = Type.Object(
  { Outposts: Type.Optional(OutpostListDefinitionSchema), NextToken: Type.Optional(TokenSchema) },
  { ref: 'ListOutpostsOutput' },
)

export type ListOutpostsOutput = Static<typeof ListOutpostsOutputSchema>

export const SiteListDefinitionSchema = Type.Array(SiteSchema, {
  ref: 'siteListDefinition',
  description: 'Information about the sites.',
})

export type SiteListDefinition = Static<typeof SiteListDefinitionSchema>

export const ListSitesOutputSchema = Type.Object(
  { Sites: Type.Optional(SiteListDefinitionSchema), NextToken: Type.Optional(TokenSchema) },
  { ref: 'ListSitesOutput' },
)

export type ListSitesOutput = Static<typeof ListSitesOutputSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The resource tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const UnderlayIpAddressSchema = Type.String({
  ref: 'UnderlayIpAddress',
  pattern: '^([0-9]{1,3}\\.){3}[0-9]{1,3}$',
  minLength: 7,
  maxLength: 15,
})

export type UnderlayIpAddress = Static<typeof UnderlayIpAddressSchema>

export const StartConnectionResponseSchema = Type.Object(
  {
    ConnectionId: Type.Optional(
      Type.Intersect([
        ConnectionIdSchema,
        Type.Any({ description: ' The ID of the connection. ' }),
      ]),
    ),
    UnderlayIpAddress: Type.Optional(
      Type.Intersect([
        UnderlayIpAddressSchema,
        Type.Any({ description: ' The underlay IP address. ' }),
      ]),
    ),
  },
  { ref: 'StartConnectionResponse' },
)

export type StartConnectionResponse = Static<typeof StartConnectionResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateOutpostOutputSchema = Type.Object(
  { Outpost: Type.Optional(OutpostSchema) },
  { ref: 'UpdateOutpostOutput' },
)

export type UpdateOutpostOutput = Static<typeof UpdateOutpostOutputSchema>

export const UpdateSiteOutputSchema = Type.Object(
  { Site: Type.Optional(SiteSchema) },
  { ref: 'UpdateSiteOutput' },
)

export type UpdateSiteOutput = Static<typeof UpdateSiteOutputSchema>

export const UpdateSiteAddressOutputSchema = Type.Object(
  {
    AddressType: Type.Optional(
      Type.Intersect([AddressTypeSchema, Type.Any({ description: ' The type of the address. ' })]),
    ),
    Address: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: ' Information about an address. ' })]),
    ),
  },
  { ref: 'UpdateSiteAddressOutput' },
)

export type UpdateSiteAddressOutput = Static<typeof UpdateSiteAddressOutputSchema>

export const UpdateSiteRackPhysicalPropertiesOutputSchema = Type.Object(
  { Site: Type.Optional(SiteSchema) },
  { ref: 'UpdateSiteRackPhysicalPropertiesOutput' },
)

export type UpdateSiteRackPhysicalPropertiesOutput = Static<
  typeof UpdateSiteRackPhysicalPropertiesOutputSchema
>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:([a-z\\d-]+)/)[a-z]{2,8}-[a-f0-9]{17}$',
  maxLength: 1011,
})

export type Arn = Static<typeof ArnSchema>

export const AvailabilityZoneIdListSchema = Type.Array(AvailabilityZoneIdSchema, {
  ref: 'AvailabilityZoneIdList',
  minItems: 1,
  maxItems: 5,
})

export type AvailabilityZoneIdList = Static<typeof AvailabilityZoneIdListSchema>

export const AvailabilityZoneListSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZoneList',
  minItems: 1,
  maxItems: 5,
})

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const CancelOrderInputSchema = Type.Object({}, { ref: 'CancelOrderInput' })

export type CancelOrderInput = Static<typeof CancelOrderInputSchema>

export const CatalogItemClassListSchema = Type.Array(CatalogItemClassSchema, {
  ref: 'CatalogItemClassList',
})

export type CatalogItemClassList = Static<typeof CatalogItemClassListSchema>

export const CityListSchema = Type.Array(CitySchema, { ref: 'CityList' })

export type CityList = Static<typeof CityListSchema>

export const CountryCodeListSchema = Type.Array(CountryCodeSchema, { ref: 'CountryCodeList' })

export type CountryCodeList = Static<typeof CountryCodeListSchema>

export const OutpostIdentifierSchema = Type.String({
  ref: 'OutpostIdentifier',
  pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
  minLength: 1,
  maxLength: 180,
})

export type OutpostIdentifier = Static<typeof OutpostIdentifierSchema>

export const LineItemRequestListDefinitionSchema = Type.Array(LineItemRequestSchema, {
  ref: 'LineItemRequestListDefinition',
  minItems: 1,
  maxItems: 20,
})

export type LineItemRequestListDefinition = Static<typeof LineItemRequestListDefinitionSchema>

export const CreateOrderInputSchema = Type.Object(
  {
    OutpostIdentifier: Type.Intersect([
      OutpostIdentifierSchema,
      Type.Any({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
    ]),
    LineItems: Type.Intersect([
      LineItemRequestListDefinitionSchema,
      Type.Any({ description: 'The line items that make up the order.' }),
    ]),
    PaymentOption: Type.Intersect([
      PaymentOptionSchema,
      Type.Any({ description: 'The payment option.' }),
    ]),
    PaymentTerm: Type.Optional(
      Type.Intersect([PaymentTermSchema, Type.Any({ description: 'The payment terms.' })]),
    ),
  },
  { ref: 'CreateOrderInput' },
)

export type CreateOrderInput = Static<typeof CreateOrderInputSchema>

export const CreateOutpostInputSchema = Type.Object(
  {
    Name: OutpostNameSchema,
    Description: Type.Optional(OutpostDescriptionSchema),
    SiteId: Type.Intersect([
      SiteIdSchema,
      Type.Any({ description: ' The ID or the Amazon Resource Name (ARN) of the site. ' }),
    ]),
    AvailabilityZone: Type.Optional(AvailabilityZoneSchema),
    AvailabilityZoneId: Type.Optional(AvailabilityZoneIdSchema),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to apply to the Outpost.' }),
      ]),
    ),
    SupportedHardwareType: Type.Optional(
      Type.Intersect([
        SupportedHardwareTypeSchema,
        Type.Any({ description: ' The type of hardware for this Outpost. ' }),
      ]),
    ),
  },
  { ref: 'CreateOutpostInput' },
)

export type CreateOutpostInput = Static<typeof CreateOutpostInputSchema>

export const CreateSiteInputSchema = Type.Object(
  {
    Name: SiteNameSchema,
    Description: Type.Optional(SiteDescriptionSchema),
    Notes: Type.Optional(
      Type.Intersect([
        SiteNotesSchema,
        Type.Any({
          description:
            'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: ' The tags to apply to a site. ' })]),
    ),
    OperatingAddress: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            ' The location to install and power on the hardware. This address might be different from the shipping address. ',
        }),
      ]),
    ),
    ShippingAddress: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            ' The location to ship the hardware. This address might be different from the operating address. ',
        }),
      ]),
    ),
    RackPhysicalProperties: Type.Optional(
      Type.Intersect([
        RackPhysicalPropertiesSchema,
        Type.Any({
          description:
            ' Information about the physical and logistical details for the rack at this site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateSiteInput' },
)

export type CreateSiteInput = Static<typeof CreateSiteInputSchema>

export const DeleteOutpostInputSchema = Type.Object({}, { ref: 'DeleteOutpostInput' })

export type DeleteOutpostInput = Static<typeof DeleteOutpostInputSchema>

export const DeleteSiteInputSchema = Type.Object({}, { ref: 'DeleteSiteInput' })

export type DeleteSiteInput = Static<typeof DeleteSiteInputSchema>

export const DeviceSerialNumberSchema = Type.String({
  ref: 'DeviceSerialNumber',
  pattern: '^(\\w+)$',
  minLength: 1,
  maxLength: 100,
})

export type DeviceSerialNumber = Static<typeof DeviceSerialNumberSchema>

export const EC2FamilyListSchema = Type.Array(FamilySchema, { ref: 'EC2FamilyList' })

export type EC2FamilyList = Static<typeof EC2FamilyListSchema>

export const GetCatalogItemInputSchema = Type.Object({}, { ref: 'GetCatalogItemInput' })

export type GetCatalogItemInput = Static<typeof GetCatalogItemInputSchema>

export const GetConnectionRequestSchema = Type.Object({}, { ref: 'GetConnectionRequest' })

export type GetConnectionRequest = Static<typeof GetConnectionRequestSchema>

export const GetOrderInputSchema = Type.Object({}, { ref: 'GetOrderInput' })

export type GetOrderInput = Static<typeof GetOrderInputSchema>

export const GetOutpostInputSchema = Type.Object({}, { ref: 'GetOutpostInput' })

export type GetOutpostInput = Static<typeof GetOutpostInputSchema>

export const MaxResults1000Schema = Type.Integer({
  ref: 'MaxResults1000',
  minimum: 1,
  maximum: 1000,
  description: 'The maximum page size.',
})

export type MaxResults1000 = Static<typeof MaxResults1000Schema>

export const GetOutpostInstanceTypesInputSchema = Type.Object(
  {},
  { ref: 'GetOutpostInstanceTypesInput' },
)

export type GetOutpostInstanceTypesInput = Static<typeof GetOutpostInstanceTypesInputSchema>

export const GetSiteAddressInputSchema = Type.Object({}, { ref: 'GetSiteAddressInput' })

export type GetSiteAddressInput = Static<typeof GetSiteAddressInputSchema>

export const GetSiteInputSchema = Type.Object({}, { ref: 'GetSiteInput' })

export type GetSiteInput = Static<typeof GetSiteInputSchema>

export const HostIdListSchema = Type.Array(HostIdSchema, { ref: 'HostIdList' })

export type HostIdList = Static<typeof HostIdListSchema>

export const LifeCycleStatusListSchema = Type.Array(LifeCycleStatusSchema, {
  ref: 'LifeCycleStatusList',
  minItems: 1,
  maxItems: 5,
})

export type LifeCycleStatusList = Static<typeof LifeCycleStatusListSchema>

export const StatusListSchema = Type.Array(AssetStateSchema, {
  ref: 'StatusList',
  minItems: 1,
  maxItems: 2,
})

export type StatusList = Static<typeof StatusListSchema>

export const ListAssetsInputSchema = Type.Object({}, { ref: 'ListAssetsInput' })

export type ListAssetsInput = Static<typeof ListAssetsInputSchema>

export const ListCatalogItemsInputSchema = Type.Object({}, { ref: 'ListCatalogItemsInput' })

export type ListCatalogItemsInput = Static<typeof ListCatalogItemsInputSchema>

export const ListOrdersInputSchema = Type.Object({}, { ref: 'ListOrdersInput' })

export type ListOrdersInput = Static<typeof ListOrdersInputSchema>

export const ListOutpostsInputSchema = Type.Object({}, { ref: 'ListOutpostsInput' })

export type ListOutpostsInput = Static<typeof ListOutpostsInputSchema>

export const StateOrRegionListSchema = Type.Array(StateOrRegionSchema, { ref: 'StateOrRegionList' })

export type StateOrRegionList = Static<typeof StateOrRegionListSchema>

export const ListSitesInputSchema = Type.Object({}, { ref: 'ListSitesInput' })

export type ListSitesInput = Static<typeof ListSitesInputSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const NetworkInterfaceDeviceIndexSchema = Type.Integer({
  ref: 'NetworkInterfaceDeviceIndex',
  minimum: 0,
  maximum: 1,
})

export type NetworkInterfaceDeviceIndex = Static<typeof NetworkInterfaceDeviceIndexSchema>

export const StartConnectionRequestSchema = Type.Object(
  {
    DeviceSerialNumber: Type.Intersect([
      DeviceSerialNumberSchema,
      Type.Any({ description: ' The serial number of the dongle. ' }),
    ]),
    AssetId: Type.Intersect([
      AssetIdSchema,
      Type.Any({ description: ' The ID of the Outpost server. ' }),
    ]),
    ClientPublicKey: Type.Intersect([
      WireGuardPublicKeySchema,
      Type.Any({ description: ' The public key of the client. ' }),
    ]),
    NetworkInterfaceDeviceIndex: Type.Intersect([
      NetworkInterfaceDeviceIndexSchema,
      Type.Any({
        description: ' The device index of the network interface on the Outpost server. ',
      }),
    ]),
  },
  { ref: 'StartConnectionRequest' },
)

export type StartConnectionRequest = Static<typeof StartConnectionRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags to add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateOutpostInputSchema = Type.Object(
  {
    Name: Type.Optional(OutpostNameSchema),
    Description: Type.Optional(OutpostDescriptionSchema),
    SupportedHardwareType: Type.Optional(
      Type.Intersect([
        SupportedHardwareTypeSchema,
        Type.Any({ description: ' The type of hardware for this Outpost. ' }),
      ]),
    ),
  },
  { ref: 'UpdateOutpostInput' },
)

export type UpdateOutpostInput = Static<typeof UpdateOutpostInputSchema>

export const UpdateSiteAddressInputSchema = Type.Object(
  {
    AddressType: Type.Intersect([
      AddressTypeSchema,
      Type.Any({ description: ' The type of the address. ' }),
    ]),
    Address: Type.Intersect([
      AddressSchema,
      Type.Any({ description: ' The address for the site. ' }),
    ]),
  },
  { ref: 'UpdateSiteAddressInput' },
)

export type UpdateSiteAddressInput = Static<typeof UpdateSiteAddressInputSchema>

export const UpdateSiteInputSchema = Type.Object(
  {
    Name: Type.Optional(SiteNameSchema),
    Description: Type.Optional(SiteDescriptionSchema),
    Notes: Type.Optional(
      Type.Intersect([SiteNotesSchema, Type.Any({ description: 'Notes about a site.' })]),
    ),
  },
  { ref: 'UpdateSiteInput' },
)

export type UpdateSiteInput = Static<typeof UpdateSiteInputSchema>

export const UpdateSiteRackPhysicalPropertiesInputSchema = Type.Object(
  {
    PowerDrawKva: Type.Optional(
      Type.Intersect([
        PowerDrawKvaSchema,
        Type.Any({
          description:
            'The power draw, in kVA, available at the hardware placement position for the rack.',
        }),
      ]),
    ),
    PowerPhase: Type.Optional(
      Type.Intersect([
        PowerPhaseSchema,
        Type.Any({
          description:
            '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
        }),
      ]),
    ),
    PowerConnector: Type.Optional(
      Type.Intersect([
        PowerConnectorSchema,
        Type.Any({
          description:
            '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    PowerFeedDrop: Type.Optional(
      Type.Intersect([
        PowerFeedDropSchema,
        Type.Any({
          description: 'Indicates whether the power feed comes above or below the rack. ',
        }),
      ]),
    ),
    UplinkGbps: Type.Optional(
      Type.Intersect([
        UplinkGbpsSchema,
        Type.Any({
          description:
            'The uplink speed the rack should support for the connection to the Region. ',
        }),
      ]),
    ),
    UplinkCount: Type.Optional(
      Type.Intersect([
        UplinkCountSchema,
        Type.Any({
          description:
            '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
        }),
      ]),
    ),
    FiberOpticCableType: Type.Optional(
      Type.Intersect([
        FiberOpticCableTypeSchema,
        Type.Any({
          description:
            'The type of fiber that you will use to attach the Outpost to your network. ',
        }),
      ]),
    ),
    OpticalStandard: Type.Optional(
      Type.Intersect([
        OpticalStandardSchema,
        Type.Any({
          description:
            '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
        }),
      ]),
    ),
    MaximumSupportedWeightLbs: Type.Optional(
      Type.Intersect([
        MaximumSupportedWeightLbsSchema,
        Type.Any({
          description:
            'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSiteRackPhysicalPropertiesInput' },
)

export type UpdateSiteRackPhysicalPropertiesInput = Static<
  typeof UpdateSiteRackPhysicalPropertiesInputSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
