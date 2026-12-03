import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CurrencySchema = v.pipe(
  v.string(),
  v.description(
    'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
  ),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const MonetaryValueSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The monetary amount, in the specified currency.'),
    ),
    currency: CurrencySchema,
  }),
  v.description(
    'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
  ),
)

export type MonetaryValue = v.InferOutput<typeof MonetaryValueSchema>

export const AddFundsToCarrierRequestBodySchema = v.pipe(
  MonetaryValueSchema,
  v.description('An add funds to carrier request body'),
)

export type AddFundsToCarrierRequestBody = v.InferOutput<typeof AddFundsToCarrierRequestBodySchema>

export const AddFundsToCarrierResponseBodySchema = v.pipe(
  v.strictObject({
    balance: v.pipe(
      MonetaryValueSchema,
      v.description('The current balance of the account'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The current balance of the requested carrier account'),
)

export type AddFundsToCarrierResponseBody = v.InferOutput<
  typeof AddFundsToCarrierResponseBodySchema
>

export const AddFundsToInsuranceRequestBodySchema = v.pipe(
  MonetaryValueSchema,
  v.description('An add funds to insurance request body'),
)

export type AddFundsToInsuranceRequestBody = v.InferOutput<
  typeof AddFundsToInsuranceRequestBodySchema
>

export const AddFundsToInsuranceResponseBodySchema = v.pipe(
  MonetaryValueSchema,
  v.description('Add funds to insurance response body'),
)

export type AddFundsToInsuranceResponseBody = v.InferOutput<
  typeof AddFundsToInsuranceResponseBodySchema
>

export const SeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^se(-[a-z0-9]+)+$/), v.minCodePoints(1), v.maxCodePoints(25)),
  v.description(
    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
  ),
  v.metadata({ examples: ['se-28529731'] }),
)

export type SeId = v.InferOutput<typeof SeIdSchema>

export const ModifyBatchSchema = v.pipe(
  v.partial(
    v.strictObject({
      rate_ids: v.pipe(
        v.array(v.pipe(SeIdSchema, v.description('The Rate ID to be modified on the batch'))),
        v.description('Array of Rate IDs to be modifed on the batch'),
      ),
      shipment_ids: v.pipe(
        v.array(v.pipe(SeIdSchema, v.description('The Shipment ID to be modified on the batch'))),
        v.description('The Shipment Ids to be modified on the batch'),
      ),
    }),
  ),
  v.description('A modify batch object'),
)

export type ModifyBatch = v.InferOutput<typeof ModifyBatchSchema>

export const AddToBatchRequestBodySchema = v.pipe(
  ModifyBatchSchema,
  v.description('An add to batch request body'),
)

export type AddToBatchRequestBody = v.InferOutput<typeof AddToBatchRequestBodySchema>

export const AddressResidentialIndicatorSchema = v.pipe(
  v.picklist(['unknown', 'yes', 'no']),
  v.description('Indicates whether an address is residential.'),
)

export type AddressResidentialIndicator = v.InferOutput<typeof AddressResidentialIndicatorSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(2)),
  v.description(
    'A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
  ),
  v.metadata({ examples: ['CA'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const PostalCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('postal code'),
  v.metadata({ examples: ['78756-3717'] }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const PartialAddressSchema = v.pipe(
  v.strictObject({
    address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
        ),
        v.metadata({ examples: ['1999 Bishop Grandin Blvd.'] }),
      ),
    ),
    address_line2: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'The second line of the street address.  For some addresses, this line may not be needed.\n',
        ),
        v.metadata({ examples: ['Unit 408'] }),
      ),
    ),
    address_line3: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'The third line of the street address.  For some addresses, this line may not be needed.\n',
        ),
        v.metadata({ examples: ['Building #7'] }),
      ),
    ),
    address_residential_indicator: v.pipe(
      v.optional(AddressResidentialIndicatorSchema, 'unknown'),
      v.description('Indicates whether this is a residential address.'),
      v.metadata({ examples: ['no'] }),
    ),
    city_locality: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the city or locality'),
        v.metadata({ examples: ['Winnipeg'] }),
      ),
    ),
    company_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'If this is a business address, then the company name should be specified here.\n',
        ),
        v.metadata({ examples: ['The Home Depot'] }),
      ),
    ),
    country_code: v.optional(
      v.pipe(
        CountryCodeSchema,
        v.description(
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Email for the address owner.\n'),
        v.metadata({ examples: ['example@example.com'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
        ),
        v.metadata({ examples: ['John Doe'] }),
      ),
    ),
    phone: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
        ),
        v.metadata({ examples: ['+1 204-253-9411 ext. 123'] }),
      ),
    ),
    postal_code: v.optional(PostalCodeSchema),
    state_province: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
        ),
        v.metadata({ examples: ['Manitoba'] }),
      ),
    ),
  }),
  v.description('A complete or partial mailing address.'),
)

export type PartialAddress = v.InferOutput<typeof PartialAddressSchema>

export const AddressSchema = v.pipe(
  PartialAddressSchema,
  v.description(
    'Any residential or business mailing address, anywhere in the world.\n\n> **Note:** Either `name` or `company_name` must be set. Both may be specified, if relevant.\n',
  ),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressToValidateSchema = v.pipe(
  PartialAddressSchema,
  v.description('Any residential or business mailing address, anywhere in the world.\n'),
)

export type AddressToValidate = v.InferOutput<typeof AddressToValidateSchema>

export const ValidateAddressSchema = v.pipe(
  v.picklist(['no_validation', 'validate_only', 'validate_and_clean']),
  v.description('The possible validate address values'),
)

export type ValidateAddress = v.InferOutput<typeof ValidateAddressSchema>

export const ValidateShipmentFieldsSchema = v.object({
  validate_address: v.optional(ValidateAddressSchema, 'no_validation'),
})

export type ValidateShipmentFields = v.InferOutput<typeof ValidateShipmentFieldsSchema>

export const BillToPartySchema = v.pipe(
  v.picklist(['recipient', 'third_party']),
  v.description('The possible bill to party values'),
)

export type BillToParty = v.InferOutput<typeof BillToPartySchema>

export const PaymentAmountSchema = v.partial(
  v.object({ amount: v.pipe(v.number(), v.minValue(0)), currency: CurrencySchema }),
)

export type PaymentAmount = v.InferOutput<typeof PaymentAmountSchema>

export const CollectOnDeliveryPaymentTypeSchema = v.pipe(
  v.picklist(['any', 'cash', 'cash_equivalent', 'none']),
  v.description('Types of payment that are supported'),
)

export type CollectOnDeliveryPaymentType = v.InferOutput<typeof CollectOnDeliveryPaymentTypeSchema>

export const CollectOnDeliverySchema = v.pipe(
  v.partial(
    v.object({
      payment_amount: PaymentAmountSchema,
      payment_type: CollectOnDeliveryPaymentTypeSchema,
    }),
  ),
  v.description('Defer payment until package is delivered, instead of when it is ordered.'),
)

export type CollectOnDelivery = v.InferOutput<typeof CollectOnDeliverySchema>

export const WeightUnitSchema = v.pipe(
  v.picklist(['pound', 'ounce', 'gram', 'kilogram']),
  v.description('The possible weight unit values'),
)

export type WeightUnit = v.InferOutput<typeof WeightUnitSchema>

export const WeightSchema = v.pipe(
  v.strictObject({
    unit: WeightUnitSchema,
    value: v.pipe(
      v.pipe(v.number(), v.gtValue(0)),
      v.description('The weight, in the specified unit'),
    ),
  }),
  v.description('The weight of a package'),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const OriginTypeSchema = v.pipe(
  v.picklist(['pickup', 'drop_off']),
  v.description('Indicates if the package will be picked up or dropped off by the carrier'),
)

export type OriginType = v.InferOutput<typeof OriginTypeSchema>

export const AdvancedShipmentOptionsSchema = v.pipe(
  v.strictObject({
    bill_to_account: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
      ),
    ),
    bill_to_country_code: v.pipe(
      v.optional(v.nullable(CountryCodeSchema), null),
      v.description(
        'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the third-party that is responsible for shipping costs.\n',
      ),
    ),
    bill_to_party: v.pipe(
      v.optional(v.nullable(BillToPartySchema), null),
      v.description(
        'Indicates whether to bill shipping costs to the recipient or to a third-party.  When billing to a third-party, the `bill_to_account`, `bill_to_country_code`, and `bill_to_postal_code` fields must also be set.\n',
      ),
    ),
    bill_to_postal_code: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('The postal code of the third-party that is responsible for shipping costs.\n'),
    ),
    collect_on_delivery: v.optional(CollectOnDeliverySchema),
    contains_alcohol: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates that the shipment contains alcohol.'),
    ),
    custom_field1: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100))), null),
      v.description(
        'An arbitrary field that can be used to store information about the shipment.\n',
      ),
    ),
    custom_field2: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100))), null),
      v.description(
        'An arbitrary field that can be used to store information about the shipment.\n',
      ),
    ),
    custom_field3: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100))), null),
      v.description(
        'An arbitrary field that can be used to store information about the shipment.\n',
      ),
    ),
    delivered_duty_paid: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
      ),
    ),
    dry_ice: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates if the shipment contain dry ice'),
    ),
    dry_ice_weight: v.optional(
      v.pipe(v.nullable(WeightSchema), v.description('The weight of the dry ice in the shipment')),
    ),
    fedex_freight: v.optional(
      v.pipe(
        v.partial(
          v.object({ booking_confirmation: v.string(), shipper_load_and_count: v.string() }),
        ),
        v.description('Provide details for the Fedex freight service'),
      ),
    ),
    freight_class: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
      ),
      v.metadata({ examples: [77.5] }),
    ),
    non_machinable: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
      ),
    ),
    origin_type: v.optional(v.nullable(OriginTypeSchema), null),
    saturday_delivery: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enables Saturday delivery, if supported by the carrier.'),
    ),
    shipper_release: v.optional(v.nullable(v.boolean()), null),
    third_party_consignee: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
      ),
    ),
    use_ups_ground_freight_pricing: v.pipe(
      v.optional(v.nullable(v.boolean()), null),
      v.description(
        'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
      ),
    ),
  }),
  v.description('Advanced shipment options'),
)

export type AdvancedShipmentOptions = v.InferOutput<typeof AdvancedShipmentOptionsSchema>

export const DeliveryConfirmationSchema = v.pipe(
  v.picklist([
    'none',
    'delivery',
    'signature',
    'adult_signature',
    'direct_signature',
    'delivery_mailed',
    'verbal_confirmation',
  ]),
  v.description('The possible delivery confirmation values'),
)

export type DeliveryConfirmation = v.InferOutput<typeof DeliveryConfirmationSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2})$/),
  ),
  v.description(
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
  ),
  v.metadata({ examples: ['2018-09-23T15:00:00.000Z'] }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const PackageContentsSchema = v.pipe(
  v.picklist(['merchandise', 'documents', 'gift', 'returned_goods', 'sample']),
  v.description('The possible package contents values'),
)

export type PackageContents = v.InferOutput<typeof PackageContentsSchema>

export const CustomsItemSchema = v.pipe(
  v.strictObject({
    country_of_origin: v.pipe(
      v.optional(v.nullable(CountryCodeSchema), null),
      v.description(
        'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) where this item originated\n',
      ),
    ),
    customs_item_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the customs item'),
      v.metadata({ readOnly: true }),
    ),
    description: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100))), null),
      v.description('A description of the item'),
    ),
    harmonized_tariff_code: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
      ),
      v.metadata({ examples: [3926.1] }),
    ),
    quantity: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        0,
      ),
      v.description('The quantity of this item in the shipment.'),
    ),
    sku: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The SKU (Stock Keeping Unit) of the customs item'),
      ),
    ),
    sku_description: v.optional(
      v.pipe(v.nullable(v.string()), v.description("Description of the Custom Item's SKU")),
    ),
    unit_of_measure: v.optional(v.nullable(v.string())),
    value: v.optional(
      v.pipe(MonetaryValueSchema, v.description('The declared customs value of each item')),
    ),
    weight: v.optional(v.pipe(WeightSchema, v.description('The item weight'))),
  }),
  v.description('The customs declaration for a single item in the shipment.'),
)

export type CustomsItem = v.InferOutput<typeof CustomsItemSchema>

export const NonDeliverySchema = v.pipe(
  v.picklist(['return_to_sender', 'treat_as_abandoned']),
  v.description('The possible non delivery values'),
)

export type NonDelivery = v.InferOutput<typeof NonDeliverySchema>

export const InternationalShipmentOptionsSchema = v.pipe(
  v.strictObject({
    contents: v.pipe(
      v.optional(PackageContentsSchema, 'merchandise'),
      v.description(
        'The type of contents in this shipment.  This may impact import duties or customs treatment.',
      ),
    ),
    customs_items: v.pipe(
      v.optional(v.pipe(v.array(CustomsItemSchema), v.minLength(0)), []),
      v.description('Customs declarations for each item in the shipment.'),
    ),
    non_delivery: v.pipe(
      v.optional(NonDeliverySchema, 'return_to_sender'),
      v.description('Indicates what to do if a package is unable to be delivered.'),
    ),
  }),
  v.description('Options for international shipments, such as customs declarations.'),
)

export type InternationalShipmentOptions = v.InferOutput<typeof InternationalShipmentOptionsSchema>

export const InsuranceProviderSchema = v.pipe(
  v.picklist(['none', 'shipsurance', 'carrier', 'third_party']),
  v.description('The possible insurance provider values'),
)

export type InsuranceProvider = v.InferOutput<typeof InsuranceProviderSchema>

export const OrderSourceNameSchema = v.pipe(
  v.picklist([
    'amazon_ca',
    'amazon_us',
    'brightpearl',
    'channel_advisor',
    'cratejoy',
    'ebay',
    'etsy',
    'jane',
    'groupon_goods',
    'magento',
    'paypal',
    'seller_active',
    'shopify',
    'stitch_labs',
    'squarespace',
    'three_dcart',
    'tophatter',
    'walmart',
    'woo_commerce',
    'volusion',
  ]),
  v.description('The order sources that are supported by ShipEngine'),
)

export type OrderSourceName = v.InferOutput<typeof OrderSourceNameSchema>

export const ShipmentItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      asin: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(10))),
        v.description('Amazon Standard Identification Number'),
        v.metadata({ examples: ['B00005N5PF'] }),
      ),
      external_order_id: v.pipe(v.nullable(v.string()), v.description('external order id')),
      external_order_item_id: v.pipe(
        v.nullable(v.string()),
        v.description('external order item id'),
      ),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(0)), v.description('item name')),
      order_source_code: OrderSourceNameSchema,
      quantity: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description('The quantity of this item included in the shipment'),
      ),
      sales_order_id: v.pipe(v.nullable(v.string()), v.description('sales order id')),
      sales_order_item_id: v.pipe(v.nullable(v.string()), v.description('sales order item id')),
      sku: v.pipe(v.nullable(v.string()), v.description('Item Stock Keeping Unit')),
    }),
  ),
  v.description('A shipment item'),
)

export type ShipmentItem = v.InferOutput<typeof ShipmentItemSchema>

export const DimensionUnitSchema = v.pipe(
  v.picklist(['inch', 'centimeter']),
  v.description('The dimension units that are supported by ShipEngine.'),
)

export type DimensionUnit = v.InferOutput<typeof DimensionUnitSchema>

export const DimensionsSchema = v.pipe(
  v.strictObject({
    height: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0)), 0),
      v.description('The length of the package, in the specified unit'),
    ),
    length: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0)), 0),
      v.description('The length of the package, in the specified unit'),
    ),
    unit: v.optional(DimensionUnitSchema, 'inch'),
    width: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0)), 0),
      v.description('The width of the package, in the specified unit'),
    ),
  }),
  v.description('The dimensions of a package'),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.url(), v.minCodePoints(1)),
  v.description('A URL'),
  v.metadata({ examples: ['http://api.shipengine.com/v1/labels/se-28529731'] }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const OptionalLinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.pipe(UrlSchema, v.description('The URL of the linked resource, if any')),
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The type of resource, or the type of relationship to the parent resource'),
      ),
    }),
  ),
  v.description(
    'A link to a related resource, or an empty object if there is no resource to link to',
  ),
)

export type OptionalLink = v.InferOutput<typeof OptionalLinkSchema>

export const LabelDownloadSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.pipe(UrlSchema, v.description('The URL of the linked resource, if any')),
      pdf: v.pipe(UrlSchema, v.description('The URL for the pdf generated label')),
      png: v.pipe(UrlSchema, v.description('The URL for the png generated label')),
      zpl: v.pipe(UrlSchema, v.description('The URL for the zpl generated label')),
    }),
  ),
  v.description('Reference to the various downloadable file formats for the generated label\n'),
)

export type LabelDownload = v.InferOutput<typeof LabelDownloadSchema>

export const LabelMessagesSchema = v.pipe(
  v.strictObject({
    reference1: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
      ),
    ),
    reference2: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
      ),
    ),
    reference3: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
      ),
    ),
  }),
  v.description(
    'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
  ),
)

export type LabelMessages = v.InferOutput<typeof LabelMessagesSchema>

export const PackageCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9]+(_[a-z0-9]+)*$/)),
  v.description(
    'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
  ),
  v.metadata({ examples: ['small_flat_rate_box'] }),
)

export type PackageCode = v.InferOutput<typeof PackageCodeSchema>

export const TrackingNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('A tracking number for a package. The format depends on the carrier.'),
  v.metadata({ examples: ['1Z932R800392060079'] }),
)

export type TrackingNumber = v.InferOutput<typeof TrackingNumberSchema>

export const PackageSchema = v.pipe(
  v.strictObject({
    content_description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
        ),
        v.metadata({ examples: ['Hand knitted wool socks'] }),
      ),
    ),
    dimensions: v.optional(v.pipe(DimensionsSchema, v.description('The package dimensions'))),
    external_package_id: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('An external package id.')),
    ),
    form_download: v.optional(
      v.pipe(
        OptionalLinkSchema,
        v.description('The form download for any customs that are needed'),
        v.metadata({ readOnly: true }),
      ),
    ),
    insured_value: v.pipe(
      v.optional(MonetaryValueSchema, [{ amount: 0, currency: 'usd' }]),
      v.description(
        'The insured value of the package.  Requires the `insurance_provider` field of the shipment to be set.\n',
      ),
    ),
    label_download: v.optional(
      v.pipe(
        LabelDownloadSchema,
        v.description('The label download for the package'),
        v.metadata({ readOnly: true }),
      ),
    ),
    label_messages: v.optional(LabelMessagesSchema),
    package_code: v.optional(
      v.pipe(
        PackageCodeSchema,
        v.description(
          'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
        ),
      ),
    ),
    package_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'A string that uniquely identifies this [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/)',
        ),
      ),
    ),
    sequence: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Package sequence'),
        v.metadata({ readOnly: true }),
      ),
    ),
    tracking_number: v.optional(
      v.pipe(
        TrackingNumberSchema,
        v.description('The tracking number for the package.  The format depends on the carrier.\n'),
        v.metadata({ readOnly: true }),
      ),
    ),
    weight: v.pipe(WeightSchema, v.description('The package weight')),
  }),
  v.description(
    'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
  ),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const PartialShippingAddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      instructions: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Additional text about how to handle the shipment at this address.\n'),
      ),
    }),
  ),
  v.description('A complete or partial mailing address.'),
)

