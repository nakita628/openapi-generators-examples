import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CancelOrderOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelOrderOutput' }),
)

export type CancelOrderOutput = v.InferOutput<typeof CancelOrderOutputSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const OutpostIdOnlySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^op-[a-f0-9]{17}$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'OutpostIdOnly' }),
)

export type OutpostIdOnly = v.InferOutput<typeof OutpostIdOnlySchema>

export const OrderIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/oo-[a-f0-9]{17}$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'OrderId' }),
)

export type OrderId = v.InferOutput<typeof OrderIdSchema>

export const OrderStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'OrderStatus' }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const SkuCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/OR-[A-Z0-9]{7}/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'SkuCode' }),
)

export type SkuCode = v.InferOutput<typeof SkuCodeSchema>

export const LineItemIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/ooi-[a-f0-9]{17}/)),
  v.metadata({ ref: 'LineItemId' }),
)

export type LineItemId = v.InferOutput<typeof LineItemIdSchema>

export const LineItemQuantitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'LineItemQuantity' }),
)

export type LineItemQuantity = v.InferOutput<typeof LineItemQuantitySchema>

export const LineItemStatusSchema = v.pipe(
  v.picklist([
    'PREPARING',
    'BUILDING',
    'SHIPPED',
    'DELIVERED',
    'INSTALLING',
    'INSTALLED',
    'ERROR',
    'CANCELLED',
    'REPLACED',
  ]),
  v.metadata({ ref: 'LineItemStatus' }),
)

export type LineItemStatus = v.InferOutput<typeof LineItemStatusSchema>

export const TrackingIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.minCodePoints(6), v.maxCodePoints(42)),
  v.metadata({ ref: 'TrackingId' }),
)

export type TrackingId = v.InferOutput<typeof TrackingIdSchema>

export const ShipmentCarrierSchema = v.pipe(
  v.picklist(['DHL', 'DBS', 'FEDEX', 'UPS']),
  v.metadata({ ref: 'ShipmentCarrier' }),
)

export type ShipmentCarrier = v.InferOutput<typeof ShipmentCarrierSchema>

export const ShipmentInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShipmentTrackingNumber: v.intersect([
          TrackingIdSchema,
          v.pipe(v.any(), v.description(' The tracking number of the shipment. ')),
        ]),
        ShipmentCarrier: v.intersect([
          ShipmentCarrierSchema,
          v.pipe(v.any(), v.description(' The carrier of the shipment. ')),
        ]),
      }),
    ),
    v.description(' Information about a line item shipment. '),
  ),
  v.metadata({ ref: 'ShipmentInformation' }),
)

export type ShipmentInformation = v.InferOutput<typeof ShipmentInformationSchema>

export const AssetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AssetId' }),
)

export type AssetId = v.InferOutput<typeof AssetIdSchema>

export const MacAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/), v.codePoints(17)),
  v.metadata({ ref: 'MacAddress' }),
)

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const MacAddressListSchema = v.pipe(
  v.array(MacAddressSchema),
  v.metadata({ ref: 'MacAddressList' }),
)

export type MacAddressList = v.InferOutput<typeof MacAddressListSchema>

export const LineItemAssetInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssetId: v.intersect([
          AssetIdSchema,
          v.pipe(v.any(), v.description(' The ID of the asset. ')),
        ]),
        MacAddressList: v.intersect([
          MacAddressListSchema,
          v.pipe(v.any(), v.description(' The MAC addresses of the asset. ')),
        ]),
      }),
    ),
    v.description(' Information about a line item asset. '),
  ),
  v.metadata({ ref: 'LineItemAssetInformation' }),
)

export type LineItemAssetInformation = v.InferOutput<typeof LineItemAssetInformationSchema>

export const LineItemAssetInformationListSchema = v.pipe(
  v.array(LineItemAssetInformationSchema),
  v.metadata({ ref: 'LineItemAssetInformationList' }),
)

export type LineItemAssetInformationList = v.InferOutput<typeof LineItemAssetInformationListSchema>

export const LineItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CatalogItemId: v.intersect([
          SkuCodeSchema,
          v.pipe(v.any(), v.description(' The ID of the catalog item. ')),
        ]),
        LineItemId: v.intersect([
          LineItemIdSchema,
          v.pipe(v.any(), v.description('The ID of the line item.')),
        ]),
        Quantity: v.intersect([
          LineItemQuantitySchema,
          v.pipe(v.any(), v.description('The quantity of the line item.')),
        ]),
        Status: v.intersect([
          LineItemStatusSchema,
          v.pipe(v.any(), v.description('The status of the line item.')),
        ]),
        ShipmentInformation: v.intersect([
          ShipmentInformationSchema,
          v.pipe(v.any(), v.description(' Information about a line item shipment. ')),
        ]),
        AssetInformationList: v.intersect([
          LineItemAssetInformationListSchema,
          v.pipe(v.any(), v.description(' Information about assets. ')),
        ]),
        PreviousLineItemId: v.intersect([
          LineItemIdSchema,
          v.pipe(v.any(), v.description('The ID of the previous line item.')),
        ]),
        PreviousOrderId: v.intersect([
          OrderIdSchema,
          v.pipe(v.any(), v.description('The ID of the previous order.')),
        ]),
      }),
    ),
    v.description('Information about a line item.'),
  ),
  v.metadata({ ref: 'LineItem' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const LineItemListDefinitionSchema = v.pipe(
  v.array(LineItemSchema),
  v.metadata({ ref: 'LineItemListDefinition' }),
)

export type LineItemListDefinition = v.InferOutput<typeof LineItemListDefinitionSchema>

export const PaymentOptionSchema = v.pipe(
  v.picklist(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']),
  v.metadata({ ref: 'PaymentOption' }),
)

export type PaymentOption = v.InferOutput<typeof PaymentOptionSchema>

export const ISO8601TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ISO8601Timestamp' }),
)

export type ISO8601Timestamp = v.InferOutput<typeof ISO8601TimestampSchema>

export const PaymentTermSchema = v.pipe(
  v.picklist(['THREE_YEARS', 'ONE_YEAR']),
  v.metadata({ ref: 'PaymentTerm' }),
)

export type PaymentTerm = v.InferOutput<typeof PaymentTermSchema>

export const OrderTypeSchema = v.pipe(
  v.picklist(['OUTPOST', 'REPLACEMENT']),
  v.metadata({ ref: 'OrderType' }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const OrderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutpostId: v.intersect([
          OutpostIdOnlySchema,
          v.pipe(v.any(), v.description(' The ID of the Outpost in the order. ')),
        ]),
        OrderId: v.intersect([
          OrderIdSchema,
          v.pipe(v.any(), v.description('The ID of the order.')),
        ]),
        Status: v.intersect([
          OrderStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. To get more details, see the line item status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following status are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
            ),
          ),
        ]),
        LineItems: v.intersect([
          LineItemListDefinitionSchema,
          v.pipe(v.any(), v.description('The line items for the order')),
        ]),
        PaymentOption: v.intersect([
          PaymentOptionSchema,
          v.pipe(v.any(), v.description('The payment option for the order.')),
        ]),
        OrderSubmissionDate: v.intersect([
          ISO8601TimestampSchema,
          v.pipe(v.any(), v.description('The submission date for the order.')),
        ]),
        OrderFulfilledDate: v.intersect([
          ISO8601TimestampSchema,
          v.pipe(v.any(), v.description('The fulfillment date of the order.')),
        ]),
        PaymentTerm: v.intersect([
          PaymentTermSchema,
          v.pipe(v.any(), v.description('The payment term.')),
        ]),
        OrderType: v.intersect([
          OrderTypeSchema,
          v.pipe(v.any(), v.description('The type of order.')),
        ]),
      }),
    ),
    v.description('Information about an order.'),
  ),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const CreateOrderOutputSchema = v.pipe(
  v.partial(
    v.object({
      Order: v.intersect([
        OrderSchema,
        v.pipe(v.any(), v.description('Information about this order.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateOrderOutput' }),
)

export type CreateOrderOutput = v.InferOutput<typeof CreateOrderOutputSchema>

export const LineItemRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CatalogItemId: v.intersect([
          SkuCodeSchema,
          v.pipe(v.any(), v.description('The ID of the catalog item.')),
        ]),
        Quantity: v.intersect([
          LineItemQuantitySchema,
          v.pipe(v.any(), v.description('The quantity of a line item request.')),
        ]),
      }),
    ),
    v.description('Information about a line item request.'),
  ),
  v.metadata({ ref: 'LineItemRequest' }),
)

