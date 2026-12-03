import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelOrderOutputSchema = z.object({})

export type CancelOrderOutput = z.infer<typeof CancelOrderOutputSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const OutpostIdOnlySchema = z
  .string()
  .regex(/^op-[a-f0-9]{17}$/)
  .min(1)
  .max(20)

export type OutpostIdOnly = z.infer<typeof OutpostIdOnlySchema>

export const OrderIdSchema = z
  .string()
  .regex(/oo-[a-f0-9]{17}$/)
  .min(1)
  .max(20)

export type OrderId = z.infer<typeof OrderIdSchema>

export const OrderStatusSchema = z.enum([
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
])

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const SkuCodeSchema = z
  .string()
  .regex(/OR-[A-Z0-9]{7}/)
  .min(1)
  .max(10)

export type SkuCode = z.infer<typeof SkuCodeSchema>

export const LineItemIdSchema = z.string().regex(/ooi-[a-f0-9]{17}/)

export type LineItemId = z.infer<typeof LineItemIdSchema>

export const LineItemQuantitySchema = z.int().min(1).max(20)

export type LineItemQuantity = z.infer<typeof LineItemQuantitySchema>

export const LineItemStatusSchema = z.enum([
  'PREPARING',
  'BUILDING',
  'SHIPPED',
  'DELIVERED',
  'INSTALLING',
  'INSTALLED',
  'ERROR',
  'CANCELLED',
  'REPLACED',
])

export type LineItemStatus = z.infer<typeof LineItemStatusSchema>

export const TrackingIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(6)
  .max(42)

export type TrackingId = z.infer<typeof TrackingIdSchema>

export const ShipmentCarrierSchema = z.enum(['DHL', 'DBS', 'FEDEX', 'UPS'])

export type ShipmentCarrier = z.infer<typeof ShipmentCarrierSchema>