export type PartialShippingAddress = v.InferOutput<typeof PartialShippingAddressSchema>

export const ShippingAddressSchema = v.intersect([AddressSchema, PartialShippingAddressSchema])

export type ShippingAddress = v.InferOutput<typeof ShippingAddressSchema>

export const ServiceCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9]+(_[a-z0-9-]+)* ?$/)),
  v.description(
    'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  ),
  v.metadata({ examples: ['usps_first_class_mail'] }),
)

export type ServiceCode = v.InferOutput<typeof ServiceCodeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2}))?$/),
  ),
  v.description(
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
  ),
  v.metadata({ examples: ['2018-09-23T00:00:00.000Z'] }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const ShipmentStatusSchema = v.pipe(
  v.picklist(['pending', 'processing', 'label_purchased', 'cancelled']),
  v.description('The possible shipment status values'),
)

export type ShipmentStatus = v.InferOutput<typeof ShipmentStatusSchema>

export const TagSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The tag name.'),
      v.metadata({ examples: ['Fragile'] }),
    ),
  }),
  v.description(
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const IdentifierTypeSchema = v.pipe(
  v.picklist(['vat', 'eori', 'ssn', 'ein', 'tin', 'ioss', 'pan', 'voec']),
  v.description(
    'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
  ),
)

export type IdentifierType = v.InferOutput<typeof IdentifierTypeSchema>

export const TaxableEntityTypeSchema = v.pipe(
  v.picklist(['shipper', 'recipient']),
  v.description(
    'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
  ),
)

export type TaxableEntityType = v.InferOutput<typeof TaxableEntityTypeSchema>

export const TaxIdentifierSchema = v.pipe(
  v.strictObject({
    identifier_type: IdentifierTypeSchema,
    issuing_authority: v.pipe(
      v.string(),
      v.description(
        'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
      ),
    ),
    taxable_entity_type: TaxableEntityTypeSchema,
    value: v.pipe(v.string(), v.description('The value of the identifier')),
  }),
  v.description('A tax identifier object'),
)

export type TaxIdentifier = v.InferOutput<typeof TaxIdentifierSchema>

export const PartialShipmentSchema = v.pipe(
  v.strictObject({
    advanced_options: v.optional(
      v.pipe(
        AdvancedShipmentOptionsSchema,
        v.description('Advanced shipment options.  These are entirely optional.'),
      ),
    ),
    carrier_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description('The carrier account that is billed for the shipping charges'),
      ),
    ),
    confirmation: v.pipe(
      v.optional(DeliveryConfirmationSchema, 'none'),
      v.description('The type of delivery confirmation that is required for this shipment.'),
    ),
    created_at: v.optional(
      v.pipe(
        DateTimeSchema,
        v.description('The date and time that the shipment was created in ShipEngine.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    customs: v.pipe(
      v.optional(v.nullable(InternationalShipmentOptionsSchema), null),
      v.description(
        'Customs information.  This is usually only needed for international shipments.\n',
      ),
    ),
    external_order_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('ID that the Order Source assigned')),
    ),
    external_shipment_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description(
          'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
        ),
      ),
    ),
    insurance_provider: v.pipe(
      v.optional(InsuranceProviderSchema, 'none'),
      v.description('The insurance provider to use for any insured packages in the shipment.\n'),
    ),
    items: v.pipe(
      v.optional(v.array(ShipmentItemSchema), []),
      v.description(
        'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
      ),
    ),
    modified_at: v.optional(
      v.pipe(
        DateTimeSchema,
        v.description('The date and time that the shipment was created or last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    order_source_code: v.optional(OrderSourceNameSchema),
    origin_type: v.optional(
      v.pipe(
        v.nullable(OriginTypeSchema),
        v.description('Indicates if the package will be picked up or dropped off by the carrier'),
      ),
    ),
    packages: v.optional(
      v.pipe(
        v.pipe(v.array(PackageSchema), v.minLength(1)),
        v.description(
          "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
        ),
      ),
    ),
    return_to: v.optional(
      v.pipe(
        ShippingAddressSchema,
        v.description(
          'The return address for this shipment.  Defaults to the `ship_from` address.\n',
        ),
      ),
    ),
    service_code: v.optional(
      v.pipe(
        ServiceCodeSchema,
        v.description(
          'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
        ),
      ),
    ),
    ship_date: v.optional(
      v.pipe(
        DateSchema,
        v.description(
          'The date that the shipment was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
        ),
      ),
    ),
    ship_from: v.optional(
      v.pipe(
        ShippingAddressSchema,
        v.description(
          "The shipment's origin address. If you frequently ship from the same location, consider [creating a warehouse](https://www.shipengine.com/docs/reference/create-warehouse/).  Then you can simply specify the `warehouse_id` rather than the complete address each time.\n",
        ),
      ),
    ),
    ship_to: v.optional(
      v.pipe(ShippingAddressSchema, v.description("The recipient's mailing address")),
    ),
    shipment_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the shipment'),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipment_number: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description(
          'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
        ),
      ),
    ),
    shipment_status: v.pipe(
      v.optional(ShipmentStatusSchema, 'pending'),
      v.description('The current status of the shipment'),
      v.metadata({ readOnly: true }),
    ),
    tags: v.pipe(
      v.optional(v.pipe(v.array(TagSchema), v.minLength(0)), []),
      v.description(
        'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    tax_identifiers: v.optional(v.nullable(v.array(TaxIdentifierSchema))),
    total_weight: v.optional(
      v.pipe(
        WeightSchema,
        v.description('The combined weight of all packages in the shipment'),
        v.metadata({ readOnly: true }),
      ),
    ),
    warehouse_id: v.pipe(
      v.optional(v.nullable(SeIdSchema), null),
      v.description(
        'The [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/) that the shipment is being shipped from.  Either `warehouse_id` or `ship_from` must be specified.\n',
      ),
    ),
  }),
  v.description(
    'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
  ),
)

export type PartialShipment = v.InferOutput<typeof PartialShipmentSchema>

export const AddressValidatingShipmentSchema = v.pipe(
  v.intersect([ValidateShipmentFieldsSchema, PartialShipmentSchema]),
  v.description('An address validating shipment'),
)

export type AddressValidatingShipment = v.InferOutput<typeof AddressValidatingShipmentSchema>

export const AddressValidationCodeSchema = v.pipe(
  v.picklist([
    'a1000',
    'a1001',
    'a1002',
    'a1003',
    'a1004',
    'a1005',
    'a1006',
    'a1007',
    'a1008',
    'r1000',
    'r1001',
    'r1002',
    'r1003',
  ]),
  v.description('The error codes that can be returned by the address validation API'),
)

export type AddressValidationCode = v.InferOutput<typeof AddressValidationCodeSchema>

export const AddressValidationDetailCodeSchema = v.pipe(
  v.picklist([
    'unsupported_country',
    'non_supported_country',
    'minimum_postal_code_verification_failed',
    'street_does_not_match_unique_street_name',
    'multiple_directionals',
    'multiple_matches',
    'suite_not_valid',
    'suite_missing',
    'incompatible_paired_labels',
    'invalid_house_number',
    'missing_house_number',
    'invalid_box_number',
    'invalid_charge_event',
    'missing_box_number',
    'missing_cmra_or_private_mail_box_number',
    'suite_has_no_secondaries',
    'postal_code_changed_or_added',
    'state_province_changed_or_added',
    'city_locality_changed_or_added',
    'urbanization_changed',
    'street_name_spelling_changed_or_added',
    'street_name_type_changed_or_added',
    'street_direction_changed_or_added',
    'suite_type_changed_or_added',
    'suite_unit_number_changed_or_added',
    'double_dependent_locality_changed_or_added',
    'subadministrative_area_changed_or_added',
    'subnational_area_changed_or_added',
    'po_box_changed_or_added',
    'premise_type_changed_or_added',
    'house_number_changed',
    'organization_changed_or_added',
    'partially_verified_to_state_level',
    'partially_verified_to_city_level',
    'partially_verified_to_street_level',
    'partially_verified_to_premise_level',
    'verified_to_state_level',
    'verified_to_city_level',
    'verified_to_street_level',
    'verified_to_premise_level',
    'verified_to_suite_level',
    'coded_to_street_lavel',
    'coded_to_neighborhood_level',
    'coded_to_community_level',
    'coded_to_state_level',
    'coded_to_rooftop_level',
    'coded_to_rooftop_interpolation_level',
    'name_max_length_exceeded',
    'phone_max_length_exceeded',
    'company_name_max_length_exceeded',
    'line1_min_max_length',
    'line2_max_length_exceeded',
    'line3_max_length_exceeded',
    'city_locality_max_length_exceeded',
    'state_province_max_length_exceeded',
    'invalid_postal_code',
    'country_invalid_length',
    'address_not_found',
  ]),
  v.description('The detailed error codes that can be returned by the address validation API'),
)

export type AddressValidationDetailCode = v.InferOutput<typeof AddressValidationDetailCodeSchema>

export const AddressValidationMessageTypeSchema = v.pipe(
  v.picklist(['error', 'warning', 'info']),
  v.description(
    'The different types of messages that can be returned by the address validation API',
  ),
)

export type AddressValidationMessageType = v.InferOutput<typeof AddressValidationMessageTypeSchema>

export const ResponseMessageSchema = v.pipe(
  v.strictObject({
    code: v.pipe(AddressValidationCodeSchema, v.metadata({ readOnly: true })),
    detail_code: v.nullable(AddressValidationDetailCodeSchema),
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Message explaining the address validation error'),
      v.metadata({ examples: ['Invalid Postal Code'], readOnly: true }),
    ),
    type: v.pipe(AddressValidationMessageTypeSchema, v.metadata({ readOnly: true })),
  }),
  v.description(
    'A response message that displays when additional info is needed for an address validation request.',
  ),
)

export type ResponseMessage = v.InferOutput<typeof ResponseMessageSchema>

export const AddressValidationStatusSchema = v.pipe(
  v.picklist(['unverified', 'verified', 'warning', 'error']),
  v.description('The possible address validation status values'),
)

export type AddressValidationStatus = v.InferOutput<typeof AddressValidationStatusSchema>

export const AddressValidationResultSchema = v.pipe(
  v.strictObject({
    matched_address: v.pipe(
      v.nullable(AddressSchema),
      v.description('The matched address found by the Shipengine API'),
      v.metadata({ readOnly: true }),
    ),
    messages: v.pipe(
      v.optional(v.array(ResponseMessageSchema), []),
      v.description(
        'The list of messages that were generated during the address validation request.',
      ),
      v.metadata({ readOnly: true }),
    ),
    original_address: v.pipe(
      AddressSchema,
      v.description('The original address that was sent for validation'),
    ),
    status: AddressValidationStatusSchema,
  }),
  v.description('An address validation result'),
)

export type AddressValidationResult = v.InferOutput<typeof AddressValidationResultSchema>

export const AlternativeIdentifierSchema = v.pipe(
  v.partial(
    v.strictObject({
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The type of alternative_identifier that corresponds to the value.\n'),
        v.metadata({ examples: ['last_mile_tracking_number'] }),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The value of the alternative_identifier.\n'),
        v.metadata({ examples: ['12345678912345678912'] }),
      ),
    }),
  ),
  v.description(
    'Additional information some carriers may provide by which to identify a given label in their system. \n',
  ),
)

export type AlternativeIdentifier = v.InferOutput<typeof AlternativeIdentifierSchema>

export const AncillaryServiceEndorsementSchema = v.pipe(
  v.picklist([
    'none',
    'return_service_requested',
    'forwarding_service_requested',
    'address_service_requested',
    'change_service_requested',
    'leave_if_no_response',
  ]),
  v.description(
    "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
  ),
)

export type AncillaryServiceEndorsement = v.InferOutput<typeof AncillaryServiceEndorsementSchema>

export const LabelFormatSchema = v.pipe(
  v.picklist(['pdf', 'png', 'zpl']),
  v.description(
    'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
  ),
)

export type LabelFormat = v.InferOutput<typeof LabelFormatSchema>

export const LabelLayoutSchema = v.pipe(
  v.picklist(['4x6', 'letter']),
  v.description(
    'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
  ),
)

export type LabelLayout = v.InferOutput<typeof LabelLayoutSchema>

export const BatchStatusSchema = v.pipe(
  v.picklist([
    'open',
    'queued',
    'processing',
    'completed',
    'completed_with_errors',
    'archived',
    'notifying',
    'invalid',
  ]),
  v.description('The possible batch status values'),
)

export type BatchStatus = v.InferOutput<typeof BatchStatusSchema>

export const BatchSchema = v.pipe(
  v.strictObject({
    batch_errors_url: v.pipe(
      OptionalLinkSchema,
      v.description('Link to batch errors endpoint'),
      v.metadata({ readOnly: true }),
    ),
    batch_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the batch'),
      v.metadata({ readOnly: true }),
    ),
    batch_labels_url: v.pipe(OptionalLinkSchema, v.description('Link to batch labels query')),
    batch_notes: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('Custom notes you can add for each created batch'),
      v.metadata({ examples: ['Batch for morning shipment'], readOnly: true }),
    ),
    batch_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('The batch number.'),
      v.metadata({ readOnly: true }),
    ),
    batch_shipments_url: v.pipe(OptionalLinkSchema, v.description('The batch shipments endpoint')),
    completed: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of labels generated in the batch'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The total of errors, warnings, and completed properties'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
    created_at: v.pipe(
      DateTimeSchema,
      v.description('The date and time the batch was created in ShipEngine'),
      v.metadata({ readOnly: true }),
    ),
    errors: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of errors that occurred while generating the batch'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
    external_batch_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
      v.description('A string that uniquely identifies the external batch'),
      v.metadata({ readOnly: true }),
    ),
    form_download: v.pipe(
      OptionalLinkSchema,
      v.description('The form download for any customs that are needed'),
      v.metadata({ readOnly: true }),
    ),
    forms: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of forms for customs that are available for download'),
      v.metadata({ examples: [3], readOnly: true }),
    ),
    label_download: v.pipe(
      LabelDownloadSchema,
      v.description('The label download for the batch'),
      v.metadata({ readOnly: true }),
    ),
    label_format: v.pipe(v.optional(LabelFormatSchema, 'pdf'), v.metadata({ readOnly: true })),
    label_layout: v.pipe(
      v.optional(LabelLayoutSchema, '4x6'),
      v.description('label layout'),
      v.metadata({ readOnly: true }),
    ),
    processed_at: v.pipe(
      v.nullable(DateTimeSchema),
      v.description('The date and time the batch was processed in ShipEngine'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(BatchStatusSchema, v.metadata({ readOnly: true })),
    warnings: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of warnings that occurred while generating the batch'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
  }),
  v.description(
    'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
  ),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const BatchResponseErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      error: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Error message associated with the shipment.'),
        v.metadata({ examples: ['Recipient address has not been verified.'], readOnly: true }),
      ),
      external_shipment_id: v.pipe(
        v.string(),
        v.description('An external shipment id associated with the shipment'),
        v.metadata({ readOnly: true }),
      ),
      shipment_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the shipment'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A batch response error'),
)

export type BatchResponseError = v.InferOutput<typeof BatchResponseErrorSchema>

export const BatchesSortBySchema = v.pipe(
  v.picklist(['ship_date', 'processed_at', 'created_at']),
  v.description('The possible batches sort by values'),
)

export type BatchesSortBy = v.InferOutput<typeof BatchesSortBySchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
    'auto_fund_not_supported',
    'batch_cannot_be_modified',
    'carrier_conflict',
    'carrier_disconnected',
    'carrier_not_connected',
    'carrier_not_supported',
    'confirmation_not_supported',
    'default_warehouse_cannot_be_deleted',
    'field_conflict',
    'field_value_required',
    'forbidden',
    'identifier_conflict',
    'identifiers_must_match',
    'insufficient_funds',
    'invalid_address',
    'invalid_billing_plan',
    'invalid_field_value',
    'invalid_identifier',
    'invalid_status',
    'invalid_string_length',
    'label_images_not_supported',
    'meter_failure',
    'order_source_not_active',
    'rate_limit_exceeded',
    'refresh_not_supported',
    'request_body_required',
    'return_label_not_supported',
    'settings_not_supported',
    'subscription_inactive',
    'terms_not_accepted',
    'tracking_not_supported',
    'trial_expired',
    'unauthorized',
    'unknown',
    'unspecified',
    'verification_failure',
    'warehouse_conflict',
    'webhook_event_type_conflict',
  ]),
  v.description('The error code specified for the failed API Call'),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorSourceSchema = v.pipe(
  v.picklist(['carrier', 'order_source', 'shipengine']),
  v.description(
    'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
  ),
)

export type ErrorSource = v.InferOutput<typeof ErrorSourceSchema>

export const ErrorTypeSchema = v.pipe(
  v.picklist([
    'account_status',
    'business_rules',
    'validation',
    'security',
    'system',
    'integrations',
  ]),
  v.description('The type of error\n'),
)

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const ErrorSchema = v.pipe(
  v.strictObject({
    error_code: ErrorCodeSchema,
    error_source: ErrorSourceSchema,
    error_type: ErrorTypeSchema,
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('An error message associated with the failed API call'),
      v.metadata({ examples: ['Body of request cannot be null.'], readOnly: true }),
    ),
  }),
  v.description('The error structure that gets returned with almost all failed API calls\n'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const RateResponseStatusSchema = v.pipe(
  v.picklist(['working', 'completed', 'partial', 'error']),
  v.description('The possible rate response status values'),
)

export type RateResponseStatus = v.InferOutput<typeof RateResponseStatusSchema>

export const BulkRateSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(DateTimeSchema, v.metadata({ readOnly: true })),
    errors: v.pipe(
      v.array(
        v.pipe(
          ErrorSchema,
          v.description('An error that occurred while retrieving the bulk rate'),
          v.metadata({ readOnly: true }),
        ),
      ),
      v.description('An array of errors that were returned while retrieving the bulk rate'),
      v.metadata({ readOnly: true }),
    ),
    rate_request_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the rate request'),
      v.metadata({ readOnly: true }),
    ),
    shipment_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the shipment'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(RateResponseStatusSchema, v.metadata({ readOnly: true })),
  }),
  v.description('A bulk rate'),
)

export type BulkRate = v.InferOutput<typeof BulkRateSchema>

export const RateRequestBodySchema = v.pipe(
  v.strictObject({
    calculate_tax_amount: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Calculate the duties and tariffs for cross border shipments.'),
      ),
    ),
    carrier_ids: v.pipe(
      v.pipe(v.array(v.pipe(SeIdSchema, v.description('carrier ids'))), v.minLength(1)),
      v.description('Array of carrier ids to get rates for'),
    ),
    is_return: v.optional(v.pipe(v.boolean(), v.description("Indicate if it's a return shipment"))),
    package_types: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
    preferred_currency: v.optional(CurrencySchema),
    service_codes: v.optional(
      v.array(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Item Service Codes'))),
    ),
  }),
  v.description('A rate request body'),
)