export type LineItemRequest = v.InferOutput<typeof LineItemRequestSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const OutpostIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
    v.minCodePoints(1),
    v.maxCodePoints(180),
  ),
  v.metadata({ ref: 'OutpostId' }),
)

export type OutpostId = v.InferOutput<typeof OutpostIdSchema>

export const OwnerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12)),
    v.description('The Amazon Web Services account ID of the Outpost owner.'),
  ),
  v.metadata({ ref: 'OwnerId' }),
)

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const OutpostArnSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    v.description('The Amazon Resource Name (ARN) of the Outpost.'),
  ),
  v.metadata({ ref: 'OutpostArn' }),
)

export type OutpostArn = v.InferOutput<typeof OutpostArnSchema>

export const SiteIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    v.description('The ID of the site.'),
  ),
  v.metadata({ ref: 'SiteId' }),
)

export type SiteId = v.InferOutput<typeof SiteIdSchema>

export const OutpostNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The name of the Outpost.'),
  ),
  v.metadata({ ref: 'OutpostName' }),
)

export type OutpostName = v.InferOutput<typeof OutpostNameSchema>

export const OutpostDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
    v.description('The description of the Outpost.'),
  ),
  v.metadata({ ref: 'OutpostDescription' }),
)

export type OutpostDescription = v.InferOutput<typeof OutpostDescriptionSchema>

export const LifeCycleStatusSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[ A-Za-z]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
    v.description('The life cycle status.'),
  ),
  v.metadata({ ref: 'LifeCycleStatus' }),
)

export type LifeCycleStatus = v.InferOutput<typeof LifeCycleStatusSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/),
      v.minCodePoints(1),
      v.maxCodePoints(1000),
    ),
    v.description('The Availability Zone.'),
  ),
  v.metadata({ ref: 'AvailabilityZone' }),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZoneIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    v.description('The ID of the Availability Zone.'),
  ),
  v.metadata({ ref: 'AvailabilityZoneId' }),
)

export type AvailabilityZoneId = v.InferOutput<typeof AvailabilityZoneIdSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S \n]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const SiteArnSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/(os-[a-f0-9]{17})$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    v.description('The Amazon Resource Name (ARN) of the site.'),
  ),
  v.metadata({ ref: 'SiteArn' }),
)

export type SiteArn = v.InferOutput<typeof SiteArnSchema>

export const SupportedHardwareTypeSchema = v.pipe(
  v.picklist(['RACK', 'SERVER']),
  v.metadata({ ref: 'SupportedHardwareType' }),
)

export type SupportedHardwareType = v.InferOutput<typeof SupportedHardwareTypeSchema>

export const OutpostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutpostId: v.intersect([
          OutpostIdSchema,
          v.pipe(v.any(), v.description(' The ID of the Outpost. ')),
        ]),
        OwnerId: OwnerIdSchema,
        OutpostArn: OutpostArnSchema,
        SiteId: SiteIdSchema,
        Name: OutpostNameSchema,
        Description: OutpostDescriptionSchema,
        LifeCycleStatus: LifeCycleStatusSchema,
        AvailabilityZone: AvailabilityZoneSchema,
        AvailabilityZoneId: AvailabilityZoneIdSchema,
        Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The Outpost tags.'))]),
        SiteArn: SiteArnSchema,
        SupportedHardwareType: v.intersect([
          SupportedHardwareTypeSchema,
          v.pipe(v.any(), v.description(' The hardware type. ')),
        ]),
      }),
    ),
    v.description('Information about an Outpost.'),
  ),
  v.metadata({ ref: 'Outpost' }),
)

export type Outpost = v.InferOutput<typeof OutpostSchema>

export const CreateOutpostOutputSchema = v.pipe(
  v.partial(v.object({ Outpost: OutpostSchema })),
  v.metadata({ ref: 'CreateOutpostOutput' }),
)

export type CreateOutpostOutput = v.InferOutput<typeof CreateOutpostOutputSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12)),
    v.description('The ID of the Amazon Web Services account.'),
  ),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const SiteNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1000)),
    v.description('The name of the site.'),
  ),
  v.metadata({ ref: 'SiteName' }),
)

export type SiteName = v.InferOutput<typeof SiteNameSchema>

export const SiteDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1001)),
    v.description('The description of the site.'),
  ),
  v.metadata({ ref: 'SiteDescription' }),
)

export type SiteDescription = v.InferOutput<typeof SiteDescriptionSchema>

export const SiteNotesSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S \n]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'SiteNotes' }),
)

export type SiteNotes = v.InferOutput<typeof SiteNotesSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const StateOrRegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'StateOrRegion' }),
)

export type StateOrRegion = v.InferOutput<typeof StateOrRegionSchema>

export const CitySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'City' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const PowerDrawKvaSchema = v.pipe(
  v.picklist(['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA']),
  v.metadata({ ref: 'PowerDrawKva' }),
)

export type PowerDrawKva = v.InferOutput<typeof PowerDrawKvaSchema>

export const PowerPhaseSchema = v.pipe(
  v.picklist(['SINGLE_PHASE', 'THREE_PHASE']),
  v.metadata({ ref: 'PowerPhase' }),
)

export type PowerPhase = v.InferOutput<typeof PowerPhaseSchema>