export const ShipmentInformationSchema = z
  .object({
    ShipmentTrackingNumber: z
      .intersection(
        TrackingIdSchema,
        z.any().meta({ description: ' The tracking number of the shipment. ' }),
      )
      .exactOptional(),
    ShipmentCarrier: z
      .intersection(
        ShipmentCarrierSchema,
        z.any().meta({ description: ' The carrier of the shipment. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about a line item shipment. ' })

export type ShipmentInformation = z.infer<typeof ShipmentInformationSchema>

export const AssetIdSchema = z
  .string()
  .regex(/^(\w+)$/)
  .min(1)
  .max(100)

export type AssetId = z.infer<typeof AssetIdSchema>

export const MacAddressSchema = z
  .string()
  .regex(/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/)
  .length(17)

export type MacAddress = z.infer<typeof MacAddressSchema>

export const MacAddressListSchema = z.array(MacAddressSchema)

export type MacAddressList = z.infer<typeof MacAddressListSchema>

export const LineItemAssetInformationSchema = z
  .object({
    AssetId: z
      .intersection(AssetIdSchema, z.any().meta({ description: ' The ID of the asset. ' }))
      .exactOptional(),
    MacAddressList: z
      .intersection(
        MacAddressListSchema,
        z.any().meta({ description: ' The MAC addresses of the asset. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about a line item asset. ' })

export type LineItemAssetInformation = z.infer<typeof LineItemAssetInformationSchema>

export const LineItemAssetInformationListSchema = z.array(LineItemAssetInformationSchema)

export type LineItemAssetInformationList = z.infer<typeof LineItemAssetInformationListSchema>

export const LineItemSchema = z
  .object({
    CatalogItemId: z
      .intersection(SkuCodeSchema, z.any().meta({ description: ' The ID of the catalog item. ' }))
      .exactOptional(),
    LineItemId: z
      .intersection(LineItemIdSchema, z.any().meta({ description: 'The ID of the line item.' }))
      .exactOptional(),
    Quantity: z
      .intersection(
        LineItemQuantitySchema,
        z.any().meta({ description: 'The quantity of the line item.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        LineItemStatusSchema,
        z.any().meta({ description: 'The status of the line item.' }),
      )
      .exactOptional(),
    ShipmentInformation: z
      .intersection(
        ShipmentInformationSchema,
        z.any().meta({ description: ' Information about a line item shipment. ' }),
      )
      .exactOptional(),
    AssetInformationList: z
      .intersection(
        LineItemAssetInformationListSchema,
        z.any().meta({ description: ' Information about assets. ' }),
      )
      .exactOptional(),
    PreviousLineItemId: z
      .intersection(
        LineItemIdSchema,
        z.any().meta({ description: 'The ID of the previous line item.' }),
      )
      .exactOptional(),
    PreviousOrderId: z
      .intersection(OrderIdSchema, z.any().meta({ description: 'The ID of the previous order.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a line item.' })

export type LineItem = z.infer<typeof LineItemSchema>

export const LineItemListDefinitionSchema = z.array(LineItemSchema)

export type LineItemListDefinition = z.infer<typeof LineItemListDefinitionSchema>

export const PaymentOptionSchema = z.enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])

export type PaymentOption = z.infer<typeof PaymentOptionSchema>

export const ISO8601TimestampSchema = z.iso.datetime({ offset: true })

export type ISO8601Timestamp = z.infer<typeof ISO8601TimestampSchema>

export const PaymentTermSchema = z.enum(['THREE_YEARS', 'ONE_YEAR'])

export type PaymentTerm = z.infer<typeof PaymentTermSchema>

export const OrderTypeSchema = z.enum(['OUTPOST', 'REPLACEMENT'])

export type OrderType = z.infer<typeof OrderTypeSchema>

export const OrderSchema = z
  .object({
    OutpostId: z
      .intersection(
        OutpostIdOnlySchema,
        z.any().meta({ description: ' The ID of the Outpost in the order. ' }),
      )
      .exactOptional(),
    OrderId: z
      .intersection(OrderIdSchema, z.any().meta({ description: 'The ID of the order.' }))
      .exactOptional(),
    Status: z
      .intersection(
        OrderStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. To get more details, see the line item status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following status are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    LineItems: z
      .intersection(
        LineItemListDefinitionSchema,
        z.any().meta({ description: 'The line items for the order' }),
      )
      .exactOptional(),
    PaymentOption: z
      .intersection(
        PaymentOptionSchema,
        z.any().meta({ description: 'The payment option for the order.' }),
      )
      .exactOptional(),
    OrderSubmissionDate: z
      .intersection(
        ISO8601TimestampSchema,
        z.any().meta({ description: 'The submission date for the order.' }),
      )
      .exactOptional(),
    OrderFulfilledDate: z
      .intersection(
        ISO8601TimestampSchema,
        z.any().meta({ description: 'The fulfillment date of the order.' }),
      )
      .exactOptional(),
    PaymentTerm: z
      .intersection(PaymentTermSchema, z.any().meta({ description: 'The payment term.' }))
      .exactOptional(),
    OrderType: z
      .intersection(OrderTypeSchema, z.any().meta({ description: 'The type of order.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about an order.' })

export type Order = z.infer<typeof OrderSchema>

export const CreateOrderOutputSchema = z.object({
  Order: z
    .intersection(OrderSchema, z.any().meta({ description: 'Information about this order.' }))
    .exactOptional(),
})

export type CreateOrderOutput = z.infer<typeof CreateOrderOutputSchema>

export const LineItemRequestSchema = z
  .object({
    CatalogItemId: z
      .intersection(SkuCodeSchema, z.any().meta({ description: 'The ID of the catalog item.' }))
      .exactOptional(),
    Quantity: z
      .intersection(
        LineItemQuantitySchema,
        z.any().meta({ description: 'The quantity of a line item request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a line item request.' })

export type LineItemRequest = z.infer<typeof LineItemRequestSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const OutpostIdSchema = z
  .string()
  .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
  .min(1)
  .max(180)

export type OutpostId = z.infer<typeof OutpostIdSchema>

export const OwnerIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)
  .meta({ description: 'The Amazon Web Services account ID of the Outpost owner.' })

export type OwnerId = z.infer<typeof OwnerIdSchema>

export const OutpostArnSchema = z
  .string()
  .regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/)
  .min(1)
  .max(255)
  .meta({ description: 'The Amazon Resource Name (ARN) of the Outpost.' })

export type OutpostArn = z.infer<typeof OutpostArnSchema>

export const SiteIdSchema = z
  .string()
  .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
  .min(1)
  .max(255)
  .meta({ description: 'The ID of the site.' })

export type SiteId = z.infer<typeof SiteIdSchema>

export const OutpostNameSchema = z
  .string()
  .regex(/^[\S ]+$/)
  .min(1)
  .max(255)
  .meta({ description: 'The name of the Outpost.' })

export type OutpostName = z.infer<typeof OutpostNameSchema>

export const OutpostDescriptionSchema = z
  .string()
  .regex(/^[\S ]*$/)
  .min(0)
  .max(1000)
  .meta({ description: 'The description of the Outpost.' })

export type OutpostDescription = z.infer<typeof OutpostDescriptionSchema>

export const LifeCycleStatusSchema = z
  .string()
  .regex(/^[ A-Za-z]+$/)
  .min(1)
  .max(20)
  .meta({ description: 'The life cycle status.' })

export type LifeCycleStatus = z.infer<typeof LifeCycleStatusSchema>

export const AvailabilityZoneSchema = z
  .string()
  .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
  .min(1)
  .max(1000)
  .meta({ description: 'The Availability Zone.' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZoneIdSchema = z
  .string()
  .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
  .min(1)
  .max(255)
  .meta({ description: 'The ID of the Availability Zone.' })

export type AvailabilityZoneId = z.infer<typeof AvailabilityZoneIdSchema>

export const TagValueSchema = z
  .string()
  .regex(/^[\S \n]+$/)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const SiteArnSchema = z
  .string()
  .regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/(os-[a-f0-9]{17})$/)
  .min(1)
  .max(255)
  .meta({ description: 'The Amazon Resource Name (ARN) of the site.' })

export type SiteArn = z.infer<typeof SiteArnSchema>

export const SupportedHardwareTypeSchema = z.enum(['RACK', 'SERVER'])

export type SupportedHardwareType = z.infer<typeof SupportedHardwareTypeSchema>

export const OutpostSchema = z
  .object({
    OutpostId: z
      .intersection(OutpostIdSchema, z.any().meta({ description: ' The ID of the Outpost. ' }))
      .exactOptional(),
    OwnerId: OwnerIdSchema.exactOptional(),
    OutpostArn: OutpostArnSchema.exactOptional(),
    SiteId: SiteIdSchema.exactOptional(),
    Name: OutpostNameSchema.exactOptional(),
    Description: OutpostDescriptionSchema.exactOptional(),
    LifeCycleStatus: LifeCycleStatusSchema.exactOptional(),
    AvailabilityZone: AvailabilityZoneSchema.exactOptional(),
    AvailabilityZoneId: AvailabilityZoneIdSchema.exactOptional(),
    Tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The Outpost tags.' }))
      .exactOptional(),
    SiteArn: SiteArnSchema.exactOptional(),
    SupportedHardwareType: z
      .intersection(
        SupportedHardwareTypeSchema,
        z.any().meta({ description: ' The hardware type. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Outpost.' })

export type Outpost = z.infer<typeof OutpostSchema>

export const CreateOutpostOutputSchema = z.object({ Outpost: OutpostSchema.exactOptional() })

export type CreateOutpostOutput = z.infer<typeof CreateOutpostOutputSchema>

export const AccountIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)
  .meta({ description: 'The ID of the Amazon Web Services account.' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const SiteNameSchema = z
  .string()
  .regex(/^[\S ]+$/)
  .min(1)
  .max(1000)
  .meta({ description: 'The name of the site.' })

export type SiteName = z.infer<typeof SiteNameSchema>

export const SiteDescriptionSchema = z
  .string()
  .regex(/^[\S ]+$/)
  .min(1)
  .max(1001)
  .meta({ description: 'The description of the site.' })

export type SiteDescription = z.infer<typeof SiteDescriptionSchema>

export const SiteNotesSchema = z
  .string()
  .regex(/^[\S \n]+$/)
  .min(1)
  .max(2000)

export type SiteNotes = z.infer<typeof SiteNotesSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .length(2)

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const StateOrRegionSchema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(1)
  .max(50)

export type StateOrRegion = z.infer<typeof StateOrRegionSchema>

export const CitySchema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(1)
  .max(50)

export type City = z.infer<typeof CitySchema>

export const PowerDrawKvaSchema = z.enum([
  'POWER_5_KVA',
  'POWER_10_KVA',
  'POWER_15_KVA',
  'POWER_30_KVA',
])

export type PowerDrawKva = z.infer<typeof PowerDrawKvaSchema>

export const PowerPhaseSchema = z.enum(['SINGLE_PHASE', 'THREE_PHASE'])

export type PowerPhase = z.infer<typeof PowerPhaseSchema>

export const PowerConnectorSchema = z.enum(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W'])

export type PowerConnector = z.infer<typeof PowerConnectorSchema>

export const PowerFeedDropSchema = z.enum(['ABOVE_RACK', 'BELOW_RACK'])

export type PowerFeedDrop = z.infer<typeof PowerFeedDropSchema>

export const UplinkGbpsSchema = z.enum(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G'])

export type UplinkGbps = z.infer<typeof UplinkGbpsSchema>

export const UplinkCountSchema = z.enum([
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
])

export type UplinkCount = z.infer<typeof UplinkCountSchema>

export const FiberOpticCableTypeSchema = z.enum(['SINGLE_MODE', 'MULTI_MODE'])

export type FiberOpticCableType = z.infer<typeof FiberOpticCableTypeSchema>

export const OpticalStandardSchema = z.enum([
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
])

export type OpticalStandard = z.infer<typeof OpticalStandardSchema>

export const MaximumSupportedWeightLbsSchema = z.enum([
  'NO_LIMIT',
  'MAX_1400_LBS',
  'MAX_1600_LBS',
  'MAX_1800_LBS',
  'MAX_2000_LBS',
])

export type MaximumSupportedWeightLbs = z.infer<typeof MaximumSupportedWeightLbsSchema>

export const RackPhysicalPropertiesSchema = z
  .object({
    PowerDrawKva: z
      .intersection(
        PowerDrawKvaSchema,
        z
          .any()
          .meta({
            description:
              'The power draw available at the hardware placement position for the rack. ',
          }),
      )
      .exactOptional(),
    PowerPhase: z
      .intersection(
        PowerPhaseSchema,
        z.any().meta({ description: 'The power option that you can provide for hardware.' }),
      )
      .exactOptional(),
    PowerConnector: z
      .intersection(
        PowerConnectorSchema,
        z.any().meta({ description: 'The power connector for the hardware. ' }),
      )
      .exactOptional(),
    PowerFeedDrop: z
      .intersection(
        PowerFeedDropSchema,
        z.any().meta({ description: 'The position of the power feed.' }),
      )
      .exactOptional(),
    UplinkGbps: z
      .intersection(
        UplinkGbpsSchema,
        z
          .any()
          .meta({
            description: 'The uplink speed the rack supports for the connection to the Region. ',
          }),
      )
      .exactOptional(),
    UplinkCount: z
      .intersection(
        UplinkCountSchema,
        z.any().meta({ description: 'The number of uplinks each Outpost network device.' }),
      )
      .exactOptional(),
    FiberOpticCableType: z
      .intersection(
        FiberOpticCableTypeSchema,
        z
          .any()
          .meta({ description: 'The type of fiber used to attach the Outpost to the network. ' }),
      )
      .exactOptional(),
    OpticalStandard: z
      .intersection(
        OpticalStandardSchema,
        z
          .any()
          .meta({
            description:
              'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
          }),
      )
      .exactOptional(),
    MaximumSupportedWeightLbs: z
      .intersection(
        MaximumSupportedWeightLbsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
  })

export type RackPhysicalProperties = z.infer<typeof RackPhysicalPropertiesSchema>

export const SiteSchema = z
  .object({
    SiteId: SiteIdSchema.exactOptional(),
    AccountId: AccountIdSchema.exactOptional(),
    Name: SiteNameSchema.exactOptional(),
    Description: SiteDescriptionSchema.exactOptional(),
    Tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The site tags.' }))
      .exactOptional(),
    SiteArn: SiteArnSchema.exactOptional(),
    Notes: z
      .intersection(SiteNotesSchema, z.any().meta({ description: ' Notes about a site. ' }))
      .exactOptional(),
    OperatingAddressCountryCode: z
      .intersection(
        CountryCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The ISO-3166 two-letter country code where the hardware is installed and powered on. ',
          }),
      )
      .exactOptional(),
    OperatingAddressStateOrRegion: z
      .intersection(
        StateOrRegionSchema,
        z
          .any()
          .meta({
            description: ' State or region where the hardware is installed and powered on. ',
          }),
      )
      .exactOptional(),
    OperatingAddressCity: z
      .intersection(
        CitySchema,
        z.any().meta({ description: ' City where the hardware is installed and powered on. ' }),
      )
      .exactOptional(),
    RackPhysicalProperties: z
      .intersection(
        RackPhysicalPropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the physical and logistical details for a rack at the site. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a site.' })

export type Site = z.infer<typeof SiteSchema>

export const CreateSiteOutputSchema = z.object({ Site: SiteSchema.exactOptional() })

export type CreateSiteOutput = z.infer<typeof CreateSiteOutputSchema>

export const ContactNameSchema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(1)
  .max(255)

export type ContactName = z.infer<typeof ContactNameSchema>

export const ContactPhoneNumberSchema = z
  .string()
  .regex(/^[\S ]+$/)
  .min(1)
  .max(20)

export type ContactPhoneNumber = z.infer<typeof ContactPhoneNumberSchema>

export const AddressLine1Schema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(1)
  .max(180)

export type AddressLine1 = z.infer<typeof AddressLine1Schema>

export const AddressLine2Schema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(0)
  .max(60)

export type AddressLine2 = z.infer<typeof AddressLine2Schema>

export const AddressLine3Schema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(0)
  .max(60)

export type AddressLine3 = z.infer<typeof AddressLine3Schema>

export const DistrictOrCountySchema = z
  .string()
  .regex(/^\S[\S ]*/)
  .min(1)
  .max(60)

export type DistrictOrCounty = z.infer<typeof DistrictOrCountySchema>

export const PostalCodeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9 -]+$/)
  .min(1)
  .max(20)

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const MunicipalitySchema = z
  .string()
  .regex(/^\S[\S ]*$/)
  .min(0)
  .max(180)

export type Municipality = z.infer<typeof MunicipalitySchema>

export const DeleteOutpostOutputSchema = z.object({})

export type DeleteOutpostOutput = z.infer<typeof DeleteOutpostOutputSchema>

export const DeleteSiteOutputSchema = z.object({})

export type DeleteSiteOutput = z.infer<typeof DeleteSiteOutputSchema>

export const CatalogItemStatusSchema = z.enum(['AVAILABLE', 'DISCONTINUED'])

export type CatalogItemStatus = z.infer<typeof CatalogItemStatusSchema>

export const FamilySchema = z
  .string()
  .regex(/[a-z0-9]+/)
  .min(1)
  .max(10)

export type Family = z.infer<typeof FamilySchema>

export const MaxSizeSchema = z.string()

export type MaxSize = z.infer<typeof MaxSizeSchema>

export const QuantitySchema = z.string()

export type Quantity = z.infer<typeof QuantitySchema>

export const EC2CapacitySchema = z
  .object({
    Family: z
      .intersection(
        FamilySchema,
        z.any().meta({ description: ' The family of the EC2 capacity. ' }),
      )
      .exactOptional(),
    MaxSize: z
      .intersection(
        MaxSizeSchema,
        z.any().meta({ description: ' The maximum size of the EC2 capacity. ' }),
      )
      .exactOptional(),
    Quantity: z
      .intersection(
        QuantitySchema,
        z.any().meta({ description: ' The quantity of the EC2 capacity. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about EC2 capacity. ' })

export type EC2Capacity = z.infer<typeof EC2CapacitySchema>

export const EC2CapacityListDefinitionSchema = z.array(EC2CapacitySchema)

export type EC2CapacityListDefinition = z.infer<typeof EC2CapacityListDefinitionSchema>

export const CatalogItemPowerKvaSchema = z.float32()

export type CatalogItemPowerKva = z.infer<typeof CatalogItemPowerKvaSchema>

export const CatalogItemWeightLbsSchema = z.int()

export type CatalogItemWeightLbs = z.infer<typeof CatalogItemWeightLbsSchema>

export const SupportedUplinkGbpsSchema = z.int()

export type SupportedUplinkGbps = z.infer<typeof SupportedUplinkGbpsSchema>

export const SupportedUplinkGbpsListDefinitionSchema = z.array(SupportedUplinkGbpsSchema)

export type SupportedUplinkGbpsListDefinition = z.infer<
  typeof SupportedUplinkGbpsListDefinitionSchema
>

export const SupportedStorageEnumSchema = z.enum(['EBS', 'S3'])

export type SupportedStorageEnum = z.infer<typeof SupportedStorageEnumSchema>

export const SupportedStorageListSchema = z.array(SupportedStorageEnumSchema)

export type SupportedStorageList = z.infer<typeof SupportedStorageListSchema>

export const CatalogItemSchema = z
  .object({
    CatalogItemId: z
      .intersection(SkuCodeSchema, z.any().meta({ description: ' The ID of the catalog item. ' }))
      .exactOptional(),
    ItemStatus: z
      .intersection(
        CatalogItemStatusSchema,
        z.any().meta({ description: ' The status of a catalog item. ' }),
      )
      .exactOptional(),
    EC2Capacities: z
      .intersection(
        EC2CapacityListDefinitionSchema,
        z.any().meta({ description: ' Information about the EC2 capacity of an item. ' }),
      )
      .exactOptional(),
    PowerKva: z
      .intersection(
        CatalogItemPowerKvaSchema,
        z.any().meta({ description: ' Information about the power draw of an item. ' }),
      )
      .exactOptional(),
    WeightLbs: z
      .intersection(
        CatalogItemWeightLbsSchema,
        z.any().meta({ description: ' The weight of the item in pounds. ' }),
      )
      .exactOptional(),
    SupportedUplinkGbps: z
      .intersection(
        SupportedUplinkGbpsListDefinitionSchema,
        z
          .any()
          .meta({
            description:
              ' The uplink speed this catalog item requires for the connection to the Region. ',
          }),
      )
      .exactOptional(),
    SupportedStorage: z
      .intersection(
        SupportedStorageListSchema,
        z.any().meta({ description: ' The supported storage options for the catalog item. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about a catalog item. ' })

export type CatalogItem = z.infer<typeof CatalogItemSchema>

export const GetCatalogItemOutputSchema = z.object({
  CatalogItem: z
    .intersection(
      CatalogItemSchema,
      z.any().meta({ description: 'Information about this catalog item.' }),
    )
    .exactOptional(),
})

export type GetCatalogItemOutput = z.infer<typeof GetCatalogItemOutputSchema>

export const ConnectionIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
  .min(1)
  .max(1024)

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const WireGuardPublicKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/+]{43}=$/)
  .length(44)

export type WireGuardPublicKey = z.infer<typeof WireGuardPublicKeySchema>

export const ServerEndpointSchema = z
  .string()
  .regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]{1,5}$/)
  .min(9)
  .max(21)

export type ServerEndpoint = z.infer<typeof ServerEndpointSchema>

export const CIDRSchema = z
  .string()
  .regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}\/[0-9]{1,2}$/)
  .min(9)
  .max(18)

export type CIDR = z.infer<typeof CIDRSchema>

export const CIDRListSchema = z.array(CIDRSchema)

export type CIDRList = z.infer<typeof CIDRListSchema>

export const ConnectionDetailsSchema = z
  .object({
    ClientPublicKey: z
      .intersection(
        WireGuardPublicKeySchema,
        z.any().meta({ description: ' The public key of the client. ' }),
      )
      .exactOptional(),
    ServerPublicKey: z
      .intersection(
        WireGuardPublicKeySchema,
        z.any().meta({ description: ' The public key of the server. ' }),
      )
      .exactOptional(),
    ServerEndpoint: z
      .intersection(
        ServerEndpointSchema,
        z.any().meta({ description: ' The endpoint for the server. ' }),
      )
      .exactOptional(),
    ClientTunnelAddress: z
      .intersection(CIDRSchema, z.any().meta({ description: ' The client tunnel address. ' }))
      .exactOptional(),
    ServerTunnelAddress: z
      .intersection(CIDRSchema, z.any().meta({ description: ' The server tunnel address. ' }))
      .exactOptional(),
    AllowedIps: z
      .intersection(CIDRListSchema, z.any().meta({ description: ' The allowed IP addresses. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Information about a connection. ' })

export type ConnectionDetails = z.infer<typeof ConnectionDetailsSchema>

export const GetConnectionResponseSchema = z.object({
  ConnectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: ' The ID of the connection. ' }))
    .exactOptional(),
  ConnectionDetails: z
    .intersection(
      ConnectionDetailsSchema,
      z.any().meta({ description: ' Information about the connection. ' }),
    )
    .exactOptional(),
})

export type GetConnectionResponse = z.infer<typeof GetConnectionResponseSchema>

export const GetOrderOutputSchema = z.object({ Order: OrderSchema.exactOptional() })

export type GetOrderOutput = z.infer<typeof GetOrderOutputSchema>

export const GetOutpostOutputSchema = z.object({ Outpost: OutpostSchema.exactOptional() })

export type GetOutpostOutput = z.infer<typeof GetOutpostOutputSchema>

export const InstanceTypeSchema = z.string().meta({ description: 'The instance type.' })

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const InstanceTypeItemSchema = z
  .object({ InstanceType: InstanceTypeSchema.exactOptional() })
  .meta({ description: 'Information about an instance type.' })

export type InstanceTypeItem = z.infer<typeof InstanceTypeItemSchema>

export const InstanceTypeListDefinitionSchema = z
  .array(InstanceTypeItemSchema)
  .meta({ description: 'Information about the instance types.' })

export type InstanceTypeListDefinition = z.infer<typeof InstanceTypeListDefinitionSchema>

export const TokenSchema = z
  .string()
  .regex(/^(\d+)##(\S+)$/)
  .min(1)
  .max(2048)
  .meta({ description: 'The pagination token.' })

export type Token = z.infer<typeof TokenSchema>

export const GetOutpostInstanceTypesOutputSchema = z.object({
  InstanceTypes: InstanceTypeListDefinitionSchema.exactOptional(),
  NextToken: TokenSchema.exactOptional(),
  OutpostId: z
    .intersection(OutpostIdSchema, z.any().meta({ description: ' The ID of the Outpost. ' }))
    .exactOptional(),
  OutpostArn: OutpostArnSchema.exactOptional(),
})

export type GetOutpostInstanceTypesOutput = z.infer<typeof GetOutpostInstanceTypesOutputSchema>

export const GetSiteOutputSchema = z.object({ Site: SiteSchema.exactOptional() })

export type GetSiteOutput = z.infer<typeof GetSiteOutputSchema>

export const AddressTypeSchema = z.enum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'])

export type AddressType = z.infer<typeof AddressTypeSchema>

export const AddressSchema = z
  .object({
    ContactName: z
      .intersection(ContactNameSchema, z.any().meta({ description: 'The name of the contact.' }))
      .exactOptional(),
    ContactPhoneNumber: z
      .intersection(
        ContactPhoneNumberSchema,
        z.any().meta({ description: 'The phone number of the contact.' }),
      )
      .exactOptional(),
    AddressLine1: z.intersection(
      AddressLine1Schema,
      z.any().meta({ description: 'The first line of the address.' }),
    ),
    AddressLine2: z
      .intersection(
        AddressLine2Schema,
        z.any().meta({ description: 'The second line of the address.' }),
      )
      .exactOptional(),
    AddressLine3: z
      .intersection(
        AddressLine3Schema,
        z.any().meta({ description: 'The third line of the address.' }),
      )
      .exactOptional(),
    City: z.intersection(CitySchema, z.any().meta({ description: 'The city for the address.' })),
    StateOrRegion: z.intersection(
      StateOrRegionSchema,
      z.any().meta({ description: 'The state for the address.' }),
    ),
    DistrictOrCounty: z
      .intersection(
        DistrictOrCountySchema,
        z.any().meta({ description: 'The district or county for the address.' }),
      )
      .exactOptional(),
    PostalCode: z.intersection(
      PostalCodeSchema,
      z.any().meta({ description: 'The postal code for the address.' }),
    ),
    CountryCode: z.intersection(
      CountryCodeSchema,
      z.any().meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
    ),
    Municipality: z
      .intersection(
        MunicipalitySchema,
        z.any().meta({ description: 'The municipality for the address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an address. ' })

export type Address = z.infer<typeof AddressSchema>

export const GetSiteAddressOutputSchema = z.object({
  SiteId: SiteIdSchema.exactOptional(),
  AddressType: z
    .intersection(
      AddressTypeSchema,
      z.any().meta({ description: 'The type of the address you receive. ' }),
    )
    .exactOptional(),
  Address: z
    .intersection(AddressSchema, z.any().meta({ description: ' Information about the address. ' }))
    .exactOptional(),
})

export type GetSiteAddressOutput = z.infer<typeof GetSiteAddressOutputSchema>

export const RackIdSchema = z
  .string()
  .regex(/^[\S \n]+$/)
  .min(5)
  .max(20)

export type RackId = z.infer<typeof RackIdSchema>

export const AssetTypeSchema = z.literal('COMPUTE')

export type AssetType = z.infer<typeof AssetTypeSchema>

export const HostIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9-]*$/)
  .min(1)
  .max(50)

export type HostId = z.infer<typeof HostIdSchema>

export const ComputeAssetStateSchema = z.enum(['ACTIVE', 'ISOLATED', 'RETIRING'])

export type ComputeAssetState = z.infer<typeof ComputeAssetStateSchema>

export const ComputeAttributesSchema = z
  .object({
    HostId: z
      .intersection(
        HostIdSchema,
        z.any().meta({ description: ' The host ID of the Dedicated Host on the asset. ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ComputeAssetStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state.</p> <ul> <li> <p>ACTIVE - The asset is available and can provide capacity for new compute resources.</p> </li> <li> <p>ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute resources. Existing compute resources on the asset are not affected.</p> </li> <li> <p>RETIRING - The underlying hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web Services sends notifications for resources that must be stopped before the asset can be replaced.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about compute hardware assets. ' })

export type ComputeAttributes = z.infer<typeof ComputeAttributesSchema>

export const RackElevationSchema = z.float32().min(0).max(99)

export type RackElevation = z.infer<typeof RackElevationSchema>

export const AssetLocationSchema = z
  .object({
    RackElevation: z
      .intersection(
        RackElevationSchema,
        z
          .any()
          .meta({ description: ' The position of an asset in a rack measured in rack units. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the position of the asset in a rack. ' })

export type AssetLocation = z.infer<typeof AssetLocationSchema>

export const AssetInfoSchema = z
  .object({
    AssetId: z
      .intersection(AssetIdSchema, z.any().meta({ description: ' The ID of the asset. ' }))
      .exactOptional(),
    RackId: z
      .intersection(RackIdSchema, z.any().meta({ description: ' The rack ID of the asset. ' }))
      .exactOptional(),
    AssetType: z
      .intersection(AssetTypeSchema, z.any().meta({ description: ' The type of the asset. ' }))
      .exactOptional(),
    ComputeAttributes: z
      .intersection(
        ComputeAttributesSchema,
        z.any().meta({ description: ' Information about compute hardware assets. ' }),
      )
      .exactOptional(),
    AssetLocation: z
      .intersection(
        AssetLocationSchema,
        z.any().meta({ description: ' The position of an asset in a rack. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about hardware assets. ' })

export type AssetInfo = z.infer<typeof AssetInfoSchema>

export const AssetListDefinitionSchema = z.array(AssetInfoSchema)

export type AssetListDefinition = z.infer<typeof AssetListDefinitionSchema>

export const ListAssetsOutputSchema = z.object({
  Assets: z
    .intersection(
      AssetListDefinitionSchema,
      z.any().meta({ description: 'Information about the hardware assets.' }),
    )
    .exactOptional(),
  NextToken: TokenSchema.exactOptional(),
})

export type ListAssetsOutput = z.infer<typeof ListAssetsOutputSchema>

export const AssetStateSchema = z.enum(['ACTIVE', 'RETIRING'])

export type AssetState = z.infer<typeof AssetStateSchema>

export const CatalogItemListDefinitionSchema = z.array(CatalogItemSchema)

export type CatalogItemListDefinition = z.infer<typeof CatalogItemListDefinitionSchema>

export const ListCatalogItemsOutputSchema = z.object({
  CatalogItems: z
    .intersection(
      CatalogItemListDefinitionSchema,
      z.any().meta({ description: 'Information about the catalog items.' }),
    )
    .exactOptional(),
  NextToken: TokenSchema.exactOptional(),
})

export type ListCatalogItemsOutput = z.infer<typeof ListCatalogItemsOutputSchema>

export const CatalogItemClassSchema = z.enum(['RACK', 'SERVER'])

export type CatalogItemClass = z.infer<typeof CatalogItemClassSchema>

export const LineItemStatusCountsSchema = z.record(z.string(), LineItemQuantitySchema)

export type LineItemStatusCounts = z.infer<typeof LineItemStatusCountsSchema>

export const OrderSummarySchema = z
  .object({
    OutpostId: z
      .intersection(OutpostIdOnlySchema, z.any().meta({ description: ' The ID of the Outpost. ' }))
      .exactOptional(),
    OrderId: z
      .intersection(OrderIdSchema, z.any().meta({ description: ' The ID of the order. ' }))
      .exactOptional(),
    OrderType: z
      .intersection(OrderTypeSchema, z.any().meta({ description: 'The type of order.' }))
      .exactOptional(),
    Status: z
      .intersection(
        OrderStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and is being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. For more information, see the <code>LineItem</code> status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following statuses are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    LineItemCountsByStatus: z
      .intersection(
        LineItemStatusCountsSchema,
        z.any().meta({ description: ' The status of all line items in the order. ' }),
      )
      .exactOptional(),
    OrderSubmissionDate: z
      .intersection(
        ISO8601TimestampSchema,
        z.any().meta({ description: ' The submission date for the order. ' }),
      )
      .exactOptional(),
    OrderFulfilledDate: z
      .intersection(
        ISO8601TimestampSchema,
        z.any().meta({ description: ' The fulfilment date for the order. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A summary of line items in your order. ' })

export type OrderSummary = z.infer<typeof OrderSummarySchema>

export const OrderSummaryListDefinitionSchema = z.array(OrderSummarySchema)

export type OrderSummaryListDefinition = z.infer<typeof OrderSummaryListDefinitionSchema>

export const ListOrdersOutputSchema = z.object({
  Orders: z
    .intersection(
      OrderSummaryListDefinitionSchema,
      z.any().meta({ description: ' Information about the orders. ' }),
    )
    .exactOptional(),
  NextToken: TokenSchema.exactOptional(),
})

export type ListOrdersOutput = z.infer<typeof ListOrdersOutputSchema>

export const OutpostListDefinitionSchema = z
  .array(OutpostSchema)
  .meta({ description: 'Information about the Outposts.' })

export type OutpostListDefinition = z.infer<typeof OutpostListDefinitionSchema>

export const ListOutpostsOutputSchema = z.object({
  Outposts: OutpostListDefinitionSchema.exactOptional(),
  NextToken: TokenSchema.exactOptional(),
})

export type ListOutpostsOutput = z.infer<typeof ListOutpostsOutputSchema>

export const SiteListDefinitionSchema = z
  .array(SiteSchema)
  .meta({ description: 'Information about the sites.' })

export type SiteListDefinition = z.infer<typeof SiteListDefinitionSchema>

export const ListSitesOutputSchema = z.object({
  Sites: SiteListDefinitionSchema.exactOptional(),
  NextToken: TokenSchema.exactOptional(),
})

export type ListSitesOutput = z.infer<typeof ListSitesOutputSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The resource tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const UnderlayIpAddressSchema = z
  .string()
  .regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}$/)
  .min(7)
  .max(15)

export type UnderlayIpAddress = z.infer<typeof UnderlayIpAddressSchema>

export const StartConnectionResponseSchema = z.object({
  ConnectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: ' The ID of the connection. ' }))
    .exactOptional(),
  UnderlayIpAddress: z
    .intersection(
      UnderlayIpAddressSchema,
      z.any().meta({ description: ' The underlay IP address. ' }),
    )
    .exactOptional(),
})

export type StartConnectionResponse = z.infer<typeof StartConnectionResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateOutpostOutputSchema = z.object({ Outpost: OutpostSchema.exactOptional() })

export type UpdateOutpostOutput = z.infer<typeof UpdateOutpostOutputSchema>

export const UpdateSiteOutputSchema = z.object({ Site: SiteSchema.exactOptional() })

export type UpdateSiteOutput = z.infer<typeof UpdateSiteOutputSchema>

export const UpdateSiteAddressOutputSchema = z.object({
  AddressType: z
    .intersection(AddressTypeSchema, z.any().meta({ description: ' The type of the address. ' }))
    .exactOptional(),
  Address: z
    .intersection(AddressSchema, z.any().meta({ description: ' Information about an address. ' }))
    .exactOptional(),
})

export type UpdateSiteAddressOutput = z.infer<typeof UpdateSiteAddressOutputSchema>

export const UpdateSiteRackPhysicalPropertiesOutputSchema = z.object({
  Site: SiteSchema.exactOptional(),
})

export type UpdateSiteRackPhysicalPropertiesOutput = z.infer<
  typeof UpdateSiteRackPhysicalPropertiesOutputSchema
>

export const ArnSchema = z
  .string()
  .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/)
  .max(1011)

export type Arn = z.infer<typeof ArnSchema>

export const AvailabilityZoneIdListSchema = z.array(AvailabilityZoneIdSchema).min(1).max(5)

export type AvailabilityZoneIdList = z.infer<typeof AvailabilityZoneIdListSchema>

export const AvailabilityZoneListSchema = z.array(AvailabilityZoneSchema).min(1).max(5)

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const CancelOrderInputSchema = z.object({})

export type CancelOrderInput = z.infer<typeof CancelOrderInputSchema>

export const CatalogItemClassListSchema = z.array(CatalogItemClassSchema)

export type CatalogItemClassList = z.infer<typeof CatalogItemClassListSchema>

export const CityListSchema = z.array(CitySchema)

export type CityList = z.infer<typeof CityListSchema>

export const CountryCodeListSchema = z.array(CountryCodeSchema)

export type CountryCodeList = z.infer<typeof CountryCodeListSchema>

export const OutpostIdentifierSchema = z
  .string()
  .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
  .min(1)
  .max(180)

export type OutpostIdentifier = z.infer<typeof OutpostIdentifierSchema>

export const LineItemRequestListDefinitionSchema = z.array(LineItemRequestSchema).min(1).max(20)

export type LineItemRequestListDefinition = z.infer<typeof LineItemRequestListDefinitionSchema>

export const CreateOrderInputSchema = z.object({
  OutpostIdentifier: z.intersection(
    OutpostIdentifierSchema,
    z.any().meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
  ),
  LineItems: z.intersection(
    LineItemRequestListDefinitionSchema,
    z.any().meta({ description: 'The line items that make up the order.' }),
  ),
  PaymentOption: z.intersection(
    PaymentOptionSchema,
    z.any().meta({ description: 'The payment option.' }),
  ),
  PaymentTerm: z
    .intersection(PaymentTermSchema, z.any().meta({ description: 'The payment terms.' }))
    .exactOptional(),
})

export type CreateOrderInput = z.infer<typeof CreateOrderInputSchema>

export const CreateOutpostInputSchema = z.object({
  Name: OutpostNameSchema,
  Description: OutpostDescriptionSchema.exactOptional(),
  SiteId: z.intersection(
    SiteIdSchema,
    z.any().meta({ description: ' The ID or the Amazon Resource Name (ARN) of the site. ' }),
  ),
  AvailabilityZone: AvailabilityZoneSchema.exactOptional(),
  AvailabilityZoneId: AvailabilityZoneIdSchema.exactOptional(),
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags to apply to the Outpost.' }))
    .exactOptional(),
  SupportedHardwareType: z
    .intersection(
      SupportedHardwareTypeSchema,
      z.any().meta({ description: ' The type of hardware for this Outpost. ' }),
    )
    .exactOptional(),
})

export type CreateOutpostInput = z.infer<typeof CreateOutpostInputSchema>

export const CreateSiteInputSchema = z.object({
  Name: SiteNameSchema,
  Description: SiteDescriptionSchema.exactOptional(),
  Notes: z
    .intersection(
      SiteNotesSchema,
      z
        .any()
        .meta({
          description:
            'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: ' The tags to apply to a site. ' }))
    .exactOptional(),
  OperatingAddress: z
    .intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            ' The location to install and power on the hardware. This address might be different from the shipping address. ',
        }),
    )
    .exactOptional(),
  ShippingAddress: z
    .intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            ' The location to ship the hardware. This address might be different from the operating address. ',
        }),
    )
    .exactOptional(),
  RackPhysicalProperties: z
    .intersection(
      RackPhysicalPropertiesSchema,
      z
        .any()
        .meta({
          description:
            ' Information about the physical and logistical details for the rack at this site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
        }),
    )
    .exactOptional(),
})

export type CreateSiteInput = z.infer<typeof CreateSiteInputSchema>

export const DeleteOutpostInputSchema = z.object({})

export type DeleteOutpostInput = z.infer<typeof DeleteOutpostInputSchema>

export const DeleteSiteInputSchema = z.object({})

export type DeleteSiteInput = z.infer<typeof DeleteSiteInputSchema>

export const DeviceSerialNumberSchema = z
  .string()
  .regex(/^(\w+)$/)
  .min(1)
  .max(100)

export type DeviceSerialNumber = z.infer<typeof DeviceSerialNumberSchema>

export const EC2FamilyListSchema = z.array(FamilySchema)

export type EC2FamilyList = z.infer<typeof EC2FamilyListSchema>

export const GetCatalogItemInputSchema = z.object({})

export type GetCatalogItemInput = z.infer<typeof GetCatalogItemInputSchema>

export const GetConnectionRequestSchema = z.object({})

export type GetConnectionRequest = z.infer<typeof GetConnectionRequestSchema>

export const GetOrderInputSchema = z.object({})

export type GetOrderInput = z.infer<typeof GetOrderInputSchema>

export const GetOutpostInputSchema = z.object({})

export type GetOutpostInput = z.infer<typeof GetOutpostInputSchema>

export const MaxResults1000Schema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ description: 'The maximum page size.' })

export type MaxResults1000 = z.infer<typeof MaxResults1000Schema>

export const GetOutpostInstanceTypesInputSchema = z.object({})

export type GetOutpostInstanceTypesInput = z.infer<typeof GetOutpostInstanceTypesInputSchema>

export const GetSiteAddressInputSchema = z.object({})

export type GetSiteAddressInput = z.infer<typeof GetSiteAddressInputSchema>

export const GetSiteInputSchema = z.object({})

export type GetSiteInput = z.infer<typeof GetSiteInputSchema>

export const HostIdListSchema = z.array(HostIdSchema)

export type HostIdList = z.infer<typeof HostIdListSchema>

export const LifeCycleStatusListSchema = z.array(LifeCycleStatusSchema).min(1).max(5)

export type LifeCycleStatusList = z.infer<typeof LifeCycleStatusListSchema>

export const StatusListSchema = z.array(AssetStateSchema).min(1).max(2)

export type StatusList = z.infer<typeof StatusListSchema>

export const ListAssetsInputSchema = z.object({})

export type ListAssetsInput = z.infer<typeof ListAssetsInputSchema>

export const ListCatalogItemsInputSchema = z.object({})

export type ListCatalogItemsInput = z.infer<typeof ListCatalogItemsInputSchema>

export const ListOrdersInputSchema = z.object({})

export type ListOrdersInput = z.infer<typeof ListOrdersInputSchema>

export const ListOutpostsInputSchema = z.object({})

export type ListOutpostsInput = z.infer<typeof ListOutpostsInputSchema>

export const StateOrRegionListSchema = z.array(StateOrRegionSchema)

export type StateOrRegionList = z.infer<typeof StateOrRegionListSchema>

export const ListSitesInputSchema = z.object({})

export type ListSitesInput = z.infer<typeof ListSitesInputSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const NetworkInterfaceDeviceIndexSchema = z.int().min(0).max(1)

export type NetworkInterfaceDeviceIndex = z.infer<typeof NetworkInterfaceDeviceIndexSchema>

export const StartConnectionRequestSchema = z.object({
  DeviceSerialNumber: z.intersection(
    DeviceSerialNumberSchema,
    z.any().meta({ description: ' The serial number of the dongle. ' }),
  ),
  AssetId: z.intersection(
    AssetIdSchema,
    z.any().meta({ description: ' The ID of the Outpost server. ' }),
  ),
  ClientPublicKey: z.intersection(
    WireGuardPublicKeySchema,
    z.any().meta({ description: ' The public key of the client. ' }),
  ),
  NetworkInterfaceDeviceIndex: z.intersection(
    NetworkInterfaceDeviceIndexSchema,
    z
      .any()
      .meta({ description: ' The device index of the network interface on the Outpost server. ' }),
  ),
})

export type StartConnectionRequest = z.infer<typeof StartConnectionRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The tags to add to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateOutpostInputSchema = z.object({
  Name: OutpostNameSchema.exactOptional(),
  Description: OutpostDescriptionSchema.exactOptional(),
  SupportedHardwareType: z
    .intersection(
      SupportedHardwareTypeSchema,
      z.any().meta({ description: ' The type of hardware for this Outpost. ' }),
    )
    .exactOptional(),
})

export type UpdateOutpostInput = z.infer<typeof UpdateOutpostInputSchema>

export const UpdateSiteAddressInputSchema = z.object({
  AddressType: z.intersection(
    AddressTypeSchema,
    z.any().meta({ description: ' The type of the address. ' }),
  ),
  Address: z.intersection(
    AddressSchema,
    z.any().meta({ description: ' The address for the site. ' }),
  ),
})

export type UpdateSiteAddressInput = z.infer<typeof UpdateSiteAddressInputSchema>

export const UpdateSiteInputSchema = z.object({
  Name: SiteNameSchema.exactOptional(),
  Description: SiteDescriptionSchema.exactOptional(),
  Notes: z
    .intersection(SiteNotesSchema, z.any().meta({ description: 'Notes about a site.' }))
    .exactOptional(),
})

export type UpdateSiteInput = z.infer<typeof UpdateSiteInputSchema>

export const UpdateSiteRackPhysicalPropertiesInputSchema = z.object({
  PowerDrawKva: z
    .intersection(
      PowerDrawKvaSchema,
      z
        .any()
        .meta({
          description:
            'The power draw, in kVA, available at the hardware placement position for the rack.',
        }),
    )
    .exactOptional(),
  PowerPhase: z
    .intersection(
      PowerPhaseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  PowerConnector: z
    .intersection(
      PowerConnectorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
        }),
    )
    .exactOptional(),
  PowerFeedDrop: z
    .intersection(
      PowerFeedDropSchema,
      z
        .any()
        .meta({ description: 'Indicates whether the power feed comes above or below the rack. ' }),
    )
    .exactOptional(),
  UplinkGbps: z
    .intersection(
      UplinkGbpsSchema,
      z
        .any()
        .meta({
          description:
            'The uplink speed the rack should support for the connection to the Region. ',
        }),
    )
    .exactOptional(),
  UplinkCount: z
    .intersection(
      UplinkCountSchema,
      z
        .any()
        .meta({
          description:
            '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FiberOpticCableType: z
    .intersection(
      FiberOpticCableTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of fiber that you will use to attach the Outpost to your network. ',
        }),
    )
    .exactOptional(),
  OpticalStandard: z
    .intersection(
      OpticalStandardSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaximumSupportedWeightLbs: z
    .intersection(
      MaximumSupportedWeightLbsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
        }),
    )
    .exactOptional(),
})

export type UpdateSiteRackPhysicalPropertiesInput = z.infer<
  typeof UpdateSiteRackPhysicalPropertiesInputSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postOrdersOrderIdCancelHandler = defineHandler({
  param: z.object({
    OrderId: z
      .string()
      .regex(/oo-[a-f0-9]{17}$/)
      .min(1)
      .max(20),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelOrderOutputSchema,
})

export const postOrdersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    OutpostIdentifier: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180)
      .meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
    LineItems: z
      .array(LineItemRequestSchema)
      .min(1)
      .max(20)
      .meta({ description: 'The line items that make up the order.' }),
    PaymentOption: z
      .enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])
      .meta({ description: 'The payment option.' }),
    PaymentTerm: z
      .enum(['THREE_YEARS', 'ONE_YEAR'])
      .meta({ description: 'The payment terms.' })
      .exactOptional(),
  }),
  response: CreateOrderOutputSchema,
})

export const getOrdersOrderIdHandler = defineHandler({
  param: z.object({
    OrderId: z
      .string()
      .regex(/oo-[a-f0-9]{17}$/)
      .min(1)
      .max(20),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetOrderOutputSchema,
})

export const getOutpostsHandler = defineHandler({
  query: z.object({
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
    LifeCycleStatusFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(LifeCycleStatusSchema).min(1).max(5),
      )
      .exactOptional(),
    AvailabilityZoneFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AvailabilityZoneSchema).min(1).max(5),
      )
      .exactOptional(),
    AvailabilityZoneIdFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AvailabilityZoneIdSchema).min(1).max(5),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOutpostsOutputSchema,
})

export const postOutpostsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the Outpost.' }),
    Description: z
      .string()
      .regex(/^[\S ]*$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The description of the Outpost.' })
      .exactOptional(),
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
    AvailabilityZone: z
      .string()
      .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The Availability Zone.' })
      .exactOptional(),
    AvailabilityZoneId: z
      .string()
      .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the Availability Zone.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags to apply to the Outpost.' })
      .exactOptional(),
    SupportedHardwareType: z
      .enum(['RACK', 'SERVER'])
      .meta({ description: ' The type of hardware for this Outpost. ' })
      .exactOptional(),
  }),
  response: CreateOutpostOutputSchema,
})

export const getOutpostsOutpostIdHandler = defineHandler({
  param: z.object({
    OutpostId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetOutpostOutputSchema,
})

export const deleteOutpostsOutpostIdHandler = defineHandler({
  param: z.object({
    OutpostId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteOutpostOutputSchema,
})

export const patchOutpostsOutpostIdHandler = defineHandler({
  param: z.object({
    OutpostId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the Outpost.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/^[\S ]*$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The description of the Outpost.' })
      .exactOptional(),
    SupportedHardwareType: z
      .enum(['RACK', 'SERVER'])
      .meta({ description: ' The type of hardware for this Outpost. ' })
      .exactOptional(),
  }),
  response: UpdateOutpostOutputSchema,
})

export const getOutpostsOutpostIdInstanceTypesHandler = defineHandler({
  param: z.object({
    OutpostId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180),
  }),
  query: z.object({
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetOutpostInstanceTypesOutputSchema,
})

export const getOutpostsOutpostIdAssetsHandler = defineHandler({
  param: z.object({
    OutpostId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180),
  }),
  query: z.object({
    HostIdFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(HostIdSchema),
      )
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    StatusFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AssetStateSchema).min(1).max(2),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssetsOutputSchema,
})

export const getSitesHandler = defineHandler({
  query: z.object({
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
    OperatingAddressCountryCodeFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CountryCodeSchema),
      )
      .exactOptional(),
    OperatingAddressStateOrRegionFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StateOrRegionSchema),
      )
      .exactOptional(),
    OperatingAddressCityFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CitySchema),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSitesOutputSchema,
})

export const postSitesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The name of the site.' }),
    Description: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(1001)
      .meta({ description: 'The description of the site.' })
      .exactOptional(),
    Notes: z
      .string()
      .regex(/^[\S \n]+$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags to apply to a site. ' })
      .exactOptional(),
    OperatingAddress: z
      .object({
        ContactName: z
          .intersection(
            ContactNameSchema,
            z.any().meta({ description: 'The name of the contact.' }),
          )
          .exactOptional(),
        ContactPhoneNumber: z
          .intersection(
            ContactPhoneNumberSchema,
            z.any().meta({ description: 'The phone number of the contact.' }),
          )
          .exactOptional(),
        AddressLine1: z
          .intersection(
            AddressLine1Schema,
            z.any().meta({ description: 'The first line of the address.' }),
          )
          .exactOptional(),
        AddressLine2: z
          .intersection(
            AddressLine2Schema,
            z.any().meta({ description: 'The second line of the address.' }),
          )
          .exactOptional(),
        AddressLine3: z
          .intersection(
            AddressLine3Schema,
            z.any().meta({ description: 'The third line of the address.' }),
          )
          .exactOptional(),
        City: z
          .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
          .exactOptional(),
        StateOrRegion: z
          .intersection(
            StateOrRegionSchema,
            z.any().meta({ description: 'The state for the address.' }),
          )
          .exactOptional(),
        DistrictOrCounty: z
          .intersection(
            DistrictOrCountySchema,
            z.any().meta({ description: 'The district or county for the address.' }),
          )
          .exactOptional(),
        PostalCode: z
          .intersection(
            PostalCodeSchema,
            z.any().meta({ description: 'The postal code for the address.' }),
          )
          .exactOptional(),
        CountryCode: z
          .intersection(
            CountryCodeSchema,
            z.any().meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
          )
          .exactOptional(),
        Municipality: z
          .intersection(
            MunicipalitySchema,
            z.any().meta({ description: 'The municipality for the address.' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' Information about an address. ' })
      .exactOptional(),
    ShippingAddress: z
      .object({
        ContactName: z
          .intersection(
            ContactNameSchema,
            z.any().meta({ description: 'The name of the contact.' }),
          )
          .exactOptional(),
        ContactPhoneNumber: z
          .intersection(
            ContactPhoneNumberSchema,
            z.any().meta({ description: 'The phone number of the contact.' }),
          )
          .exactOptional(),
        AddressLine1: z
          .intersection(
            AddressLine1Schema,
            z.any().meta({ description: 'The first line of the address.' }),
          )
          .exactOptional(),
        AddressLine2: z
          .intersection(
            AddressLine2Schema,
            z.any().meta({ description: 'The second line of the address.' }),
          )
          .exactOptional(),
        AddressLine3: z
          .intersection(
            AddressLine3Schema,
            z.any().meta({ description: 'The third line of the address.' }),
          )
          .exactOptional(),
        City: z
          .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
          .exactOptional(),
        StateOrRegion: z
          .intersection(
            StateOrRegionSchema,
            z.any().meta({ description: 'The state for the address.' }),
          )
          .exactOptional(),
        DistrictOrCounty: z
          .intersection(
            DistrictOrCountySchema,
            z.any().meta({ description: 'The district or county for the address.' }),
          )
          .exactOptional(),
        PostalCode: z
          .intersection(
            PostalCodeSchema,
            z.any().meta({ description: 'The postal code for the address.' }),
          )
          .exactOptional(),
        CountryCode: z
          .intersection(
            CountryCodeSchema,
            z.any().meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
          )
          .exactOptional(),
        Municipality: z
          .intersection(
            MunicipalitySchema,
            z.any().meta({ description: 'The municipality for the address.' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' Information about an address. ' })
      .exactOptional(),
    RackPhysicalProperties: z
      .object({
        PowerDrawKva: z
          .intersection(
            PowerDrawKvaSchema,
            z
              .any()
              .meta({
                description:
                  'The power draw available at the hardware placement position for the rack. ',
              }),
          )
          .exactOptional(),
        PowerPhase: z
          .intersection(
            PowerPhaseSchema,
            z.any().meta({ description: 'The power option that you can provide for hardware.' }),
          )
          .exactOptional(),
        PowerConnector: z
          .intersection(
            PowerConnectorSchema,
            z.any().meta({ description: 'The power connector for the hardware. ' }),
          )
          .exactOptional(),
        PowerFeedDrop: z
          .intersection(
            PowerFeedDropSchema,
            z.any().meta({ description: 'The position of the power feed.' }),
          )
          .exactOptional(),
        UplinkGbps: z
          .intersection(
            UplinkGbpsSchema,
            z
              .any()
              .meta({
                description:
                  'The uplink speed the rack supports for the connection to the Region. ',
              }),
          )
          .exactOptional(),
        UplinkCount: z
          .intersection(
            UplinkCountSchema,
            z.any().meta({ description: 'The number of uplinks each Outpost network device.' }),
          )
          .exactOptional(),
        FiberOpticCableType: z
          .intersection(
            FiberOpticCableTypeSchema,
            z
              .any()
              .meta({
                description: 'The type of fiber used to attach the Outpost to the network. ',
              }),
          )
          .exactOptional(),
        OpticalStandard: z
          .intersection(
            OpticalStandardSchema,
            z
              .any()
              .meta({
                description:
                  'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
              }),
          )
          .exactOptional(),
        MaximumSupportedWeightLbs: z
          .intersection(
            MaximumSupportedWeightLbsSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
      })
      .exactOptional(),
  }),
  response: CreateSiteOutputSchema,
})

export const getSitesSiteIdHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSiteOutputSchema,
})

export const deleteSitesSiteIdHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSiteOutputSchema,
})

export const patchSitesSiteIdHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The name of the site.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/^[\S ]+$/)
      .min(1)
      .max(1001)
      .meta({ description: 'The description of the site.' })
      .exactOptional(),
    Notes: z
      .string()
      .regex(/^[\S \n]+$/)
      .min(1)
      .max(2000)
      .meta({ description: 'Notes about a site.' })
      .exactOptional(),
  }),
  response: UpdateSiteOutputSchema,
})

export const getSitesSiteIdAddressAddressTypeHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  query: z.object({ AddressType: z.enum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSiteAddressOutputSchema,
})

export const putSitesSiteIdAddressHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AddressType: z
      .enum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'])
      .meta({ description: ' The type of the address. ' }),
    Address: z
      .object({
        ContactName: z
          .intersection(
            ContactNameSchema,
            z.any().meta({ description: 'The name of the contact.' }),
          )
          .exactOptional(),
        ContactPhoneNumber: z
          .intersection(
            ContactPhoneNumberSchema,
            z.any().meta({ description: 'The phone number of the contact.' }),
          )
          .exactOptional(),
        AddressLine1: z
          .intersection(
            AddressLine1Schema,
            z.any().meta({ description: 'The first line of the address.' }),
          )
          .exactOptional(),
        AddressLine2: z
          .intersection(
            AddressLine2Schema,
            z.any().meta({ description: 'The second line of the address.' }),
          )
          .exactOptional(),
        AddressLine3: z
          .intersection(
            AddressLine3Schema,
            z.any().meta({ description: 'The third line of the address.' }),
          )
          .exactOptional(),
        City: z
          .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
          .exactOptional(),
        StateOrRegion: z
          .intersection(
            StateOrRegionSchema,
            z.any().meta({ description: 'The state for the address.' }),
          )
          .exactOptional(),
        DistrictOrCounty: z
          .intersection(
            DistrictOrCountySchema,
            z.any().meta({ description: 'The district or county for the address.' }),
          )
          .exactOptional(),
        PostalCode: z
          .intersection(
            PostalCodeSchema,
            z.any().meta({ description: 'The postal code for the address.' }),
          )
          .exactOptional(),
        CountryCode: z
          .intersection(
            CountryCodeSchema,
            z.any().meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
          )
          .exactOptional(),
        Municipality: z
          .intersection(
            MunicipalitySchema,
            z.any().meta({ description: 'The municipality for the address.' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' Information about an address. ' }),
  }),
  response: UpdateSiteAddressOutputSchema,
})

export const patchSitesSiteIdRackPhysicalPropertiesHandler = defineHandler({
  param: z.object({
    SiteId: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the site.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PowerDrawKva: z
      .enum(['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA'])
      .meta({
        description:
          'The power draw, in kVA, available at the hardware placement position for the rack.',
      })
      .exactOptional(),
    PowerPhase: z
      .enum(['SINGLE_PHASE', 'THREE_PHASE'])
      .meta({
        description:
          '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
      })
      .exactOptional(),
    PowerConnector: z
      .enum(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W'])
      .meta({
        description:
          '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
      })
      .exactOptional(),
    PowerFeedDrop: z
      .enum(['ABOVE_RACK', 'BELOW_RACK'])
      .meta({ description: 'Indicates whether the power feed comes above or below the rack. ' })
      .exactOptional(),
    UplinkGbps: z
      .enum(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G'])
      .meta({
        description: 'The uplink speed the rack should support for the connection to the Region. ',
      })
      .exactOptional(),
    UplinkCount: z
      .enum([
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
      ])
      .meta({
        description:
          '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
      })
      .exactOptional(),
    FiberOpticCableType: z
      .enum(['SINGLE_MODE', 'MULTI_MODE'])
      .meta({
        description: 'The type of fiber that you will use to attach the Outpost to your network. ',
      })
      .exactOptional(),
    OpticalStandard: z
      .enum([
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
      ])
      .meta({
        description:
          '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
      })
      .exactOptional(),
    MaximumSupportedWeightLbs: z
      .enum(['NO_LIMIT', 'MAX_1400_LBS', 'MAX_1600_LBS', 'MAX_1800_LBS', 'MAX_2000_LBS'])
      .meta({
        description:
          'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
      })
      .exactOptional(),
  }),
  response: UpdateSiteRackPhysicalPropertiesOutputSchema,
})

export const getCatalogItemCatalogItemIdHandler = defineHandler({
  param: z.object({
    CatalogItemId: z
      .string()
      .regex(/OR-[A-Z0-9]{7}/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCatalogItemOutputSchema,
})

export const getCatalogItemsHandler = defineHandler({
  query: z.object({
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
    ItemClassFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CatalogItemClassSchema),
      )
      .exactOptional(),
    SupportedStorageFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SupportedStorageEnumSchema),
      )
      .exactOptional(),
    EC2FamilyFilter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FamilySchema),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCatalogItemsOutputSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: z.object({
    ConnectionId: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
      .min(1)
      .max(1024),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectionResponseSchema,
})

export const postConnectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceSerialNumber: z
      .string()
      .regex(/^(\w+)$/)
      .min(1)
      .max(100)
      .meta({ description: ' The serial number of the dongle. ' }),
    AssetId: z
      .string()
      .regex(/^(\w+)$/)
      .min(1)
      .max(100)
      .meta({ description: ' The ID of the Outpost server. ' }),
    ClientPublicKey: z
      .string()
      .regex(/^[a-zA-Z0-9\/+]{43}=$/)
      .length(44)
      .meta({ description: ' The public key of the client. ' }),
    NetworkInterfaceDeviceIndex: z
      .int()
      .min(0)
      .max(1)
      .meta({ description: ' The device index of the network interface on the Outpost server. ' }),
  }),
  response: StartConnectionResponseSchema,
})

export const getListOrdersHandler = defineHandler({
  query: z.object({
    OutpostIdentifierFilter: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
      .min(1)
      .max(180)
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/^(\d+)##(\S+)$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The pagination token.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'The maximum page size.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOrdersOutputSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/)
      .max(1011),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/)
      .max(1011),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags to add to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/)
      .max(1011),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