export type RateRequestBody = v.InferOutput<typeof RateRequestBodySchema>

export const RateRequestOptionsSchema = v.partial(
  v.object({ rate_options: v.pipe(RateRequestBodySchema, v.description('The rate options')) }),
)

export type RateRequestOptions = v.InferOutput<typeof RateRequestOptionsSchema>

export const ShipmentIdRequestSchema = v.partial(
  v.object({
    shipment_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the shipment'),
    ),
  }),
)

export type ShipmentIdRequest = v.InferOutput<typeof ShipmentIdRequestSchema>

export const ShipmentRequestSchema = v.partial(
  v.object({
    shipment: v.pipe(AddressValidatingShipmentSchema, v.description('The shipment object')),
  }),
)

export type ShipmentRequest = v.InferOutput<typeof ShipmentRequestSchema>

export const CalculateRatesRequestBodySchema = v.pipe(
  v.union([ShipmentIdRequestSchema, ShipmentRequestSchema]),
  v.description('A rate shipment request body'),
)

export type CalculateRatesRequestBody = v.InferOutput<typeof CalculateRatesRequestBodySchema>

export const RateTypeSchema = v.pipe(
  v.picklist(['check', 'shipment']),
  v.description('The possible rate type values'),
)

export type RateType = v.InferOutput<typeof RateTypeSchema>

export const ValidationStatusSchema = v.pipe(
  v.picklist(['valid', 'invalid', 'has_warnings', 'unknown']),
  v.description('The possible validation status values'),
)

export type ValidationStatus = v.InferOutput<typeof ValidationStatusSchema>

export const RateSchema = v.pipe(
  v.strictObject({
    carrier_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier code'),
      v.metadata({ readOnly: true }),
    ),
    carrier_delivery_days: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The carrier delivery days'),
        v.metadata({ readOnly: true }),
      ),
    ),
    carrier_friendly_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier friendly name'),
      v.metadata({ readOnly: true }),
    ),
    carrier_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the carrier'),
      v.metadata({ readOnly: true }),
    ),
    carrier_nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier nickname'),
      v.metadata({ readOnly: true }),
    ),
    confirmation_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The confirmation amount'),
      v.metadata({ readOnly: true }),
    ),
    delivery_days: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description(
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        ),
        v.metadata({ examples: [5], readOnly: true }),
      ),
    ),
    error_messages: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('error message'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.minLength(0),
      ),
      v.description('The error messages'),
      v.metadata({ readOnly: true }),
    ),
    estimated_delivery_date: v.optional(v.pipe(DateSchema, v.metadata({ readOnly: true }))),
    guaranteed_service: v.pipe(
      v.boolean(),
      v.description('Indicates if the rate is guaranteed.'),
      v.metadata({ readOnly: true }),
    ),
    insurance_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The insurance amount'),
      v.metadata({ readOnly: true }),
    ),
    negotiated_rate: v.pipe(
      v.boolean(),
      v.description('Indicates if the rates been negotiated'),
      v.metadata({ readOnly: true }),
    ),
    other_amount: v.pipe(
      MonetaryValueSchema,
      v.description('Any other charges associated with this rate'),
      v.metadata({ readOnly: true }),
    ),
    package_type: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('package type that this rate was estimated for'),
      v.metadata({ examples: ['package'], readOnly: true }),
    ),
    rate_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the rate'),
      v.metadata({ readOnly: true }),
    ),
    rate_type: v.pipe(RateTypeSchema, v.metadata({ readOnly: true })),
    service_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('service code for the rate'),
      v.metadata({ readOnly: true }),
    ),
    service_type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('service type'),
      v.metadata({ readOnly: true }),
    ),
    ship_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('ship date'),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipping_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The shipping amount'),
      v.metadata({ readOnly: true }),
    ),
    tax_amount: v.optional(
      v.pipe(
        MonetaryValueSchema,
        v.description('Tariff and additional taxes associated with an international shipment.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    trackable: v.pipe(
      v.boolean(),
      v.description('Indicates if rate is trackable'),
      v.metadata({ readOnly: true }),
    ),
    validation_status: v.pipe(ValidationStatusSchema, v.metadata({ readOnly: true })),
    warning_messages: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('warning message'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.minLength(0),
      ),
      v.description('The warning messages'),
      v.metadata({ readOnly: true }),
    ),
    zone: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
      v.description(
        'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
      ),
      v.metadata({ examples: [6], readOnly: true }),
    ),
  }),
  v.description('A rate'),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const RatesInformationSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(v.pipe(SeIdSchema, v.description('When the rate was created'))),
    errors: v.optional(v.array(ErrorSchema)),
    invalid_rates: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            RateSchema,
            v.description('Invalid Shipment Rate'),
            v.metadata({ readOnly: true }),
          ),
        ),
        [],
      ),
      v.description('An array of invalid shipment rates'),
      v.metadata({ readOnly: true }),
    ),
    rate_request_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the rate request'),
        v.metadata({ readOnly: true }),
      ),
    ),
    rates: v.optional(
      v.pipe(
        v.array(
          v.pipe(RateSchema, v.description('Shipment Rates'), v.metadata({ readOnly: true })),
        ),
        v.description('An array of shipment rates'),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipment_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the shipment'),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.optional(v.pipe(RateResponseStatusSchema, v.metadata({ readOnly: true }))),
  }),
  v.description('A rates information resource'),
)

export type RatesInformation = v.InferOutput<typeof RatesInformationSchema>

export const RateResponseSchema = v.partial(
  v.strictObject({
    rate_response: v.pipe(RatesInformationSchema, v.description('The rates response')),
  }),
)

export type RateResponse = v.InferOutput<typeof RateResponseSchema>

export const CalculateRatesResponseBodySchema = v.pipe(
  v.intersect([PartialShipmentSchema, RateResponseSchema]),
  v.description('A rate shipment response body'),
)

export type CalculateRatesResponseBody = v.InferOutput<typeof CalculateRatesResponseBodySchema>

export const CarrierAdvancedOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      default_value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Default value of option'),
        v.metadata({ examples: [false], readOnly: true }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Description of option'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of advanced option'),
        v.metadata({ examples: ['contains_alcohol'], readOnly: true }),
      ),
    }),
  ),
  v.description('Advanced options that are specific to the carrier'),
)

export type CarrierAdvancedOption = v.InferOutput<typeof CarrierAdvancedOptionSchema>

export const PackageTypeSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Provides a helpful description for the custom package.'),
        v.metadata({ examples: ['Packaging for laptops'] }),
      ),
    ),
    dimensions: v.optional(
      v.pipe(DimensionsSchema, v.description('The custom dimensions for the package.')),
    ),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['laptop_box'] })),
    package_code: PackageCodeSchema,
    package_id: v.optional(
      v.pipe(SeIdSchema, v.description('A string that uniquely identifies the package.')),
    ),
  }),
  v.description('A package type that a carrier supports for shipment.'),
)

export type PackageType = v.InferOutput<typeof PackageTypeSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      carrier_code: SeIdSchema,
      carrier_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the carrier'),
        v.metadata({ readOnly: true }),
      ),
      domestic: v.pipe(
        v.boolean(),
        v.description('Supports domestic shipping'),
        v.metadata({ readOnly: true }),
      ),
      international: v.pipe(
        v.boolean(),
        v.description('Supports international shipping.'),
        v.metadata({ readOnly: true }),
      ),
      is_multi_package_supported: v.pipe(
        v.boolean(),
        v.description('Carrier supports multiple packages per shipment'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('User friendly service name'),
        v.metadata({ examples: ['USPS First Class Mail'], readOnly: true }),
      ),
      service_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('service code'),
        v.metadata({ examples: ['usps_media_mail'], readOnly: true }),
      ),
    }),
  ),
  v.description('A service offered by the carrier'),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const CarrierSchema = v.pipe(
  v.partial(
    v.strictObject({
      account_number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The account number that the carrier is connected to.'),
        v.metadata({ examples: ['account_570827'], readOnly: true }),
      ),
      balance: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Current available balance'),
        v.metadata({ examples: [3799.52], readOnly: true }),
      ),
      carrier_code: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the carrier.'),
      ),
      carrier_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the carrier.'),
        v.metadata({ readOnly: true }),
      ),
      friendly_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Screen readable name'),
        v.metadata({ examples: ['Stamps.com'], readOnly: true }),
      ),
      has_multi_package_supporting_services: v.pipe(
        v.boolean(),
        v.description('Carrier supports multiple packages per shipment'),
        v.metadata({ readOnly: true }),
      ),
      nickname: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Nickname given to the account when initially setting up the carrier.'),
        v.metadata({ examples: ['ShipEngine Account - Stamps.com'], readOnly: true }),
      ),
      options: v.pipe(
        v.array(v.pipe(CarrierAdvancedOptionSchema, v.metadata({ readOnly: true }))),
        v.description('A list of options that are available to that carrier'),
        v.metadata({ readOnly: true }),
      ),
      packages: v.pipe(
        v.array(v.pipe(PackageTypeSchema, v.metadata({ readOnly: true }))),
        v.description('A list of package types that are supported by the carrier'),
        v.metadata({ readOnly: true }),
      ),
      primary: v.pipe(
        v.boolean(),
        v.description(
          'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
        ),
        v.metadata({ readOnly: true }),
      ),
      requires_funded_amount: v.pipe(
        v.boolean(),
        v.description('Indicates whether the carrier requires funding to use its services'),
        v.metadata({ readOnly: true }),
      ),
      services: v.pipe(
        v.array(v.pipe(ServiceSchema, v.metadata({ readOnly: true }))),
        v.description('A list of services that are offered by the carrier'),
        v.metadata({ readOnly: true }),
      ),
      supports_label_messages: v.pipe(
        v.boolean(),
        v.description('The carrier supports adding custom label messages to an order.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
  ),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const CarrierCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9]+(_[a-z0-9]+)*$/)),
  v.description(
    'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
  ),
  v.metadata({ examples: ['dhl_express'] }),
)

export type CarrierCode = v.InferOutput<typeof CarrierCodeSchema>

export const CarrierNameSchema = v.pipe(
  v.picklist([
    'access_worldwide',
    'amazon_buy_shipping',
    'amazon_shipping_uk',
    'apc',
    'asendia',
    'australia_post',
    'canada_post',
    'dhl_ecommerce',
    'dhl_express',
    'dhl_express_au',
    'dhl_express_ca',
    'dhl_express_uk',
    'dpd',
    'endicia',
    'fedex',
    'fedex_uk',
    'firstmile',
    'imex',
    'newgistics',
    'ontrac',
    'purolator_canada',
    'royal_mail',
    'rr_donnelley',
    'seko',
    'sendle',
    'stamps_com',
    'ups',
  ]),
  v.description('The shipping carriers that are supported by ShipEngine'),
)

export type CarrierName = v.InferOutput<typeof CarrierNameSchema>

export const CarrierNameWithSettingsSchema = v.pipe(
  v.picklist(['dhl_express', 'fedex', 'newgistics', 'ups']),
  v.description('The shipping carriers for which ShipEngine supports carrier settings'),
)

export type CarrierNameWithSettings = v.InferOutput<typeof CarrierNameWithSettingsSchema>

export const RateRequestRateOptionsSchema = v.partial(
  v.object({ rate_options: v.pipe(RateRequestBodySchema, v.description('The rate options')) }),
)

export type RateRequestRateOptions = v.InferOutput<typeof RateRequestRateOptionsSchema>

export const RateRequestByShipmentIdsSchema = v.object({
  shipment_ids: v.pipe(
    v.array(v.pipe(SeIdSchema, v.description('shipment ids'))),
    v.description('The array of shipment IDs'),
  ),
})

export type RateRequestByShipmentIds = v.InferOutput<typeof RateRequestByShipmentIdsSchema>

export const RateRequestByShipmentsSchema = v.object({
  shipments: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          AddressValidatingShipmentSchema,
          v.description('The shipment to get a bulk rate estimate for'),
        ),
      ),
      v.minLength(1),
    ),
    v.description('The array of shipments to get bulk rate estimates for'),
  ),
})

export type RateRequestByShipments = v.InferOutput<typeof RateRequestByShipmentsSchema>

export const CompareBulkRatesRequestBodySchema = v.pipe(
  v.union([RateRequestByShipmentIdsSchema, RateRequestByShipmentsSchema]),
  v.description('A rate shipments request body'),
)

export type CompareBulkRatesRequestBody = v.InferOutput<typeof CompareBulkRatesRequestBodySchema>

export const CompareBulkRatesResponseBodySchema = v.pipe(
  v.array(BulkRateSchema),
  v.description('A bulk rate response body'),
)

export type CompareBulkRatesResponseBody = v.InferOutput<typeof CompareBulkRatesResponseBodySchema>

export const ConnectAccessWorldwideRequestBodySchema = v.pipe(
  v.strictObject({
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The nickname associated with the carrier connection'),
      v.metadata({ examples: ['Stamps.com'] }),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Access Worldwide Password'),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Access Worldwide Username'),
    ),
  }),
  v.description('An Access Worldwide account information request body'),
)

export type ConnectAccessWorldwideRequestBody = v.InferOutput<
  typeof ConnectAccessWorldwideRequestBodySchema
>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.email(), v.minCodePoints(1)),
  v.description('An email address.'),
  v.metadata({ examples: ['john.doe@example.com'] }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const ConnectAmazonBuyShippingRequestBodySchema = v.pipe(
  v.strictObject({
    email: EmailSchema,
    merchant_seller_id: v.pipe(v.string(), v.minCodePoints(1)),
    mws_auth_token: v.pipe(v.string(), v.minCodePoints(1)),
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Nickname to be associated with the account connection'),
      v.metadata({ examples: ['Test Amazon Buy Shipping'] }),
    ),
  }),
  v.description('An Amazon account information request body'),
)

export type ConnectAmazonBuyShippingRequestBody = v.InferOutput<
  typeof ConnectAmazonBuyShippingRequestBodySchema
>

export const ConnectAmazonShippingUkSchema = v.pipe(
  v.strictObject({
    auth_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Amazon UK Shipping auth code.'),
    ),
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The nickname associated with the carrier connection'),
      v.metadata({ examples: ['Stamps.com'] }),
    ),
  }),
  v.description('An Amazon Shipping UK account information request body'),
)

export type ConnectAmazonShippingUk = v.InferOutput<typeof ConnectAmazonShippingUkSchema>

export const ConnectApcRequestBodySchema = v.pipe(
  v.strictObject({
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The nickname for the APC account'),
      v.metadata({ examples: ['APC carrier account'] }),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The password for the APC account'),
      v.metadata({ examples: [12345] }),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The username for the APC account'),
      v.metadata({ examples: ['john_doe'] }),
    ),
  }),
  v.description('An APC account information request body'),
)

export type ConnectApcRequestBody = v.InferOutput<typeof ConnectApcRequestBodySchema>

export const ConnectAsendiaRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Asendia account number'),
    ),
    ftp_password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('FTP password')),
    ftp_username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('FTP username')),
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The nickname of the Asendia account'),
      v.metadata({ examples: ['Asendia account'] }),
    ),
  }),
  v.description('An Asendia account information request body'),
)

export type ConnectAsendiaRequestBody = v.InferOutput<typeof ConnectAsendiaRequestBodySchema>

export const ConnectAustraliaPostRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    api_key: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('API key')),
    api_secret: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('API secret')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('An Australia Post account information request body'),
)

export type ConnectAustraliaPostRequestBody = v.InferOutput<
  typeof ConnectAustraliaPostRequestBodySchema
>

export const ConnectCanadaPostRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Canada Post Account Number'),
    ),
    api_key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Canada Post Account API Key'),
    ),
    api_secret: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Canada Post Account API Secret'),
    ),
    contract_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Canada Post Account Contract ID'),
    ),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A Canada Post account information request body'),
)

export type ConnectCanadaPostRequestBody = v.InferOutput<typeof ConnectCanadaPostRequestBodySchema>

export const ConnectDhlEcommerceRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Account number'),
        v.metadata({ deprecated: true }),
      ),
    ),
    ancillary_endorsement: v.optional(AncillaryServiceEndorsementSchema),
    api_key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
        ),
      ),
    ),
    api_secret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
        ),
      ),
    ),
    client_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The client id')),
    distribution_center: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The distribution center'),
    ),
    ftp_password: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('FTP password'),
        v.metadata({ deprecated: true }),
      ),
    ),
    ftp_username: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('FTP username'),
        v.metadata({ deprecated: true }),
      ),
    ),
    nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('A nickname to help you identify this account'),
    ),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The account password')),
    pickup_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The pickup number'),
    ),
    registration_id: v.optional(v.string()),
    software_name: v.optional(v.string()),
    sold_to: v.optional(v.pipe(v.string(), v.description('Sold To field'))),
    username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The account username')),
  }),
  v.description('A DHL Ecommerce account information request body'),
)

export type ConnectDhlEcommerceRequestBody = v.InferOutput<
  typeof ConnectDhlEcommerceRequestBodySchema
>

export const ConnectDhlExpressRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    country_code: v.optional(CountryCodeSchema),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Required if site id is provided'),
      ),
    ),
    site_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Required if password is provided'),
      ),
    ),
  }),
  v.description('A DHL express account information request body'),
)

export type ConnectDhlExpressRequestBody = v.InferOutput<typeof ConnectDhlExpressRequestBodySchema>

export const ConnectDhlExpressAuRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A DHL Express AU account information request body'),
)

export type ConnectDhlExpressAuRequestBody = v.InferOutput<
  typeof ConnectDhlExpressAuRequestBodySchema
>

export const ConnectDhlExpressCaRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A DHL Express CA account information request body'),
)

export type ConnectDhlExpressCaRequestBody = v.InferOutput<
  typeof ConnectDhlExpressCaRequestBodySchema
>

export const ConnectDhlExpressUkRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
    site_id: v.pipe(SeIdSchema, v.description('A string that uniquely identifies the site')),
  }),
  v.description('A DHL Express UK account information request body'),
)

export type ConnectDhlExpressUkRequestBody = v.InferOutput<
  typeof ConnectDhlExpressUkRequestBodySchema
>

export const ConnectDpdRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
  }),
  v.description('A DPD account information request body'),
)

export type ConnectDpdRequestBody = v.InferOutput<typeof ConnectDpdRequestBodySchema>

export const ConnectEndiciaRequestBodySchema = v.pipe(
  v.strictObject({
    account: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    passphrase: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Passphrase')),
  }),
  v.description('An Endicia account information request body'),
)

export type ConnectEndiciaRequestBody = v.InferOutput<typeof ConnectEndiciaRequestBodySchema>

export const ConnectFedexRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    address1: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address')),
    address2: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address'))),
    agree_to_eula: v.pipe(
      v.boolean(),
      v.description('Boolean signaling agreement to the Fedex End User License Agreement'),
    ),
    city: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The city')),
    company: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The company')),
    ),
    country_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Country code')),
    email: v.pipe(EmailSchema, v.description('The email address')),
    first_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('First name')),
    last_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Last name')),
    meter_number: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Meter number')),
    ),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    phone: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Phone number')),
    postal_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Postal Code')),
    state: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('State')),
  }),
  v.description('A Fedex account information request body'),
)