export const PowerConnectorSchema = v.pipe(
  v.picklist(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W']),
  v.metadata({ ref: 'PowerConnector' }),
)

export type PowerConnector = v.InferOutput<typeof PowerConnectorSchema>

export const PowerFeedDropSchema = v.pipe(
  v.picklist(['ABOVE_RACK', 'BELOW_RACK']),
  v.metadata({ ref: 'PowerFeedDrop' }),
)

export type PowerFeedDrop = v.InferOutput<typeof PowerFeedDropSchema>

export const UplinkGbpsSchema = v.pipe(
  v.picklist(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G']),
  v.metadata({ ref: 'UplinkGbps' }),
)

export type UplinkGbps = v.InferOutput<typeof UplinkGbpsSchema>

export const UplinkCountSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'UplinkCount' }),
)

export type UplinkCount = v.InferOutput<typeof UplinkCountSchema>

export const FiberOpticCableTypeSchema = v.pipe(
  v.picklist(['SINGLE_MODE', 'MULTI_MODE']),
  v.metadata({ ref: 'FiberOpticCableType' }),
)

export type FiberOpticCableType = v.InferOutput<typeof FiberOpticCableTypeSchema>

export const OpticalStandardSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'OpticalStandard' }),
)

export type OpticalStandard = v.InferOutput<typeof OpticalStandardSchema>

export const MaximumSupportedWeightLbsSchema = v.pipe(
  v.picklist(['NO_LIMIT', 'MAX_1400_LBS', 'MAX_1600_LBS', 'MAX_1800_LBS', 'MAX_2000_LBS']),
  v.metadata({ ref: 'MaximumSupportedWeightLbs' }),
)

export type MaximumSupportedWeightLbs = v.InferOutput<typeof MaximumSupportedWeightLbsSchema>

export const RackPhysicalPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PowerDrawKva: v.intersect([
          PowerDrawKvaSchema,
          v.pipe(
            v.any(),
            v.description(
              'The power draw available at the hardware placement position for the rack. ',
            ),
          ),
        ]),
        PowerPhase: v.intersect([
          PowerPhaseSchema,
          v.pipe(v.any(), v.description('The power option that you can provide for hardware.')),
        ]),
        PowerConnector: v.intersect([
          PowerConnectorSchema,
          v.pipe(v.any(), v.description('The power connector for the hardware. ')),
        ]),
        PowerFeedDrop: v.intersect([
          PowerFeedDropSchema,
          v.pipe(v.any(), v.description('The position of the power feed.')),
        ]),
        UplinkGbps: v.intersect([
          UplinkGbpsSchema,
          v.pipe(
            v.any(),
            v.description('The uplink speed the rack supports for the connection to the Region. '),
          ),
        ]),
        UplinkCount: v.intersect([
          UplinkCountSchema,
          v.pipe(v.any(), v.description('The number of uplinks each Outpost network device.')),
        ]),
        FiberOpticCableType: v.intersect([
          FiberOpticCableTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of fiber used to attach the Outpost to the network. '),
          ),
        ]),
        OpticalStandard: v.intersect([
          OpticalStandardSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
            ),
          ),
        ]),
        MaximumSupportedWeightLbs: v.intersect([
          MaximumSupportedWeightLbsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
    ),
  ),
  v.metadata({ ref: 'RackPhysicalProperties' }),
)

export type RackPhysicalProperties = v.InferOutput<typeof RackPhysicalPropertiesSchema>

export const SiteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SiteId: SiteIdSchema,
        AccountId: AccountIdSchema,
        Name: SiteNameSchema,
        Description: SiteDescriptionSchema,
        Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The site tags.'))]),
        SiteArn: SiteArnSchema,
        Notes: v.intersect([
          SiteNotesSchema,
          v.pipe(v.any(), v.description(' Notes about a site. ')),
        ]),
        OperatingAddressCountryCode: v.intersect([
          CountryCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ISO-3166 two-letter country code where the hardware is installed and powered on. ',
            ),
          ),
        ]),
        OperatingAddressStateOrRegion: v.intersect([
          StateOrRegionSchema,
          v.pipe(
            v.any(),
            v.description(' State or region where the hardware is installed and powered on. '),
          ),
        ]),
        OperatingAddressCity: v.intersect([
          CitySchema,
          v.pipe(v.any(), v.description(' City where the hardware is installed and powered on. ')),
        ]),
        RackPhysicalProperties: v.intersect([
          RackPhysicalPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the physical and logistical details for a rack at the site. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a site.'),
  ),
  v.metadata({ ref: 'Site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const CreateSiteOutputSchema = v.pipe(
  v.partial(v.object({ Site: SiteSchema })),
  v.metadata({ ref: 'CreateSiteOutput' }),
)

export type CreateSiteOutput = v.InferOutput<typeof CreateSiteOutputSchema>

export const ContactNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ContactName' }),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const ContactPhoneNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'ContactPhoneNumber' }),
)

export type ContactPhoneNumber = v.InferOutput<typeof ContactPhoneNumberSchema>

export const AddressLine1Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(1), v.maxCodePoints(180)),
  v.metadata({ ref: 'AddressLine1' }),
)

export type AddressLine1 = v.InferOutput<typeof AddressLine1Schema>

export const AddressLine2Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(60)),
  v.metadata({ ref: 'AddressLine2' }),
)

export type AddressLine2 = v.InferOutput<typeof AddressLine2Schema>

export const AddressLine3Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(60)),
  v.metadata({ ref: 'AddressLine3' }),
)

export type AddressLine3 = v.InferOutput<typeof AddressLine3Schema>

export const DistrictOrCountySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*/), v.minCodePoints(1), v.maxCodePoints(60)),
  v.metadata({ ref: 'DistrictOrCounty' }),
)

export type DistrictOrCounty = v.InferOutput<typeof DistrictOrCountySchema>

export const PostalCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 -]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'PostalCode' }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const MunicipalitySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(180)),
  v.metadata({ ref: 'Municipality' }),
)

export type Municipality = v.InferOutput<typeof MunicipalitySchema>

export const DeleteOutpostOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteOutpostOutput' }),
)

export type DeleteOutpostOutput = v.InferOutput<typeof DeleteOutpostOutputSchema>

export const DeleteSiteOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSiteOutput' }),
)

export type DeleteSiteOutput = v.InferOutput<typeof DeleteSiteOutputSchema>

export const CatalogItemStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'DISCONTINUED']),
  v.metadata({ ref: 'CatalogItemStatus' }),
)

export type CatalogItemStatus = v.InferOutput<typeof CatalogItemStatusSchema>

export const FamilySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'Family' }),
)

export type Family = v.InferOutput<typeof FamilySchema>

export const MaxSizeSchema = v.pipe(v.string(), v.metadata({ ref: 'MaxSize' }))

export type MaxSize = v.InferOutput<typeof MaxSizeSchema>

export const QuantitySchema = v.pipe(v.string(), v.metadata({ ref: 'Quantity' }))

export type Quantity = v.InferOutput<typeof QuantitySchema>

