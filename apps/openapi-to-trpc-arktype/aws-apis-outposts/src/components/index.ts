import { type } from 'arktype'

export const CancelOrderOutputSchema = type({})

export type CancelOrderOutputSchema = typeof CancelOrderOutputSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const OutpostIdOnlySchema = type('string')
  .and(/^op-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type OutpostIdOnlySchema = typeof OutpostIdOnlySchema.infer

export const OrderIdSchema = type('string')
  .and(/oo-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type OrderIdSchema = typeof OrderIdSchema.infer

export const OrderStatusSchema = type(
  "'RECEIVED' | 'PENDING' | 'PROCESSING' | 'INSTALLING' | 'FULFILLED' | 'CANCELLED' | 'PREPARING' | 'IN_PROGRESS' | 'COMPLETED' | 'ERROR'",
)

export type OrderStatusSchema = typeof OrderStatusSchema.infer

export const SkuCodeSchema = type('string')
  .and(/OR-[A-Z0-9]{7}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type SkuCodeSchema = typeof SkuCodeSchema.infer

export const LineItemIdSchema = type('string').and(/ooi-[a-f0-9]{17}/)

export type LineItemIdSchema = typeof LineItemIdSchema.infer

export const LineItemQuantitySchema = type('number.integer >= 1 & number.integer <= 20')

export type LineItemQuantitySchema = typeof LineItemQuantitySchema.infer

export const LineItemStatusSchema = type(
  "'PREPARING' | 'BUILDING' | 'SHIPPED' | 'DELIVERED' | 'INSTALLING' | 'INSTALLED' | 'ERROR' | 'CANCELLED' | 'REPLACED'",
)

export type LineItemStatusSchema = typeof LineItemStatusSchema.infer

export const TrackingIdSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))

export type TrackingIdSchema = typeof TrackingIdSchema.infer

export const ShipmentCarrierSchema = type("'DHL' | 'DBS' | 'FEDEX' | 'UPS'")

export type ShipmentCarrierSchema = typeof ShipmentCarrierSchema.infer

export const ShipmentInformationSchema = type({
  'ShipmentTrackingNumber?': type(TrackingIdSchema).and(
    type('unknown').describe(' The tracking number of the shipment. '),
  ),
  'ShipmentCarrier?': type(ShipmentCarrierSchema).and(
    type('unknown').describe(' The carrier of the shipment. '),
  ),
}).describe(' Information about a line item shipment. ')

export type ShipmentInformationSchema = typeof ShipmentInformationSchema.infer

export const AssetIdSchema = type('string')
  .and(/^(\w+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AssetIdSchema = typeof AssetIdSchema.infer

export const MacAddressSchema = type('string')
  .and(/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/)
  .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))

export type MacAddressSchema = typeof MacAddressSchema.infer

export const MacAddressListSchema = type(MacAddressSchema).array()

export type MacAddressListSchema = typeof MacAddressListSchema.infer

export const LineItemAssetInformationSchema = type({
  'AssetId?': type(AssetIdSchema).and(type('unknown').describe(' The ID of the asset. ')),
  'MacAddressList?': type(MacAddressListSchema).and(
    type('unknown').describe(' The MAC addresses of the asset. '),
  ),
}).describe(' Information about a line item asset. ')

export type LineItemAssetInformationSchema = typeof LineItemAssetInformationSchema.infer

export const LineItemAssetInformationListSchema = type(LineItemAssetInformationSchema).array()

export type LineItemAssetInformationListSchema = typeof LineItemAssetInformationListSchema.infer

export const LineItemSchema = type({
  'CatalogItemId?': type(SkuCodeSchema).and(
    type('unknown').describe(' The ID of the catalog item. '),
  ),
  'LineItemId?': type(LineItemIdSchema).and(type('unknown').describe('The ID of the line item.')),
  'Quantity?': type(LineItemQuantitySchema).and(
    type('unknown').describe('The quantity of the line item.'),
  ),
  'Status?': type(LineItemStatusSchema).and(
    type('unknown').describe('The status of the line item.'),
  ),
  'ShipmentInformation?': type(ShipmentInformationSchema).and(
    type('unknown').describe(' Information about a line item shipment. '),
  ),
  'AssetInformationList?': type(LineItemAssetInformationListSchema).and(
    type('unknown').describe(' Information about assets. '),
  ),
  'PreviousLineItemId?': type(LineItemIdSchema).and(
    type('unknown').describe('The ID of the previous line item.'),
  ),
  'PreviousOrderId?': type(OrderIdSchema).and(
    type('unknown').describe('The ID of the previous order.'),
  ),
}).describe('Information about a line item.')

export type LineItemSchema = typeof LineItemSchema.infer

export const LineItemListDefinitionSchema = type(LineItemSchema).array()

export type LineItemListDefinitionSchema = typeof LineItemListDefinitionSchema.infer

export const PaymentOptionSchema = type("'ALL_UPFRONT' | 'NO_UPFRONT' | 'PARTIAL_UPFRONT'")

export type PaymentOptionSchema = typeof PaymentOptionSchema.infer

export const ISO8601TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ISO8601TimestampSchema = typeof ISO8601TimestampSchema.infer

export const PaymentTermSchema = type("'THREE_YEARS' | 'ONE_YEAR'")

export type PaymentTermSchema = typeof PaymentTermSchema.infer

export const OrderTypeSchema = type("'OUTPOST' | 'REPLACEMENT'")

export type OrderTypeSchema = typeof OrderTypeSchema.infer

export const OrderSchema = type({
  'OutpostId?': type(OutpostIdOnlySchema).and(
    type('unknown').describe(' The ID of the Outpost in the order. '),
  ),
  'OrderId?': type(OrderIdSchema).and(type('unknown').describe('The ID of the order.')),
  'Status?': type(OrderStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. To get more details, see the line item status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following status are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
    ),
  ),
  'LineItems?': type(LineItemListDefinitionSchema).and(
    type('unknown').describe('The line items for the order'),
  ),
  'PaymentOption?': type(PaymentOptionSchema).and(
    type('unknown').describe('The payment option for the order.'),
  ),
  'OrderSubmissionDate?': type(ISO8601TimestampSchema).and(
    type('unknown').describe('The submission date for the order.'),
  ),
  'OrderFulfilledDate?': type(ISO8601TimestampSchema).and(
    type('unknown').describe('The fulfillment date of the order.'),
  ),
  'PaymentTerm?': type(PaymentTermSchema).and(type('unknown').describe('The payment term.')),
  'OrderType?': type(OrderTypeSchema).and(type('unknown').describe('The type of order.')),
}).describe('Information about an order.')