export type ConnectFedexRequestBody = v.InferOutput<typeof ConnectFedexRequestBodySchema>

export const ConnectFedexUkRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    address1: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address')),
    address2: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address'))),
    agree_to_eula: v.pipe(
      v.boolean(),
      v.description('Boolean signaling agreement to the Fedex End User License Agreement'),
    ),
    city: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The city')),
    company: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The company')),
    ),
    country_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Country code')),
    email: v.pipe(EmailSchema, v.description('The email address')),
    first_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('First name')),
    last_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Last name')),
    meter_number: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Meter number')),
    ),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    phone: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Phone number')),
    postal_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Postal Code')),
    state: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('State')),
  }),
  v.description('A Fedex UK account information request body'),
)

export type ConnectFedexUkRequestBody = v.InferOutput<typeof ConnectFedexUkRequestBodySchema>

export const ConnectFirstmileRequestBodySchema = v.pipe(
  v.strictObject({
    mailer_id: v.pipe(SeIdSchema, v.description('A string that uniquely identifies the mailer')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
    profile_name: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Profile name')),
    ),
  }),
  v.description('A First Mile account information request body'),
)

export type ConnectFirstmileRequestBody = v.InferOutput<typeof ConnectFirstmileRequestBodySchema>

export const ConnectImexRequestBodySchema = v.pipe(
  v.strictObject({
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
    username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Username')),
  }),
  v.description('An Imex account information request body'),
)

export type ConnectImexRequestBody = v.InferOutput<typeof ConnectImexRequestBodySchema>

export const ConnectNewgisticsRequestBodySchema = v.pipe(
  v.strictObject({
    induction_site: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Induction site')),
    mailer_id: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description('Mailer id'),
      ),
    ),
    merchant_id: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description('Merchant id'),
      ),
    ),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A Newgistics account information request body'),
)

export type ConnectNewgisticsRequestBody = v.InferOutput<typeof ConnectNewgisticsRequestBodySchema>

export const ConnectOntracRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
  }),
  v.description('An Ontrac account information request body'),
)

export type ConnectOntracRequestBody = v.InferOutput<typeof ConnectOntracRequestBodySchema>

export const ConnectPurolatorRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    activation_key: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Activation key')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A Purolator account information request body'),
)

export type ConnectPurolatorRequestBody = v.InferOutput<typeof ConnectPurolatorRequestBodySchema>

export const ConnectRoyalMailRequestBodySchema = v.pipe(
  v.strictObject({
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    city: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('City')),
    company_name: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Company name')),
    ),
    contact_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Contact name')),
    email: v.optional(v.pipe(EmailSchema, v.description('The email address'))),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    oba_email: v.optional(v.pipe(EmailSchema, v.description('The oba email address'))),
    phone: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Phone'))),
    postal_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Postal code')),
    street_line1: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Street line1')),
    ),
    street_line2: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Street line2')),
    ),
    street_line3: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Street line3')),
    ),
  }),
  v.description('A Royal Mail account information request body'),
)

export type ConnectRoyalMailRequestBody = v.InferOutput<typeof ConnectRoyalMailRequestBodySchema>

export const ConnectRrDonnelleyRequestBodySchema = v.pipe(
  v.strictObject({
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
    username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Username')),
  }),
  v.description('A RR Donnelley account information request body'),
)

export type ConnectRrDonnelleyRequestBody = v.InferOutput<
  typeof ConnectRrDonnelleyRequestBodySchema
>

export const ConnectSekoRequestBodySchema = v.pipe(
  v.strictObject({
    access_key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Seko Account Access Key'),
    ),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
  }),
  v.description('A SEKO account information request body'),
)

export type ConnectSekoRequestBody = v.InferOutput<typeof ConnectSekoRequestBodySchema>

export const ConnectSendleRequestBodySchema = v.pipe(
  v.strictObject({
    api_key: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('API key')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    sendle_id: v.pipe(SeIdSchema, v.description('A string that uniquely identifies the sendle')),
  }),
  v.description('A Sendle account information request body'),
)

export type ConnectSendleRequestBody = v.InferOutput<typeof ConnectSendleRequestBodySchema>

export const ConnectStampsRequestBodySchema = v.pipe(
  v.strictObject({
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Password')),
    username: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Username')),
  }),
  v.description('A Stamps account information request body'),
)

export type ConnectStampsRequestBody = v.InferOutput<typeof ConnectStampsRequestBodySchema>

export const UpsInvoiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      control_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the control'),
      ),
      invoice_amount: v.pipe(v.number(), v.minValue(0)),
      invoice_currency_code: v.string(),
      invoice_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('invoice date'),
      ),
      invoice_number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('invoice number'),
      ),
    }),
  ),
  v.description('UPS invoice'),
)

export type UpsInvoice = v.InferOutput<typeof UpsInvoiceSchema>

export const ConnectUpsRequestBodySchema = v.pipe(
  v.strictObject({
    account_country_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Account country code'),
    ),
    account_number: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account number')),
    account_postal_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Account postal code'),
    ),
    address1: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address Line 1')),
    address2: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Address Line 2')),
    ),
    agree_to_technology_agreement: v.pipe(
      v.boolean(),
      v.description(
        'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
      ),
    ),
    city: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('City')),
    company: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Company')),
    country_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Country code')),
    email: v.pipe(EmailSchema, v.description('The email address')),
    first_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('First name')),
    invoice: v.optional(v.pipe(UpsInvoiceSchema, v.description('The UPS invoice'))),
    invoice_amount: v.optional(v.pipe(v.number(), v.description('The invoice amount'))),
    invoice_currency_code: v.optional(
      v.pipe(v.string(), v.description('The invoice currency code')),
    ),
    last_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Last name')),
    nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Nickname')),
    phone: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Phone')),
    postal_code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Postal code')),
    state: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('State')),
    title: v.optional(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Title'))),
  }),
  v.description('A UPS account information request body'),
)

export type ConnectUpsRequestBody = v.InferOutput<typeof ConnectUpsRequestBodySchema>

export const ConnectCarrierRequestBodySchema = v.union([
  ConnectAccessWorldwideRequestBodySchema,
  ConnectAmazonBuyShippingRequestBodySchema,
  ConnectAmazonShippingUkSchema,
  ConnectApcRequestBodySchema,
  ConnectAsendiaRequestBodySchema,
  ConnectAustraliaPostRequestBodySchema,
  ConnectCanadaPostRequestBodySchema,
  ConnectDhlEcommerceRequestBodySchema,
  ConnectDhlExpressRequestBodySchema,
  ConnectDhlExpressAuRequestBodySchema,
  ConnectDhlExpressCaRequestBodySchema,
  ConnectDhlExpressUkRequestBodySchema,
  ConnectDpdRequestBodySchema,
  ConnectEndiciaRequestBodySchema,
  ConnectFedexRequestBodySchema,
  ConnectFedexUkRequestBodySchema,
  ConnectFirstmileRequestBodySchema,
  ConnectImexRequestBodySchema,
  ConnectNewgisticsRequestBodySchema,
  ConnectOntracRequestBodySchema,
  ConnectPurolatorRequestBodySchema,
  ConnectRoyalMailRequestBodySchema,
  ConnectRrDonnelleyRequestBodySchema,
  ConnectSekoRequestBodySchema,
  ConnectSendleRequestBodySchema,
  ConnectStampsRequestBodySchema,
  ConnectUpsRequestBodySchema,
])

export type ConnectCarrierRequestBody = v.InferOutput<typeof ConnectCarrierRequestBodySchema>

export const ConnectCarrierResponseBodySchema = v.pipe(
  v.strictObject({
    carrier_id: v.pipe(SeIdSchema, v.description('A string that uniquely identifies the carrier')),
  }),
  v.description('A connect account response body'),
)

export type ConnectCarrierResponseBody = v.InferOutput<typeof ConnectCarrierResponseBodySchema>

export const ConnectInsurerRequestBodySchema = v.pipe(
  v.strictObject({ email: EmailSchema, policy_id: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.description('A create shipsurance connection request body'),
)

export type ConnectInsurerRequestBody = v.InferOutput<typeof ConnectInsurerRequestBodySchema>

export const ConnectInsurerResponseBodySchema = v.object({})

export type ConnectInsurerResponseBody = v.InferOutput<typeof ConnectInsurerResponseBodySchema>

export const ContactDetailsSchema = v.object({
  email: EmailSchema,
  name: v.pipe(v.string(), v.minCodePoints(1)),
  phone: v.pipe(v.pipe(v.string(), v.minCodePoints(7)), v.description('Phone number associated')),
})

export type ContactDetails = v.InferOutput<typeof ContactDetailsSchema>

export const CreateShipmentResponseBodyFieldsSchema = v.partial(
  v.object({
    address_validation: v.pipe(
      AddressValidationResultSchema,
      v.description('The address validation'),
    ),
    errors: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('An error that occurred while creating a shipment.'),
          v.metadata({ examples: ["Parameter value '100000000.00' is out of range."] }),
        ),
      ),
      v.description('An array of errors that occurred while creating shipment.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
  }),
)

export type CreateShipmentResponseBodyFields = v.InferOutput<
  typeof CreateShipmentResponseBodyFieldsSchema
>

export const CreateAndValidateShipmentSchema = v.pipe(
  v.intersect([PartialShipmentSchema, CreateShipmentResponseBodyFieldsSchema]),
  v.description('A create and validate shipment resource'),
)

export type CreateAndValidateShipment = v.InferOutput<typeof CreateAndValidateShipmentSchema>

export const CreateBatchRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      batch_notes: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Add custom messages for a particular batch'),
        v.metadata({ examples: ['This is my batch'] }),
      ),
      external_batch_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the external batch'),
      ),
      rate_ids: v.pipe(v.array(SeIdSchema), v.description('Array of rate IDs used in the batch')),
      shipment_ids: v.pipe(
        v.array(SeIdSchema),
        v.description('Array of shipment IDs used in the batch'),
      ),
    }),
  ),
  v.description('A create batch request body'),
)

export type CreateBatchRequestBody = v.InferOutput<typeof CreateBatchRequestBodySchema>

export const CreateBatchResponseBodySchema = v.pipe(
  BatchSchema,
  v.description('A create batch response body'),
)

export type CreateBatchResponseBody = v.InferOutput<typeof CreateBatchResponseBodySchema>

export const DisplaySchemeSchema = v.pipe(
  v.picklist(['label', 'qr_code', 'label_and_qr_code']),
  v.description('The display format that the label should be shown in.'),
)

export type DisplayScheme = v.InferOutput<typeof DisplaySchemeSchema>

export const LabelDownloadTypeSchema = v.pipe(
  v.picklist(['url', 'inline']),
  v.description(
    'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
  ),
)

export type LabelDownloadType = v.InferOutput<typeof LabelDownloadTypeSchema>

export const PurchaseLabelWithoutShipmentSchema = v.pipe(
  v.strictObject({
    display_scheme: v.pipe(
      v.optional(DisplaySchemeSchema, 'label'),
      v.description('The display format that the label should be shown in.'),
    ),
    label_download_type: v.optional(LabelDownloadTypeSchema),
    label_format: v.optional(LabelFormatSchema, 'pdf'),
    label_layout: v.optional(LabelLayoutSchema, '4x6'),
    validate_address: v.optional(ValidateAddressSchema),
  }),
  v.description('A purchase label without shipment resource'),
)

export type PurchaseLabelWithoutShipment = v.InferOutput<typeof PurchaseLabelWithoutShipmentSchema>

export const CreateLabelFromRateRequestBodySchema = v.pipe(
  PurchaseLabelWithoutShipmentSchema,
  v.description('A purchase label without shipment request body'),
)

export type CreateLabelFromRateRequestBody = v.InferOutput<
  typeof CreateLabelFromRateRequestBodySchema
>

export const LabelChargeEventSchema = v.pipe(
  v.picklist(['carrier_default', 'on_creation', 'on_carrier_acceptance']),
  v.description("Determines when the user's account will be charged for the label."),
)

export type LabelChargeEvent = v.InferOutput<typeof LabelChargeEventSchema>

export const LinkSchema = v.pipe(OptionalLinkSchema, v.description('A link to a related resource'))

export type Link = v.InferOutput<typeof LinkSchema>

export const ImageIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(4)),
  v.description('Used to identify an image resource.'),
  v.metadata({ examples: ['img_DtBXupDBxREpHnwEXhTfgK'] }),
)

export type ImageId = v.InferOutput<typeof ImageIdSchema>

export const ShipmentSchema = v.pipe(
  PartialShipmentSchema,
  v.description(
    'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n\n> **Note:** Either `ship_from` or `warehouse_id` must be set.\n',
  ),
)

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const LabelStatusSchema = v.pipe(
  v.picklist(['processing', 'completed', 'error', 'voided']),
  v.description(
    'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
  ),
)

export type LabelStatus = v.InferOutput<typeof LabelStatusSchema>

export const TrackingStatusSchema = v.pipe(
  v.picklist(['unknown', 'in_transit', 'error', 'delivered']),
  v.description('The different statuses that can apply to a shipment.'),
)

export type TrackingStatus = v.InferOutput<typeof TrackingStatusSchema>

export const LabelSchema = v.pipe(
  v.strictObject({
    alternative_identifiers: v.optional(
      v.pipe(
        v.nullable(v.array(AlternativeIdentifierSchema)),
        v.description(
          'Additional information some carriers may provide by which to identify a given label in their system. \n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    batch_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'If this label was created as part of a [batch](https://www.shipengine.com/docs/labels/bulk/), then this is the unique ID of that batch.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    carrier_code: v.optional(
      v.pipe(
        CarrierCodeSchema,
        v.description(
          'The [shipping carrier](https://www.shipengine.com/docs/carriers/setup/) who will ship the package, such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    carrier_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'The unique ID of the [carrier account](https://www.shipengine.com/docs/carriers/setup/) that was used to create this label\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    charge_event: v.optional(
      v.pipe(LabelChargeEventSchema, v.description('The label charge event.\n')),
    ),
    created_at: v.optional(
      v.pipe(
        DateTimeSchema,
        v.description('The date and time that the label was created in ShipEngine.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    display_scheme: v.pipe(
      v.optional(DisplaySchemeSchema, 'label'),
      v.description('The display format that the label should be shown in.'),
    ),
    form_download: v.optional(
      v.pipe(
        v.nullable(LinkSchema),
        v.description(
          'The link to download the customs form (a.k.a. commercial invoice) for this shipment, if any.  Forms are in PDF format. This field is null if the shipment does not require a customs form, or if the carrier does not support it.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    insurance_claim: v.optional(
      v.pipe(
        v.nullable(LinkSchema),
        v.description(
          'The link to submit an insurance claim for the shipment.  This field is null if the shipment is not insured or if the insurance provider does not support online claim submission.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    insurance_cost: v.optional(
      v.pipe(
        MonetaryValueSchema,
        v.description(
          'The insurance cost for this package.  Add this to the `shipment_cost` field to get the total cost.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    is_international: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    is_return_label: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
        ),
      ),
    ),
    label_download: v.optional(v.pipe(LabelDownloadSchema, v.metadata({ readOnly: true }))),
    label_download_type: v.pipe(
      v.optional(LabelDownloadTypeSchema, 'url'),
      v.metadata({ writeOnly: true }),
    ),
    label_format: v.pipe(
      v.optional(LabelFormatSchema, 'pdf'),
      v.description(
        'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      ),
    ),
    label_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'A string that uniquely identifies the label. This ID is generated by ShipEngine when the label is created.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    label_image_id: v.optional(
      v.pipe(
        v.nullable(ImageIdSchema),
        v.description('The label image resource that was used to create a custom label image.'),
      ),
    ),
    label_layout: v.pipe(
      v.optional(LabelLayoutSchema, '4x6'),
      v.description(
        'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      ),
    ),
    outbound_label_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'The `label_id` of the original (outgoing) label that the return label is for. This associates the two labels together, which is\nrequired by some carriers.\n',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    package_code: v.optional(
      v.pipe(
        PackageCodeSchema,
        v.description(
          'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    packages: v.optional(
      v.pipe(
        v.array(PackageSchema),
        v.description(
          "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rma_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
        ),
      ),
    ),
    service_code: v.optional(
      v.pipe(
        ServiceCodeSchema,
        v.description(
          'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ship_date: v.optional(
      v.pipe(
        DateSchema,
        v.description(
          'The date that the package was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipment: v.optional(
      v.pipe(
        ShipmentSchema,
        v.description('The shipment information used to generate the label'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    shipment_cost: v.optional(
      v.pipe(
        MonetaryValueSchema,
        v.description(
          'The cost of shipping, delivery confirmation, and other carrier charges.  This amount **does not** include insurance costs.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipment_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description(
          'The shipment that this label is for.  ShipEngine can create a shipment for you automatically when you [create a label](https://www.shipengine.com/docs/labels/create-a-label/), or you can [create your own shipment](https://www.shipengine.com/docs/shipping/create-a-shipment/) and then [use it to print a label](https://www.shipengine.com/docs/labels/create-from-shipment/)\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.optional(v.pipe(LabelStatusSchema, v.metadata({ readOnly: true }))),
    test_label: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
      ),
      v.metadata({ deprecated: true, writeOnly: true }),
    ),
    trackable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    tracking_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The tracking number for the package. Tracking number formats vary across carriers.',
        ),
        v.metadata({ examples: ['782758401696'], readOnly: true }),
      ),
    ),
    tracking_status: v.optional(
      v.pipe(
        TrackingStatusSchema,
        v.description('The current status of the package, such as `in_transit` or `delivered`'),
        v.metadata({ readOnly: true }),
      ),
    ),
    validate_address: v.pipe(
      v.optional(ValidateAddressSchema, 'validate_and_clean'),
      v.metadata({ writeOnly: true }),
    ),
    voided: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    voided_at: v.optional(
      v.pipe(
        v.nullable(DateTimeSchema),
        v.description(
          'The date and time that the label was [voided](https://www.shipengine.com/docs/labels/voiding/), or `null` if the label has not been voided\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
  ),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const CreateLabelFromRateResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A create label from rate response body'),
)

export type CreateLabelFromRateResponseBody = v.InferOutput<
  typeof CreateLabelFromRateResponseBodySchema
>

export const CreateLabelFromShipmentRequestBodySchema = v.pipe(
  v.strictObject({
    display_scheme: v.pipe(
      v.optional(DisplaySchemeSchema, 'label'),
      v.description('The display format that the label should be shown in.'),
    ),
    label_download_type: v.optional(LabelDownloadTypeSchema),
    label_format: v.optional(LabelFormatSchema, 'pdf'),
    label_layout: v.optional(LabelLayoutSchema, '4x6'),
    validate_address: v.optional(ValidateAddressSchema),
  }),
  v.description('A purchase label without shipment request body'),
)

export type CreateLabelFromShipmentRequestBody = v.InferOutput<
  typeof CreateLabelFromShipmentRequestBodySchema
>

export const CreateLabelFromShipmentResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A create label from shipment response body'),
)

export type CreateLabelFromShipmentResponseBody = v.InferOutput<
  typeof CreateLabelFromShipmentResponseBodySchema
>

export const CreateLabelRequestBodySchema = v.pipe(
  LabelSchema,
  v.description('A purchase label request body'),
)

export type CreateLabelRequestBody = v.InferOutput<typeof CreateLabelRequestBodySchema>

export const CreateLabelResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A create label response body'),
)

export type CreateLabelResponseBody = v.InferOutput<typeof CreateLabelResponseBodySchema>

export const CreateManifestByObjectRequestBodySchema = v.pipe(
  v.strictObject({
    carrier_id: v.pipe(SeIdSchema, v.description('A string that uniquely identifies the carrier')),
    excluded_label_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(SeIdSchema, v.description('Label Id that will be excluded from the manifest')),
        ),
        v.description('The list of label ids to exclude from the manifest'),
      ),
    ),
    label_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(SeIdSchema, v.description('Label Id that will be included for the manifest')),
        ),
        v.description('The list of label ids to include for the manifest'),
      ),
    ),
    ship_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ship date that the shipment will be sent out on'),
      v.metadata({ examples: ['2018-09-23T15:00:00.000Z'] }),
    ),
    warehouse_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the warehouse'),
    ),
  }),
  v.description('A create manifest request body'),
)

export type CreateManifestByObjectRequestBody = v.InferOutput<
  typeof CreateManifestByObjectRequestBodySchema
>

export const CreateManifestLabelIdsRequestBodySchema = v.pipe(
  v.strictObject({
    label_ids: v.pipe(
      v.array(v.pipe(SeIdSchema, v.description('Label Id that will be included in the manifest'))),
      v.description('The list of label ids to include in the manifest'),
    ),
  }),
  v.description('A create manifest request body'),
)

export type CreateManifestLabelIdsRequestBody = v.InferOutput<
  typeof CreateManifestLabelIdsRequestBodySchema
>

export const CreateManifestRequestBodySchema = v.union([
  CreateManifestByObjectRequestBodySchema,
  CreateManifestLabelIdsRequestBodySchema,
])

export type CreateManifestRequestBody = v.InferOutput<typeof CreateManifestRequestBodySchema>

export const ManifestDownloadSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.pipe(UrlSchema, v.description('The URL of the linked resource, if any')),
    }),
  ),
  v.description('Object containing the href link to download the manifest file'),
)

export type ManifestDownload = v.InferOutput<typeof ManifestDownloadSchema>

export const ManifestSchema = v.pipe(
  v.partial(
    v.strictObject({
      carrier_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the carrier'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The date-time that the manifest was created'),
        v.metadata({ examples: ['2019-07-12T13:37:39.050Z'], readOnly: true }),
      ),
      form_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the form'),
        v.metadata({ readOnly: true }),
      ),
      label_ids: v.pipe(
        v.array(SeIdSchema),
        v.description('An array of the label ids used in this manifest.'),
        v.metadata({ readOnly: true }),
      ),
      manifest_download: v.pipe(ManifestDownloadSchema, v.metadata({ readOnly: true })),
      manifest_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the manifest'),
        v.metadata({ readOnly: true }),
      ),
      ship_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The date-time that the manifests shipments will be picked up'),
        v.metadata({ examples: ['2019-07-12T13:37:39.050Z'], readOnly: true }),
      ),
      shipments: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description('The number of shipments that are included in this manifest'),
        v.metadata({ examples: [100], readOnly: true }),
      ),
      submission_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A string that uniquely identifies the submission'),
        v.metadata({ examples: ['9475711899564878915476'], readOnly: true }),
      ),
      warehouse_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the warehouse'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
  ),
)

export type Manifest = v.InferOutput<typeof ManifestSchema>

export const ManifestsSchema = v.pipe(
  v.partial(
    v.strictObject({
      manifests: v.pipe(v.array(ManifestSchema), v.description('Resulting Manifests')),
    }),
  ),
  v.description('An array of manifest resources'),
)

export type Manifests = v.InferOutput<typeof ManifestsSchema>

export const ManifestRequestStatusSchema = v.pipe(
  v.picklist(['in_progress', 'completed']),
  v.description('The possible statuses of a manifest request'),
)

export type ManifestRequestStatus = v.InferOutput<typeof ManifestRequestStatusSchema>

export const ManifestRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      manifest_request_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies a manifest request'),
        v.metadata({ readOnly: true }),
      ),
      status: ManifestRequestStatusSchema,
    }),
  ),
  v.description('A reference to the manifest request'),
)