export const EC2CapacitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Family: v.intersect([
          FamilySchema,
          v.pipe(v.any(), v.description(' The family of the EC2 capacity. ')),
        ]),
        MaxSize: v.intersect([
          MaxSizeSchema,
          v.pipe(v.any(), v.description(' The maximum size of the EC2 capacity. ')),
        ]),
        Quantity: v.intersect([
          QuantitySchema,
          v.pipe(v.any(), v.description(' The quantity of the EC2 capacity. ')),
        ]),
      }),
    ),
    v.description(' Information about EC2 capacity. '),
  ),
  v.metadata({ ref: 'EC2Capacity' }),
)

export type EC2Capacity = v.InferOutput<typeof EC2CapacitySchema>

export const EC2CapacityListDefinitionSchema = v.pipe(
  v.array(EC2CapacitySchema),
  v.metadata({ ref: 'EC2CapacityListDefinition' }),
)

export type EC2CapacityListDefinition = v.InferOutput<typeof EC2CapacityListDefinitionSchema>

export const CatalogItemPowerKvaSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'CatalogItemPowerKva' }),
)

export type CatalogItemPowerKva = v.InferOutput<typeof CatalogItemPowerKvaSchema>

export const CatalogItemWeightLbsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CatalogItemWeightLbs' }),
)

export type CatalogItemWeightLbs = v.InferOutput<typeof CatalogItemWeightLbsSchema>

export const SupportedUplinkGbpsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'SupportedUplinkGbps' }),
)

export type SupportedUplinkGbps = v.InferOutput<typeof SupportedUplinkGbpsSchema>

export const SupportedUplinkGbpsListDefinitionSchema = v.pipe(
  v.array(SupportedUplinkGbpsSchema),
  v.metadata({ ref: 'SupportedUplinkGbpsListDefinition' }),
)

export type SupportedUplinkGbpsListDefinition = v.InferOutput<
  typeof SupportedUplinkGbpsListDefinitionSchema
>

export const SupportedStorageEnumSchema = v.pipe(
  v.picklist(['EBS', 'S3']),
  v.metadata({ ref: 'SupportedStorageEnum' }),
)

export type SupportedStorageEnum = v.InferOutput<typeof SupportedStorageEnumSchema>

export const SupportedStorageListSchema = v.pipe(
  v.array(SupportedStorageEnumSchema),
  v.metadata({ ref: 'SupportedStorageList' }),
)

export type SupportedStorageList = v.InferOutput<typeof SupportedStorageListSchema>

export const CatalogItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CatalogItemId: v.intersect([
          SkuCodeSchema,
          v.pipe(v.any(), v.description(' The ID of the catalog item. ')),
        ]),
        ItemStatus: v.intersect([
          CatalogItemStatusSchema,
          v.pipe(v.any(), v.description(' The status of a catalog item. ')),
        ]),
        EC2Capacities: v.intersect([
          EC2CapacityListDefinitionSchema,
          v.pipe(v.any(), v.description(' Information about the EC2 capacity of an item. ')),
        ]),
        PowerKva: v.intersect([
          CatalogItemPowerKvaSchema,
          v.pipe(v.any(), v.description(' Information about the power draw of an item. ')),
        ]),
        WeightLbs: v.intersect([
          CatalogItemWeightLbsSchema,
          v.pipe(v.any(), v.description(' The weight of the item in pounds. ')),
        ]),
        SupportedUplinkGbps: v.intersect([
          SupportedUplinkGbpsListDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The uplink speed this catalog item requires for the connection to the Region. ',
            ),
          ),
        ]),
        SupportedStorage: v.intersect([
          SupportedStorageListSchema,
          v.pipe(v.any(), v.description(' The supported storage options for the catalog item. ')),
        ]),
      }),
    ),
    v.description(' Information about a catalog item. '),
  ),
  v.metadata({ ref: 'CatalogItem' }),
)

export type CatalogItem = v.InferOutput<typeof CatalogItemSchema>

export const GetCatalogItemOutputSchema = v.pipe(
  v.partial(
    v.object({
      CatalogItem: v.intersect([
        CatalogItemSchema,
        v.pipe(v.any(), v.description('Information about this catalog item.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCatalogItemOutput' }),
)

export type GetCatalogItemOutput = v.InferOutput<typeof GetCatalogItemOutputSchema>

export const ConnectionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9+\/=]{1,1024}$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'ConnectionId' }),
)

export type ConnectionId = v.InferOutput<typeof ConnectionIdSchema>

export const WireGuardPublicKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/+]{43}=$/), v.codePoints(44)),
  v.metadata({ ref: 'WireGuardPublicKey' }),
)

export type WireGuardPublicKey = v.InferOutput<typeof WireGuardPublicKeySchema>

export const ServerEndpointSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]{1,5}$/),
    v.minCodePoints(9),
    v.maxCodePoints(21),
  ),
  v.metadata({ ref: 'ServerEndpoint' }),
)

export type ServerEndpoint = v.InferOutput<typeof ServerEndpointSchema>

export const CIDRSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}\/[0-9]{1,2}$/),
    v.minCodePoints(9),
    v.maxCodePoints(18),
  ),
  v.metadata({ ref: 'CIDR' }),
)

export type CIDR = v.InferOutput<typeof CIDRSchema>

export const CIDRListSchema = v.pipe(v.array(CIDRSchema), v.metadata({ ref: 'CIDRList' }))

export type CIDRList = v.InferOutput<typeof CIDRListSchema>

export const ConnectionDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientPublicKey: v.intersect([
          WireGuardPublicKeySchema,
          v.pipe(v.any(), v.description(' The public key of the client. ')),
        ]),
        ServerPublicKey: v.intersect([
          WireGuardPublicKeySchema,
          v.pipe(v.any(), v.description(' The public key of the server. ')),
        ]),
        ServerEndpoint: v.intersect([
          ServerEndpointSchema,
          v.pipe(v.any(), v.description(' The endpoint for the server. ')),
        ]),
        ClientTunnelAddress: v.intersect([
          CIDRSchema,
          v.pipe(v.any(), v.description(' The client tunnel address. ')),
        ]),
        ServerTunnelAddress: v.intersect([
          CIDRSchema,
          v.pipe(v.any(), v.description(' The server tunnel address. ')),
        ]),
        AllowedIps: v.intersect([
          CIDRListSchema,
          v.pipe(v.any(), v.description(' The allowed IP addresses. ')),
        ]),
      }),
    ),
    v.description(' Information about a connection. '),
  ),
  v.metadata({ ref: 'ConnectionDetails' }),
)

export type ConnectionDetails = v.InferOutput<typeof ConnectionDetailsSchema>