export type OrderSchema = typeof OrderSchema.infer

export const CreateOrderOutputSchema = type({
  'Order?': type(OrderSchema).and(type('unknown').describe('Information about this order.')),
})

export type CreateOrderOutputSchema = typeof CreateOrderOutputSchema.infer

export const LineItemRequestSchema = type({
  'CatalogItemId?': type(SkuCodeSchema).and(
    type('unknown').describe('The ID of the catalog item.'),
  ),
  'Quantity?': type(LineItemQuantitySchema).and(
    type('unknown').describe('The quantity of a line item request.'),
  ),
}).describe('Information about a line item request.')

export type LineItemRequestSchema = typeof LineItemRequestSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const OutpostIdSchema = type('string')
  .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))

export type OutpostIdSchema = typeof OutpostIdSchema.infer

export const OwnerIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .describe('The Amazon Web Services account ID of the Outpost owner.')

export type OwnerIdSchema = typeof OwnerIdSchema.infer

export const OutpostArnSchema = type('string')
  .and(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The Amazon Resource Name (ARN) of the Outpost.')

export type OutpostArnSchema = typeof OutpostArnSchema.infer

export const SiteIdSchema = type('string')
  .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The ID of the site.')

export type SiteIdSchema = typeof SiteIdSchema.infer

export const OutpostNameSchema = type('string')
  .and(/^[\S ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The name of the Outpost.')

export type OutpostNameSchema = typeof OutpostNameSchema.infer

export const OutpostDescriptionSchema = type('string')
  .and(/^[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('The description of the Outpost.')

export type OutpostDescriptionSchema = typeof OutpostDescriptionSchema.infer

export const LifeCycleStatusSchema = type('string')
  .and(/^[ A-Za-z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .describe('The life cycle status.')

export type LifeCycleStatusSchema = typeof LifeCycleStatusSchema.infer

export const AvailabilityZoneSchema = type('string')
  .and(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('The Availability Zone.')

export type AvailabilityZoneSchema = typeof AvailabilityZoneSchema.infer

export const AvailabilityZoneIdSchema = type('string')
  .and(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The ID of the Availability Zone.')

export type AvailabilityZoneIdSchema = typeof AvailabilityZoneIdSchema.infer

export const TagValueSchema = type('string')
  .and(/^[\S \n]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const SiteArnSchema = type('string')
  .and(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/(os-[a-f0-9]{17})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The Amazon Resource Name (ARN) of the site.')

export type SiteArnSchema = typeof SiteArnSchema.infer

export const SupportedHardwareTypeSchema = type("'RACK' | 'SERVER'")

export type SupportedHardwareTypeSchema = typeof SupportedHardwareTypeSchema.infer

export const OutpostSchema = type({
  'OutpostId?': type(OutpostIdSchema).and(type('unknown').describe(' The ID of the Outpost. ')),
  'OwnerId?': OwnerIdSchema,
  'OutpostArn?': OutpostArnSchema,
  'SiteId?': SiteIdSchema,
  'Name?': OutpostNameSchema,
  'Description?': OutpostDescriptionSchema,
  'LifeCycleStatus?': LifeCycleStatusSchema,
  'AvailabilityZone?': AvailabilityZoneSchema,
  'AvailabilityZoneId?': AvailabilityZoneIdSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The Outpost tags.')),
  'SiteArn?': SiteArnSchema,
  'SupportedHardwareType?': type(SupportedHardwareTypeSchema).and(
    type('unknown').describe(' The hardware type. '),
  ),
}).describe('Information about an Outpost.')

export type OutpostSchema = typeof OutpostSchema.infer

export const CreateOutpostOutputSchema = type({ 'Outpost?': OutpostSchema })

export type CreateOutpostOutputSchema = typeof CreateOutpostOutputSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .describe('The ID of the Amazon Web Services account.')

export type AccountIdSchema = typeof AccountIdSchema.infer

export const SiteNameSchema = type('string')
  .and(/^[\S ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('The name of the site.')

export type SiteNameSchema = typeof SiteNameSchema.infer

export const SiteDescriptionSchema = type('string')
  .and(/^[\S ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1001 || ctx.mustBe('at most 1001 characters'))
  .describe('The description of the site.')

export type SiteDescriptionSchema = typeof SiteDescriptionSchema.infer

export const SiteNotesSchema = type('string')
  .and(/^[\S \n]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type SiteNotesSchema = typeof SiteNotesSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))

export type CountryCodeSchema = typeof CountryCodeSchema.infer

export const StateOrRegionSchema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type StateOrRegionSchema = typeof StateOrRegionSchema.infer

export const CitySchema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type CitySchema = typeof CitySchema.infer

export const PowerDrawKvaSchema = type(
  "'POWER_5_KVA' | 'POWER_10_KVA' | 'POWER_15_KVA' | 'POWER_30_KVA'",
)

export type PowerDrawKvaSchema = typeof PowerDrawKvaSchema.infer

export const PowerPhaseSchema = type("'SINGLE_PHASE' | 'THREE_PHASE'")

export type PowerPhaseSchema = typeof PowerPhaseSchema.infer

export const PowerConnectorSchema = type("'L6_30P' | 'IEC309' | 'AH530P7W' | 'AH532P6W'")

export type PowerConnectorSchema = typeof PowerConnectorSchema.infer

export const PowerFeedDropSchema = type("'ABOVE_RACK' | 'BELOW_RACK'")

export type PowerFeedDropSchema = typeof PowerFeedDropSchema.infer

export const UplinkGbpsSchema = type("'UPLINK_1G' | 'UPLINK_10G' | 'UPLINK_40G' | 'UPLINK_100G'")

export type UplinkGbpsSchema = typeof UplinkGbpsSchema.infer

export const UplinkCountSchema = type(
  "'UPLINK_COUNT_1' | 'UPLINK_COUNT_2' | 'UPLINK_COUNT_3' | 'UPLINK_COUNT_4' | 'UPLINK_COUNT_5' | 'UPLINK_COUNT_6' | 'UPLINK_COUNT_7' | 'UPLINK_COUNT_8' | 'UPLINK_COUNT_12' | 'UPLINK_COUNT_16'",
)

export type UplinkCountSchema = typeof UplinkCountSchema.infer

export const FiberOpticCableTypeSchema = type("'SINGLE_MODE' | 'MULTI_MODE'")

export type FiberOpticCableTypeSchema = typeof FiberOpticCableTypeSchema.infer

export const OpticalStandardSchema = type(
  "'OPTIC_10GBASE_SR' | 'OPTIC_10GBASE_IR' | 'OPTIC_10GBASE_LR' | 'OPTIC_40GBASE_SR' | 'OPTIC_40GBASE_ESR' | 'OPTIC_40GBASE_IR4_LR4L' | 'OPTIC_40GBASE_LR4' | 'OPTIC_100GBASE_SR4' | 'OPTIC_100GBASE_CWDM4' | 'OPTIC_100GBASE_LR4' | 'OPTIC_100G_PSM4_MSA' | 'OPTIC_1000BASE_LX' | 'OPTIC_1000BASE_SX'",
)

export type OpticalStandardSchema = typeof OpticalStandardSchema.infer

export const MaximumSupportedWeightLbsSchema = type(
  "'NO_LIMIT' | 'MAX_1400_LBS' | 'MAX_1600_LBS' | 'MAX_1800_LBS' | 'MAX_2000_LBS'",
)

export type MaximumSupportedWeightLbsSchema = typeof MaximumSupportedWeightLbsSchema.infer

export const RackPhysicalPropertiesSchema = type({
  'PowerDrawKva?': type(PowerDrawKvaSchema).and(
    type('unknown').describe(
      'The power draw available at the hardware placement position for the rack. ',
    ),
  ),
  'PowerPhase?': type(PowerPhaseSchema).and(
    type('unknown').describe('The power option that you can provide for hardware.'),
  ),
  'PowerConnector?': type(PowerConnectorSchema).and(
    type('unknown').describe('The power connector for the hardware. '),
  ),
  'PowerFeedDrop?': type(PowerFeedDropSchema).and(
    type('unknown').describe('The position of the power feed.'),
  ),
  'UplinkGbps?': type(UplinkGbpsSchema).and(
    type('unknown').describe(
      'The uplink speed the rack supports for the connection to the Region. ',
    ),
  ),
  'UplinkCount?': type(UplinkCountSchema).and(
    type('unknown').describe('The number of uplinks each Outpost network device.'),
  ),
  'FiberOpticCableType?': type(FiberOpticCableTypeSchema).and(
    type('unknown').describe('The type of fiber used to attach the Outpost to the network. '),
  ),
  'OpticalStandard?': type(OpticalStandardSchema).and(
    type('unknown').describe(
      'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
    ),
  ),
  'MaximumSupportedWeightLbs?': type(MaximumSupportedWeightLbsSchema).and(
    type('unknown').describe(
      'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
    ),
  ),
}).describe(
  ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
)

export type RackPhysicalPropertiesSchema = typeof RackPhysicalPropertiesSchema.infer

export const SiteSchema = type({
  'SiteId?': SiteIdSchema,
  'AccountId?': AccountIdSchema,
  'Name?': SiteNameSchema,
  'Description?': SiteDescriptionSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The site tags.')),
  'SiteArn?': SiteArnSchema,
  'Notes?': type(SiteNotesSchema).and(type('unknown').describe(' Notes about a site. ')),
  'OperatingAddressCountryCode?': type(CountryCodeSchema).and(
    type('unknown').describe(
      ' The ISO-3166 two-letter country code where the hardware is installed and powered on. ',
    ),
  ),
  'OperatingAddressStateOrRegion?': type(StateOrRegionSchema).and(
    type('unknown').describe(' State or region where the hardware is installed and powered on. '),
  ),
  'OperatingAddressCity?': type(CitySchema).and(
    type('unknown').describe(' City where the hardware is installed and powered on. '),
  ),
  'RackPhysicalProperties?': type(RackPhysicalPropertiesSchema).and(
    type('unknown').describe(
      ' Information about the physical and logistical details for a rack at the site. ',
    ),
  ),
}).describe('Information about a site.')

export type SiteSchema = typeof SiteSchema.infer

export const CreateSiteOutputSchema = type({ 'Site?': SiteSchema })

export type CreateSiteOutputSchema = typeof CreateSiteOutputSchema.infer

export const ContactNameSchema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ContactNameSchema = typeof ContactNameSchema.infer

export const ContactPhoneNumberSchema = type('string')
  .and(/^[\S ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type ContactPhoneNumberSchema = typeof ContactPhoneNumberSchema.infer

export const AddressLine1Schema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))

export type AddressLine1Schema = typeof AddressLine1Schema.infer

export const AddressLine2Schema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type AddressLine2Schema = typeof AddressLine2Schema.infer

export const AddressLine3Schema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type AddressLine3Schema = typeof AddressLine3Schema.infer

export const DistrictOrCountySchema = type('string')
  .and(/^\S[\S ]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type DistrictOrCountySchema = typeof DistrictOrCountySchema.infer

export const PostalCodeSchema = type('string')
  .and(/^[a-zA-Z0-9 -]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type PostalCodeSchema = typeof PostalCodeSchema.infer

export const MunicipalitySchema = type('string')
  .and(/^\S[\S ]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))

export type MunicipalitySchema = typeof MunicipalitySchema.infer

export const DeleteOutpostOutputSchema = type({})

export type DeleteOutpostOutputSchema = typeof DeleteOutpostOutputSchema.infer

export const DeleteSiteOutputSchema = type({})

export type DeleteSiteOutputSchema = typeof DeleteSiteOutputSchema.infer

export const CatalogItemStatusSchema = type("'AVAILABLE' | 'DISCONTINUED'")

export type CatalogItemStatusSchema = typeof CatalogItemStatusSchema.infer

export const FamilySchema = type('string')
  .and(/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type FamilySchema = typeof FamilySchema.infer

export const MaxSizeSchema = type('string')

export type MaxSizeSchema = typeof MaxSizeSchema.infer

export const QuantitySchema = type('string')

export type QuantitySchema = typeof QuantitySchema.infer

export const EC2CapacitySchema = type({
  'Family?': type(FamilySchema).and(type('unknown').describe(' The family of the EC2 capacity. ')),
  'MaxSize?': type(MaxSizeSchema).and(
    type('unknown').describe(' The maximum size of the EC2 capacity. '),
  ),
  'Quantity?': type(QuantitySchema).and(
    type('unknown').describe(' The quantity of the EC2 capacity. '),
  ),
}).describe(' Information about EC2 capacity. ')

export type EC2CapacitySchema = typeof EC2CapacitySchema.infer

export const EC2CapacityListDefinitionSchema = type(EC2CapacitySchema).array()

export type EC2CapacityListDefinitionSchema = typeof EC2CapacityListDefinitionSchema.infer

export const CatalogItemPowerKvaSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type CatalogItemPowerKvaSchema = typeof CatalogItemPowerKvaSchema.infer

export const CatalogItemWeightLbsSchema = type('number.integer')

export type CatalogItemWeightLbsSchema = typeof CatalogItemWeightLbsSchema.infer

export const SupportedUplinkGbpsSchema = type('number.integer')

export type SupportedUplinkGbpsSchema = typeof SupportedUplinkGbpsSchema.infer

export const SupportedUplinkGbpsListDefinitionSchema = type(SupportedUplinkGbpsSchema).array()

export type SupportedUplinkGbpsListDefinitionSchema =
  typeof SupportedUplinkGbpsListDefinitionSchema.infer

export const SupportedStorageEnumSchema = type("'EBS' | 'S3'")

export type SupportedStorageEnumSchema = typeof SupportedStorageEnumSchema.infer

export const SupportedStorageListSchema = type(SupportedStorageEnumSchema).array()

export type SupportedStorageListSchema = typeof SupportedStorageListSchema.infer

export const CatalogItemSchema = type({
  'CatalogItemId?': type(SkuCodeSchema).and(
    type('unknown').describe(' The ID of the catalog item. '),
  ),
  'ItemStatus?': type(CatalogItemStatusSchema).and(
    type('unknown').describe(' The status of a catalog item. '),
  ),
  'EC2Capacities?': type(EC2CapacityListDefinitionSchema).and(
    type('unknown').describe(' Information about the EC2 capacity of an item. '),
  ),
  'PowerKva?': type(CatalogItemPowerKvaSchema).and(
    type('unknown').describe(' Information about the power draw of an item. '),
  ),
  'WeightLbs?': type(CatalogItemWeightLbsSchema).and(
    type('unknown').describe(' The weight of the item in pounds. '),
  ),
  'SupportedUplinkGbps?': type(SupportedUplinkGbpsListDefinitionSchema).and(
    type('unknown').describe(
      ' The uplink speed this catalog item requires for the connection to the Region. ',
    ),
  ),
  'SupportedStorage?': type(SupportedStorageListSchema).and(
    type('unknown').describe(' The supported storage options for the catalog item. '),
  ),
}).describe(' Information about a catalog item. ')

export type CatalogItemSchema = typeof CatalogItemSchema.infer

export const GetCatalogItemOutputSchema = type({
  'CatalogItem?': type(CatalogItemSchema).and(
    type('unknown').describe('Information about this catalog item.'),
  ),
})

export type GetCatalogItemOutputSchema = typeof GetCatalogItemOutputSchema.infer

export const ConnectionIdSchema = type('string')
  .and(/^[a-zA-Z0-9+\/=]{1,1024}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConnectionIdSchema = typeof ConnectionIdSchema.infer

export const WireGuardPublicKeySchema = type('string')
  .and(/^[a-zA-Z0-9\/+]{43}=$/)
  .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))

export type WireGuardPublicKeySchema = typeof WireGuardPublicKeySchema.infer

export const ServerEndpointSchema = type('string')
  .and(/^([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]{1,5}$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type ServerEndpointSchema = typeof ServerEndpointSchema.infer

export const CIDRSchema = type('string')
  .and(/^([0-9]{1,3}\.){3}[0-9]{1,3}\/[0-9]{1,2}$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))

export type CIDRSchema = typeof CIDRSchema.infer

export const CIDRListSchema = type(CIDRSchema).array()

export type CIDRListSchema = typeof CIDRListSchema.infer

export const ConnectionDetailsSchema = type({
  'ClientPublicKey?': type(WireGuardPublicKeySchema).and(
    type('unknown').describe(' The public key of the client. '),
  ),
  'ServerPublicKey?': type(WireGuardPublicKeySchema).and(
    type('unknown').describe(' The public key of the server. '),
  ),
  'ServerEndpoint?': type(ServerEndpointSchema).and(
    type('unknown').describe(' The endpoint for the server. '),
  ),
  'ClientTunnelAddress?': type(CIDRSchema).and(
    type('unknown').describe(' The client tunnel address. '),
  ),
  'ServerTunnelAddress?': type(CIDRSchema).and(
    type('unknown').describe(' The server tunnel address. '),
  ),
  'AllowedIps?': type(CIDRListSchema).and(type('unknown').describe(' The allowed IP addresses. ')),
}).describe(' Information about a connection. ')

export type ConnectionDetailsSchema = typeof ConnectionDetailsSchema.infer

export const GetConnectionResponseSchema = type({
  'ConnectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe(' The ID of the connection. '),
  ),
  'ConnectionDetails?': type(ConnectionDetailsSchema).and(
    type('unknown').describe(' Information about the connection. '),
  ),
})

export type GetConnectionResponseSchema = typeof GetConnectionResponseSchema.infer

export const GetOrderOutputSchema = type({ 'Order?': OrderSchema })

export type GetOrderOutputSchema = typeof GetOrderOutputSchema.infer

export const GetOutpostOutputSchema = type({ 'Outpost?': OutpostSchema })

export type GetOutpostOutputSchema = typeof GetOutpostOutputSchema.infer

export const InstanceTypeSchema = type('string').describe('The instance type.')

export type InstanceTypeSchema = typeof InstanceTypeSchema.infer

export const InstanceTypeItemSchema = type({ 'InstanceType?': InstanceTypeSchema }).describe(
  'Information about an instance type.',
)

export type InstanceTypeItemSchema = typeof InstanceTypeItemSchema.infer

export const InstanceTypeListDefinitionSchema = type(InstanceTypeItemSchema)
  .array()
  .describe('Information about the instance types.')

export type InstanceTypeListDefinitionSchema = typeof InstanceTypeListDefinitionSchema.infer

export const TokenSchema = type('string')
  .and(/^(\d+)##(\S+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The pagination token.')

export type TokenSchema = typeof TokenSchema.infer

export const GetOutpostInstanceTypesOutputSchema = type({
  'InstanceTypes?': InstanceTypeListDefinitionSchema,
  'NextToken?': TokenSchema,
  'OutpostId?': type(OutpostIdSchema).and(type('unknown').describe(' The ID of the Outpost. ')),
  'OutpostArn?': OutpostArnSchema,
})

export type GetOutpostInstanceTypesOutputSchema = typeof GetOutpostInstanceTypesOutputSchema.infer

export const GetSiteOutputSchema = type({ 'Site?': SiteSchema })

export type GetSiteOutputSchema = typeof GetSiteOutputSchema.infer

export const AddressTypeSchema = type("'SHIPPING_ADDRESS' | 'OPERATING_ADDRESS'")

export type AddressTypeSchema = typeof AddressTypeSchema.infer

export const AddressSchema = type({
  'ContactName?': type(ContactNameSchema).and(type('unknown').describe('The name of the contact.')),
  'ContactPhoneNumber?': type(ContactPhoneNumberSchema).and(
    type('unknown').describe('The phone number of the contact.'),
  ),
  AddressLine1: type(AddressLine1Schema).and(
    type('unknown').describe('The first line of the address.'),
  ),
  'AddressLine2?': type(AddressLine2Schema).and(
    type('unknown').describe('The second line of the address.'),
  ),
  'AddressLine3?': type(AddressLine3Schema).and(
    type('unknown').describe('The third line of the address.'),
  ),
  City: type(CitySchema).and(type('unknown').describe('The city for the address.')),
  StateOrRegion: type(StateOrRegionSchema).and(
    type('unknown').describe('The state for the address.'),
  ),
  'DistrictOrCounty?': type(DistrictOrCountySchema).and(
    type('unknown').describe('The district or county for the address.'),
  ),
  PostalCode: type(PostalCodeSchema).and(
    type('unknown').describe('The postal code for the address.'),
  ),
  CountryCode: type(CountryCodeSchema).and(
    type('unknown').describe('The ISO-3166 two-letter country code for the address.'),
  ),
  'Municipality?': type(MunicipalitySchema).and(
    type('unknown').describe('The municipality for the address.'),
  ),
}).describe(' Information about an address. ')

export type AddressSchema = typeof AddressSchema.infer

export const GetSiteAddressOutputSchema = type({
  'SiteId?': SiteIdSchema,
  'AddressType?': type(AddressTypeSchema).and(
    type('unknown').describe('The type of the address you receive. '),
  ),
  'Address?': type(AddressSchema).and(type('unknown').describe(' Information about the address. ')),
})

export type GetSiteAddressOutputSchema = typeof GetSiteAddressOutputSchema.infer

export const RackIdSchema = type('string')
  .and(/^[\S \n]+$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type RackIdSchema = typeof RackIdSchema.infer

export const AssetTypeSchema = type("'COMPUTE'")

export type AssetTypeSchema = typeof AssetTypeSchema.infer

export const HostIdSchema = type('string')
  .and(/^[A-Za-z0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type HostIdSchema = typeof HostIdSchema.infer

export const ComputeAssetStateSchema = type("'ACTIVE' | 'ISOLATED' | 'RETIRING'")

export type ComputeAssetStateSchema = typeof ComputeAssetStateSchema.infer

export const ComputeAttributesSchema = type({
  'HostId?': type(HostIdSchema).and(
    type('unknown').describe(' The host ID of the Dedicated Host on the asset. '),
  ),
  'State?': type(ComputeAssetStateSchema).and(
    type('unknown').describe(
      "<p>The state.</p> <ul> <li> <p>ACTIVE - The asset is available and can provide capacity for new compute resources.</p> </li> <li> <p>ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute resources. Existing compute resources on the asset are not affected.</p> </li> <li> <p>RETIRING - The underlying hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web Services sends notifications for resources that must be stopped before the asset can be replaced.</p> </li> </ul>",
    ),
  ),
}).describe(' Information about compute hardware assets. ')

export type ComputeAttributesSchema = typeof ComputeAttributesSchema.infer

export const RackElevationSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(99)

export type RackElevationSchema = typeof RackElevationSchema.infer

export const AssetLocationSchema = type({
  'RackElevation?': type(RackElevationSchema).and(
    type('unknown').describe(' The position of an asset in a rack measured in rack units. '),
  ),
}).describe(' Information about the position of the asset in a rack. ')

export type AssetLocationSchema = typeof AssetLocationSchema.infer

export const AssetInfoSchema = type({
  'AssetId?': type(AssetIdSchema).and(type('unknown').describe(' The ID of the asset. ')),
  'RackId?': type(RackIdSchema).and(type('unknown').describe(' The rack ID of the asset. ')),
  'AssetType?': type(AssetTypeSchema).and(type('unknown').describe(' The type of the asset. ')),
  'ComputeAttributes?': type(ComputeAttributesSchema).and(
    type('unknown').describe(' Information about compute hardware assets. '),
  ),
  'AssetLocation?': type(AssetLocationSchema).and(
    type('unknown').describe(' The position of an asset in a rack. '),
  ),
}).describe(' Information about hardware assets. ')

export type AssetInfoSchema = typeof AssetInfoSchema.infer

export const AssetListDefinitionSchema = type(AssetInfoSchema).array()

export type AssetListDefinitionSchema = typeof AssetListDefinitionSchema.infer

export const ListAssetsOutputSchema = type({
  'Assets?': type(AssetListDefinitionSchema).and(
    type('unknown').describe('Information about the hardware assets.'),
  ),
  'NextToken?': TokenSchema,
})

export type ListAssetsOutputSchema = typeof ListAssetsOutputSchema.infer

export const AssetStateSchema = type("'ACTIVE' | 'RETIRING'")

export type AssetStateSchema = typeof AssetStateSchema.infer

export const CatalogItemListDefinitionSchema = type(CatalogItemSchema).array()

export type CatalogItemListDefinitionSchema = typeof CatalogItemListDefinitionSchema.infer

export const ListCatalogItemsOutputSchema = type({
  'CatalogItems?': type(CatalogItemListDefinitionSchema).and(
    type('unknown').describe('Information about the catalog items.'),
  ),
  'NextToken?': TokenSchema,
})

export type ListCatalogItemsOutputSchema = typeof ListCatalogItemsOutputSchema.infer

export const CatalogItemClassSchema = type("'RACK' | 'SERVER'")

export type CatalogItemClassSchema = typeof CatalogItemClassSchema.infer

export const LineItemStatusCountsSchema = type({ '[string]': LineItemQuantitySchema })

export type LineItemStatusCountsSchema = typeof LineItemStatusCountsSchema.infer

export const OrderSummarySchema = type({
  'OutpostId?': type(OutpostIdOnlySchema).and(type('unknown').describe(' The ID of the Outpost. ')),
  'OrderId?': type(OrderIdSchema).and(type('unknown').describe(' The ID of the order. ')),
  'OrderType?': type(OrderTypeSchema).and(type('unknown').describe('The type of order.')),
  'Status?': type(OrderStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and is being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. For more information, see the <code>LineItem</code> status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following statuses are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
    ),
  ),
  'LineItemCountsByStatus?': type(LineItemStatusCountsSchema).and(
    type('unknown').describe(' The status of all line items in the order. '),
  ),
  'OrderSubmissionDate?': type(ISO8601TimestampSchema).and(
    type('unknown').describe(' The submission date for the order. '),
  ),
  'OrderFulfilledDate?': type(ISO8601TimestampSchema).and(
    type('unknown').describe(' The fulfilment date for the order. '),
  ),
}).describe(' A summary of line items in your order. ')

export type OrderSummarySchema = typeof OrderSummarySchema.infer

export const OrderSummaryListDefinitionSchema = type(OrderSummarySchema).array()

export type OrderSummaryListDefinitionSchema = typeof OrderSummaryListDefinitionSchema.infer

export const ListOrdersOutputSchema = type({
  'Orders?': type(OrderSummaryListDefinitionSchema).and(
    type('unknown').describe(' Information about the orders. '),
  ),
  'NextToken?': TokenSchema,
})

export type ListOrdersOutputSchema = typeof ListOrdersOutputSchema.infer

export const OutpostListDefinitionSchema = type(OutpostSchema)
  .array()
  .describe('Information about the Outposts.')

export type OutpostListDefinitionSchema = typeof OutpostListDefinitionSchema.infer

export const ListOutpostsOutputSchema = type({
  'Outposts?': OutpostListDefinitionSchema,
  'NextToken?': TokenSchema,
})

export type ListOutpostsOutputSchema = typeof ListOutpostsOutputSchema.infer

export const SiteListDefinitionSchema = type(SiteSchema)
  .array()
  .describe('Information about the sites.')

export type SiteListDefinitionSchema = typeof SiteListDefinitionSchema.infer

export const ListSitesOutputSchema = type({
  'Sites?': SiteListDefinitionSchema,
  'NextToken?': TokenSchema,
})

export type ListSitesOutputSchema = typeof ListSitesOutputSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The resource tags.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const UnderlayIpAddressSchema = type('string')
  .and(/^([0-9]{1,3}\.){3}[0-9]{1,3}$/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type UnderlayIpAddressSchema = typeof UnderlayIpAddressSchema.infer

export const StartConnectionResponseSchema = type({
  'ConnectionId?': type(ConnectionIdSchema).and(
    type('unknown').describe(' The ID of the connection. '),
  ),
  'UnderlayIpAddress?': type(UnderlayIpAddressSchema).and(
    type('unknown').describe(' The underlay IP address. '),
  ),
})

export type StartConnectionResponseSchema = typeof StartConnectionResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateOutpostOutputSchema = type({ 'Outpost?': OutpostSchema })

export type UpdateOutpostOutputSchema = typeof UpdateOutpostOutputSchema.infer

export const UpdateSiteOutputSchema = type({ 'Site?': SiteSchema })

export type UpdateSiteOutputSchema = typeof UpdateSiteOutputSchema.infer

export const UpdateSiteAddressOutputSchema = type({
  'AddressType?': type(AddressTypeSchema).and(
    type('unknown').describe(' The type of the address. '),
  ),
  'Address?': type(AddressSchema).and(type('unknown').describe(' Information about an address. ')),
})

export type UpdateSiteAddressOutputSchema = typeof UpdateSiteAddressOutputSchema.infer

export const UpdateSiteRackPhysicalPropertiesOutputSchema = type({ 'Site?': SiteSchema })

export type UpdateSiteRackPhysicalPropertiesOutputSchema =
  typeof UpdateSiteRackPhysicalPropertiesOutputSchema.infer

export const ArnSchema = type('string')
  .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const AvailabilityZoneIdListSchema = type(type(AvailabilityZoneIdSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type AvailabilityZoneIdListSchema = typeof AvailabilityZoneIdListSchema.infer

export const AvailabilityZoneListSchema = type(type(AvailabilityZoneSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type AvailabilityZoneListSchema = typeof AvailabilityZoneListSchema.infer

export const CancelOrderInputSchema = type({})

export type CancelOrderInputSchema = typeof CancelOrderInputSchema.infer

export const CatalogItemClassListSchema = type(CatalogItemClassSchema).array()

export type CatalogItemClassListSchema = typeof CatalogItemClassListSchema.infer

export const CityListSchema = type(CitySchema).array()

export type CityListSchema = typeof CityListSchema.infer

export const CountryCodeListSchema = type(CountryCodeSchema).array()

export type CountryCodeListSchema = typeof CountryCodeListSchema.infer

export const OutpostIdentifierSchema = type('string')
  .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))

export type OutpostIdentifierSchema = typeof OutpostIdentifierSchema.infer

export const LineItemRequestListDefinitionSchema = type(type(LineItemRequestSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type LineItemRequestListDefinitionSchema = typeof LineItemRequestListDefinitionSchema.infer

export const CreateOrderInputSchema = type({
  OutpostIdentifier: type(OutpostIdentifierSchema).and(
    type('unknown').describe(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
  ),
  LineItems: type(LineItemRequestListDefinitionSchema).and(
    type('unknown').describe('The line items that make up the order.'),
  ),
  PaymentOption: type(PaymentOptionSchema).and(type('unknown').describe('The payment option.')),
  'PaymentTerm?': type(PaymentTermSchema).and(type('unknown').describe('The payment terms.')),
})

export type CreateOrderInputSchema = typeof CreateOrderInputSchema.infer

export const CreateOutpostInputSchema = type({
  Name: OutpostNameSchema,
  'Description?': OutpostDescriptionSchema,
  SiteId: type(SiteIdSchema).and(
    type('unknown').describe(' The ID or the Amazon Resource Name (ARN) of the site. '),
  ),
  'AvailabilityZone?': AvailabilityZoneSchema,
  'AvailabilityZoneId?': AvailabilityZoneIdSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags to apply to the Outpost.')),
  'SupportedHardwareType?': type(SupportedHardwareTypeSchema).and(
    type('unknown').describe(' The type of hardware for this Outpost. '),
  ),
})

export type CreateOutpostInputSchema = typeof CreateOutpostInputSchema.infer

export const CreateSiteInputSchema = type({
  Name: SiteNameSchema,
  'Description?': SiteDescriptionSchema,
  'Notes?': type(SiteNotesSchema).and(
    type('unknown').describe(
      'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
    ),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe(' The tags to apply to a site. ')),
  'OperatingAddress?': type(AddressSchema).and(
    type('unknown').describe(
      ' The location to install and power on the hardware. This address might be different from the shipping address. ',
    ),
  ),
  'ShippingAddress?': type(AddressSchema).and(
    type('unknown').describe(
      ' The location to ship the hardware. This address might be different from the operating address. ',
    ),
  ),
  'RackPhysicalProperties?': type(RackPhysicalPropertiesSchema).and(
    type('unknown').describe(
      ' Information about the physical and logistical details for the rack at this site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
    ),
  ),
})

export type CreateSiteInputSchema = typeof CreateSiteInputSchema.infer

export const DeleteOutpostInputSchema = type({})

export type DeleteOutpostInputSchema = typeof DeleteOutpostInputSchema.infer

export const DeleteSiteInputSchema = type({})

export type DeleteSiteInputSchema = typeof DeleteSiteInputSchema.infer

export const DeviceSerialNumberSchema = type('string')
  .and(/^(\w+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DeviceSerialNumberSchema = typeof DeviceSerialNumberSchema.infer

export const EC2FamilyListSchema = type(FamilySchema).array()

export type EC2FamilyListSchema = typeof EC2FamilyListSchema.infer

export const GetCatalogItemInputSchema = type({})

export type GetCatalogItemInputSchema = typeof GetCatalogItemInputSchema.infer

export const GetConnectionRequestSchema = type({})

export type GetConnectionRequestSchema = typeof GetConnectionRequestSchema.infer

export const GetOrderInputSchema = type({})

export type GetOrderInputSchema = typeof GetOrderInputSchema.infer

export const GetOutpostInputSchema = type({})

export type GetOutpostInputSchema = typeof GetOutpostInputSchema.infer

export const MaxResults1000Schema = type('number.integer >= 1 & number.integer <= 1000').describe(
  'The maximum page size.',
)

export type MaxResults1000Schema = typeof MaxResults1000Schema.infer

export const GetOutpostInstanceTypesInputSchema = type({})

export type GetOutpostInstanceTypesInputSchema = typeof GetOutpostInstanceTypesInputSchema.infer

export const GetSiteAddressInputSchema = type({})

export type GetSiteAddressInputSchema = typeof GetSiteAddressInputSchema.infer

export const GetSiteInputSchema = type({})

export type GetSiteInputSchema = typeof GetSiteInputSchema.infer

export const HostIdListSchema = type(HostIdSchema).array()

export type HostIdListSchema = typeof HostIdListSchema.infer

export const LifeCycleStatusListSchema = type(type(LifeCycleStatusSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type LifeCycleStatusListSchema = typeof LifeCycleStatusListSchema.infer

export const StatusListSchema = type(type(AssetStateSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type StatusListSchema = typeof StatusListSchema.infer

export const ListAssetsInputSchema = type({})

export type ListAssetsInputSchema = typeof ListAssetsInputSchema.infer

export const ListCatalogItemsInputSchema = type({})

export type ListCatalogItemsInputSchema = typeof ListCatalogItemsInputSchema.infer

export const ListOrdersInputSchema = type({})

export type ListOrdersInputSchema = typeof ListOrdersInputSchema.infer

export const ListOutpostsInputSchema = type({})

export type ListOutpostsInputSchema = typeof ListOutpostsInputSchema.infer

export const StateOrRegionListSchema = type(StateOrRegionSchema).array()

export type StateOrRegionListSchema = typeof StateOrRegionListSchema.infer

export const ListSitesInputSchema = type({})

export type ListSitesInputSchema = typeof ListSitesInputSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const NetworkInterfaceDeviceIndexSchema = type('number.integer >= 0 & number.integer <= 1')

export type NetworkInterfaceDeviceIndexSchema = typeof NetworkInterfaceDeviceIndexSchema.infer

export const StartConnectionRequestSchema = type({
  DeviceSerialNumber: type(DeviceSerialNumberSchema).and(
    type('unknown').describe(' The serial number of the dongle. '),
  ),
  AssetId: type(AssetIdSchema).and(type('unknown').describe(' The ID of the Outpost server. ')),
  ClientPublicKey: type(WireGuardPublicKeySchema).and(
    type('unknown').describe(' The public key of the client. '),
  ),
  NetworkInterfaceDeviceIndex: type(NetworkInterfaceDeviceIndexSchema).and(
    type('unknown').describe(' The device index of the network interface on the Outpost server. '),
  ),
})

export type StartConnectionRequestSchema = typeof StartConnectionRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('The tags to add to the resource.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateOutpostInputSchema = type({
  'Name?': OutpostNameSchema,
  'Description?': OutpostDescriptionSchema,
  'SupportedHardwareType?': type(SupportedHardwareTypeSchema).and(
    type('unknown').describe(' The type of hardware for this Outpost. '),
  ),
})

export type UpdateOutpostInputSchema = typeof UpdateOutpostInputSchema.infer

export const UpdateSiteAddressInputSchema = type({
  AddressType: type(AddressTypeSchema).and(type('unknown').describe(' The type of the address. ')),
  Address: type(AddressSchema).and(type('unknown').describe(' The address for the site. ')),
})

export type UpdateSiteAddressInputSchema = typeof UpdateSiteAddressInputSchema.infer

export const UpdateSiteInputSchema = type({
  'Name?': SiteNameSchema,
  'Description?': SiteDescriptionSchema,
  'Notes?': type(SiteNotesSchema).and(type('unknown').describe('Notes about a site.')),
})

export type UpdateSiteInputSchema = typeof UpdateSiteInputSchema.infer

export const UpdateSiteRackPhysicalPropertiesInputSchema = type({
  'PowerDrawKva?': type(PowerDrawKvaSchema).and(
    type('unknown').describe(
      'The power draw, in kVA, available at the hardware placement position for the rack.',
    ),
  ),
  'PowerPhase?': type(PowerPhaseSchema).and(
    type('unknown').describe(
      '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
    ),
  ),
  'PowerConnector?': type(PowerConnectorSchema).and(
    type('unknown').describe(
      '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
    ),
  ),
  'PowerFeedDrop?': type(PowerFeedDropSchema).and(
    type('unknown').describe('Indicates whether the power feed comes above or below the rack. '),
  ),
  'UplinkGbps?': type(UplinkGbpsSchema).and(
    type('unknown').describe(
      'The uplink speed the rack should support for the connection to the Region. ',
    ),
  ),
  'UplinkCount?': type(UplinkCountSchema).and(
    type('unknown').describe(
      '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
    ),
  ),
  'FiberOpticCableType?': type(FiberOpticCableTypeSchema).and(
    type('unknown').describe(
      'The type of fiber that you will use to attach the Outpost to your network. ',
    ),
  ),
  'OpticalStandard?': type(OpticalStandardSchema).and(
    type('unknown').describe(
      '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
    ),
  ),
  'MaximumSupportedWeightLbs?': type(MaximumSupportedWeightLbsSchema).and(
    type('unknown').describe(
      'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
    ),
  ),
})

export type UpdateSiteRackPhysicalPropertiesInputSchema =
  typeof UpdateSiteRackPhysicalPropertiesInputSchema.infer