export type ManifestRequest = v.InferOutput<typeof ManifestRequestSchema>

export const ManifestsRequestsSchema = v.pipe(
  v.partial(
    v.strictObject({
      manifest_requests: v.pipe(
        v.array(ManifestRequestSchema),
        v.description('Resulting manifest requests with statuses'),
      ),
    }),
  ),
  v.description('An array of manifest requests'),
)

export type ManifestsRequests = v.InferOutput<typeof ManifestsRequestsSchema>

export const DeprecatedManifestSchema = v.pipe(
  v.partial(
    v.strictObject({
      carrier_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the carrier'),
        v.metadata({ deprecated: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The date-time that the manifest was created'),
        v.metadata({ examples: ['2019-07-12T13:37:39.050Z'], deprecated: true }),
      ),
      form_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the form'),
        v.metadata({ deprecated: true }),
      ),
      label_ids: v.pipe(
        v.array(SeIdSchema),
        v.description('An array of the label ids used in this manifest.'),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      manifest_download: v.pipe(ManifestDownloadSchema, v.metadata({ deprecated: true })),
      manifest_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the manifest'),
        v.metadata({ deprecated: true }),
      ),
      ship_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The date-time that the manifests shipments will be picked up'),
        v.metadata({ examples: ['2019-07-12T13:37:39.050Z'], deprecated: true }),
      ),
      shipments: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description('The number of shipments that are included in this manifest'),
        v.metadata({ examples: [100], deprecated: true, readOnly: true }),
      ),
      submission_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A string that uniquely identifies the submission'),
        v.metadata({ examples: ['9475711899564878915476'], deprecated: true }),
      ),
      warehouse_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the warehouse'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Deprecated manifest resource'),
)

export type DeprecatedManifest = v.InferOutput<typeof DeprecatedManifestSchema>

export const UuidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
    v.codePoints(36),
  ),
  v.description('A UUID (a.k.a. GUID) that uniquely identifies a resource'),
  v.metadata({ examples: ['aa3d8e8e-462b-4476-9618-72db7f7b7009'] }),
)

export type Uuid = v.InferOutput<typeof UuidSchema>

export const ErrorWithLabelIdResponseBodySchema = v.pipe(
  v.strictObject({
    errors: v.pipe(
      v.array(ErrorSchema),
      v.description('The errors associated with the failed API call'),
      v.metadata({ readOnly: true }),
    ),
    request_id: v.pipe(
      UuidSchema,
      v.description(
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
      ),
    ),
  }),
  v.description('An error response body'),
)

export type ErrorWithLabelIdResponseBody = v.InferOutput<typeof ErrorWithLabelIdResponseBodySchema>

export const CreateManifestResponseBodySchema = v.pipe(
  v.intersect([
    ManifestsSchema,
    ManifestsRequestsSchema,
    DeprecatedManifestSchema,
    ErrorWithLabelIdResponseBodySchema,
  ]),
  v.description('A create manifest response body'),
)

export type CreateManifestResponseBody = v.InferOutput<typeof CreateManifestResponseBodySchema>

export const CreatePackageTypeRequestBodySchema = v.pipe(
  PackageTypeSchema,
  v.description('A create package type request body'),
)

export type CreatePackageTypeRequestBody = v.InferOutput<typeof CreatePackageTypeRequestBodySchema>

export const CreatePackageTypeResponseBodySchema = v.pipe(
  PackageTypeSchema,
  v.description('A create package type response body'),
)

export type CreatePackageTypeResponseBody = v.InferOutput<
  typeof CreatePackageTypeResponseBodySchema
>

export const CreateReturnLabelRequestBodySchema = v.pipe(
  v.strictObject({
    charge_event: v.optional(
      v.pipe(LabelChargeEventSchema, v.description('The label charge event.\n')),
    ),
    display_scheme: v.pipe(
      v.optional(DisplaySchemeSchema, 'label'),
      v.description('The display format that the label should be shown in.'),
    ),
    label_download_type: v.pipe(
      v.optional(LabelDownloadTypeSchema, 'url'),
      v.metadata({ writeOnly: true }),
    ),
    label_format: v.pipe(
      v.optional(LabelFormatSchema, 'pdf'),
      v.description(
        'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      ),
    ),
    label_image_id: v.optional(
      v.pipe(
        v.nullable(ImageIdSchema),
        v.description('The label image resource that was used to create a custom label image.'),
      ),
    ),
    label_layout: v.pipe(
      v.optional(LabelLayoutSchema, '4x6'),
      v.description(
        'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      ),
    ),
  }),
  v.description('A create return label request body'),
)

export type CreateReturnLabelRequestBody = v.InferOutput<typeof CreateReturnLabelRequestBodySchema>

export const CreateReturnLabelResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A create return label response body'),
)

export type CreateReturnLabelResponseBody = v.InferOutput<
  typeof CreateReturnLabelResponseBodySchema
>

export const CreateShipmentsRequestBodySchema = v.pipe(
  v.strictObject({
    shipments: v.pipe(
      v.pipe(v.array(AddressValidatingShipmentSchema), v.minLength(1)),
      v.description('An array of shipments to be created.'),
    ),
  }),
  v.description('A create shipments request body'),
)

export type CreateShipmentsRequestBody = v.InferOutput<typeof CreateShipmentsRequestBodySchema>

export const CreateShipmentsResponseBodySchema = v.pipe(
  v.strictObject({
    has_errors: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates if errors occured while creating the shipments'),
    ),
    shipments: v.pipe(
      v.array(
        v.pipe(CreateAndValidateShipmentSchema, v.description('The shipment that was created.')),
      ),
      v.description('An array of shipments that were created.'),
    ),
  }),
  v.description('A create shipments response body'),
)

export type CreateShipmentsResponseBody = v.InferOutput<typeof CreateShipmentsResponseBodySchema>

export const CreateTagResponseBodySchema = v.pipe(
  TagSchema,
  v.description('Response body for creating tags'),
)

export type CreateTagResponseBody = v.InferOutput<typeof CreateTagResponseBodySchema>

export const WarehouseSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('Timestamp that indicates when the warehouse was created'),
        v.metadata({ examples: ['2019-06-25T18:12:35.583Z'], readOnly: true }),
      ),
    ),
    is_default: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description('Designates which single warehouse is the default on the account'),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of the warehouse'),
        v.metadata({ examples: ['Zero Cool HQ'] }),
      ),
    ),
    origin_address: v.optional(
      v.pipe(AddressSchema, v.description('The origin address of the warehouse')),
    ),
    return_address: v.optional(
      v.pipe(AddressSchema, v.description('The return address associated with the warehouse')),
    ),
    warehouse_id: v.optional(
      v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the warehouse'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('A warehouse'),
)

export type Warehouse = v.InferOutput<typeof WarehouseSchema>

export const CreateWarehouseRequestBodySchema = v.pipe(
  WarehouseSchema,
  v.description('A create warehouse request body'),
)

export type CreateWarehouseRequestBody = v.InferOutput<typeof CreateWarehouseRequestBodySchema>

export const CreateWarehouseResponseBodySchema = v.pipe(
  WarehouseSchema,
  v.description('A create warehouse response body'),
)

export type CreateWarehouseResponseBody = v.InferOutput<typeof CreateWarehouseResponseBodySchema>

export const WebhookEventSchema = v.pipe(
  v.picklist([
    'batch',
    'carrier_connected',
    'order_source_refresh_complete',
    'rate',
    'report_complete',
    'sales_orders_imported',
    'track',
  ]),
  v.description('The possible webook event values'),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const CreateWebhookRequestBodySchema = v.pipe(
  v.strictObject({
    event: WebhookEventSchema,
    url: v.pipe(
      UrlSchema,
      v.description('The url that the webhook sends the request to'),
      v.metadata({ examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'] }),
    ),
  }),
  v.description('A create webhook request body'),
)

export type CreateWebhookRequestBody = v.InferOutput<typeof CreateWebhookRequestBodySchema>

export const WebhookSchema = v.pipe(
  v.partial(
    v.strictObject({
      event: WebhookEventSchema,
      url: v.pipe(
        UrlSchema,
        v.description('The url that the webhook sends the request to'),
        v.metadata({ examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'] }),
      ),
      webhook_id: v.pipe(
        SeIdSchema,
        v.description('A string that uniquely identifies the webhook'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A webhook'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const CreateWebhookResponseBodySchema = v.pipe(
  WebhookSchema,
  v.description('A webhook response body'),
)

export type CreateWebhookResponseBody = v.InferOutput<typeof CreateWebhookResponseBodySchema>

export const ErrorResponseBodySchema = v.pipe(
  v.strictObject({
    errors: v.pipe(
      v.array(ErrorSchema),
      v.description('The errors associated with the failed API call'),
      v.metadata({ readOnly: true }),
    ),
    request_id: v.pipe(
      UuidSchema,
      v.description(
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
      ),
    ),
  }),
  v.description('An error response body'),
)

export type ErrorResponseBody = v.InferOutput<typeof ErrorResponseBodySchema>

export const PickupResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(4)),
  v.description('Pickup Resource ID'),
  v.metadata({ examples: ['pik_3YcKU5zdtJuCqoeNwyqqbW'] }),
)

export type PickupResourceId = v.InferOutput<typeof PickupResourceIdSchema>

export const DeleteScheduledPickupResponseBodySchema = v.pipe(
  v.strictObject({ pickup_id: PickupResourceIdSchema }),
  v.description('A delete scheduled pickup response body'),
)

export type DeleteScheduledPickupResponseBody = v.InferOutput<
  typeof DeleteScheduledPickupResponseBodySchema
>

export const DeletePickupByIdResponseBodySchema = v.intersect([
  ErrorResponseBodySchema,
  DeleteScheduledPickupResponseBodySchema,
])

export type DeletePickupByIdResponseBody = v.InferOutput<typeof DeletePickupByIdResponseBodySchema>

export const DhlExpressAccountSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_primary_account: v.pipe(
        v.boolean(),
        v.description('Indicates if this is primary account'),
      ),
      nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account nickname')),
      should_hide_account_number_on_archive_doc: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the account number should be hidden on the archive documentation',
        ),
      ),
    }),
  ),
  v.description('A DHL Express account settings'),
)

export type DhlExpressAccountSettings = v.InferOutput<typeof DhlExpressAccountSettingsSchema>

export const DhlExpressSettingsResponseBodySchema = v.pipe(
  DhlExpressAccountSettingsSchema,
  v.description('A DHL Express response body'),
)

export type DhlExpressSettingsResponseBody = v.InferOutput<
  typeof DhlExpressSettingsResponseBodySchema
>

export const DisconnectInsurerResponseBodySchema = v.object({})

export type DisconnectInsurerResponseBody = v.InferOutput<
  typeof DisconnectInsurerResponseBodySchema
>

export const DownloadFilePdfResponseBodySchema = v.file()

export type DownloadFilePdfResponseBody = v.InferOutput<typeof DownloadFilePdfResponseBodySchema>

export const DownloadFilePngResponseBodySchema = v.file()

export type DownloadFilePngResponseBody = v.InferOutput<typeof DownloadFilePngResponseBodySchema>

export const DownloadFileZplResponseBodySchema = v.file()

export type DownloadFileZplResponseBody = v.InferOutput<typeof DownloadFileZplResponseBodySchema>

export const EmptyResponseBodySchema = v.pipe(v.string(), v.maxCodePoints(0))

export type EmptyResponseBody = v.InferOutput<typeof EmptyResponseBodySchema>

export const RateEstimateOptionsSchema = v.partial(
  v.object({
    address_residential_indicator: AddressResidentialIndicatorSchema,
    confirmation: DeliveryConfirmationSchema,
    dimensions: v.pipe(DimensionsSchema, v.description('The dimensions of the package')),
    from_city_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('from postal code'),
      v.metadata({ examples: ['Austin'] }),
    ),
    from_country_code: CountryCodeSchema,
    from_postal_code: PostalCodeSchema,
    from_state_province: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('From state province'),
      v.metadata({ examples: ['Austin'] }),
    ),
    ship_date: v.pipe(DateTimeSchema, v.description('ship date')),
    to_city_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The city locality the package is being shipped to'),
      v.metadata({ examples: ['Austin'] }),
    ),
    to_country_code: CountryCodeSchema,
    to_postal_code: PostalCodeSchema,
    to_state_province: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('To state province'),
      v.metadata({ examples: ['Houston'] }),
    ),
    weight: v.pipe(WeightSchema, v.description('The weight of the package')),
  }),
)

export type RateEstimateOptions = v.InferOutput<typeof RateEstimateOptionsSchema>

export const RateEstimateByCarrierIdSchema = v.partial(
  v.object({
    carrier_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the carrier'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type RateEstimateByCarrierId = v.InferOutput<typeof RateEstimateByCarrierIdSchema>

export const RateEstimateByCarrierIdsSchema = v.partial(
  v.object({
    carrier_ids: v.pipe(
      v.pipe(v.array(v.pipe(SeIdSchema, v.description('carrier id'))), v.minLength(1)),
      v.description('Array of Carrier Ids'),
    ),
  }),
)

export type RateEstimateByCarrierIds = v.InferOutput<typeof RateEstimateByCarrierIdsSchema>

export const EstimateRatesRequestBodySchema = v.pipe(
  v.union([RateEstimateByCarrierIdSchema, RateEstimateByCarrierIdsSchema]),
  v.description('A rate estimate request body'),
)

export type EstimateRatesRequestBody = v.InferOutput<typeof EstimateRatesRequestBodySchema>

export const RateEstimateSchema = v.pipe(
  v.strictObject({
    carrier_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier code'),
      v.metadata({ readOnly: true }),
    ),
    carrier_delivery_days: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The carrier delivery days'),
        v.metadata({ readOnly: true }),
      ),
    ),
    carrier_friendly_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier friendly name'),
      v.metadata({ readOnly: true }),
    ),
    carrier_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the carrier'),
      v.metadata({ readOnly: true }),
    ),
    carrier_nickname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('carrier nickname'),
      v.metadata({ readOnly: true }),
    ),
    confirmation_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The confirmation amount'),
      v.metadata({ readOnly: true }),
    ),
    delivery_days: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description(
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        ),
        v.metadata({ examples: [5], readOnly: true }),
      ),
    ),
    error_messages: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('error message'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.minLength(0),
      ),
      v.description('The error messages'),
      v.metadata({ readOnly: true }),
    ),
    estimated_delivery_date: v.optional(v.pipe(DateSchema, v.metadata({ readOnly: true }))),
    guaranteed_service: v.pipe(
      v.boolean(),
      v.description('Indicates if the rate is guaranteed.'),
      v.metadata({ readOnly: true }),
    ),
    insurance_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The insurance amount'),
      v.metadata({ readOnly: true }),
    ),
    negotiated_rate: v.pipe(
      v.boolean(),
      v.description('Indicates if the rates been negotiated'),
      v.metadata({ readOnly: true }),
    ),
    other_amount: v.pipe(
      MonetaryValueSchema,
      v.description('Any other charges associated with this rate'),
      v.metadata({ readOnly: true }),
    ),
    package_type: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('package type that this rate was estimated for'),
      v.metadata({ examples: ['package'], readOnly: true }),
    ),
    rate_type: v.pipe(RateTypeSchema, v.metadata({ readOnly: true })),
    service_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('service code for the rate'),
      v.metadata({ readOnly: true }),
    ),
    service_type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('service type'),
      v.metadata({ readOnly: true }),
    ),
    ship_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('ship date'),
        v.metadata({ readOnly: true }),
      ),
    ),
    shipping_amount: v.pipe(
      MonetaryValueSchema,
      v.description('The shipping amount'),
      v.metadata({ readOnly: true }),
    ),
    tax_amount: v.optional(
      v.pipe(
        MonetaryValueSchema,
        v.description('Tariff and additional taxes associated with an international shipment.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    trackable: v.pipe(
      v.boolean(),
      v.description('Indicates if rate is trackable'),
      v.metadata({ readOnly: true }),
    ),
    validation_status: v.pipe(ValidationStatusSchema, v.metadata({ readOnly: true })),
    warning_messages: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('warning message'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.minLength(0),
      ),
      v.description('The warning messages'),
      v.metadata({ readOnly: true }),
    ),
    zone: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
      v.description(
        'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
      ),
      v.metadata({ examples: [6], readOnly: true }),
    ),
  }),
  v.description('A rate estimate'),
)