export const GetConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionId: v.intersect([
        ConnectionIdSchema,
        v.pipe(v.any(), v.description(' The ID of the connection. ')),
      ]),
      ConnectionDetails: v.intersect([
        ConnectionDetailsSchema,
        v.pipe(v.any(), v.description(' Information about the connection. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionResponse' }),
)

export type GetConnectionResponse = v.InferOutput<typeof GetConnectionResponseSchema>

export const GetOrderOutputSchema = v.pipe(
  v.partial(v.object({ Order: OrderSchema })),
  v.metadata({ ref: 'GetOrderOutput' }),
)

export type GetOrderOutput = v.InferOutput<typeof GetOrderOutputSchema>

export const GetOutpostOutputSchema = v.pipe(
  v.partial(v.object({ Outpost: OutpostSchema })),
  v.metadata({ ref: 'GetOutpostOutput' }),
)

export type GetOutpostOutput = v.InferOutput<typeof GetOutpostOutputSchema>

export const InstanceTypeSchema = v.pipe(
  v.pipe(v.string(), v.description('The instance type.')),
  v.metadata({ ref: 'InstanceType' }),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const InstanceTypeItemSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ InstanceType: InstanceTypeSchema })),
    v.description('Information about an instance type.'),
  ),
  v.metadata({ ref: 'InstanceTypeItem' }),
)

export type InstanceTypeItem = v.InferOutput<typeof InstanceTypeItemSchema>

export const InstanceTypeListDefinitionSchema = v.pipe(
  v.pipe(v.array(InstanceTypeItemSchema), v.description('Information about the instance types.')),
  v.metadata({ ref: 'InstanceTypeListDefinition' }),
)

export type InstanceTypeListDefinition = v.InferOutput<typeof InstanceTypeListDefinitionSchema>

export const TokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(\d+)##(\S+)$/), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description('The pagination token.'),
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const GetOutpostInstanceTypesOutputSchema = v.pipe(
  v.partial(
    v.object({
      InstanceTypes: InstanceTypeListDefinitionSchema,
      NextToken: TokenSchema,
      OutpostId: v.intersect([
        OutpostIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Outpost. ')),
      ]),
      OutpostArn: OutpostArnSchema,
    }),
  ),
  v.metadata({ ref: 'GetOutpostInstanceTypesOutput' }),
)

export type GetOutpostInstanceTypesOutput = v.InferOutput<
  typeof GetOutpostInstanceTypesOutputSchema
>

export const GetSiteOutputSchema = v.pipe(
  v.partial(v.object({ Site: SiteSchema })),
  v.metadata({ ref: 'GetSiteOutput' }),
)

export type GetSiteOutput = v.InferOutput<typeof GetSiteOutputSchema>

export const AddressTypeSchema = v.pipe(
  v.picklist(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS']),
  v.metadata({ ref: 'AddressType' }),
)

export type AddressType = v.InferOutput<typeof AddressTypeSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.object({
      ContactName: v.optional(
        v.intersect([
          ContactNameSchema,
          v.pipe(v.any(), v.description('The name of the contact.')),
        ]),
      ),
      ContactPhoneNumber: v.optional(
        v.intersect([
          ContactPhoneNumberSchema,
          v.pipe(v.any(), v.description('The phone number of the contact.')),
        ]),
      ),
      AddressLine1: v.intersect([
        AddressLine1Schema,
        v.pipe(v.any(), v.description('The first line of the address.')),
      ]),
      AddressLine2: v.optional(
        v.intersect([
          AddressLine2Schema,
          v.pipe(v.any(), v.description('The second line of the address.')),
        ]),
      ),
      AddressLine3: v.optional(
        v.intersect([
          AddressLine3Schema,
          v.pipe(v.any(), v.description('The third line of the address.')),
        ]),
      ),
      City: v.intersect([CitySchema, v.pipe(v.any(), v.description('The city for the address.'))]),
      StateOrRegion: v.intersect([
        StateOrRegionSchema,
        v.pipe(v.any(), v.description('The state for the address.')),
      ]),
      DistrictOrCounty: v.optional(
        v.intersect([
          DistrictOrCountySchema,
          v.pipe(v.any(), v.description('The district or county for the address.')),
        ]),
      ),
      PostalCode: v.intersect([
        PostalCodeSchema,
        v.pipe(v.any(), v.description('The postal code for the address.')),
      ]),
      CountryCode: v.intersect([
        CountryCodeSchema,
        v.pipe(v.any(), v.description('The ISO-3166 two-letter country code for the address.')),
      ]),
      Municipality: v.optional(
        v.intersect([
          MunicipalitySchema,
          v.pipe(v.any(), v.description('The municipality for the address.')),
        ]),
      ),
    }),
    v.description(' Information about an address. '),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const GetSiteAddressOutputSchema = v.pipe(
  v.partial(
    v.object({
      SiteId: SiteIdSchema,
      AddressType: v.intersect([
        AddressTypeSchema,
        v.pipe(v.any(), v.description('The type of the address you receive. ')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description(' Information about the address. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSiteAddressOutput' }),
)

export type GetSiteAddressOutput = v.InferOutput<typeof GetSiteAddressOutputSchema>

export const RackIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S \n]+$/), v.minCodePoints(5), v.maxCodePoints(20)),
  v.metadata({ ref: 'RackId' }),
)

export type RackId = v.InferOutput<typeof RackIdSchema>

export const AssetTypeSchema = v.pipe(v.literal('COMPUTE'), v.metadata({ ref: 'AssetType' }))

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const HostIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'HostId' }),
)

export type HostId = v.InferOutput<typeof HostIdSchema>

export const ComputeAssetStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'ISOLATED', 'RETIRING']),
  v.metadata({ ref: 'ComputeAssetState' }),
)

export type ComputeAssetState = v.InferOutput<typeof ComputeAssetStateSchema>

export const ComputeAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HostId: v.intersect([
          HostIdSchema,
          v.pipe(v.any(), v.description(' The host ID of the Dedicated Host on the asset. ')),
        ]),
        State: v.intersect([
          ComputeAssetStateSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The state.</p> <ul> <li> <p>ACTIVE - The asset is available and can provide capacity for new compute resources.</p> </li> <li> <p>ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute resources. Existing compute resources on the asset are not affected.</p> </li> <li> <p>RETIRING - The underlying hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web Services sends notifications for resources that must be stopped before the asset can be replaced.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about compute hardware assets. '),
  ),
  v.metadata({ ref: 'ComputeAttributes' }),
)

export type ComputeAttributes = v.InferOutput<typeof ComputeAttributesSchema>

export const RackElevationSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(99),
  ),
  v.metadata({ ref: 'RackElevation' }),
)

export type RackElevation = v.InferOutput<typeof RackElevationSchema>

export const AssetLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RackElevation: v.intersect([
          RackElevationSchema,
          v.pipe(
            v.any(),
            v.description(' The position of an asset in a rack measured in rack units. '),
          ),
        ]),
      }),
    ),
    v.description(' Information about the position of the asset in a rack. '),
  ),
  v.metadata({ ref: 'AssetLocation' }),
)

export type AssetLocation = v.InferOutput<typeof AssetLocationSchema>