export type RateEstimate = v.InferOutput<typeof RateEstimateSchema>

export const EstimateRatesResponseBodySchema = v.pipe(
  v.array(RateEstimateSchema),
  v.description('A rate estimate response body'),
)

export type EstimateRatesResponseBody = v.InferOutput<typeof EstimateRatesResponseBodySchema>

export const FedexPickupTypeSchema = v.pipe(
  v.picklist([
    'none',
    'regular_pickup',
    'request_courier',
    'drop_box',
    'business_service_center',
    'station',
  ]),
  v.description(
    'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
  ),
)

export type FedexPickupType = v.InferOutput<typeof FedexPickupTypeSchema>

export const SmartPostHubSchema = v.pipe(
  v.picklist([
    'none',
    'allentown_pa',
    'atlanta_ga',
    'baltimore_md',
    'charlotte_nc',
    'chino_ca',
    'dallas_tx',
    'denver_co',
    'detroit_mi',
    'edison_nj',
    'grove_city_oh',
    'groveport_oh',
    'houston_tx',
    'indianapolis_in',
    'kansas_city_ks',
    'los_angeles_ca',
    'martinsburg_wv',
    'memphis_tn',
    'minneapolis_mn',
    'new_berlin_wi',
    'northborough_ma',
    'orlando_fl',
    'phoneix_az',
    'pittsburgh_pa',
    'reno_nv',
    'sacramento_ca',
    'salt_lake_city_ut',
    'seattle_wa',
    'st_louis_mo',
    'windsor_ct',
    'newark_ny',
    'south_brunswick_nj',
    'scranton_pa',
    'wheeling_il',
  ]),
  v.description('The possible smart post hub values'),
)

export type SmartPostHub = v.InferOutput<typeof SmartPostHubSchema>

export const FedexAccountSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_primary_account: v.boolean(),
      letterhead_image: v.string(),
      nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Account nickname')),
      pickup_type: FedexPickupTypeSchema,
      signature_image: v.string(),
      smart_post_endorsement: AncillaryServiceEndorsementSchema,
      smart_post_hub: SmartPostHubSchema,
    }),
  ),
  v.description('A Fedex account settings request body'),
)

export type FedexAccountSettings = v.InferOutput<typeof FedexAccountSettingsSchema>

export const FedexAccountSettingsRequestBodySchema = v.pipe(
  FedexAccountSettingsSchema,
  v.description('A Fedex account settings request body'),
)

export type FedexAccountSettingsRequestBody = v.InferOutput<
  typeof FedexAccountSettingsRequestBodySchema
>

export const FedexSettingsResponseBodySchema = v.pipe(
  FedexAccountSettingsRequestBodySchema,
  v.description('A Fedex settings response body'),
)

export type FedexSettingsResponseBody = v.InferOutput<typeof FedexSettingsResponseBodySchema>

export const GetBatchByExternalIdResponseBodySchema = v.pipe(
  BatchSchema,
  v.description('A get batch by external id response body'),
)

export type GetBatchByExternalIdResponseBody = v.InferOutput<
  typeof GetBatchByExternalIdResponseBodySchema
>

export const GetBatchByIdResponseBodySchema = v.pipe(
  BatchSchema,
  v.description('A get batch by id response body'),
)

export type GetBatchByIdResponseBody = v.InferOutput<typeof GetBatchByIdResponseBodySchema>

export const GetCarrierByIdResponseBodySchema = v.pipe(
  CarrierSchema,
  v.description('A get carrier by id response body'),
)

export type GetCarrierByIdResponseBody = v.InferOutput<typeof GetCarrierByIdResponseBodySchema>

export const GetCarrierOptionsResponseBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      options: v.pipe(
        v.array(
          v.pipe(
            CarrierAdvancedOptionSchema,
            v.description('Carrer options'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.description('AN array of carrier options'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A carrier list options response body'),
)

export type GetCarrierOptionsResponseBody = v.InferOutput<
  typeof GetCarrierOptionsResponseBodySchema
>

export const UpsPickupTypeSchema = v.pipe(
  v.picklist(['daily_pickup', 'occasional_pickup', 'customer_counter']),
  v.description('The possible ups pickup type values'),
)

export type UpsPickupType = v.InferOutput<typeof UpsPickupTypeSchema>

export const UpsAccountSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      account_postal_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(5)),
        v.description('account postal code'),
      ),
      invoice: v.pipe(UpsInvoiceSchema, v.description('The invoice')),
      is_primary_account: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the primary UPS account'),
      ),
      mail_innovations_cost_center: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('mail innovations cost center'),
      ),
      mail_innovations_endorsement: AncillaryServiceEndorsementSchema,
      nickname: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('nickname')),
      pickup_type: UpsPickupTypeSchema,
      use_carbon_neutral_shipping_program: v.pipe(
        v.boolean(),
        v.description('The use carbon neutral shipping program'),
      ),
      use_consolidation_services: v.pipe(
        v.boolean(),
        v.description('The use consolidation services'),
      ),
      use_ground_freight_pricing: v.pipe(
        v.boolean(),
        v.description('The use ground freight pricing'),
      ),
      use_negotiated_rates: v.pipe(v.boolean(), v.description('The use negotiated rates')),
      use_order_number_on_mail_innovations_labels: v.pipe(
        v.boolean(),
        v.description('The use order number on mail innovations labels'),
      ),
    }),
  ),
  v.description('UPS account settings'),
)

export type UpsAccountSettings = v.InferOutput<typeof UpsAccountSettingsSchema>

export const UpsSettingsResponseBodySchema = v.pipe(
  UpsAccountSettingsSchema,
  v.description('A UPS settings response body'),
)

export type UpsSettingsResponseBody = v.InferOutput<typeof UpsSettingsResponseBodySchema>

export const GetCarrierSettingsResponseBodySchema = v.union([
  DhlExpressSettingsResponseBodySchema,
  FedexSettingsResponseBodySchema,
  UpsSettingsResponseBodySchema,
])

export type GetCarrierSettingsResponseBody = v.InferOutput<
  typeof GetCarrierSettingsResponseBodySchema
>

export const ListCarriersResponseBodySchema = v.pipe(
  v.strictObject({
    carriers: v.pipe(
      v.array(v.pipe(CarrierSchema, v.metadata({ readOnly: true }))),
      v.description('The carrier response body'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('A carrier list response body'),
)

export type ListCarriersResponseBody = v.InferOutput<typeof ListCarriersResponseBodySchema>

export const GetCarriersResponseBodySchema = v.intersect([
  ListCarriersResponseBodySchema,
  ErrorResponseBodySchema,
])

export type GetCarriersResponseBody = v.InferOutput<typeof GetCarriersResponseBodySchema>

export const GetInsuranceBalanceResponseBodySchema = v.pipe(
  MonetaryValueSchema,
  v.description('A get insurance balance response body'),
)

export type GetInsuranceBalanceResponseBody = v.InferOutput<
  typeof GetInsuranceBalanceResponseBodySchema
>

export const GetLabelByExternalShipmentIdResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A get label by external shipment id response body'),
)

export type GetLabelByExternalShipmentIdResponseBody = v.InferOutput<
  typeof GetLabelByExternalShipmentIdResponseBodySchema
>

export const GetLabelByIdResponseBodySchema = v.pipe(
  LabelSchema,
  v.description('A get label by id response body'),
)

export type GetLabelByIdResponseBody = v.InferOutput<typeof GetLabelByIdResponseBodySchema>

export const GetManifestByIdResponseBodySchema = v.pipe(
  ManifestSchema,
  v.description('A get manifest by id response body'),
)

export type GetManifestByIdResponseBody = v.InferOutput<typeof GetManifestByIdResponseBodySchema>

export const GetPackageTypeByIdResponseBodySchema = v.pipe(
  PackageTypeSchema,
  v.description('A get package type by id response body'),
)

export type GetPackageTypeByIdResponseBody = v.InferOutput<
  typeof GetPackageTypeByIdResponseBodySchema
>

export const PickupWindowSchema = v.pipe(
  v.object({ end_at: DateTimeSchema, start_at: DateTimeSchema }),
  v.description('The desired time range for the package pickup.'),
  v.metadata({ writeOnly: true }),
)

export type PickupWindow = v.InferOutput<typeof PickupWindowSchema>

export const PickupWindowsSchema = v.partial(
  v.object({ end_at: DateTimeSchema, start_at: DateTimeSchema }),
)

export type PickupWindows = v.InferOutput<typeof PickupWindowsSchema>

export const PickupSchema = v.pipe(
  v.partial(
    v.strictObject({
      cancelled_at: v.pipe(
        DateTimeSchema,
        v.description('The date and time that the pickup was cancelled in ShipEngine.'),
        v.metadata({ readOnly: true }),
      ),
      carrier_id: v.pipe(
        SeIdSchema,
        v.description('The carrier_id associated with the pickup'),
        v.metadata({ readOnly: true }),
      ),
      confirmation_number: v.pipe(
        v.nullable(v.string()),
        v.description('The carrier confirmation number for the scheduled pickup.'),
        v.metadata({ examples: ['292513CL4A3'], readOnly: true }),
      ),
      contact_details: ContactDetailsSchema,
      created_at: v.pipe(
        DateTimeSchema,
        v.description('The date and time that the pickup was created in ShipEngine.'),
        v.metadata({ readOnly: true }),
      ),
      label_ids: v.pipe(
        v.array(
          v.pipe(SeIdSchema, v.description('Label ID that will be included in the pickup request')),
        ),
        v.description('Label IDs that will be included in the pickup request'),
      ),
      pickup_address: v.pipe(AddressSchema, v.metadata({ readOnly: true })),
      pickup_id: v.pipe(PickupResourceIdSchema, v.metadata({ readOnly: true })),
      pickup_notes: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Used by some carriers to give special instructions for a package pickup'),
      ),
      pickup_window: PickupWindowSchema,
      pickup_windows: v.pipe(
        v.array(PickupWindowsSchema),
        v.description(
          'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      warehouse_id: v.pipe(
        SeIdSchema,
        v.description('The warehouse_id associated with the pickup'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The information necessary to schedule a package pickup\n'),
)

export type Pickup = v.InferOutput<typeof PickupSchema>

export const PickupResponseBodySchema = v.pipe(
  PickupSchema,
  v.description('A pickup response body'),
)

export type PickupResponseBody = v.InferOutput<typeof PickupResponseBodySchema>

export const GetPickupByIdResponseBodySchema = v.intersect([
  PickupResponseBodySchema,
  ErrorResponseBodySchema,
])

export type GetPickupByIdResponseBody = v.InferOutput<typeof GetPickupByIdResponseBodySchema>

export const PaginationLinkSchema = v.pipe(
  v.strictObject({
    first: v.pipe(
      LinkSchema,
      v.description(
        'The link to the first page of results.  This object will _always_ have an `href` field. If there are no results, then the first page will contain an empty array of items.\n',
      ),
    ),
    last: v.pipe(
      LinkSchema,
      v.description(
        'The link to the final page of results.  This object will _always_ have an `href` field. If there are no results, then the final page will contain an empty array of items.\n',
      ),
    ),
    next: v.pipe(
      OptionalLinkSchema,
      v.description(
        'The link to the next page of results.  The `href` field will only be set when the `page` is less than `pages`.\n',
      ),
    ),
    prev: v.pipe(
      OptionalLinkSchema,
      v.description(
        'The link to the previous page of results.  The `href` field will only be set when the `page` is 2 or greater.\n',
      ),
    ),
  }),
  v.description('Helpful links to other pages of results'),
)

export type PaginationLink = v.InferOutput<typeof PaginationLinkSchema>

export const ListPickupResponseBodySchema = v.pipe(
  v.strictObject({
    links: v.pipe(
      PaginationLinkSchema,
      v.description('Helpful links to other pages of results'),
      v.metadata({ readOnly: true }),
    ),
    page: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('Current page of the list pickups results'),
      v.metadata({ examples: [3], readOnly: true }),
    ),
    pages: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('Total number of pages for list pickups results'),
      v.metadata({ examples: [4], readOnly: true }),
    ),
    pickups: v.pipe(
      v.array(PickupSchema),
      v.description("An array of pickups associated with the user's account."),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('The total number of pickups returned'),
      v.metadata({ examples: [3], readOnly: true }),
    ),
  }),
  v.description('A list pickup response body'),
)

export type ListPickupResponseBody = v.InferOutput<typeof ListPickupResponseBodySchema>

export const GetPickupsResponseBodySchema = v.intersect([
  ListPickupResponseBodySchema,
  ErrorResponseBodySchema,
])

export type GetPickupsResponseBody = v.InferOutput<typeof GetPickupsResponseBodySchema>

export const GetRateByIdResponseBodySchema = v.pipe(
  RateSchema,
  v.description('A rate response body'),
)

export type GetRateByIdResponseBody = v.InferOutput<typeof GetRateByIdResponseBodySchema>

export const GetServicePointByIdResponseBodySchema = v.pipe(
  v.partial(
    v.object({
      service_point: v.partial(
        v.object({
          address_line1: v.pipe(v.string(), v.metadata({ examples: ['PLACE DU CANADA'] })),
          carrier_code: v.pipe(v.string(), v.metadata({ examples: ['chronopost'] })),
          city_locality: v.pipe(v.string(), v.metadata({ examples: ['TRUN'] })),
          company_name: v.pipe(v.string(), v.metadata({ examples: ['My fancy company name'] })),
          country_code: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
          features: v.array(
            v.picklist([
              'drop_off_point',
              'pickup_point',
              'print_services',
              'after_hours_locker',
              'after_hours_dropbox',
            ]),
          ),
          hours_of_operation: v.partial(
            v.object({
              friday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              monday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              saturday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              sunday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              thursday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              tuesday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
              wednesday: v.array(
                v.partial(
                  v.object({
                    close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                    open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                  }),
                ),
              ),
            }),
          ),
          lat: v.pipe(v.number(), v.metadata({ examples: [48.842608] })),
          long: v.pipe(v.number(), v.metadata({ examples: [0.032875] })),
          phone_number: v.pipe(v.string(), v.metadata({ examples: ['555-555-5555'] })),
          postal_code: v.pipe(v.string(), v.metadata({ examples: ['61160'] })),
          service_codes: v.array(v.string()),
          service_point_id: v.pipe(v.string(), v.metadata({ examples: ['614940'] })),
          state_province: v.pipe(v.string(), v.metadata({ examples: ['TRUN'] })),
        }),
      ),
    }),
  ),
  v.description('A get service point by ID response body'),
)

export type GetServicePointByIdResponseBody = v.InferOutput<
  typeof GetServicePointByIdResponseBodySchema
>

export const GetServicePointsRequestBodySchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.object({
          address_line1: v.optional(v.string()),
          address_line2: v.optional(v.string()),
          address_line3: v.optional(v.string()),
          city_locality: v.optional(v.string()),
          country_code: v.string(),
          postal_code: v.optional(v.string()),
          state_province: v.optional(v.string()),
        }),
        v.description('Structured address to search by.'),
      ),
    ),
    address_query: v.optional(
      v.pipe(
        v.string(),
        v.description('Unstructured text to search for service points by.'),
        v.metadata({ examples: ['177A Bleecker Street New York'] }),
      ),
    ),
    lat: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
        ),
        v.metadata({ examples: [48.874518928233094] }),
      ),
    ),
    long: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
        ),
        v.metadata({ examples: [2.3591775711639404] }),
      ),
    ),
    max_results: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of service points to return'),
        v.metadata({ examples: [25] }),
      ),
    ),
    providers: v.pipe(
      v.array(
        v.partial(
          v.object({
            carrier_id: v.pipe(
              v.string(),
              v.description('Uniquely identifies a carrier connection'),
              v.metadata({ examples: ['se-123456'] }),
            ),
            service_code: v.array(
              v.pipe(
                v.string(),
                v.description('Uniquely identifies a shipping service'),
                v.metadata({ examples: ['chronoclassic'] }),
              ),
            ),
          }),
        ),
      ),
      v.description('An array of shipping service providers and service codes'),
    ),
    radius: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Search radius in kilometers'),
        v.metadata({ examples: [500] }),
      ),
    ),
  }),
  v.description(
    'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
  ),
)

export type GetServicePointsRequestBody = v.InferOutput<typeof GetServicePointsRequestBodySchema>

export const GetServicePointsRequestSchema = v.union([GetServicePointsRequestBodySchema])

export type GetServicePointsRequest = v.InferOutput<typeof GetServicePointsRequestSchema>

export const GetShipmentByExternalIdResponseBodySchema = v.pipe(
  ShipmentSchema,
  v.description('A get shipment by external id response body'),
)

export type GetShipmentByExternalIdResponseBody = v.InferOutput<
  typeof GetShipmentByExternalIdResponseBodySchema
>

export const GetShipmentByIdResponseBodySchema = v.pipe(
  ShipmentSchema,
  v.description('A get shipment by id response body'),
)

export type GetShipmentByIdResponseBody = v.InferOutput<typeof GetShipmentByIdResponseBodySchema>

export const StatusCodeSchema = v.pipe(
  v.picklist(['un', 'ac', 'it', 'de', 'ex', 'at', 'ny']),
  v.description(
    'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
  ),
  v.metadata({ readOnly: true }),
)

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const TrackEventSchema = v.pipe(
  v.strictObject({
    carrier_detail_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Carrier detail code'),
      v.metadata({ examples: ['OT'], readOnly: true }),
    ),
    carrier_occurred_at: v.optional(
      v.pipe(
        DateTimeSchema,
        v.description(
          'Carrier timestamp for the event, it is assumed to be the local time of where the event occurred.',
        ),
      ),
    ),
    carrier_status_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Carrier status code'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    carrier_status_description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('carrier status description'),
      v.metadata({
        examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
        readOnly: true,
      }),
    ),
    city_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('City locality'),
      v.metadata({ examples: ['AUSTIN'], readOnly: true }),
    ),
    company_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Company Name'),
        v.metadata({ examples: ['Stamps.com'], readOnly: true }),
      ),
    ),
    country_code: v.optional(CountryCodeSchema),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Event description'),
        v.metadata({ examples: ['Delivered, In/At Mailbox'], readOnly: true }),
      ),
    ),
    event_code: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(0)), v.description('Event Code')),
    ),
    latitude: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
        v.description('Latitude coordinate of tracking event.'),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
        v.description('Longitude coordinate of tracking event.'),
      ),
    ),
    occurred_at: v.pipe(DateTimeSchema, v.description('Timestamp for carrier event')),
    postal_code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.description('Postal code'),
      v.metadata({ examples: [78756], readOnly: true }),
    ),
    signer: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Signer information'),
        v.metadata({ readOnly: true }),
      ),
    ),
    state_province: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2)),
      v.description('State province'),
      v.metadata({ examples: ['TX'], readOnly: true }),
    ),
    status_code: StatusCodeSchema,
    status_description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Event Status Description'),
      v.metadata({ examples: ['In Transit'], readOnly: true }),
    ),
  }),
  v.description('A track event'),
)

export type TrackEvent = v.InferOutput<typeof TrackEventSchema>

export const TrackingInformationSchema = v.pipe(
  v.partial(
    v.strictObject({
      actual_delivery_date: DateTimeSchema,
      carrier_code: CarrierCodeSchema,
      carrier_detail_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Carrier detail code'),
        v.metadata({ examples: ['OT'], readOnly: true }),
      ),
      carrier_id: SeIdSchema,
      carrier_status_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Carrier status code'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
      carrier_status_description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('carrier status description'),
        v.metadata({
          examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
          readOnly: true,
        }),
      ),
      estimated_delivery_date: DateTimeSchema,
      events: v.pipe(
        v.array(TrackEventSchema),
        v.description('The events that have occured during the lifetime of this tracking number.'),
        v.metadata({ readOnly: true }),
      ),
      exception_description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Exception description'),
        v.metadata({ readOnly: true }),
      ),
      ship_date: DateTimeSchema,
      status_code: StatusCodeSchema,
      status_description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0)),
        v.description('Status description'),
        v.metadata({ examples: ['Delivered'], readOnly: true }),
      ),
      tracking_number: TrackingNumberSchema,
      tracking_url: v.pipe(
        v.string(),
        v.description('Carrier Tracking Url, if available'),
        v.metadata({
          examples: ['https://www.fedex.com/fedextrack/?action=track&trackingnumber=1234'],
          readOnly: true,
        }),
      ),
    }),
  ),
  v.description('A tracking information resource'),
)

export type TrackingInformation = v.InferOutput<typeof TrackingInformationSchema>

export const GetTrackingLogFromLabelResponseBodySchema = v.pipe(
  TrackingInformationSchema,
  v.description('A get tracking log from label response body'),
)

export type GetTrackingLogFromLabelResponseBody = v.InferOutput<
  typeof GetTrackingLogFromLabelResponseBodySchema
>

export const GetTrackingLogResponseBodySchema = v.pipe(
  TrackingInformationSchema,
  v.description('A get tracking log response body'),
)

export type GetTrackingLogResponseBody = v.InferOutput<typeof GetTrackingLogResponseBodySchema>

export const GetWarehouseByIdResponseBodySchema = v.pipe(
  WarehouseSchema,
  v.description('A get warehouse by id response body'),
)

export type GetWarehouseByIdResponseBody = v.InferOutput<typeof GetWarehouseByIdResponseBodySchema>

export const GetWebhookByIdResponseBodySchema = v.pipe(
  WebhookSchema,
  v.description('A get webhook id response body'),
)

export type GetWebhookByIdResponseBody = v.InferOutput<typeof GetWebhookByIdResponseBodySchema>

export const ListBatchErrorsResponseBodySchema = v.pipe(
  v.strictObject({
    errors: v.pipe(
      v.optional(v.array(BatchResponseErrorSchema), []),
      v.description('The errors currently associated with the batch'),
      v.metadata({ readOnly: true }),
    ),
    links: v.pipe(PaginationLinkSchema, v.metadata({ readOnly: true })),
  }),
  v.description('A batch errors response body'),
)

export type ListBatchErrorsResponseBody = v.InferOutput<typeof ListBatchErrorsResponseBodySchema>

export const ListBatchesResponseBodySchema = v.pipe(
  v.strictObject({
    batches: v.pipe(
      v.pipe(v.array(v.pipe(BatchSchema, v.description('Batch'))), v.minLength(0)),
      v.description('Batch List'),
      v.metadata({ readOnly: true }),
    ),
    links: v.pipe(PaginationLinkSchema, v.metadata({ readOnly: true })),
    page: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The page that is currently being read'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    pages: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The total number of batch pages the API call returned'),
      v.metadata({ examples: [10], readOnly: true }),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('The total number of batches the API call returned'),
      v.metadata({ examples: [10], readOnly: true }),
    ),
  }),
  v.description('A list batch response body'),
)

export type ListBatchesResponseBody = v.InferOutput<typeof ListBatchesResponseBodySchema>

export const ListCarrierPackageTypesResponseBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      packages: v.pipe(
        v.array(
          v.pipe(
            PackageTypeSchema,
            v.description('Custom Package Type items'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.description('An array of custom package types'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list carrier package types response body'),
)

export type ListCarrierPackageTypesResponseBody = v.InferOutput<
  typeof ListCarrierPackageTypesResponseBodySchema
>

export const ListCarrierServicesResponseBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      services: v.pipe(
        v.array(
          v.pipe(ServiceSchema, v.description('A carrier service'), v.metadata({ readOnly: true })),
        ),
        v.description('An array of services associated with the carrier'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A carrier list services response body'),
)

export type ListCarrierServicesResponseBody = v.InferOutput<
  typeof ListCarrierServicesResponseBodySchema
>

export const PagedListResponseBodySchema = v.pipe(
  v.looseObject({
    links: PaginationLinkSchema,
    page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
      ),
      v.metadata({ examples: [1] }),
    ),
    pages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
      ),
      v.metadata({ examples: [4] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The total number of items across all pages of results'),
      v.metadata({ examples: [2750] }),
    ),
  }),
  v.description(
    'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
  ),
)

export type PagedListResponseBody = v.InferOutput<typeof PagedListResponseBodySchema>

export const ListLabelsResponseBodySchema = v.pipe(
  PagedListResponseBodySchema,
  v.description('A list label response body'),
)

export type ListLabelsResponseBody = v.InferOutput<typeof ListLabelsResponseBodySchema>

export const ListManifestsResponseBodySchema = v.pipe(
  v.strictObject({
    links: v.pipe(
      PaginationLinkSchema,
      v.description('Helpful links to other pages of results'),
      v.metadata({ readOnly: true }),
    ),
    manifests: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            ManifestSchema,
            v.description('A single manifest'),
            v.metadata({ readOnly: true }),
          ),
        ),
        [],
      ),
      v.description('The list of available manifests'),
      v.metadata({ readOnly: true }),
    ),
    page: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('Current page of the list manifests results'),
      v.metadata({ examples: [3], readOnly: true }),
    ),
    pages: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('Total number of pages for list manifests results'),
      v.metadata({ examples: [4], readOnly: true }),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('The total number of manifests returned'),
      v.metadata({ examples: [3], readOnly: true }),
    ),
  }),
  v.description('A list manifests response body'),
)

export type ListManifestsResponseBody = v.InferOutput<typeof ListManifestsResponseBodySchema>

export const ListPackageTypesResponseBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      packages: v.pipe(
        v.array(
          v.pipe(
            PackageTypeSchema,
            v.description('Custom Package Types items'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.description('An array of custom package types'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list package types response body'),
)

export type ListPackageTypesResponseBody = v.InferOutput<typeof ListPackageTypesResponseBodySchema>

export const ListServicePointsResponseBodySchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('The errors associated with the failed API call'),
        v.metadata({ readOnly: true }),
      ),
      lat: v.pipe(v.number(), v.metadata({ examples: [48.842608] })),
      long: v.pipe(v.number(), v.metadata({ examples: [0.032875] })),
      service_points: v.array(
        v.partial(
          v.object({
            address_line1: v.pipe(v.string(), v.metadata({ examples: ['PLACE DU CANADA'] })),
            carrier_code: v.pipe(v.string(), v.metadata({ examples: ['chronopost'] })),
            city_locality: v.pipe(v.string(), v.metadata({ examples: ['TRUN'] })),
            company_name: v.pipe(v.string(), v.metadata({ examples: ['My fancy company name'] })),
            country_code: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
            distance_in_meters: v.pipe(v.number(), v.metadata({ examples: [728.9959308847579] })),
            features: v.array(
              v.picklist([
                'drop_off_point',
                'pickup_point',
                'print_services',
                'after_hours_locker',
                'after_hours_dropbox',
              ]),
            ),
            hours_of_operation: v.partial(
              v.object({
                friday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                monday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                saturday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                sunday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                thursday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                tuesday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
                wednesday: v.array(
                  v.partial(
                    v.object({
                      close: v.pipe(v.string(), v.metadata({ examples: ['12:00'] })),
                      open: v.pipe(v.string(), v.metadata({ examples: ['09:15'] })),
                    }),
                  ),
                ),
              }),
            ),
            lat: v.pipe(v.number(), v.metadata({ examples: [48.842608] })),
            long: v.pipe(v.number(), v.metadata({ examples: [0.032875] })),
            phone_number: v.pipe(v.string(), v.metadata({ examples: ['555-555-5555'] })),
            postal_code: v.pipe(v.string(), v.metadata({ examples: ['61160'] })),
            service_codes: v.array(v.pipe(v.string(), v.metadata({ examples: ['chronoclassic'] }))),
            service_point_id: v.pipe(v.string(), v.metadata({ examples: ['614940'] })),
            state_province: v.pipe(v.string(), v.metadata({ examples: ['TRUN'] })),
          }),
        ),
      ),
    }),
  ),
  v.description('A list service points response body'),
)

export type ListServicePointsResponseBody = v.InferOutput<
  typeof ListServicePointsResponseBodySchema
>

export const ListShipmentRatesResponseBodySchema = v.pipe(
  RatesInformationSchema,
  v.description('A list shipment rates response body'),
)

export type ListShipmentRatesResponseBody = v.InferOutput<
  typeof ListShipmentRatesResponseBodySchema
>

export const ListShipmentsResponseBodySchema = v.pipe(
  v.strictObject({
    links: v.pipe(PaginationLinkSchema, v.metadata({ readOnly: true })),
    page: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: ['????'], readOnly: true }),
    ),
    pages: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ readOnly: true }),
    ),
    shipments: v.pipe(
      v.array(
        v.pipe(ShipmentSchema, v.description('A shipment object'), v.metadata({ readOnly: true })),
      ),
      v.description('The list of shipments returned by the api call'),
      v.metadata({ readOnly: true }),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Total number of shipments returned by the api call'),
      v.metadata({ examples: [1990], readOnly: true }),
    ),
  }),
  v.description('A list shipment response body'),
)

export type ListShipmentsResponseBody = v.InferOutput<typeof ListShipmentsResponseBodySchema>

export const ListTagsResponseBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      tags: v.pipe(v.array(TagSchema), v.description('The array of tags returned by the API call')),
    }),
  ),
  v.description('Response body from a successful GET /tags API call'),
)

export type ListTagsResponseBody = v.InferOutput<typeof ListTagsResponseBodySchema>

export const ListWarehousesResponseBodySchema = v.pipe(
  v.strictObject({
    warehouses: v.pipe(
      v.array(v.pipe(WarehouseSchema, v.metadata({ readOnly: true }))),
      v.description('The array of warehouses returned by the API call'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('A warehouse list response body'),
)

export type ListWarehousesResponseBody = v.InferOutput<typeof ListWarehousesResponseBodySchema>

export const ListWebhooksResponseBodySchema = v.pipe(
  v.array(v.pipe(WebhookSchema, v.description('The webhook list response body'))),
  v.description('A webhook list response body'),
)

export type ListWebhooksResponseBody = v.InferOutput<typeof ListWebhooksResponseBodySchema>

export const NormalizedEntitySchema = v.pipe(
  v.partial(v.looseObject({})),
  v.description(
    'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
  ),
)

export type NormalizedEntity = v.InferOutput<typeof NormalizedEntitySchema>

export const ParseAddressRequestBodySchema = v.pipe(
  v.strictObject({
    address: v.optional(
      v.pipe(
        PartialAddressSchema,
        v.description(
          "You can optionally provide any already-known address values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
        ),
      ),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unstructured text that contains address-related entities'),
      v.metadata({
        examples: [
          'Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.',
        ],
      }),
    ),
  }),
  v.description(
    "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  ),
)

export type ParseAddressRequestBody = v.InferOutput<typeof ParseAddressRequestBodySchema>

export const RecognizedEntitySchema = v.pipe(
  v.strictObject({
    end_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The index of the last character of this entity within the original text'),
    ),
    result: v.optional(NormalizedEntitySchema),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
      ),
    ),
    start_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The index of the first character of this entity within the original text'),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The substring from the original text that was recognized as this entity'),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The Entity type (e.g. "weight", "person", "address_line1", etc.)'),
    ),
  }),
  v.description(
    'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
  ),
)

export type RecognizedEntity = v.InferOutput<typeof RecognizedEntitySchema>

export const ParseAddressResponseBodySchema = v.pipe(
  v.strictObject({
    address: v.pipe(
      PartialAddressSchema,
      v.description(
        'The parsed address.  This address may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The address-recognition API does not currently perform any validation of the parsed address, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the address is correct.\n',
      ),
    ),
    entities: v.pipe(
      v.pipe(v.array(RecognizedEntitySchema), v.minLength(0)),
      v.description(
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
      ),
    ),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
      ),
    ),
  }),
  v.description(
    'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  ),
)

export type ParseAddressResponseBody = v.InferOutput<typeof ParseAddressResponseBodySchema>

export const ParseShipmentRequestBodySchema = v.pipe(
  v.strictObject({
    shipment: v.optional(
      v.pipe(
        PartialShipmentSchema,
        v.description(
          'You can optionally provide a `shipment` object containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
        ),
      ),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unstructured text that contains shipping-related entities'),
      v.metadata({
        examples: [
          "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
        ],
      }),
    ),
  }),
  v.description(
    'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  ),
)

export type ParseShipmentRequestBody = v.InferOutput<typeof ParseShipmentRequestBodySchema>

export const ParseShipmentResponseBodySchema = v.pipe(
  v.strictObject({
    entities: v.pipe(
      v.pipe(v.array(RecognizedEntitySchema), v.minLength(0)),
      v.description(
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
      ),
    ),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
      ),
    ),
    shipment: v.pipe(
      PartialShipmentSchema,
      v.description(
        'The parsed shipment.  This shipment may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The shipment-recognition API does not currently perform any validation of the parsed addresses, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the addresses are correct.\n',
      ),
    ),
  }),
  v.description(
    'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  ),
)

export type ParseShipmentResponseBody = v.InferOutput<typeof ParseShipmentResponseBodySchema>

export const ProcessBatchRequestBodySchema = v.pipe(
  v.strictObject({
    display_scheme: v.pipe(
      v.optional(DisplaySchemeSchema, 'label'),
      v.description('The display format that the label should be shown in.'),
    ),
    label_format: v.optional(LabelFormatSchema, 'pdf'),
    label_layout: v.optional(LabelLayoutSchema, '4x6'),
    ship_date: v.optional(
      v.pipe(DateTimeSchema, v.description('The Ship date the batch is being processed for')),
    ),
  }),
  v.description('A process batch request body'),
)

export type ProcessBatchRequestBody = v.InferOutput<typeof ProcessBatchRequestBodySchema>

export const RedirectSchema = v.pipe(
  v.literal('shipengine-dashboard'),
  v.description('The resource to return a redirect URL to.'),
)

export type Redirect = v.InferOutput<typeof RedirectSchema>

export const RemoveFromBatchRequestBodySchema = v.pipe(
  ModifyBatchSchema,
  v.description('A modify batch request body'),
)

export type RemoveFromBatchRequestBody = v.InferOutput<typeof RemoveFromBatchRequestBodySchema>

export const SchedulePickupRequestBodySchema = v.pipe(
  PickupSchema,
  v.description('A schedule pickup request body'),
)

export type SchedulePickupRequestBody = v.InferOutput<typeof SchedulePickupRequestBodySchema>

export const SchedulePickupResponseBodySchema = v.intersect([PickupSchema, ErrorResponseBodySchema])

export type SchedulePickupResponseBody = v.InferOutput<typeof SchedulePickupResponseBodySchema>

export const ShipmentsSortBySchema = v.pipe(
  v.picklist(['modified_at', 'created_at']),
  v.description('The possible shipments sort by values'),
)

export type ShipmentsSortBy = v.InferOutput<typeof ShipmentsSortBySchema>

export const SortDirSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.description(
    'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
  ),
)

export type SortDir = v.InferOutput<typeof SortDirSchema>

export const TagNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description(
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  ),
  v.metadata({ examples: ['Fragile'] }),
)

export type TagName = v.InferOutput<typeof TagNameSchema>

export const TagShipmentResponseBodySchema = v.pipe(
  v.strictObject({
    shipment_id: v.pipe(
      SeIdSchema,
      v.description('A string that uniquely identifies the shipment'),
      v.metadata({ readOnly: true }),
    ),
    tag: v.pipe(
      TagSchema,
      v.description('The tag that is now associated with this shipment'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('A shipment add tag response body'),
)

export type TagShipmentResponseBody = v.InferOutput<typeof TagShipmentResponseBodySchema>

export const TokensGetEphemeralTokenResponseBodyYamlSchema = v.partial(
  v.object({
    redirect_url: v.pipe(
      v.string(),
      v.description('The redirect url formatted with the requested token.'),
    ),
    token: v.pipe(v.string(), v.description('The requested token that expires in 10 seconds.')),
  }),
)

export type TokensGetEphemeralTokenResponseBodyYaml = v.InferOutput<
  typeof TokensGetEphemeralTokenResponseBodyYamlSchema
>

export const UpdateAmazonBuyShippingRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Email')),
    }),
  ),
  v.description('An amazon buy shipping account settings request body'),
)

export type UpdateAmazonBuyShippingRequestBody = v.InferOutput<
  typeof UpdateAmazonBuyShippingRequestBodySchema
>

export const UpdateDhlExpressSettingsRequestBodySchema = v.pipe(
  DhlExpressAccountSettingsSchema,
  v.description('An update dhl express settings request body'),
)