export const AssetInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssetId: v.intersect([
          AssetIdSchema,
          v.pipe(v.any(), v.description(' The ID of the asset. ')),
        ]),
        RackId: v.intersect([
          RackIdSchema,
          v.pipe(v.any(), v.description(' The rack ID of the asset. ')),
        ]),
        AssetType: v.intersect([
          AssetTypeSchema,
          v.pipe(v.any(), v.description(' The type of the asset. ')),
        ]),
        ComputeAttributes: v.intersect([
          ComputeAttributesSchema,
          v.pipe(v.any(), v.description(' Information about compute hardware assets. ')),
        ]),
        AssetLocation: v.intersect([
          AssetLocationSchema,
          v.pipe(v.any(), v.description(' The position of an asset in a rack. ')),
        ]),
      }),
    ),
    v.description(' Information about hardware assets. '),
  ),
  v.metadata({ ref: 'AssetInfo' }),
)

export type AssetInfo = v.InferOutput<typeof AssetInfoSchema>

export const AssetListDefinitionSchema = v.pipe(
  v.array(AssetInfoSchema),
  v.metadata({ ref: 'AssetListDefinition' }),
)

export type AssetListDefinition = v.InferOutput<typeof AssetListDefinitionSchema>

export const ListAssetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Assets: v.intersect([
        AssetListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the hardware assets.')),
      ]),
      NextToken: TokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListAssetsOutput' }),
)

export type ListAssetsOutput = v.InferOutput<typeof ListAssetsOutputSchema>

export const AssetStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'RETIRING']),
  v.metadata({ ref: 'AssetState' }),
)

export type AssetState = v.InferOutput<typeof AssetStateSchema>

export const CatalogItemListDefinitionSchema = v.pipe(
  v.array(CatalogItemSchema),
  v.metadata({ ref: 'CatalogItemListDefinition' }),
)

export type CatalogItemListDefinition = v.InferOutput<typeof CatalogItemListDefinitionSchema>

export const ListCatalogItemsOutputSchema = v.pipe(
  v.partial(
    v.object({
      CatalogItems: v.intersect([
        CatalogItemListDefinitionSchema,
        v.pipe(v.any(), v.description('Information about the catalog items.')),
      ]),
      NextToken: TokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListCatalogItemsOutput' }),
)

export type ListCatalogItemsOutput = v.InferOutput<typeof ListCatalogItemsOutputSchema>

export const CatalogItemClassSchema = v.pipe(
  v.picklist(['RACK', 'SERVER']),
  v.metadata({ ref: 'CatalogItemClass' }),
)

export type CatalogItemClass = v.InferOutput<typeof CatalogItemClassSchema>

export const LineItemStatusCountsSchema = v.pipe(
  v.record(v.string(), LineItemQuantitySchema),
  v.metadata({ ref: 'LineItemStatusCounts' }),
)

export type LineItemStatusCounts = v.InferOutput<typeof LineItemStatusCountsSchema>

export const OrderSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutpostId: v.intersect([
          OutpostIdOnlySchema,
          v.pipe(v.any(), v.description(' The ID of the Outpost. ')),
        ]),
        OrderId: v.intersect([
          OrderIdSchema,
          v.pipe(v.any(), v.description(' The ID of the order. ')),
        ]),
        OrderType: v.intersect([
          OrderTypeSchema,
          v.pipe(v.any(), v.description('The type of order.')),
        ]),
        Status: v.intersect([
          OrderStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the order.</p> <ul> <li> <p> <code>PREPARING</code> - Order is received and is being prepared.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Order is either being built, shipped, or installed. For more information, see the <code>LineItem</code> status.</p> </li> <li> <p> <code>COMPLETED</code> - Order is complete.</p> </li> <li> <p> <code>CANCELLED</code> - Order is cancelled.</p> </li> <li> <p> <code>ERROR</code> - Customer should contact support.</p> </li> </ul> <note> <p>The following statuses are deprecated: <code>RECEIVED</code>, <code>PENDING</code>, <code>PROCESSING</code>, <code>INSTALLING</code>, and <code>FULFILLED</code>. </p> </note>',
            ),
          ),
        ]),
        LineItemCountsByStatus: v.intersect([
          LineItemStatusCountsSchema,
          v.pipe(v.any(), v.description(' The status of all line items in the order. ')),
        ]),
        OrderSubmissionDate: v.intersect([
          ISO8601TimestampSchema,
          v.pipe(v.any(), v.description(' The submission date for the order. ')),
        ]),
        OrderFulfilledDate: v.intersect([
          ISO8601TimestampSchema,
          v.pipe(v.any(), v.description(' The fulfilment date for the order. ')),
        ]),
      }),
    ),
    v.description(' A summary of line items in your order. '),
  ),
  v.metadata({ ref: 'OrderSummary' }),
)

export type OrderSummary = v.InferOutput<typeof OrderSummarySchema>

export const OrderSummaryListDefinitionSchema = v.pipe(
  v.array(OrderSummarySchema),
  v.metadata({ ref: 'OrderSummaryListDefinition' }),
)

export type OrderSummaryListDefinition = v.InferOutput<typeof OrderSummaryListDefinitionSchema>

export const ListOrdersOutputSchema = v.pipe(
  v.partial(
    v.object({
      Orders: v.intersect([
        OrderSummaryListDefinitionSchema,
        v.pipe(v.any(), v.description(' Information about the orders. ')),
      ]),
      NextToken: TokenSchema,
    }),
  ),
  v.metadata({ ref: 'ListOrdersOutput' }),
)

export type ListOrdersOutput = v.InferOutput<typeof ListOrdersOutputSchema>

export const OutpostListDefinitionSchema = v.pipe(
  v.pipe(v.array(OutpostSchema), v.description('Information about the Outposts.')),
  v.metadata({ ref: 'outpostListDefinition' }),
)

export type OutpostListDefinition = v.InferOutput<typeof OutpostListDefinitionSchema>

export const ListOutpostsOutputSchema = v.pipe(
  v.partial(v.object({ Outposts: OutpostListDefinitionSchema, NextToken: TokenSchema })),
  v.metadata({ ref: 'ListOutpostsOutput' }),
)

export type ListOutpostsOutput = v.InferOutput<typeof ListOutpostsOutputSchema>

export const SiteListDefinitionSchema = v.pipe(
  v.pipe(v.array(SiteSchema), v.description('Information about the sites.')),
  v.metadata({ ref: 'siteListDefinition' }),
)

export type SiteListDefinition = v.InferOutput<typeof SiteListDefinitionSchema>

export const ListSitesOutputSchema = v.pipe(
  v.partial(v.object({ Sites: SiteListDefinitionSchema, NextToken: TokenSchema })),
  v.metadata({ ref: 'ListSitesOutput' }),
)

export type ListSitesOutput = v.InferOutput<typeof ListSitesOutputSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The resource tags.'))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UnderlayIpAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9]{1,3}\.){3}[0-9]{1,3}$/),
    v.minCodePoints(7),
    v.maxCodePoints(15),
  ),
  v.metadata({ ref: 'UnderlayIpAddress' }),
)

export type UnderlayIpAddress = v.InferOutput<typeof UnderlayIpAddressSchema>

export const StartConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionId: v.intersect([
        ConnectionIdSchema,
        v.pipe(v.any(), v.description(' The ID of the connection. ')),
      ]),
      UnderlayIpAddress: v.intersect([
        UnderlayIpAddressSchema,
        v.pipe(v.any(), v.description(' The underlay IP address. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartConnectionResponse' }),
)

export type StartConnectionResponse = v.InferOutput<typeof StartConnectionResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateOutpostOutputSchema = v.pipe(
  v.partial(v.object({ Outpost: OutpostSchema })),
  v.metadata({ ref: 'UpdateOutpostOutput' }),
)

export type UpdateOutpostOutput = v.InferOutput<typeof UpdateOutpostOutputSchema>

export const UpdateSiteOutputSchema = v.pipe(
  v.partial(v.object({ Site: SiteSchema })),
  v.metadata({ ref: 'UpdateSiteOutput' }),
)

export type UpdateSiteOutput = v.InferOutput<typeof UpdateSiteOutputSchema>

export const UpdateSiteAddressOutputSchema = v.pipe(
  v.partial(
    v.object({
      AddressType: v.intersect([
        AddressTypeSchema,
        v.pipe(v.any(), v.description(' The type of the address. ')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description(' Information about an address. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSiteAddressOutput' }),
)

export type UpdateSiteAddressOutput = v.InferOutput<typeof UpdateSiteAddressOutputSchema>

export const UpdateSiteRackPhysicalPropertiesOutputSchema = v.pipe(
  v.partial(v.object({ Site: SiteSchema })),
  v.metadata({ ref: 'UpdateSiteRackPhysicalPropertiesOutput' }),
)

export type UpdateSiteRackPhysicalPropertiesOutput = v.InferOutput<
  typeof UpdateSiteRackPhysicalPropertiesOutputSchema
>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const AvailabilityZoneIdListSchema = v.pipe(
  v.pipe(v.array(AvailabilityZoneIdSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'AvailabilityZoneIdList' }),
)

export type AvailabilityZoneIdList = v.InferOutput<typeof AvailabilityZoneIdListSchema>

export const AvailabilityZoneListSchema = v.pipe(
  v.pipe(v.array(AvailabilityZoneSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'AvailabilityZoneList' }),
)

export type AvailabilityZoneList = v.InferOutput<typeof AvailabilityZoneListSchema>

export const CancelOrderInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelOrderInput' }),
)

export type CancelOrderInput = v.InferOutput<typeof CancelOrderInputSchema>

export const CatalogItemClassListSchema = v.pipe(
  v.array(CatalogItemClassSchema),
  v.metadata({ ref: 'CatalogItemClassList' }),
)

export type CatalogItemClassList = v.InferOutput<typeof CatalogItemClassListSchema>

export const CityListSchema = v.pipe(v.array(CitySchema), v.metadata({ ref: 'CityList' }))

export type CityList = v.InferOutput<typeof CityListSchema>

export const CountryCodeListSchema = v.pipe(
  v.array(CountryCodeSchema),
  v.metadata({ ref: 'CountryCodeList' }),
)

export type CountryCodeList = v.InferOutput<typeof CountryCodeListSchema>

export const OutpostIdentifierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
    v.minCodePoints(1),
    v.maxCodePoints(180),
  ),
  v.metadata({ ref: 'OutpostIdentifier' }),
)

export type OutpostIdentifier = v.InferOutput<typeof OutpostIdentifierSchema>

export const LineItemRequestListDefinitionSchema = v.pipe(
  v.pipe(v.array(LineItemRequestSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'LineItemRequestListDefinition' }),
)

export type LineItemRequestListDefinition = v.InferOutput<
  typeof LineItemRequestListDefinitionSchema
>

export const CreateOrderInputSchema = v.pipe(
  v.object({
    OutpostIdentifier: v.intersect([
      OutpostIdentifierSchema,
      v.pipe(v.any(), v.description(' The ID or the Amazon Resource Name (ARN) of the Outpost. ')),
    ]),
    LineItems: v.intersect([
      LineItemRequestListDefinitionSchema,
      v.pipe(v.any(), v.description('The line items that make up the order.')),
    ]),
    PaymentOption: v.intersect([
      PaymentOptionSchema,
      v.pipe(v.any(), v.description('The payment option.')),
    ]),
    PaymentTerm: v.optional(
      v.intersect([PaymentTermSchema, v.pipe(v.any(), v.description('The payment terms.'))]),
    ),
  }),
  v.metadata({ ref: 'CreateOrderInput' }),
)

export type CreateOrderInput = v.InferOutput<typeof CreateOrderInputSchema>

export const CreateOutpostInputSchema = v.pipe(
  v.object({
    Name: OutpostNameSchema,
    Description: v.optional(OutpostDescriptionSchema),
    SiteId: v.intersect([
      SiteIdSchema,
      v.pipe(v.any(), v.description(' The ID or the Amazon Resource Name (ARN) of the site. ')),
    ]),
    AvailabilityZone: v.optional(AvailabilityZoneSchema),
    AvailabilityZoneId: v.optional(AvailabilityZoneIdSchema),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to apply to the Outpost.')),
      ]),
    ),
    SupportedHardwareType: v.optional(
      v.intersect([
        SupportedHardwareTypeSchema,
        v.pipe(v.any(), v.description(' The type of hardware for this Outpost. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateOutpostInput' }),
)

export type CreateOutpostInput = v.InferOutput<typeof CreateOutpostInputSchema>

export const CreateSiteInputSchema = v.pipe(
  v.object({
    Name: SiteNameSchema,
    Description: v.optional(SiteDescriptionSchema),
    Notes: v.optional(
      v.intersect([
        SiteNotesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description(' The tags to apply to a site. '))]),
    ),
    OperatingAddress: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The location to install and power on the hardware. This address might be different from the shipping address. ',
          ),
        ),
      ]),
    ),
    ShippingAddress: v.optional(
      v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The location to ship the hardware. This address might be different from the operating address. ',
          ),
        ),
      ]),
    ),
    RackPhysicalProperties: v.optional(
      v.intersect([
        RackPhysicalPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information about the physical and logistical details for the rack at this site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSiteInput' }),
)

export type CreateSiteInput = v.InferOutput<typeof CreateSiteInputSchema>

export const DeleteOutpostInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteOutpostInput' }),
)

export type DeleteOutpostInput = v.InferOutput<typeof DeleteOutpostInputSchema>

export const DeleteSiteInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSiteInput' }),
)

export type DeleteSiteInput = v.InferOutput<typeof DeleteSiteInputSchema>

export const DeviceSerialNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DeviceSerialNumber' }),
)

export type DeviceSerialNumber = v.InferOutput<typeof DeviceSerialNumberSchema>