export type UpdateDhlExpressSettingsRequestBody = v.InferOutput<
  typeof UpdateDhlExpressSettingsRequestBodySchema
>

export const UpdateFedexSettingsRequestBodySchema = v.pipe(
  FedexAccountSettingsSchema,
  v.description('An update Fedex settings request body'),
)

export type UpdateFedexSettingsRequestBody = v.InferOutput<
  typeof UpdateFedexSettingsRequestBodySchema
>

export const UpdateNewgisticsSettingsRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      include_barcode_with_order_number: v.boolean(),
      receive_email_on_manifest_processing: v.boolean(),
    }),
  ),
  v.description('A newgistics account settings request body'),
)

export type UpdateNewgisticsSettingsRequestBody = v.InferOutput<
  typeof UpdateNewgisticsSettingsRequestBodySchema
>

export const UpdateUpsSettingsRequestBodySchema = v.pipe(
  UpsAccountSettingsSchema,
  v.description('An update UPS settings request body'),
)

export type UpdateUpsSettingsRequestBody = v.InferOutput<typeof UpdateUpsSettingsRequestBodySchema>

export const UpdateCarrierSettingsRequestBodySchema = v.union([
  UpdateDhlExpressSettingsRequestBodySchema,
  UpdateFedexSettingsRequestBodySchema,
  UpdateNewgisticsSettingsRequestBodySchema,
  UpdateUpsSettingsRequestBodySchema,
  UpdateAmazonBuyShippingRequestBodySchema,
])

export type UpdateCarrierSettingsRequestBody = v.InferOutput<
  typeof UpdateCarrierSettingsRequestBodySchema
>

export const UpdatePackageTypeRequestBodySchema = v.pipe(
  PackageTypeSchema,
  v.description('An update package type request body'),
)

export type UpdatePackageTypeRequestBody = v.InferOutput<typeof UpdatePackageTypeRequestBodySchema>

export const UpdateShipmentFieldsSchema = v.object({
  validate_address: v.optional(ValidateAddressSchema, 'no_validation'),
})

export type UpdateShipmentFields = v.InferOutput<typeof UpdateShipmentFieldsSchema>

export const UpdateShipmentRequestBodySchema = v.pipe(
  v.intersect([PartialShipmentSchema, UpdateShipmentFieldsSchema]),
  v.description('An update shipment request body'),
)

export type UpdateShipmentRequestBody = v.InferOutput<typeof UpdateShipmentRequestBodySchema>

export const UpdateShipmentResponseBodySchema = v.pipe(
  CreateAndValidateShipmentSchema,
  v.description('An update shipment response body'),
)

export type UpdateShipmentResponseBody = v.InferOutput<typeof UpdateShipmentResponseBodySchema>

export const UpdateWarehouseRequestBodySchema = v.pipe(
  WarehouseSchema,
  v.description('An update warehouse request body'),
)

export type UpdateWarehouseRequestBody = v.InferOutput<typeof UpdateWarehouseRequestBodySchema>

export const UpdateWarehouseSettingsRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      is_default: v.pipe(
        v.nullable(v.boolean()),
        v.description('The default property on the warehouse.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('An update warehouse settings request body'),
)

export type UpdateWarehouseSettingsRequestBody = v.InferOutput<
  typeof UpdateWarehouseSettingsRequestBodySchema
>

export const UpdateWebhookRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      url: v.pipe(
        UrlSchema,
        v.description('The url that the wehbook sends the request'),
        v.metadata({ examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'] }),
      ),
    }),
  ),
  v.description('An update webhook request body'),
)

export type UpdateWebhookRequestBody = v.InferOutput<typeof UpdateWebhookRequestBodySchema>

export const ValidateAddressRequestBodySchema = v.pipe(
  v.array(v.pipe(AddressToValidateSchema, v.description('An array of addresses to validate.'))),
  v.description('An address validation request body'),
)

export type ValidateAddressRequestBody = v.InferOutput<typeof ValidateAddressRequestBodySchema>

export const ValidateAddressResponseBodySchema = v.pipe(
  v.array(
    v.pipe(
      AddressValidationResultSchema,
      v.description('The address validation response body'),
      v.metadata({ readOnly: true }),
    ),
  ),
  v.description('An address validation response body'),
)

export type ValidateAddressResponseBody = v.InferOutput<typeof ValidateAddressResponseBodySchema>

export const VoidLabelResponseBodySchema = v.pipe(
  v.strictObject({
    approved: v.pipe(
      v.boolean(),
      v.description('Indicates whether the attempt to void the label was successful'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0)),
      v.metadata({
        examples: ['Request for refund submitted.  This label has been voided.'],
        readOnly: true,
      }),
    ),
  }),
  v.description('A void label response body'),
)

export type VoidLabelResponseBody = v.InferOutput<typeof VoidLabelResponseBodySchema>

export const ApiKeySecurityScheme = {
  description:
    "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
  in: 'header',
  name: 'API-Key',
  type: 'apiKey',
}

export const _400ErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseBodySchema } },
  description: 'The request contained errors.',
}
export const _404ErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseBodySchema } },
  description: 'The specified resource does not exist.',
}
export const _409ErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseBodySchema } },
  description: 'The request conflicts with an existing resource.',
}
export const _500ErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseBodySchema } },
  description:
    "An error occurred on ShipEngine's side.\n\n> This error will automatically be reported to our engineers.\n",
}

export const putV1AddressesRecognizeHandler = defineHandler({
  json: ParseAddressRequestBodySchema,
  response: ParseAddressResponseBodySchema,
})

export const postV1AddressesValidateHandler = defineHandler({
  json: ValidateAddressRequestBodySchema,
  response: ValidateAddressResponseBodySchema,
})

export const getV1BatchesHandler = defineHandler({
  query: v.object({
    status: v.optional(BatchStatusSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort_dir: v.optional(SortDirSchema, 'desc'),
    batch_number: v.optional(v.string()),
    sort_by: v.optional(BatchesSortBySchema),
  }),
  response: ListBatchesResponseBodySchema,
})

export const postV1BatchesHandler = defineHandler({
  json: CreateBatchRequestBodySchema,
  response: CreateBatchResponseBodySchema,
})

export const getV1BatchesExternalBatchIdExternalBatchIdHandler = defineHandler({
  param: v.object({ external_batch_id: v.string() }),
  response: GetBatchByExternalIdResponseBodySchema,
})

export const getV1BatchesBatchIdHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  response: GetBatchByIdResponseBodySchema,
})

export const putV1BatchesBatchIdHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const deleteV1BatchesBatchIdHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const postV1BatchesBatchIdAddHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  json: AddToBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const getV1BatchesBatchIdErrorsHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    ),
  }),
  response: ListBatchErrorsResponseBodySchema,
})

export const postV1BatchesBatchIdProcessLabelsHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  json: ProcessBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const postV1BatchesBatchIdRemoveHandler = defineHandler({
  param: v.object({ batch_id: SeIdSchema }),
  json: RemoveFromBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const getV1CarriersHandler = defineHandler({ response: GetCarriersResponseBodySchema })

export const getV1CarriersCarrierIdHandler = defineHandler({
  param: v.object({ carrier_id: SeIdSchema }),
  response: GetCarrierByIdResponseBodySchema,
})

export const putV1CarriersCarrierIdAddFundsHandler = defineHandler({
  param: v.object({ carrier_id: SeIdSchema }),
  json: AddFundsToCarrierRequestBodySchema,
  response: AddFundsToCarrierResponseBodySchema,
})

export const getV1CarriersCarrierIdOptionsHandler = defineHandler({
  param: v.object({ carrier_id: SeIdSchema }),
  response: GetCarrierOptionsResponseBodySchema,
})

export const getV1CarriersCarrierIdPackagesHandler = defineHandler({
  param: v.object({ carrier_id: SeIdSchema }),
  response: ListCarrierPackageTypesResponseBodySchema,
})

export const getV1CarriersCarrierIdServicesHandler = defineHandler({
  param: v.object({ carrier_id: SeIdSchema }),
  response: ListCarrierServicesResponseBodySchema,
})

export const postV1ConnectionsCarriersCarrierNameHandler = defineHandler({
  param: v.object({ carrier_name: CarrierNameSchema }),
  json: ConnectCarrierRequestBodySchema,
  response: ConnectCarrierResponseBodySchema,
})

export const deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler = defineHandler({
  param: v.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
  response: GetCarrierSettingsResponseBodySchema,
})

export const putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
  json: UpdateCarrierSettingsRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const postV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  json: ConnectInsurerRequestBodySchema,
  response: ConnectInsurerResponseBodySchema,
})

export const deleteV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  response: DisconnectInsurerResponseBodySchema,
})

export const getV1DownloadsDirSubdirFilenameHandler = defineHandler({
  param: v.object({ subdir: v.string(), filename: v.string(), dir: v.string() }),
  query: v.partial(
    v.object({
      download: v.string(),
      rotation: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getV1EnvironmentWebhooksHandler = defineHandler({
  response: ListWebhooksResponseBodySchema,
})

export const postV1EnvironmentWebhooksHandler = defineHandler({
  json: CreateWebhookRequestBodySchema,
  response: CreateWebhookResponseBodySchema,
})

export const getV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: SeIdSchema }),
  response: GetWebhookByIdResponseBodySchema,
})

export const putV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: SeIdSchema }),
  json: UpdateWebhookRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhook_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const patchV1InsuranceShipsuranceAddFundsHandler = defineHandler({
  json: AddFundsToInsuranceRequestBodySchema,
  response: AddFundsToInsuranceResponseBodySchema,
})

export const getV1InsuranceShipsuranceBalanceHandler = defineHandler({
  response: GetInsuranceBalanceResponseBodySchema,
})

export const getV1LabelsHandler = defineHandler({
  query: v.object({
    label_status: v.optional(LabelStatusSchema),
    service_code: v.optional(ServiceCodeSchema),
    carrier_id: v.optional(SeIdSchema),
    tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    batch_id: v.optional(SeIdSchema),
    rate_id: v.optional(SeIdSchema),
    shipment_id: v.optional(SeIdSchema),
    warehouse_id: v.optional(SeIdSchema),
    created_at_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort_dir: v.optional(SortDirSchema, 'desc'),
    sort_by: v.optional(v.picklist(['modified_at', 'created_at']), 'created_at'),
  }),
  response: ListLabelsResponseBodySchema,
})

export const postV1LabelsHandler = defineHandler({
  json: CreateLabelRequestBodySchema,
  response: CreateLabelResponseBodySchema,
})

export const getV1LabelsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: v.object({ external_shipment_id: v.string() }),
  query: v.partial(v.object({ label_download_type: LabelDownloadTypeSchema })),
  response: GetLabelByExternalShipmentIdResponseBodySchema,
})

export const postV1LabelsRatesRateIdHandler = defineHandler({
  param: v.object({ rate_id: SeIdSchema }),
  json: CreateLabelFromRateRequestBodySchema,
  response: CreateLabelFromRateResponseBodySchema,
})

export const postV1LabelsShipmentShipmentIdHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema }),
  json: CreateLabelFromShipmentRequestBodySchema,
  response: CreateLabelFromShipmentResponseBodySchema,
})

export const getV1LabelsLabelIdHandler = defineHandler({
  param: v.object({ label_id: SeIdSchema }),
  query: v.partial(v.object({ label_download_type: LabelDownloadTypeSchema })),
  response: GetLabelByIdResponseBodySchema,
})

export const postV1LabelsLabelIdReturnHandler = defineHandler({
  param: v.object({ label_id: SeIdSchema }),
  json: CreateReturnLabelRequestBodySchema,
  response: CreateReturnLabelResponseBodySchema,
})

export const getV1LabelsLabelIdTrackHandler = defineHandler({
  param: v.object({ label_id: SeIdSchema }),
  response: GetTrackingLogFromLabelResponseBodySchema,
})

export const putV1LabelsLabelIdVoidHandler = defineHandler({
  param: v.object({ label_id: SeIdSchema }),
  response: VoidLabelResponseBodySchema,
})

export const getV1ManifestsHandler = defineHandler({
  query: v.object({
    warehouse_id: v.optional(SeIdSchema),
    ship_date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ship_date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    carrier_id: v.optional(SeIdSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    label_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^se(-[a-z0-9]+)+$/),
                v.minCodePoints(1),
                v.maxCodePoints(25),
              ),
              v.description(
                'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
              ),
              v.metadata({ examples: ['se-28529731'] }),
            ),
          ),
        ),
        v.description('Array of label ids'),
      ),
    ),
  }),
  response: ListManifestsResponseBodySchema,
})

export const postV1ManifestsHandler = defineHandler({
  json: CreateManifestRequestBodySchema,
  response: CreateManifestResponseBodySchema,
})

export const getV1ManifestsRequestsManifestRequestIdHandler = defineHandler({
  param: v.object({ manifest_request_id: SeIdSchema }),
  response: CreateManifestResponseBodySchema,
})

export const getV1ManifestsManifestIdHandler = defineHandler({
  param: v.object({ manifest_id: SeIdSchema }),
  response: GetManifestByIdResponseBodySchema,
})

export const getV1PackagesHandler = defineHandler({ response: ListPackageTypesResponseBodySchema })

export const postV1PackagesHandler = defineHandler({
  json: CreatePackageTypeRequestBodySchema,
  response: CreatePackageTypeResponseBodySchema,
})

export const getV1PackagesPackageIdHandler = defineHandler({
  param: v.object({ package_id: SeIdSchema }),
  response: GetPackageTypeByIdResponseBodySchema,
})

export const putV1PackagesPackageIdHandler = defineHandler({
  param: v.object({ package_id: SeIdSchema }),
  json: UpdatePackageTypeRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1PackagesPackageIdHandler = defineHandler({
  param: v.object({ package_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1PickupsHandler = defineHandler({
  query: v.object({
    carrier_id: v.optional(SeIdSchema),
    warehouse_id: v.optional(SeIdSchema),
    created_at_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: GetPickupsResponseBodySchema,
})

export const postV1PickupsHandler = defineHandler({
  json: SchedulePickupRequestBodySchema,
  response: SchedulePickupResponseBodySchema,
})

export const getV1PickupsPickupIdHandler = defineHandler({
  param: v.object({ pickup_id: PickupResourceIdSchema }),
  response: GetPickupByIdResponseBodySchema,
})

export const deleteV1PickupsPickupIdHandler = defineHandler({
  param: v.object({ pickup_id: PickupResourceIdSchema }),
  response: DeletePickupByIdResponseBodySchema,
})

export const postV1RatesHandler = defineHandler({
  json: CalculateRatesRequestBodySchema,
  response: CalculateRatesResponseBodySchema,
})

export const postV1RatesBulkHandler = defineHandler({
  json: CompareBulkRatesRequestBodySchema,
  response: CompareBulkRatesResponseBodySchema,
})

export const postV1RatesEstimateHandler = defineHandler({
  json: EstimateRatesRequestBodySchema,
  response: EstimateRatesResponseBodySchema,
})

export const getV1RatesRateIdHandler = defineHandler({
  param: v.object({ rate_id: SeIdSchema }),
  response: GetRateByIdResponseBodySchema,
})

export const postV1ServicePointsListHandler = defineHandler({
  json: GetServicePointsRequestSchema,
  response: ListServicePointsResponseBodySchema,
})

export const getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler = defineHandler({
  param: v.object({
    carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
    country_code: v.pipe(v.string(), v.codePoints(2)),
    service_point_id: v.string(),
  }),
  response: GetServicePointByIdResponseBodySchema,
})

export const getV1ShipmentsHandler = defineHandler({
  query: v.object({
    shipment_status: v.optional(ShipmentStatusSchema),
    batch_id: v.optional(SeIdSchema),
    tag: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    created_at_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modified_at_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modified_at_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sales_order_id: v.optional(v.string()),
    sort_dir: v.optional(SortDirSchema, 'desc'),
    sort_by: v.optional(ShipmentsSortBySchema),
  }),
  response: ListShipmentsResponseBodySchema,
})

export const postV1ShipmentsHandler = defineHandler({
  json: CreateShipmentsRequestBodySchema,
  response: CreateShipmentsResponseBodySchema,
})

export const getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: v.object({ external_shipment_id: v.string() }),
  response: GetShipmentByExternalIdResponseBodySchema,
})

export const putV1ShipmentsRecognizeHandler = defineHandler({
  json: ParseShipmentRequestBodySchema,
  response: ParseShipmentResponseBodySchema,
})

export const getV1ShipmentsShipmentIdHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema }),
  response: GetShipmentByIdResponseBodySchema,
})

export const putV1ShipmentsShipmentIdHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema }),
  json: UpdateShipmentRequestBodySchema,
  response: UpdateShipmentResponseBodySchema,
})

export const putV1ShipmentsShipmentIdCancelHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1ShipmentsShipmentIdRatesHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema }),
  query: v.partial(
    v.object({
      created_at_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ListShipmentRatesResponseBodySchema,
})

export const postV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  response: TagShipmentResponseBodySchema,
})

export const deleteV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1TagsHandler = defineHandler({ response: ListTagsResponseBodySchema })

export const postV1TagsTagNameHandler = defineHandler({
  param: v.object({ tag_name: TagNameSchema }),
  response: CreateTagResponseBodySchema,
})

export const deleteV1TagsTagNameHandler = defineHandler({
  param: v.object({ tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const putV1TagsTagNameNewTagNameHandler = defineHandler({
  param: v.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const postV1TokensEphemeralHandler = defineHandler({
  query: v.partial(v.object({ redirect: RedirectSchema })),
  response: TokensGetEphemeralTokenResponseBodyYamlSchema,
})

export const getV1TrackingHandler = defineHandler({
  query: v.partial(
    v.object({
      carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
      tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  response: GetTrackingLogResponseBodySchema,
})

export const postV1TrackingStartHandler = defineHandler({
  query: v.partial(
    v.object({
      carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
      tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  response: EmptyResponseBodySchema,
})

export const postV1TrackingStopHandler = defineHandler({
  query: v.partial(
    v.object({
      carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
      tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  response: EmptyResponseBodySchema,
})

export const getV1WarehousesHandler = defineHandler({ response: ListWarehousesResponseBodySchema })

export const postV1WarehousesHandler = defineHandler({
  json: CreateWarehouseRequestBodySchema,
  response: CreateWarehouseResponseBodySchema,
})

export const getV1WarehousesWarehouseIdHandler = defineHandler({
  param: v.object({ warehouse_id: SeIdSchema }),
  response: GetWarehouseByIdResponseBodySchema,
})

export const putV1WarehousesWarehouseIdHandler = defineHandler({
  param: v.object({ warehouse_id: SeIdSchema }),
  json: UpdateWarehouseRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1WarehousesWarehouseIdHandler = defineHandler({
  param: v.object({ warehouse_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const putV1WarehousesWarehouseIdSettingsHandler = defineHandler({
  param: v.object({ warehouse_id: SeIdSchema }),
  json: UpdateWarehouseSettingsRequestBodySchema,
  response: EmptyResponseBodySchema,
})