export const EC2FamilyListSchema = v.pipe(
  v.array(FamilySchema),
  v.metadata({ ref: 'EC2FamilyList' }),
)

export type EC2FamilyList = v.InferOutput<typeof EC2FamilyListSchema>

export const GetCatalogItemInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCatalogItemInput' }),
)

export type GetCatalogItemInput = v.InferOutput<typeof GetCatalogItemInputSchema>

export const GetConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectionRequest' }),
)

export type GetConnectionRequest = v.InferOutput<typeof GetConnectionRequestSchema>

export const GetOrderInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOrderInput' }),
)

export type GetOrderInput = v.InferOutput<typeof GetOrderInputSchema>

export const GetOutpostInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOutpostInput' }),
)

export type GetOutpostInput = v.InferOutput<typeof GetOutpostInputSchema>

export const MaxResults1000Schema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
    v.description('The maximum page size.'),
  ),
  v.metadata({ ref: 'MaxResults1000' }),
)

export type MaxResults1000 = v.InferOutput<typeof MaxResults1000Schema>

export const GetOutpostInstanceTypesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOutpostInstanceTypesInput' }),
)

export type GetOutpostInstanceTypesInput = v.InferOutput<typeof GetOutpostInstanceTypesInputSchema>

export const GetSiteAddressInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSiteAddressInput' }),
)

export type GetSiteAddressInput = v.InferOutput<typeof GetSiteAddressInputSchema>

export const GetSiteInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSiteInput' }),
)

export type GetSiteInput = v.InferOutput<typeof GetSiteInputSchema>

export const HostIdListSchema = v.pipe(v.array(HostIdSchema), v.metadata({ ref: 'HostIdList' }))

export type HostIdList = v.InferOutput<typeof HostIdListSchema>

export const LifeCycleStatusListSchema = v.pipe(
  v.pipe(v.array(LifeCycleStatusSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'LifeCycleStatusList' }),
)

export type LifeCycleStatusList = v.InferOutput<typeof LifeCycleStatusListSchema>

export const StatusListSchema = v.pipe(
  v.pipe(v.array(AssetStateSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'StatusList' }),
)

export type StatusList = v.InferOutput<typeof StatusListSchema>

export const ListAssetsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssetsInput' }),
)

export type ListAssetsInput = v.InferOutput<typeof ListAssetsInputSchema>

export const ListCatalogItemsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCatalogItemsInput' }),
)

export type ListCatalogItemsInput = v.InferOutput<typeof ListCatalogItemsInputSchema>

export const ListOrdersInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOrdersInput' }),
)

export type ListOrdersInput = v.InferOutput<typeof ListOrdersInputSchema>

export const ListOutpostsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOutpostsInput' }),
)

export type ListOutpostsInput = v.InferOutput<typeof ListOutpostsInputSchema>

export const StateOrRegionListSchema = v.pipe(
  v.array(StateOrRegionSchema),
  v.metadata({ ref: 'StateOrRegionList' }),
)

export type StateOrRegionList = v.InferOutput<typeof StateOrRegionListSchema>

export const ListSitesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSitesInput' }),
)

export type ListSitesInput = v.InferOutput<typeof ListSitesInputSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const NetworkInterfaceDeviceIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'NetworkInterfaceDeviceIndex' }),
)

export type NetworkInterfaceDeviceIndex = v.InferOutput<typeof NetworkInterfaceDeviceIndexSchema>

export const StartConnectionRequestSchema = v.pipe(
  v.object({
    DeviceSerialNumber: v.intersect([
      DeviceSerialNumberSchema,
      v.pipe(v.any(), v.description(' The serial number of the dongle. ')),
    ]),
    AssetId: v.intersect([
      AssetIdSchema,
      v.pipe(v.any(), v.description(' The ID of the Outpost server. ')),
    ]),
    ClientPublicKey: v.intersect([
      WireGuardPublicKeySchema,
      v.pipe(v.any(), v.description(' The public key of the client. ')),
    ]),
    NetworkInterfaceDeviceIndex: v.intersect([
      NetworkInterfaceDeviceIndexSchema,
      v.pipe(
        v.any(),
        v.description(' The device index of the network interface on the Outpost server. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartConnectionRequest' }),
)

export type StartConnectionRequest = v.InferOutput<typeof StartConnectionRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to add to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateOutpostInputSchema = v.pipe(
  v.partial(
    v.object({
      Name: OutpostNameSchema,
      Description: OutpostDescriptionSchema,
      SupportedHardwareType: v.intersect([
        SupportedHardwareTypeSchema,
        v.pipe(v.any(), v.description(' The type of hardware for this Outpost. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateOutpostInput' }),
)

export type UpdateOutpostInput = v.InferOutput<typeof UpdateOutpostInputSchema>

export const UpdateSiteAddressInputSchema = v.pipe(
  v.object({
    AddressType: v.intersect([
      AddressTypeSchema,
      v.pipe(v.any(), v.description(' The type of the address. ')),
    ]),
    Address: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description(' The address for the site. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateSiteAddressInput' }),
)

export type UpdateSiteAddressInput = v.InferOutput<typeof UpdateSiteAddressInputSchema>

export const UpdateSiteInputSchema = v.pipe(
  v.partial(
    v.object({
      Name: SiteNameSchema,
      Description: SiteDescriptionSchema,
      Notes: v.intersect([SiteNotesSchema, v.pipe(v.any(), v.description('Notes about a site.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateSiteInput' }),
)

export type UpdateSiteInput = v.InferOutput<typeof UpdateSiteInputSchema>

export const UpdateSiteRackPhysicalPropertiesInputSchema = v.pipe(
  v.partial(
    v.object({
      PowerDrawKva: v.intersect([
        PowerDrawKvaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The power draw, in kVA, available at the hardware placement position for the rack.',
          ),
        ),
      ]),
      PowerPhase: v.intersect([
        PowerPhaseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
          ),
        ),
      ]),
      PowerConnector: v.intersect([
        PowerConnectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
      PowerFeedDrop: v.intersect([
        PowerFeedDropSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the power feed comes above or below the rack. '),
        ),
      ]),
      UplinkGbps: v.intersect([
        UplinkGbpsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The uplink speed the rack should support for the connection to the Region. ',
          ),
        ),
      ]),
      UplinkCount: v.intersect([
        UplinkCountSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
          ),
        ),
      ]),
      FiberOpticCableType: v.intersect([
        FiberOpticCableTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of fiber that you will use to attach the Outpost to your network. ',
          ),
        ),
      ]),
      OpticalStandard: v.intersect([
        OpticalStandardSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
          ),
        ),
      ]),
      MaximumSupportedWeightLbs: v.intersect([
        MaximumSupportedWeightLbsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSiteRackPhysicalPropertiesInput' }),
)

export type UpdateSiteRackPhysicalPropertiesInput = v.InferOutput<
  typeof UpdateSiteRackPhysicalPropertiesInputSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
