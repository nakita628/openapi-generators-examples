import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CurrencySchema = type('string').describe(
  'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
)

export type Currency = typeof CurrencySchema.infer

export const MonetaryValueSchema = type({
  amount: type('number >= 0').describe('The monetary amount, in the specified currency.'),
  currency: CurrencySchema,
  '+': 'reject',
}).describe(
  'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
)

export type MonetaryValue = typeof MonetaryValueSchema.infer

export const AddFundsToCarrierRequestBodySchema = MonetaryValueSchema.describe(
  'An add funds to carrier request body',
)

export type AddFundsToCarrierRequestBody = typeof AddFundsToCarrierRequestBodySchema.infer

export const AddFundsToCarrierResponseBodySchema = type({
  balance: MonetaryValueSchema.describe('The current balance of the account'),
  '+': 'reject',
}).describe('The current balance of the requested carrier account')

export type AddFundsToCarrierResponseBody = typeof AddFundsToCarrierResponseBodySchema.infer

export const AddFundsToInsuranceRequestBodySchema = MonetaryValueSchema.describe(
  'An add funds to insurance request body',
)

export type AddFundsToInsuranceRequestBody = typeof AddFundsToInsuranceRequestBodySchema.infer

export const AddFundsToInsuranceResponseBodySchema = MonetaryValueSchema.describe(
  'Add funds to insurance response body',
)

export type AddFundsToInsuranceResponseBody = typeof AddFundsToInsuranceResponseBodySchema.infer

export const SeIdSchema = type('string')
  .and(/^se(-[a-z0-9]+)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .describe(
    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
  )

export type SeId = typeof SeIdSchema.infer

export const ModifyBatchSchema = type({
  'rate_ids?': type(SeIdSchema.describe('The Rate ID to be modified on the batch'))
    .array()
    .describe('Array of Rate IDs to be modifed on the batch'),
  'shipment_ids?': type(SeIdSchema.describe('The Shipment ID to be modified on the batch'))
    .array()
    .describe('The Shipment Ids to be modified on the batch'),
  '+': 'reject',
}).describe('A modify batch object')

export type ModifyBatch = typeof ModifyBatchSchema.infer

export const AddToBatchRequestBodySchema = ModifyBatchSchema.describe(
  'An add to batch request body',
)

export type AddToBatchRequestBody = typeof AddToBatchRequestBodySchema.infer

export const AddressResidentialIndicatorSchema = type("'unknown' | 'yes' | 'no'").describe(
  'Indicates whether an address is residential.',
)

export type AddressResidentialIndicator = typeof AddressResidentialIndicatorSchema.infer

export const CountryCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe('A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n')

export type CountryCode = typeof CountryCodeSchema.infer

export const PostalCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('postal code')

export type PostalCode = typeof PostalCodeSchema.infer

export const PartialAddressSchema = type({
  'address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
    ),
  'address_line2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The second line of the street address.  For some addresses, this line may not be needed.\n',
    ),
  'address_line3?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The third line of the street address.  For some addresses, this line may not be needed.\n',
    ),
  'address_residential_indicator?': AddressResidentialIndicatorSchema.describe(
    'Indicates whether this is a residential address.',
  ),
  'city_locality?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the city or locality'),
  'company_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('If this is a business address, then the company name should be specified here.\n'),
  'country_code?': CountryCodeSchema.describe(
    'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
  ),
  'email?': type('string | null').describe('Email for the address owner.\n'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
    ),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
    ),
  'postal_code?': PostalCodeSchema,
  'state_province?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
    ),
  '+': 'reject',
}).describe('A complete or partial mailing address.')

export type PartialAddress = typeof PartialAddressSchema.infer

export const AddressSchema = PartialAddressSchema.describe(
  'Any residential or business mailing address, anywhere in the world.\n\n> **Note:** Either `name` or `company_name` must be set. Both may be specified, if relevant.\n',
)

export type Address = typeof AddressSchema.infer

export const AddressToValidateSchema = PartialAddressSchema.describe(
  'Any residential or business mailing address, anywhere in the world.\n',
)

export type AddressToValidate = typeof AddressToValidateSchema.infer

export const ValidateAddressSchema = type(
  "'no_validation' | 'validate_only' | 'validate_and_clean'",
).describe('The possible validate address values')

export type ValidateAddress = typeof ValidateAddressSchema.infer

export const ValidateShipmentFieldsSchema = type({ 'validate_address?': ValidateAddressSchema })

export type ValidateShipmentFields = typeof ValidateShipmentFieldsSchema.infer

export const BillToPartySchema = type("'recipient' | 'third_party'").describe(
  'The possible bill to party values',
)

export type BillToParty = typeof BillToPartySchema.infer

export const PaymentAmountSchema = type({ 'amount?': 'number >= 0', 'currency?': CurrencySchema })

export type PaymentAmount = typeof PaymentAmountSchema.infer

export const CollectOnDeliveryPaymentTypeSchema = type(
  "'any' | 'cash' | 'cash_equivalent' | 'none'",
).describe('Types of payment that are supported')

export type CollectOnDeliveryPaymentType = typeof CollectOnDeliveryPaymentTypeSchema.infer

export const CollectOnDeliverySchema = type({
  'payment_amount?': PaymentAmountSchema,
  'payment_type?': CollectOnDeliveryPaymentTypeSchema,
}).describe('Defer payment until package is delivered, instead of when it is ordered.')

export type CollectOnDelivery = typeof CollectOnDeliverySchema.infer

export const WeightUnitSchema = type("'pound' | 'ounce' | 'gram' | 'kilogram'").describe(
  'The possible weight unit values',
)

export type WeightUnit = typeof WeightUnitSchema.infer

export const WeightSchema = type({
  unit: WeightUnitSchema,
  value: type('number > 0').describe('The weight, in the specified unit'),
  '+': 'reject',
}).describe('The weight of a package')

export type Weight = typeof WeightSchema.infer

export const OriginTypeSchema = type("'pickup' | 'drop_off'").describe(
  'Indicates if the package will be picked up or dropped off by the carrier',
)

export type OriginType = typeof OriginTypeSchema.infer

export const AdvancedShipmentOptionsSchema = type({
  'bill_to_account?': type('string | null').describe(
    'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
  ),
  'bill_to_country_code?': type(CountryCodeSchema)
    .or('null')
    .describe(
      'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the third-party that is responsible for shipping costs.\n',
    ),
  'bill_to_party?': type(BillToPartySchema)
    .or('null')
    .describe(
      'Indicates whether to bill shipping costs to the recipient or to a third-party.  When billing to a third-party, the `bill_to_account`, `bill_to_country_code`, and `bill_to_postal_code` fields must also be set.\n',
    ),
  'bill_to_postal_code?': type('string | null').describe(
    'The postal code of the third-party that is responsible for shipping costs.\n',
  ),
  'collect_on_delivery?': CollectOnDeliverySchema,
  'contains_alcohol?': type('boolean').describe('Indicates that the shipment contains alcohol.'),
  'custom_field1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('An arbitrary field that can be used to store information about the shipment.\n'),
  'custom_field2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('An arbitrary field that can be used to store information about the shipment.\n'),
  'custom_field3?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('An arbitrary field that can be used to store information about the shipment.\n'),
  'delivered_duty_paid?': type('boolean').describe(
    'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
  ),
  'dry_ice?': type('boolean').describe('Indicates if the shipment contain dry ice'),
  'dry_ice_weight?': type(WeightSchema)
    .or('null')
    .describe('The weight of the dry ice in the shipment'),
  'fedex_freight?': type({
    'booking_confirmation?': 'string',
    'shipper_load_and_count?': 'string',
  }).describe('Provide details for the Fedex freight service'),
  'freight_class?': type('string | null').describe(
    'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
  ),
  'non_machinable?': type('boolean').describe(
    'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
  ),
  'origin_type?': type(OriginTypeSchema).or('null'),
  'saturday_delivery?': type('boolean').describe(
    'Enables Saturday delivery, if supported by the carrier.',
  ),
  'shipper_release?': 'boolean | null',
  'third_party_consignee?': type('boolean').describe(
    'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
  ),
  'use_ups_ground_freight_pricing?': type('boolean | null').describe(
    'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
  ),
  '+': 'reject',
}).describe('Advanced shipment options')

export type AdvancedShipmentOptions = typeof AdvancedShipmentOptionsSchema.infer

export const DeliveryConfirmationSchema = type(
  "'none' | 'delivery' | 'signature' | 'adult_signature' | 'direct_signature' | 'delivery_mailed' | 'verbal_confirmation'",
).describe('The possible delivery confirmation values')

export type DeliveryConfirmation = typeof DeliveryConfirmationSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .and(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2})$/)
  .describe(
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
  )

export type DateTime = typeof DateTimeSchema.infer

export const PackageContentsSchema = type(
  "'merchandise' | 'documents' | 'gift' | 'returned_goods' | 'sample'",
).describe('The possible package contents values')

export type PackageContents = typeof PackageContentsSchema.infer

export const CustomsItemSchema = type({
  'country_of_origin?': type(CountryCodeSchema)
    .or('null')
    .describe(
      'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) where this item originated\n',
    ),
  customs_item_id: SeIdSchema.describe('A string that uniquely identifies the customs item'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('A description of the item'),
  'harmonized_tariff_code?': type('string | null').describe(
    'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
  ),
  'quantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The quantity of this item in the shipment.'),
  'sku?': type('string | null').describe('The SKU (Stock Keeping Unit) of the customs item'),
  'sku_description?': type('string | null').describe("Description of the Custom Item's SKU"),
  'unit_of_measure?': 'string | null',
  'value?': MonetaryValueSchema.describe('The declared customs value of each item'),
  'weight?': WeightSchema.describe('The item weight'),
  '+': 'reject',
}).describe('The customs declaration for a single item in the shipment.')

export type CustomsItem = typeof CustomsItemSchema.infer

export const NonDeliverySchema = type("'return_to_sender' | 'treat_as_abandoned'").describe(
  'The possible non delivery values',
)

export type NonDelivery = typeof NonDeliverySchema.infer

export const InternationalShipmentOptionsSchema = type({
  contents: PackageContentsSchema.describe(
    'The type of contents in this shipment.  This may impact import duties or customs treatment.',
  ),
  'customs_items?': type(type(CustomsItemSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Customs declarations for each item in the shipment.'),
  non_delivery: NonDeliverySchema.describe(
    'Indicates what to do if a package is unable to be delivered.',
  ),
  '+': 'reject',
}).describe('Options for international shipments, such as customs declarations.')

export type InternationalShipmentOptions = typeof InternationalShipmentOptionsSchema.infer

export const InsuranceProviderSchema = type(
  "'none' | 'shipsurance' | 'carrier' | 'third_party'",
).describe('The possible insurance provider values')

export type InsuranceProvider = typeof InsuranceProviderSchema.infer

export const OrderSourceNameSchema = type
  .enumerated(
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
  )
  .describe('The order sources that are supported by ShipEngine')

export type OrderSourceName = typeof OrderSourceNameSchema.infer

export const ShipmentItemSchema = type({
  'asin?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'),
    ),
  )
    .or('null')
    .describe('Amazon Standard Identification Number'),
  'external_order_id?': type('string | null').describe('external order id'),
  'external_order_item_id?': type('string | null').describe('external order item id'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('item name'),
  'order_source_code?': OrderSourceNameSchema,
  'quantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The quantity of this item included in the shipment'),
  'sales_order_id?': type('string | null').describe('sales order id'),
  'sales_order_item_id?': type('string | null').describe('sales order item id'),
  'sku?': type('string | null').describe('Item Stock Keeping Unit'),
  '+': 'reject',
}).describe('A shipment item')

export type ShipmentItem = typeof ShipmentItemSchema.infer

export const DimensionUnitSchema = type("'inch' | 'centimeter'").describe(
  'The dimension units that are supported by ShipEngine.',
)

export type DimensionUnit = typeof DimensionUnitSchema.infer

export const DimensionsSchema = type({
  height: type('number >= 0').describe('The length of the package, in the specified unit'),
  length: type('number >= 0').describe('The length of the package, in the specified unit'),
  unit: DimensionUnitSchema,
  width: type('number >= 0').describe('The width of the package, in the specified unit'),
  '+': 'reject',
}).describe('The dimensions of a package')

export type Dimensions = typeof DimensionsSchema.infer

export const UrlSchema = type('string.url')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('A URL')

export type Url = typeof UrlSchema.infer

export const OptionalLinkSchema = type({
  'href?': UrlSchema.describe('The URL of the linked resource, if any'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The type of resource, or the type of relationship to the parent resource'),
  '+': 'reject',
}).describe('A link to a related resource, or an empty object if there is no resource to link to')

export type OptionalLink = typeof OptionalLinkSchema.infer

export const LabelDownloadSchema = type({
  'href?': UrlSchema.describe('The URL of the linked resource, if any'),
  'pdf?': UrlSchema.describe('The URL for the pdf generated label'),
  'png?': UrlSchema.describe('The URL for the png generated label'),
  'zpl?': UrlSchema.describe('The URL for the zpl generated label'),
  '+': 'reject',
}).describe('Reference to the various downloadable file formats for the generated label\n')

export type LabelDownload = typeof LabelDownloadSchema.infer

export const LabelMessagesSchema = type({
  reference1: type('string | null').describe(
    'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
  ),
  reference2: type('string | null').describe(
    'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
  ),
  reference3: type('string | null').describe(
    'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
  ),
  '+': 'reject',
}).describe(
  'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
)

export type LabelMessages = typeof LabelMessagesSchema.infer

export const PackageCodeSchema = type('string')
  .and(/^[a-z0-9]+(_[a-z0-9]+)*$/)
  .describe(
    'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
  )

export type PackageCode = typeof PackageCodeSchema.infer

export const TrackingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('A tracking number for a package. The format depends on the carrier.')

export type TrackingNumber = typeof TrackingNumberSchema.infer

export const PackageSchema = type({
  'content_description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe(
      'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
    ),
  'dimensions?': DimensionsSchema.describe('The package dimensions'),
  'external_package_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An external package id.'),
  'form_download?': OptionalLinkSchema.describe(
    'The form download for any customs that are needed',
  ),
  'insured_value?': MonetaryValueSchema.describe(
    'The insured value of the package.  Requires the `insurance_provider` field of the shipment to be set.\n',
  ),
  'label_download?': LabelDownloadSchema.describe('The label download for the package'),
  'label_messages?': LabelMessagesSchema,
  'package_code?': PackageCodeSchema.describe(
    'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
  ),
  'package_id?': SeIdSchema.describe(
    'A string that uniquely identifies this [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/)',
  ),
  'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Package sequence',
  ),
  'tracking_number?': TrackingNumberSchema.describe(
    'The tracking number for the package.  The format depends on the carrier.\n',
  ),
  weight: WeightSchema.describe('The package weight'),
  '+': 'reject',
}).describe(
  'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
)

export type Package = typeof PackageSchema.infer

export const PartialShippingAddressSchema = type({
  'instructions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('Additional text about how to handle the shipment at this address.\n'),
  '+': 'reject',
}).describe('A complete or partial mailing address.')

export type PartialShippingAddress = typeof PartialShippingAddressSchema.infer

export const ShippingAddressSchema = type(AddressSchema).and(PartialShippingAddressSchema)

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const ServiceCodeSchema = type('string')
  .and(/^[a-z0-9]+(_[a-z0-9-]+)* ?$/)
  .describe(
    'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  )

export type ServiceCode = typeof ServiceCodeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .and(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2}))?$/)
  .describe(
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
  )

export type Date = typeof DateSchema.infer

export const ShipmentStatusSchema = type(
  "'pending' | 'processing' | 'label_purchased' | 'cancelled'",
).describe('The possible shipment status values')

export type ShipmentStatus = typeof ShipmentStatusSchema.infer

export const TagSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The tag name.'),
  '+': 'reject',
}).describe(
  'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
)

export type Tag = typeof TagSchema.infer

export const IdentifierTypeSchema = type(
  "'vat' | 'eori' | 'ssn' | 'ein' | 'tin' | 'ioss' | 'pan' | 'voec'",
).describe(
  'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
)

export type IdentifierType = typeof IdentifierTypeSchema.infer

export const TaxableEntityTypeSchema = type("'shipper' | 'recipient'").describe(
  'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
)

export type TaxableEntityType = typeof TaxableEntityTypeSchema.infer

export const TaxIdentifierSchema = type({
  identifier_type: IdentifierTypeSchema,
  issuing_authority: type('string').describe(
    'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
  ),
  taxable_entity_type: TaxableEntityTypeSchema,
  value: type('string').describe('The value of the identifier'),
  '+': 'reject',
}).describe('A tax identifier object')

export type TaxIdentifier = typeof TaxIdentifierSchema.infer

export const PartialShipmentSchema = type({
  'advanced_options?': AdvancedShipmentOptionsSchema.describe(
    'Advanced shipment options.  These are entirely optional.',
  ),
  'carrier_id?': SeIdSchema.describe('The carrier account that is billed for the shipping charges'),
  'confirmation?': DeliveryConfirmationSchema.describe(
    'The type of delivery confirmation that is required for this shipment.',
  ),
  'created_at?': DateTimeSchema.describe(
    'The date and time that the shipment was created in ShipEngine.',
  ),
  'customs?': type(InternationalShipmentOptionsSchema)
    .or('null')
    .describe('Customs information.  This is usually only needed for international shipments.\n'),
  'external_order_id?': type('string | null').describe('ID that the Order Source assigned'),
  'external_shipment_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
    ),
  'insurance_provider?': InsuranceProviderSchema.describe(
    'The insurance provider to use for any insured packages in the shipment.\n',
  ),
  'items?': type(ShipmentItemSchema)
    .array()
    .describe(
      'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
    ),
  'modified_at?': DateTimeSchema.describe(
    'The date and time that the shipment was created or last modified.',
  ),
  'order_source_code?': OrderSourceNameSchema,
  'origin_type?': type(OriginTypeSchema)
    .or('null')
    .describe('Indicates if the package will be picked up or dropped off by the carrier'),
  'packages?': type(type(PackageSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
    ),
  'return_to?': ShippingAddressSchema.describe(
    'The return address for this shipment.  Defaults to the `ship_from` address.\n',
  ),
  'service_code?': ServiceCodeSchema.describe(
    'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  ),
  'ship_date?': DateSchema.describe(
    'The date that the shipment was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
  ),
  'ship_from?': ShippingAddressSchema.describe(
    "The shipment's origin address. If you frequently ship from the same location, consider [creating a warehouse](https://www.shipengine.com/docs/reference/create-warehouse/).  Then you can simply specify the `warehouse_id` rather than the complete address each time.\n",
  ),
  'ship_to?': ShippingAddressSchema.describe("The recipient's mailing address"),
  'shipment_id?': SeIdSchema.describe('A string that uniquely identifies the shipment'),
  'shipment_number?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
    ),
  'shipment_status?': ShipmentStatusSchema.describe('The current status of the shipment'),
  'tags?': type(type(TagSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
    ),
  'tax_identifiers?': type(type(TaxIdentifierSchema).array()).or('null'),
  'total_weight?': WeightSchema.describe('The combined weight of all packages in the shipment'),
  'warehouse_id?': type(SeIdSchema)
    .or('null')
    .describe(
      'The [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/) that the shipment is being shipped from.  Either `warehouse_id` or `ship_from` must be specified.\n',
    ),
  '+': 'reject',
}).describe(
  'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
)

export type PartialShipment = typeof PartialShipmentSchema.infer

export const AddressValidatingShipmentSchema = type(ValidateShipmentFieldsSchema)
  .and(PartialShipmentSchema)
  .describe('An address validating shipment')

export type AddressValidatingShipment = typeof AddressValidatingShipmentSchema.infer

export const AddressValidationCodeSchema = type(
  "'a1000' | 'a1001' | 'a1002' | 'a1003' | 'a1004' | 'a1005' | 'a1006' | 'a1007' | 'a1008' | 'r1000' | 'r1001' | 'r1002' | 'r1003'",
).describe('The error codes that can be returned by the address validation API')

export type AddressValidationCode = typeof AddressValidationCodeSchema.infer

export const AddressValidationDetailCodeSchema = type
  .enumerated(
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
  )
  .describe('The detailed error codes that can be returned by the address validation API')

export type AddressValidationDetailCode = typeof AddressValidationDetailCodeSchema.infer

export const AddressValidationMessageTypeSchema = type("'error' | 'warning' | 'info'").describe(
  'The different types of messages that can be returned by the address validation API',
)

export type AddressValidationMessageType = typeof AddressValidationMessageTypeSchema.infer

export const ResponseMessageSchema = type({
  code: AddressValidationCodeSchema,
  detail_code: type(AddressValidationDetailCodeSchema).or('null'),
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Message explaining the address validation error'),
  type: AddressValidationMessageTypeSchema,
  '+': 'reject',
}).describe(
  'A response message that displays when additional info is needed for an address validation request.',
)

export type ResponseMessage = typeof ResponseMessageSchema.infer

export const AddressValidationStatusSchema = type(
  "'unverified' | 'verified' | 'warning' | 'error'",
).describe('The possible address validation status values')

export type AddressValidationStatus = typeof AddressValidationStatusSchema.infer

export const AddressValidationResultSchema = type({
  matched_address: type(AddressSchema)
    .or('null')
    .describe('The matched address found by the Shipengine API'),
  messages: type(ResponseMessageSchema)
    .array()
    .describe('The list of messages that were generated during the address validation request.'),
  original_address: AddressSchema.describe('The original address that was sent for validation'),
  status: AddressValidationStatusSchema,
  '+': 'reject',
}).describe('An address validation result')

export type AddressValidationResult = typeof AddressValidationResultSchema.infer

export const AlternativeIdentifierSchema = type({
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The type of alternative_identifier that corresponds to the value.\n'),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The value of the alternative_identifier.\n'),
  '+': 'reject',
}).describe(
  'Additional information some carriers may provide by which to identify a given label in their system. \n',
)

export type AlternativeIdentifier = typeof AlternativeIdentifierSchema.infer

export const AncillaryServiceEndorsementSchema = type(
  "'none' | 'return_service_requested' | 'forwarding_service_requested' | 'address_service_requested' | 'change_service_requested' | 'leave_if_no_response'",
).describe(
  "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
)

export type AncillaryServiceEndorsement = typeof AncillaryServiceEndorsementSchema.infer

export const LabelFormatSchema = type("'pdf' | 'png' | 'zpl'").describe(
  'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
)

export type LabelFormat = typeof LabelFormatSchema.infer

export const LabelLayoutSchema = type("'4x6' | 'letter'").describe(
  'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
)

export type LabelLayout = typeof LabelLayoutSchema.infer

export const BatchStatusSchema = type(
  "'open' | 'queued' | 'processing' | 'completed' | 'completed_with_errors' | 'archived' | 'notifying' | 'invalid'",
).describe('The possible batch status values')

export type BatchStatus = typeof BatchStatusSchema.infer

export const BatchSchema = type({
  batch_errors_url: OptionalLinkSchema.describe('Link to batch errors endpoint'),
  batch_id: SeIdSchema.describe('A string that uniquely identifies the batch'),
  batch_labels_url: OptionalLinkSchema.describe('Link to batch labels query'),
  batch_notes: type('string | null').describe('Custom notes you can add for each created batch'),
  batch_number: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('The batch number.'),
  batch_shipments_url: OptionalLinkSchema.describe('The batch shipments endpoint'),
  completed: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of labels generated in the batch'),
  count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The total of errors, warnings, and completed properties'),
  created_at: DateTimeSchema.describe('The date and time the batch was created in ShipEngine'),
  errors: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of errors that occurred while generating the batch'),
  external_batch_id: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
    ),
  )
    .or('null')
    .describe('A string that uniquely identifies the external batch'),
  form_download: OptionalLinkSchema.describe('The form download for any customs that are needed'),
  forms: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of forms for customs that are available for download'),
  label_download: LabelDownloadSchema.describe('The label download for the batch'),
  label_format: LabelFormatSchema,
  label_layout: LabelLayoutSchema.describe('label layout'),
  processed_at: type(DateTimeSchema)
    .or('null')
    .describe('The date and time the batch was processed in ShipEngine'),
  status: BatchStatusSchema,
  warnings: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of warnings that occurred while generating the batch'),
  '+': 'reject',
}).describe(
  'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
)

export type Batch = typeof BatchSchema.infer

export const BatchResponseErrorSchema = type({
  'error?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Error message associated with the shipment.'),
  'external_shipment_id?': type('string').describe(
    'An external shipment id associated with the shipment',
  ),
  'shipment_id?': SeIdSchema.describe('A string that uniquely identifies the shipment'),
  '+': 'reject',
}).describe('A batch response error')

export type BatchResponseError = typeof BatchResponseErrorSchema.infer

export const BatchesSortBySchema = type("'ship_date' | 'processed_at' | 'created_at'").describe(
  'The possible batches sort by values',
)

export type BatchesSortBy = typeof BatchesSortBySchema.infer

export const ErrorCodeSchema = type
  .enumerated(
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
  )
  .describe('The error code specified for the failed API Call')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorSourceSchema = type("'carrier' | 'order_source' | 'shipengine'").describe(
  'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
)

export type ErrorSource = typeof ErrorSourceSchema.infer

export const ErrorTypeSchema = type(
  "'account_status' | 'business_rules' | 'validation' | 'security' | 'system' | 'integrations'",
).describe('The type of error\n')

export type ErrorType = typeof ErrorTypeSchema.infer

export const ErrorSchema = type({
  error_code: ErrorCodeSchema,
  error_source: ErrorSourceSchema,
  error_type: ErrorTypeSchema,
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An error message associated with the failed API call'),
  '+': 'reject',
}).describe('The error structure that gets returned with almost all failed API calls\n')

export type Error = typeof ErrorSchema.infer

export const RateResponseStatusSchema = type(
  "'working' | 'completed' | 'partial' | 'error'",
).describe('The possible rate response status values')

export type RateResponseStatus = typeof RateResponseStatusSchema.infer

export const BulkRateSchema = type({
  created_at: DateTimeSchema,
  errors: type(ErrorSchema.describe('An error that occurred while retrieving the bulk rate'))
    .array()
    .describe('An array of errors that were returned while retrieving the bulk rate'),
  rate_request_id: SeIdSchema.describe('A string that uniquely identifies the rate request'),
  shipment_id: SeIdSchema.describe('A string that uniquely identifies the shipment'),
  status: RateResponseStatusSchema,
  '+': 'reject',
}).describe('A bulk rate')

export type BulkRate = typeof BulkRateSchema.infer

export const RateRequestBodySchema = type({
  'calculate_tax_amount?': type('boolean').describe(
    'Calculate the duties and tariffs for cross border shipments.',
  ),
  carrier_ids: type(type(SeIdSchema.describe('carrier ids')).array())
    .and(type('unknown[] >= 1'))
    .describe('Array of carrier ids to get rates for'),
  'is_return?': type('boolean').describe("Indicate if it's a return shipment"),
  'package_types?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'preferred_currency?': CurrencySchema,
  'service_codes?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Item Service Codes'),
  ).array(),
  '+': 'reject',
}).describe('A rate request body')

export type RateRequestBody = typeof RateRequestBodySchema.infer

export const RateRequestOptionsSchema = type({
  'rate_options?': RateRequestBodySchema.describe('The rate options'),
})

export type RateRequestOptions = typeof RateRequestOptionsSchema.infer

export const ShipmentIdRequestSchema = type({
  'shipment_id?': SeIdSchema.describe('A string that uniquely identifies the shipment'),
})

export type ShipmentIdRequest = typeof ShipmentIdRequestSchema.infer

export const ShipmentRequestSchema = type({
  'shipment?': AddressValidatingShipmentSchema.describe('The shipment object'),
})

export type ShipmentRequest = typeof ShipmentRequestSchema.infer

export const CalculateRatesRequestBodySchema = type(ShipmentIdRequestSchema)
  .or(ShipmentRequestSchema)
  .describe('A rate shipment request body')

export type CalculateRatesRequestBody = typeof CalculateRatesRequestBodySchema.infer

export const RateTypeSchema = type("'check' | 'shipment'").describe('The possible rate type values')

export type RateType = typeof RateTypeSchema.infer

export const ValidationStatusSchema = type(
  "'valid' | 'invalid' | 'has_warnings' | 'unknown'",
).describe('The possible validation status values')

export type ValidationStatus = typeof ValidationStatusSchema.infer

export const RateSchema = type({
  carrier_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier code'),
  'carrier_delivery_days?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The carrier delivery days'),
  carrier_friendly_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier friendly name'),
  carrier_id: SeIdSchema.describe('A string that uniquely identifies the carrier'),
  carrier_nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier nickname'),
  confirmation_amount: MonetaryValueSchema.describe('The confirmation amount'),
  'delivery_days?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
  ),
  error_messages: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('error message'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('The error messages'),
  'estimated_delivery_date?': DateSchema,
  guaranteed_service: type('boolean').describe('Indicates if the rate is guaranteed.'),
  insurance_amount: MonetaryValueSchema.describe('The insurance amount'),
  negotiated_rate: type('boolean').describe('Indicates if the rates been negotiated'),
  other_amount: MonetaryValueSchema.describe('Any other charges associated with this rate'),
  package_type: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('package type that this rate was estimated for'),
  rate_id: SeIdSchema.describe('A string that uniquely identifies the rate'),
  rate_type: RateTypeSchema,
  service_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('service code for the rate'),
  service_type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('service type'),
  'ship_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('ship date'),
  shipping_amount: MonetaryValueSchema.describe('The shipping amount'),
  'tax_amount?': MonetaryValueSchema.describe(
    'Tariff and additional taxes associated with an international shipment.',
  ),
  trackable: type('boolean').describe('Indicates if rate is trackable'),
  validation_status: ValidationStatusSchema,
  warning_messages: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('warning message'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('The warning messages'),
  zone: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe(
    'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
  ),
  '+': 'reject',
}).describe('A rate')

export type Rate = typeof RateSchema.infer

export const RatesInformationSchema = type({
  'created_at?': SeIdSchema.describe('When the rate was created'),
  'errors?': type(ErrorSchema).array(),
  'invalid_rates?': type(RateSchema.describe('Invalid Shipment Rate'))
    .array()
    .describe('An array of invalid shipment rates'),
  'rate_request_id?': SeIdSchema.describe('A string that uniquely identifies the rate request'),
  'rates?': type(RateSchema.describe('Shipment Rates'))
    .array()
    .describe('An array of shipment rates'),
  'shipment_id?': SeIdSchema.describe('A string that uniquely identifies the shipment'),
  'status?': RateResponseStatusSchema,
  '+': 'reject',
}).describe('A rates information resource')

export type RatesInformation = typeof RatesInformationSchema.infer

export const RateResponseSchema = type({
  'rate_response?': RatesInformationSchema.describe('The rates response'),
  '+': 'reject',
})

export type RateResponse = typeof RateResponseSchema.infer

export const CalculateRatesResponseBodySchema = type(PartialShipmentSchema)
  .and(RateResponseSchema)
  .describe('A rate shipment response body')

export type CalculateRatesResponseBody = typeof CalculateRatesResponseBodySchema.infer

export const CarrierAdvancedOptionSchema = type({
  'default_value?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Default value of option'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Description of option'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of advanced option'),
  '+': 'reject',
}).describe('Advanced options that are specific to the carrier')

export type CarrierAdvancedOption = typeof CarrierAdvancedOptionSchema.infer

export const PackageTypeSchema = type({
  'description?': type('string | null').describe(
    'Provides a helpful description for the custom package.',
  ),
  'dimensions?': DimensionsSchema.describe('The custom dimensions for the package.'),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  package_code: PackageCodeSchema,
  'package_id?': SeIdSchema.describe('A string that uniquely identifies the package.'),
  '+': 'reject',
}).describe('A package type that a carrier supports for shipment.')

export type PackageType = typeof PackageTypeSchema.infer

export const ServiceSchema = type({
  'carrier_code?': SeIdSchema,
  'carrier_id?': SeIdSchema.describe('A string that uniquely identifies the carrier'),
  'domestic?': type('boolean').describe('Supports domestic shipping'),
  'international?': type('boolean').describe('Supports international shipping.'),
  'is_multi_package_supported?': type('boolean').describe(
    'Carrier supports multiple packages per shipment',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('User friendly service name'),
  'service_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('service code'),
  '+': 'reject',
}).describe('A service offered by the carrier')

export type Service = typeof ServiceSchema.infer

export const CarrierSchema = type({
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account number that the carrier is connected to.'),
  'balance?': type('number >= 0').describe('Current available balance'),
  'carrier_code?': SeIdSchema.describe('A string that uniquely identifies the carrier.'),
  'carrier_id?': SeIdSchema.describe('A string that uniquely identifies the carrier.'),
  'friendly_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Screen readable name'),
  'has_multi_package_supporting_services?': type('boolean').describe(
    'Carrier supports multiple packages per shipment',
  ),
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname given to the account when initially setting up the carrier.'),
  'options?': type(CarrierAdvancedOptionSchema)
    .array()
    .describe('A list of options that are available to that carrier'),
  'packages?': type(PackageTypeSchema)
    .array()
    .describe('A list of package types that are supported by the carrier'),
  'primary?': type('boolean').describe(
    'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
  ),
  'requires_funded_amount?': type('boolean').describe(
    'Indicates whether the carrier requires funding to use its services',
  ),
  'services?': type(ServiceSchema)
    .array()
    .describe('A list of services that are offered by the carrier'),
  'supports_label_messages?': type('boolean').describe(
    'The carrier supports adding custom label messages to an order.',
  ),
  '+': 'reject',
}).describe(
  'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
)

export type Carrier = typeof CarrierSchema.infer

export const CarrierCodeSchema = type('string')
  .and(/^[a-z0-9]+(_[a-z0-9]+)*$/)
  .describe(
    'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
  )

export type CarrierCode = typeof CarrierCodeSchema.infer

export const CarrierNameSchema = type
  .enumerated(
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
  )
  .describe('The shipping carriers that are supported by ShipEngine')

export type CarrierName = typeof CarrierNameSchema.infer

export const CarrierNameWithSettingsSchema = type(
  "'dhl_express' | 'fedex' | 'newgistics' | 'ups'",
).describe('The shipping carriers for which ShipEngine supports carrier settings')

export type CarrierNameWithSettings = typeof CarrierNameWithSettingsSchema.infer

export const RateRequestRateOptionsSchema = type({
  'rate_options?': RateRequestBodySchema.describe('The rate options'),
})

export type RateRequestRateOptions = typeof RateRequestRateOptionsSchema.infer

export const RateRequestByShipmentIdsSchema = type({
  shipment_ids: type(SeIdSchema.describe('shipment ids'))
    .array()
    .describe('The array of shipment IDs'),
})

export type RateRequestByShipmentIds = typeof RateRequestByShipmentIdsSchema.infer

export const RateRequestByShipmentsSchema = type({
  shipments: type(
    type(
      AddressValidatingShipmentSchema.describe('The shipment to get a bulk rate estimate for'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('The array of shipments to get bulk rate estimates for'),
})

export type RateRequestByShipments = typeof RateRequestByShipmentsSchema.infer

export const CompareBulkRatesRequestBodySchema = type(RateRequestByShipmentIdsSchema)
  .or(RateRequestByShipmentsSchema)
  .describe('A rate shipments request body')

export type CompareBulkRatesRequestBody = typeof CompareBulkRatesRequestBodySchema.infer

export const CompareBulkRatesResponseBodySchema = type(BulkRateSchema)
  .array()
  .describe('A bulk rate response body')

export type CompareBulkRatesResponseBody = typeof CompareBulkRatesResponseBodySchema.infer

export const ConnectAccessWorldwideRequestBodySchema = type({
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The nickname associated with the carrier connection'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Access Worldwide Password'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Access Worldwide Username'),
  '+': 'reject',
}).describe('An Access Worldwide account information request body')

export type ConnectAccessWorldwideRequestBody = typeof ConnectAccessWorldwideRequestBodySchema.infer

export const EmailSchema = type('string.email')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('An email address.')

export type Email = typeof EmailSchema.infer

export const ConnectAmazonBuyShippingRequestBodySchema = type({
  email: EmailSchema,
  merchant_seller_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  mws_auth_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname to be associated with the account connection'),
  '+': 'reject',
}).describe('An Amazon account information request body')

export type ConnectAmazonBuyShippingRequestBody =
  typeof ConnectAmazonBuyShippingRequestBodySchema.infer

export const ConnectAmazonShippingUkSchema = type({
  auth_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Amazon UK Shipping auth code.'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The nickname associated with the carrier connection'),
  '+': 'reject',
}).describe('An Amazon Shipping UK account information request body')

export type ConnectAmazonShippingUk = typeof ConnectAmazonShippingUkSchema.infer

export const ConnectApcRequestBodySchema = type({
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The nickname for the APC account'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The password for the APC account'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The username for the APC account'),
  '+': 'reject',
}).describe('An APC account information request body')

export type ConnectApcRequestBody = typeof ConnectApcRequestBodySchema.infer

export const ConnectAsendiaRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Asendia account number'),
  ftp_password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('FTP password'),
  ftp_username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('FTP username'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The nickname of the Asendia account'),
  '+': 'reject',
}).describe('An Asendia account information request body')

export type ConnectAsendiaRequestBody = typeof ConnectAsendiaRequestBodySchema.infer

export const ConnectAustraliaPostRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  api_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('API key'),
  api_secret: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('API secret'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('An Australia Post account information request body')

export type ConnectAustraliaPostRequestBody = typeof ConnectAustraliaPostRequestBodySchema.infer

export const ConnectCanadaPostRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Canada Post Account Number'),
  api_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Canada Post Account API Key'),
  api_secret: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Canada Post Account API Secret'),
  contract_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Canada Post Account Contract ID'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A Canada Post account information request body')

export type ConnectCanadaPostRequestBody = typeof ConnectCanadaPostRequestBodySchema.infer

export const ConnectDhlEcommerceRequestBodySchema = type({
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  'ancillary_endorsement?': AncillaryServiceEndorsementSchema,
  'api_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
    ),
  'api_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
    ),
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The client id'),
  distribution_center: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The distribution center'),
  'ftp_password?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('FTP password'),
  'ftp_username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('FTP username'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('A nickname to help you identify this account'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account password'),
  pickup_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The pickup number'),
  'registration_id?': 'string',
  'software_name?': 'string',
  'sold_to?': type('string').describe('Sold To field'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account username'),
  '+': 'reject',
}).describe('A DHL Ecommerce account information request body')

export type ConnectDhlEcommerceRequestBody = typeof ConnectDhlEcommerceRequestBodySchema.infer

export const ConnectDhlExpressRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  'country_code?': CountryCodeSchema,
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Required if site id is provided'),
  'site_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Required if password is provided'),
  '+': 'reject',
}).describe('A DHL express account information request body')

export type ConnectDhlExpressRequestBody = typeof ConnectDhlExpressRequestBodySchema.infer

export const ConnectDhlExpressAuRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A DHL Express AU account information request body')

export type ConnectDhlExpressAuRequestBody = typeof ConnectDhlExpressAuRequestBodySchema.infer

export const ConnectDhlExpressCaRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A DHL Express CA account information request body')

export type ConnectDhlExpressCaRequestBody = typeof ConnectDhlExpressCaRequestBodySchema.infer

export const ConnectDhlExpressUkRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  site_id: SeIdSchema.describe('A string that uniquely identifies the site'),
  '+': 'reject',
}).describe('A DHL Express UK account information request body')

export type ConnectDhlExpressUkRequestBody = typeof ConnectDhlExpressUkRequestBodySchema.infer

export const ConnectDpdRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  '+': 'reject',
}).describe('A DPD account information request body')

export type ConnectDpdRequestBody = typeof ConnectDpdRequestBodySchema.infer

export const ConnectEndiciaRequestBodySchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  passphrase: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Passphrase'),
  '+': 'reject',
}).describe('An Endicia account information request body')

export type ConnectEndiciaRequestBody = typeof ConnectEndiciaRequestBodySchema.infer

export const ConnectFedexRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  address1: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address'),
  'address2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address'),
  agree_to_eula: type('boolean').describe(
    'Boolean signaling agreement to the Fedex End User License Agreement',
  ),
  city: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The city'),
  'company?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The company'),
  country_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Country code'),
  email: EmailSchema.describe('The email address'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('First name'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Last name'),
  'meter_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Meter number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  phone: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Phone number'),
  postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Postal Code'),
  state: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('State'),
  '+': 'reject',
}).describe('A Fedex account information request body')

export type ConnectFedexRequestBody = typeof ConnectFedexRequestBodySchema.infer

export const ConnectFedexUkRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  address1: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address'),
  'address2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address'),
  agree_to_eula: type('boolean').describe(
    'Boolean signaling agreement to the Fedex End User License Agreement',
  ),
  city: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The city'),
  'company?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The company'),
  country_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Country code'),
  email: EmailSchema.describe('The email address'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('First name'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Last name'),
  'meter_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Meter number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  phone: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Phone number'),
  postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Postal Code'),
  state: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('State'),
  '+': 'reject',
}).describe('A Fedex UK account information request body')

export type ConnectFedexUkRequestBody = typeof ConnectFedexUkRequestBodySchema.infer

export const ConnectFirstmileRequestBodySchema = type({
  mailer_id: SeIdSchema.describe('A string that uniquely identifies the mailer'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  'profile_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Profile name'),
  '+': 'reject',
}).describe('A First Mile account information request body')

export type ConnectFirstmileRequestBody = typeof ConnectFirstmileRequestBodySchema.infer

export const ConnectImexRequestBodySchema = type({
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Username'),
  '+': 'reject',
}).describe('An Imex account information request body')

export type ConnectImexRequestBody = typeof ConnectImexRequestBodySchema.infer

export const ConnectNewgisticsRequestBodySchema = type({
  induction_site: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Induction site'),
  'mailer_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Mailer id'),
  'merchant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Merchant id'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A Newgistics account information request body')

export type ConnectNewgisticsRequestBody = typeof ConnectNewgisticsRequestBodySchema.infer

export const ConnectOntracRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  '+': 'reject',
}).describe('An Ontrac account information request body')

export type ConnectOntracRequestBody = typeof ConnectOntracRequestBodySchema.infer

export const ConnectPurolatorRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  activation_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Activation key'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A Purolator account information request body')

export type ConnectPurolatorRequestBody = typeof ConnectPurolatorRequestBodySchema.infer

export const ConnectRoyalMailRequestBodySchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  city: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('City'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Company name'),
  contact_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Contact name'),
  'email?': EmailSchema.describe('The email address'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  'oba_email?': EmailSchema.describe('The oba email address'),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Phone'),
  postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Postal code'),
  'street_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Street line1'),
  'street_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Street line2'),
  'street_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Street line3'),
  '+': 'reject',
}).describe('A Royal Mail account information request body')

export type ConnectRoyalMailRequestBody = typeof ConnectRoyalMailRequestBodySchema.infer

export const ConnectRrDonnelleyRequestBodySchema = type({
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Username'),
  '+': 'reject',
}).describe('A RR Donnelley account information request body')

export type ConnectRrDonnelleyRequestBody = typeof ConnectRrDonnelleyRequestBodySchema.infer

export const ConnectSekoRequestBodySchema = type({
  access_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Seko Account Access Key'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  '+': 'reject',
}).describe('A SEKO account information request body')

export type ConnectSekoRequestBody = typeof ConnectSekoRequestBodySchema.infer

export const ConnectSendleRequestBodySchema = type({
  api_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('API key'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  sendle_id: SeIdSchema.describe('A string that uniquely identifies the sendle'),
  '+': 'reject',
}).describe('A Sendle account information request body')

export type ConnectSendleRequestBody = typeof ConnectSendleRequestBodySchema.infer

export const ConnectStampsRequestBodySchema = type({
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Password'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Username'),
  '+': 'reject',
}).describe('A Stamps account information request body')

export type ConnectStampsRequestBody = typeof ConnectStampsRequestBodySchema.infer

export const UpsInvoiceSchema = type({
  'control_id?': SeIdSchema.describe('A string that uniquely identifies the control'),
  'invoice_amount?': 'number >= 0',
  'invoice_currency_code?': 'string',
  'invoice_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('invoice date'),
  'invoice_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('invoice number'),
  '+': 'reject',
}).describe('UPS invoice')

export type UpsInvoice = typeof UpsInvoiceSchema.infer

export const ConnectUpsRequestBodySchema = type({
  account_country_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account country code'),
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account number'),
  account_postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account postal code'),
  address1: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address Line 1'),
  'address2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Address Line 2'),
  agree_to_technology_agreement: type('boolean').describe(
    'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
  ),
  city: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('City'),
  company: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Company'),
  country_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Country code'),
  email: EmailSchema.describe('The email address'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('First name'),
  'invoice?': UpsInvoiceSchema.describe('The UPS invoice'),
  'invoice_amount?': type('number').describe('The invoice amount'),
  'invoice_currency_code?': type('string').describe('The invoice currency code'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Last name'),
  nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Nickname'),
  phone: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Phone'),
  postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Postal code'),
  state: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('State'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Title'),
  '+': 'reject',
}).describe('A UPS account information request body')

export type ConnectUpsRequestBody = typeof ConnectUpsRequestBodySchema.infer

export const ConnectCarrierRequestBodySchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(ConnectAccessWorldwideRequestBodySchema).or(
                                                    ConnectAmazonBuyShippingRequestBodySchema,
                                                  ),
                                                ).or(ConnectAmazonShippingUkSchema),
                                              ).or(ConnectApcRequestBodySchema),
                                            ).or(ConnectAsendiaRequestBodySchema),
                                          ).or(ConnectAustraliaPostRequestBodySchema),
                                        ).or(ConnectCanadaPostRequestBodySchema),
                                      ).or(ConnectDhlEcommerceRequestBodySchema),
                                    ).or(ConnectDhlExpressRequestBodySchema),
                                  ).or(ConnectDhlExpressAuRequestBodySchema),
                                ).or(ConnectDhlExpressCaRequestBodySchema),
                              ).or(ConnectDhlExpressUkRequestBodySchema),
                            ).or(ConnectDpdRequestBodySchema),
                          ).or(ConnectEndiciaRequestBodySchema),
                        ).or(ConnectFedexRequestBodySchema),
                      ).or(ConnectFedexUkRequestBodySchema),
                    ).or(ConnectFirstmileRequestBodySchema),
                  ).or(ConnectImexRequestBodySchema),
                ).or(ConnectNewgisticsRequestBodySchema),
              ).or(ConnectOntracRequestBodySchema),
            ).or(ConnectPurolatorRequestBodySchema),
          ).or(ConnectRoyalMailRequestBodySchema),
        ).or(ConnectRrDonnelleyRequestBodySchema),
      ).or(ConnectSekoRequestBodySchema),
    ).or(ConnectSendleRequestBodySchema),
  ).or(ConnectStampsRequestBodySchema),
).or(ConnectUpsRequestBodySchema)

export type ConnectCarrierRequestBody = typeof ConnectCarrierRequestBodySchema.infer

export const ConnectCarrierResponseBodySchema = type({
  carrier_id: SeIdSchema.describe('A string that uniquely identifies the carrier'),
  '+': 'reject',
}).describe('A connect account response body')

export type ConnectCarrierResponseBody = typeof ConnectCarrierResponseBodySchema.infer

export const ConnectInsurerRequestBodySchema = type({
  email: EmailSchema,
  policy_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).describe('A create shipsurance connection request body')

export type ConnectInsurerRequestBody = typeof ConnectInsurerRequestBodySchema.infer

export const ConnectInsurerResponseBodySchema = type({})

export type ConnectInsurerResponseBody = typeof ConnectInsurerResponseBodySchema.infer

export const ContactDetailsSchema = type({
  email: EmailSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  phone: type('string')
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .describe('Phone number associated'),
})

export type ContactDetails = typeof ContactDetailsSchema.infer

export const CreateShipmentResponseBodyFieldsSchema = type({
  'address_validation?': AddressValidationResultSchema.describe('The address validation'),
  'errors?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('An error that occurred while creating a shipment.'),
  )
    .array()
    .describe('An array of errors that occurred while creating shipment.'),
})

export type CreateShipmentResponseBodyFields = typeof CreateShipmentResponseBodyFieldsSchema.infer

export const CreateAndValidateShipmentSchema = type(PartialShipmentSchema)
  .and(CreateShipmentResponseBodyFieldsSchema)
  .describe('A create and validate shipment resource')

export type CreateAndValidateShipment = typeof CreateAndValidateShipmentSchema.infer

export const CreateBatchRequestBodySchema = type({
  'batch_notes?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Add custom messages for a particular batch'),
  'external_batch_id?': SeIdSchema.describe('A string that uniquely identifies the external batch'),
  'rate_ids?': type(SeIdSchema).array().describe('Array of rate IDs used in the batch'),
  'shipment_ids?': type(SeIdSchema).array().describe('Array of shipment IDs used in the batch'),
  '+': 'reject',
}).describe('A create batch request body')

export type CreateBatchRequestBody = typeof CreateBatchRequestBodySchema.infer

export const CreateBatchResponseBodySchema = BatchSchema.describe('A create batch response body')

export type CreateBatchResponseBody = typeof CreateBatchResponseBodySchema.infer

export const DisplaySchemeSchema = type("'label' | 'qr_code' | 'label_and_qr_code'").describe(
  'The display format that the label should be shown in.',
)

export type DisplayScheme = typeof DisplaySchemeSchema.infer

export const LabelDownloadTypeSchema = type("'url' | 'inline'").describe(
  'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
)

export type LabelDownloadType = typeof LabelDownloadTypeSchema.infer

export const PurchaseLabelWithoutShipmentSchema = type({
  'display_scheme?': DisplaySchemeSchema.describe(
    'The display format that the label should be shown in.',
  ),
  'label_download_type?': LabelDownloadTypeSchema,
  'label_format?': LabelFormatSchema,
  'label_layout?': LabelLayoutSchema,
  'validate_address?': ValidateAddressSchema,
  '+': 'reject',
}).describe('A purchase label without shipment resource')

export type PurchaseLabelWithoutShipment = typeof PurchaseLabelWithoutShipmentSchema.infer

export const CreateLabelFromRateRequestBodySchema = PurchaseLabelWithoutShipmentSchema.describe(
  'A purchase label without shipment request body',
)

export type CreateLabelFromRateRequestBody = typeof CreateLabelFromRateRequestBodySchema.infer

export const LabelChargeEventSchema = type(
  "'carrier_default' | 'on_creation' | 'on_carrier_acceptance'",
).describe("Determines when the user's account will be charged for the label.")

export type LabelChargeEvent = typeof LabelChargeEventSchema.infer

export const LinkSchema = OptionalLinkSchema.describe('A link to a related resource')

export type Link = typeof LinkSchema.infer

export const ImageIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .describe('Used to identify an image resource.')

export type ImageId = typeof ImageIdSchema.infer

export const ShipmentSchema = PartialShipmentSchema.describe(
  'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n\n> **Note:** Either `ship_from` or `warehouse_id` must be set.\n',
)

export type Shipment = typeof ShipmentSchema.infer

export const LabelStatusSchema = type("'processing' | 'completed' | 'error' | 'voided'").describe(
  'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
)

export type LabelStatus = typeof LabelStatusSchema.infer

export const TrackingStatusSchema = type(
  "'unknown' | 'in_transit' | 'error' | 'delivered'",
).describe('The different statuses that can apply to a shipment.')

export type TrackingStatus = typeof TrackingStatusSchema.infer

export const LabelSchema = type({
  'alternative_identifiers?': type(type(AlternativeIdentifierSchema).array())
    .or('null')
    .describe(
      'Additional information some carriers may provide by which to identify a given label in their system. \n',
    ),
  'batch_id?': SeIdSchema.describe(
    'If this label was created as part of a [batch](https://www.shipengine.com/docs/labels/bulk/), then this is the unique ID of that batch.\n',
  ),
  'carrier_code?': CarrierCodeSchema.describe(
    'The [shipping carrier](https://www.shipengine.com/docs/carriers/setup/) who will ship the package, such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
  ),
  'carrier_id?': SeIdSchema.describe(
    'The unique ID of the [carrier account](https://www.shipengine.com/docs/carriers/setup/) that was used to create this label\n',
  ),
  'charge_event?': LabelChargeEventSchema.describe('The label charge event.\n'),
  'created_at?': DateTimeSchema.describe(
    'The date and time that the label was created in ShipEngine.',
  ),
  'display_scheme?': DisplaySchemeSchema.describe(
    'The display format that the label should be shown in.',
  ),
  'form_download?': type(LinkSchema)
    .or('null')
    .describe(
      'The link to download the customs form (a.k.a. commercial invoice) for this shipment, if any.  Forms are in PDF format. This field is null if the shipment does not require a customs form, or if the carrier does not support it.\n',
    ),
  'insurance_claim?': type(LinkSchema)
    .or('null')
    .describe(
      'The link to submit an insurance claim for the shipment.  This field is null if the shipment is not insured or if the insurance provider does not support online claim submission.\n',
    ),
  'insurance_cost?': MonetaryValueSchema.describe(
    'The insurance cost for this package.  Add this to the `shipment_cost` field to get the total cost.\n',
  ),
  'is_international?': type('boolean').describe(
    'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
  ),
  'is_return_label?': type('boolean').describe(
    'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
  ),
  'label_download?': LabelDownloadSchema,
  'label_download_type?': LabelDownloadTypeSchema,
  'label_format?': LabelFormatSchema.describe(
    'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
  ),
  'label_id?': SeIdSchema.describe(
    'A string that uniquely identifies the label. This ID is generated by ShipEngine when the label is created.\n',
  ),
  'label_image_id?': type(ImageIdSchema)
    .or('null')
    .describe('The label image resource that was used to create a custom label image.'),
  'label_layout?': LabelLayoutSchema.describe(
    'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
  ),
  'outbound_label_id?': SeIdSchema.describe(
    'The `label_id` of the original (outgoing) label that the return label is for. This associates the two labels together, which is\nrequired by some carriers.\n',
  ),
  'package_code?': PackageCodeSchema.describe(
    'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
  ),
  'packages?': type(PackageSchema)
    .array()
    .describe(
      "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
    ),
  'rma_number?': type('string | null').describe(
    'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
  ),
  'service_code?': ServiceCodeSchema.describe(
    'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  ),
  'ship_date?': DateSchema.describe(
    'The date that the package was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
  ),
  'shipment?': ShipmentSchema.describe('The shipment information used to generate the label'),
  'shipment_cost?': MonetaryValueSchema.describe(
    'The cost of shipping, delivery confirmation, and other carrier charges.  This amount **does not** include insurance costs.\n',
  ),
  'shipment_id?': SeIdSchema.describe(
    'The shipment that this label is for.  ShipEngine can create a shipment for you automatically when you [create a label](https://www.shipengine.com/docs/labels/create-a-label/), or you can [create your own shipment](https://www.shipengine.com/docs/shipping/create-a-shipment/) and then [use it to print a label](https://www.shipengine.com/docs/labels/create-from-shipment/)\n',
  ),
  'status?': LabelStatusSchema,
  'test_label?': type('boolean').describe(
    'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
  ),
  'trackable?': type('boolean').describe(
    'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
  ),
  'tracking_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The tracking number for the package. Tracking number formats vary across carriers.'),
  'tracking_status?': TrackingStatusSchema.describe(
    'The current status of the package, such as `in_transit` or `delivered`',
  ),
  'validate_address?': ValidateAddressSchema,
  'voided?': type('boolean').describe(
    'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
  ),
  'voided_at?': type(DateTimeSchema)
    .or('null')
    .describe(
      'The date and time that the label was [voided](https://www.shipengine.com/docs/labels/voiding/), or `null` if the label has not been voided\n',
    ),
  '+': 'reject',
}).describe(
  'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
)

export type Label = typeof LabelSchema.infer

export const CreateLabelFromRateResponseBodySchema = LabelSchema.describe(
  'A create label from rate response body',
)

export type CreateLabelFromRateResponseBody = typeof CreateLabelFromRateResponseBodySchema.infer

export const CreateLabelFromShipmentRequestBodySchema = type({
  'display_scheme?': DisplaySchemeSchema.describe(
    'The display format that the label should be shown in.',
  ),
  'label_download_type?': LabelDownloadTypeSchema,
  'label_format?': LabelFormatSchema,
  'label_layout?': LabelLayoutSchema,
  'validate_address?': ValidateAddressSchema,
  '+': 'reject',
}).describe('A purchase label without shipment request body')

export type CreateLabelFromShipmentRequestBody =
  typeof CreateLabelFromShipmentRequestBodySchema.infer

export const CreateLabelFromShipmentResponseBodySchema = LabelSchema.describe(
  'A create label from shipment response body',
)

export type CreateLabelFromShipmentResponseBody =
  typeof CreateLabelFromShipmentResponseBodySchema.infer

export const CreateLabelRequestBodySchema = LabelSchema.describe('A purchase label request body')

export type CreateLabelRequestBody = typeof CreateLabelRequestBodySchema.infer

export const CreateLabelResponseBodySchema = LabelSchema.describe('A create label response body')

export type CreateLabelResponseBody = typeof CreateLabelResponseBodySchema.infer

export const CreateManifestByObjectRequestBodySchema = type({
  carrier_id: SeIdSchema.describe('A string that uniquely identifies the carrier'),
  'excluded_label_ids?': type(
    SeIdSchema.describe('Label Id that will be excluded from the manifest'),
  )
    .array()
    .describe('The list of label ids to exclude from the manifest'),
  'label_ids?': type(SeIdSchema.describe('Label Id that will be included for the manifest'))
    .array()
    .describe('The list of label ids to include for the manifest'),
  ship_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ship date that the shipment will be sent out on'),
  warehouse_id: SeIdSchema.describe('A string that uniquely identifies the warehouse'),
  '+': 'reject',
}).describe('A create manifest request body')

export type CreateManifestByObjectRequestBody = typeof CreateManifestByObjectRequestBodySchema.infer

export const CreateManifestLabelIdsRequestBodySchema = type({
  label_ids: type(SeIdSchema.describe('Label Id that will be included in the manifest'))
    .array()
    .describe('The list of label ids to include in the manifest'),
  '+': 'reject',
}).describe('A create manifest request body')

export type CreateManifestLabelIdsRequestBody = typeof CreateManifestLabelIdsRequestBodySchema.infer

export const CreateManifestRequestBodySchema = type(CreateManifestByObjectRequestBodySchema).or(
  CreateManifestLabelIdsRequestBodySchema,
)

export type CreateManifestRequestBody = typeof CreateManifestRequestBodySchema.infer

export const ManifestDownloadSchema = type({
  'href?': UrlSchema.describe('The URL of the linked resource, if any'),
  '+': 'reject',
}).describe('Object containing the href link to download the manifest file')

export type ManifestDownload = typeof ManifestDownloadSchema.infer

export const ManifestSchema = type({
  'carrier_id?': SeIdSchema.describe('A string that uniquely identifies the carrier'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date-time that the manifest was created'),
  'form_id?': SeIdSchema.describe('A string that uniquely identifies the form'),
  'label_ids?': type(SeIdSchema)
    .array()
    .describe('An array of the label ids used in this manifest.'),
  'manifest_download?': ManifestDownloadSchema,
  'manifest_id?': SeIdSchema.describe('A string that uniquely identifies the manifest'),
  'ship_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date-time that the manifests shipments will be picked up'),
  'shipments?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The number of shipments that are included in this manifest'),
  'submission_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('A string that uniquely identifies the submission'),
  'warehouse_id?': SeIdSchema.describe('A string that uniquely identifies the warehouse'),
  '+': 'reject',
}).describe(
  'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
)

export type Manifest = typeof ManifestSchema.infer

export const ManifestsSchema = type({
  'manifests?': type(ManifestSchema).array().describe('Resulting Manifests'),
  '+': 'reject',
}).describe('An array of manifest resources')

export type Manifests = typeof ManifestsSchema.infer

export const ManifestRequestStatusSchema = type("'in_progress' | 'completed'").describe(
  'The possible statuses of a manifest request',
)

export type ManifestRequestStatus = typeof ManifestRequestStatusSchema.infer

export const ManifestRequestSchema = type({
  'manifest_request_id?': SeIdSchema.describe(
    'A string that uniquely identifies a manifest request',
  ),
  'status?': ManifestRequestStatusSchema,
  '+': 'reject',
}).describe('A reference to the manifest request')

export type ManifestRequest = typeof ManifestRequestSchema.infer

export const ManifestsRequestsSchema = type({
  'manifest_requests?': type(ManifestRequestSchema)
    .array()
    .describe('Resulting manifest requests with statuses'),
  '+': 'reject',
}).describe('An array of manifest requests')

export type ManifestsRequests = typeof ManifestsRequestsSchema.infer

export const DeprecatedManifestSchema = type({
  'carrier_id?': SeIdSchema.describe('A string that uniquely identifies the carrier'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date-time that the manifest was created'),
  'form_id?': SeIdSchema.describe('A string that uniquely identifies the form'),
  'label_ids?': type(SeIdSchema)
    .array()
    .describe('An array of the label ids used in this manifest.'),
  'manifest_download?': ManifestDownloadSchema,
  'manifest_id?': SeIdSchema.describe('A string that uniquely identifies the manifest'),
  'ship_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date-time that the manifests shipments will be picked up'),
  'shipments?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The number of shipments that are included in this manifest'),
  'submission_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('A string that uniquely identifies the submission'),
  'warehouse_id?': SeIdSchema.describe('A string that uniquely identifies the warehouse'),
  '+': 'reject',
}).describe('Deprecated manifest resource')

export type DeprecatedManifest = typeof DeprecatedManifestSchema.infer

export const UuidSchema = type('string.uuid')
  .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
  .describe('A UUID (a.k.a. GUID) that uniquely identifies a resource')

export type Uuid = typeof UuidSchema.infer

export const ErrorWithLabelIdResponseBodySchema = type({
  errors: type(ErrorSchema).array().describe('The errors associated with the failed API call'),
  request_id: UuidSchema.describe(
    'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
  ),
  '+': 'reject',
}).describe('An error response body')

export type ErrorWithLabelIdResponseBody = typeof ErrorWithLabelIdResponseBodySchema.infer

export const CreateManifestResponseBodySchema = type(
  type(type(ManifestsSchema).and(ManifestsRequestsSchema)).and(DeprecatedManifestSchema),
)
  .and(ErrorWithLabelIdResponseBodySchema)
  .describe('A create manifest response body')

export type CreateManifestResponseBody = typeof CreateManifestResponseBodySchema.infer

export const CreatePackageTypeRequestBodySchema = PackageTypeSchema.describe(
  'A create package type request body',
)

export type CreatePackageTypeRequestBody = typeof CreatePackageTypeRequestBodySchema.infer

export const CreatePackageTypeResponseBodySchema = PackageTypeSchema.describe(
  'A create package type response body',
)

export type CreatePackageTypeResponseBody = typeof CreatePackageTypeResponseBodySchema.infer

export const CreateReturnLabelRequestBodySchema = type({
  'charge_event?': LabelChargeEventSchema.describe('The label charge event.\n'),
  'display_scheme?': DisplaySchemeSchema.describe(
    'The display format that the label should be shown in.',
  ),
  'label_download_type?': LabelDownloadTypeSchema,
  'label_format?': LabelFormatSchema.describe(
    'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
  ),
  'label_image_id?': type(ImageIdSchema)
    .or('null')
    .describe('The label image resource that was used to create a custom label image.'),
  'label_layout?': LabelLayoutSchema.describe(
    'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
  ),
  '+': 'reject',
}).describe('A create return label request body')

export type CreateReturnLabelRequestBody = typeof CreateReturnLabelRequestBodySchema.infer

export const CreateReturnLabelResponseBodySchema = LabelSchema.describe(
  'A create return label response body',
)

export type CreateReturnLabelResponseBody = typeof CreateReturnLabelResponseBodySchema.infer

export const CreateShipmentsRequestBodySchema = type({
  shipments: type(type(AddressValidatingShipmentSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('An array of shipments to be created.'),
  '+': 'reject',
}).describe('A create shipments request body')

export type CreateShipmentsRequestBody = typeof CreateShipmentsRequestBodySchema.infer

export const CreateShipmentsResponseBodySchema = type({
  has_errors: type('boolean').describe('Indicates if errors occured while creating the shipments'),
  shipments: type(CreateAndValidateShipmentSchema.describe('The shipment that was created.'))
    .array()
    .describe('An array of shipments that were created.'),
  '+': 'reject',
}).describe('A create shipments response body')

export type CreateShipmentsResponseBody = typeof CreateShipmentsResponseBodySchema.infer

export const CreateTagResponseBodySchema = TagSchema.describe('Response body for creating tags')

export type CreateTagResponseBody = typeof CreateTagResponseBodySchema.infer

export const WarehouseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp that indicates when the warehouse was created'),
  'is_default?': type('boolean | null').describe(
    'Designates which single warehouse is the default on the account',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the warehouse'),
  'origin_address?': AddressSchema.describe('The origin address of the warehouse'),
  'return_address?': AddressSchema.describe('The return address associated with the warehouse'),
  'warehouse_id?': SeIdSchema.describe('A string that uniquely identifies the warehouse'),
  '+': 'reject',
}).describe('A warehouse')

export type Warehouse = typeof WarehouseSchema.infer

export const CreateWarehouseRequestBodySchema = WarehouseSchema.describe(
  'A create warehouse request body',
)

export type CreateWarehouseRequestBody = typeof CreateWarehouseRequestBodySchema.infer

export const CreateWarehouseResponseBodySchema = WarehouseSchema.describe(
  'A create warehouse response body',
)

export type CreateWarehouseResponseBody = typeof CreateWarehouseResponseBodySchema.infer

export const WebhookEventSchema = type(
  "'batch' | 'carrier_connected' | 'order_source_refresh_complete' | 'rate' | 'report_complete' | 'sales_orders_imported' | 'track'",
).describe('The possible webook event values')

export type WebhookEvent = typeof WebhookEventSchema.infer

export const CreateWebhookRequestBodySchema = type({
  event: WebhookEventSchema,
  url: UrlSchema.describe('The url that the webhook sends the request to'),
  '+': 'reject',
}).describe('A create webhook request body')

export type CreateWebhookRequestBody = typeof CreateWebhookRequestBodySchema.infer

export const WebhookSchema = type({
  'event?': WebhookEventSchema,
  'url?': UrlSchema.describe('The url that the webhook sends the request to'),
  'webhook_id?': SeIdSchema.describe('A string that uniquely identifies the webhook'),
  '+': 'reject',
}).describe('A webhook')

export type Webhook = typeof WebhookSchema.infer

export const CreateWebhookResponseBodySchema = WebhookSchema.describe('A webhook response body')

export type CreateWebhookResponseBody = typeof CreateWebhookResponseBodySchema.infer

export const ErrorResponseBodySchema = type({
  errors: type(ErrorSchema).array().describe('The errors associated with the failed API call'),
  request_id: UuidSchema.describe(
    'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
  ),
  '+': 'reject',
}).describe('An error response body')

export type ErrorResponseBody = typeof ErrorResponseBodySchema.infer

export const PickupResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .describe('Pickup Resource ID')

export type PickupResourceId = typeof PickupResourceIdSchema.infer

export const DeleteScheduledPickupResponseBodySchema = type({
  pickup_id: PickupResourceIdSchema,
  '+': 'reject',
}).describe('A delete scheduled pickup response body')

export type DeleteScheduledPickupResponseBody = typeof DeleteScheduledPickupResponseBodySchema.infer

export const DeletePickupByIdResponseBodySchema = type(ErrorResponseBodySchema).and(
  DeleteScheduledPickupResponseBodySchema,
)

export type DeletePickupByIdResponseBody = typeof DeletePickupByIdResponseBodySchema.infer

export const DhlExpressAccountSettingsSchema = type({
  'is_primary_account?': type('boolean').describe('Indicates if this is primary account'),
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account nickname'),
  'should_hide_account_number_on_archive_doc?': type('boolean').describe(
    'Indicates if the account number should be hidden on the archive documentation',
  ),
  '+': 'reject',
}).describe('A DHL Express account settings')

export type DhlExpressAccountSettings = typeof DhlExpressAccountSettingsSchema.infer

export const DhlExpressSettingsResponseBodySchema = DhlExpressAccountSettingsSchema.describe(
  'A DHL Express response body',
)

export type DhlExpressSettingsResponseBody = typeof DhlExpressSettingsResponseBodySchema.infer

export const DisconnectInsurerResponseBodySchema = type({})

export type DisconnectInsurerResponseBody = typeof DisconnectInsurerResponseBodySchema.infer

export const DownloadFilePdfResponseBodySchema = type('File')

export type DownloadFilePdfResponseBody = typeof DownloadFilePdfResponseBodySchema.infer

export const DownloadFilePngResponseBodySchema = type('File')

export type DownloadFilePngResponseBody = typeof DownloadFilePngResponseBodySchema.infer

export const DownloadFileZplResponseBodySchema = type('File')

export type DownloadFileZplResponseBody = typeof DownloadFileZplResponseBodySchema.infer

export const EmptyResponseBodySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 0 || ctx.mustBe('at most 0 characters'),
)

export type EmptyResponseBody = typeof EmptyResponseBodySchema.infer

export const RateEstimateOptionsSchema = type({
  'address_residential_indicator?': AddressResidentialIndicatorSchema,
  'confirmation?': DeliveryConfirmationSchema,
  'dimensions?': DimensionsSchema.describe('The dimensions of the package'),
  'from_city_locality?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('from postal code'),
  'from_country_code?': CountryCodeSchema,
  'from_postal_code?': PostalCodeSchema,
  'from_state_province?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('From state province'),
  'ship_date?': DateTimeSchema.describe('ship date'),
  'to_city_locality?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The city locality the package is being shipped to'),
  'to_country_code?': CountryCodeSchema,
  'to_postal_code?': PostalCodeSchema,
  'to_state_province?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('To state province'),
  'weight?': WeightSchema.describe('The weight of the package'),
})

export type RateEstimateOptions = typeof RateEstimateOptionsSchema.infer

export const RateEstimateByCarrierIdSchema = type({
  'carrier_id?': SeIdSchema.describe('A string that uniquely identifies the carrier'),
})

export type RateEstimateByCarrierId = typeof RateEstimateByCarrierIdSchema.infer

export const RateEstimateByCarrierIdsSchema = type({
  'carrier_ids?': type(type(SeIdSchema.describe('carrier id')).array())
    .and(type('unknown[] >= 1'))
    .describe('Array of Carrier Ids'),
})

export type RateEstimateByCarrierIds = typeof RateEstimateByCarrierIdsSchema.infer

export const EstimateRatesRequestBodySchema = type(RateEstimateByCarrierIdSchema)
  .or(RateEstimateByCarrierIdsSchema)
  .describe('A rate estimate request body')

export type EstimateRatesRequestBody = typeof EstimateRatesRequestBodySchema.infer

export const RateEstimateSchema = type({
  carrier_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier code'),
  'carrier_delivery_days?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The carrier delivery days'),
  carrier_friendly_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier friendly name'),
  carrier_id: SeIdSchema.describe('A string that uniquely identifies the carrier'),
  carrier_nickname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('carrier nickname'),
  confirmation_amount: MonetaryValueSchema.describe('The confirmation amount'),
  'delivery_days?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
  ),
  error_messages: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('error message'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('The error messages'),
  'estimated_delivery_date?': DateSchema,
  guaranteed_service: type('boolean').describe('Indicates if the rate is guaranteed.'),
  insurance_amount: MonetaryValueSchema.describe('The insurance amount'),
  negotiated_rate: type('boolean').describe('Indicates if the rates been negotiated'),
  other_amount: MonetaryValueSchema.describe('Any other charges associated with this rate'),
  package_type: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('package type that this rate was estimated for'),
  rate_type: RateTypeSchema,
  service_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('service code for the rate'),
  service_type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('service type'),
  'ship_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('ship date'),
  shipping_amount: MonetaryValueSchema.describe('The shipping amount'),
  'tax_amount?': MonetaryValueSchema.describe(
    'Tariff and additional taxes associated with an international shipment.',
  ),
  trackable: type('boolean').describe('Indicates if rate is trackable'),
  validation_status: ValidationStatusSchema,
  warning_messages: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('warning message'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('The warning messages'),
  zone: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe(
    'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
  ),
  '+': 'reject',
}).describe('A rate estimate')

export type RateEstimate = typeof RateEstimateSchema.infer

export const EstimateRatesResponseBodySchema = type(RateEstimateSchema)
  .array()
  .describe('A rate estimate response body')

export type EstimateRatesResponseBody = typeof EstimateRatesResponseBodySchema.infer

export const FedexPickupTypeSchema = type(
  "'none' | 'regular_pickup' | 'request_courier' | 'drop_box' | 'business_service_center' | 'station'",
).describe(
  'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
)

export type FedexPickupType = typeof FedexPickupTypeSchema.infer

export const SmartPostHubSchema = type
  .enumerated(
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
  )
  .describe('The possible smart post hub values')

export type SmartPostHub = typeof SmartPostHubSchema.infer

export const FedexAccountSettingsSchema = type({
  'is_primary_account?': 'boolean',
  'letterhead_image?': 'string',
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account nickname'),
  'pickup_type?': FedexPickupTypeSchema,
  'signature_image?': 'string',
  'smart_post_endorsement?': AncillaryServiceEndorsementSchema,
  'smart_post_hub?': SmartPostHubSchema,
  '+': 'reject',
}).describe('A Fedex account settings request body')

export type FedexAccountSettings = typeof FedexAccountSettingsSchema.infer

export const FedexAccountSettingsRequestBodySchema = FedexAccountSettingsSchema.describe(
  'A Fedex account settings request body',
)

export type FedexAccountSettingsRequestBody = typeof FedexAccountSettingsRequestBodySchema.infer

export const FedexSettingsResponseBodySchema = FedexAccountSettingsRequestBodySchema.describe(
  'A Fedex settings response body',
)

export type FedexSettingsResponseBody = typeof FedexSettingsResponseBodySchema.infer

export const GetBatchByExternalIdResponseBodySchema = BatchSchema.describe(
  'A get batch by external id response body',
)

export type GetBatchByExternalIdResponseBody = typeof GetBatchByExternalIdResponseBodySchema.infer

export const GetBatchByIdResponseBodySchema = BatchSchema.describe(
  'A get batch by id response body',
)

export type GetBatchByIdResponseBody = typeof GetBatchByIdResponseBodySchema.infer

export const GetCarrierByIdResponseBodySchema = CarrierSchema.describe(
  'A get carrier by id response body',
)

export type GetCarrierByIdResponseBody = typeof GetCarrierByIdResponseBodySchema.infer

export const GetCarrierOptionsResponseBodySchema = type({
  'options?': type(CarrierAdvancedOptionSchema.describe('Carrer options'))
    .array()
    .describe('AN array of carrier options'),
  '+': 'reject',
}).describe('A carrier list options response body')

export type GetCarrierOptionsResponseBody = typeof GetCarrierOptionsResponseBodySchema.infer

export const UpsPickupTypeSchema = type(
  "'daily_pickup' | 'occasional_pickup' | 'customer_counter'",
).describe('The possible ups pickup type values')

export type UpsPickupType = typeof UpsPickupTypeSchema.infer

export const UpsAccountSettingsSchema = type({
  'account_postal_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .describe('account postal code'),
  'invoice?': UpsInvoiceSchema.describe('The invoice'),
  'is_primary_account?': type('boolean').describe('Indicates if this is the primary UPS account'),
  'mail_innovations_cost_center?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('mail innovations cost center'),
  'mail_innovations_endorsement?': AncillaryServiceEndorsementSchema,
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('nickname'),
  'pickup_type?': UpsPickupTypeSchema,
  'use_carbon_neutral_shipping_program?': type('boolean').describe(
    'The use carbon neutral shipping program',
  ),
  'use_consolidation_services?': type('boolean').describe('The use consolidation services'),
  'use_ground_freight_pricing?': type('boolean').describe('The use ground freight pricing'),
  'use_negotiated_rates?': type('boolean').describe('The use negotiated rates'),
  'use_order_number_on_mail_innovations_labels?': type('boolean').describe(
    'The use order number on mail innovations labels',
  ),
  '+': 'reject',
}).describe('UPS account settings')

export type UpsAccountSettings = typeof UpsAccountSettingsSchema.infer

export const UpsSettingsResponseBodySchema = UpsAccountSettingsSchema.describe(
  'A UPS settings response body',
)

export type UpsSettingsResponseBody = typeof UpsSettingsResponseBodySchema.infer

export const GetCarrierSettingsResponseBodySchema = type(
  type(DhlExpressSettingsResponseBodySchema).or(FedexSettingsResponseBodySchema),
).or(UpsSettingsResponseBodySchema)

export type GetCarrierSettingsResponseBody = typeof GetCarrierSettingsResponseBodySchema.infer

export const ListCarriersResponseBodySchema = type({
  carriers: type(CarrierSchema).array().describe('The carrier response body'),
  '+': 'reject',
}).describe('A carrier list response body')

export type ListCarriersResponseBody = typeof ListCarriersResponseBodySchema.infer

export const GetCarriersResponseBodySchema = type(ListCarriersResponseBodySchema).and(
  ErrorResponseBodySchema,
)

export type GetCarriersResponseBody = typeof GetCarriersResponseBodySchema.infer

export const GetInsuranceBalanceResponseBodySchema = MonetaryValueSchema.describe(
  'A get insurance balance response body',
)

export type GetInsuranceBalanceResponseBody = typeof GetInsuranceBalanceResponseBodySchema.infer

export const GetLabelByExternalShipmentIdResponseBodySchema = LabelSchema.describe(
  'A get label by external shipment id response body',
)

export type GetLabelByExternalShipmentIdResponseBody =
  typeof GetLabelByExternalShipmentIdResponseBodySchema.infer

export const GetLabelByIdResponseBodySchema = LabelSchema.describe(
  'A get label by id response body',
)

export type GetLabelByIdResponseBody = typeof GetLabelByIdResponseBodySchema.infer

export const GetManifestByIdResponseBodySchema = ManifestSchema.describe(
  'A get manifest by id response body',
)

export type GetManifestByIdResponseBody = typeof GetManifestByIdResponseBodySchema.infer

export const GetPackageTypeByIdResponseBodySchema = PackageTypeSchema.describe(
  'A get package type by id response body',
)

export type GetPackageTypeByIdResponseBody = typeof GetPackageTypeByIdResponseBodySchema.infer

export const PickupWindowSchema = type({
  end_at: DateTimeSchema,
  start_at: DateTimeSchema,
}).describe('The desired time range for the package pickup.')

export type PickupWindow = typeof PickupWindowSchema.infer

export const PickupWindowsSchema = type({ 'end_at?': DateTimeSchema, 'start_at?': DateTimeSchema })

export type PickupWindows = typeof PickupWindowsSchema.infer

export const PickupSchema = type({
  'cancelled_at?': DateTimeSchema.describe(
    'The date and time that the pickup was cancelled in ShipEngine.',
  ),
  'carrier_id?': SeIdSchema.describe('The carrier_id associated with the pickup'),
  'confirmation_number?': type('string | null').describe(
    'The carrier confirmation number for the scheduled pickup.',
  ),
  'contact_details?': ContactDetailsSchema,
  'created_at?': DateTimeSchema.describe(
    'The date and time that the pickup was created in ShipEngine.',
  ),
  'label_ids?': type(SeIdSchema.describe('Label ID that will be included in the pickup request'))
    .array()
    .describe('Label IDs that will be included in the pickup request'),
  'pickup_address?': AddressSchema,
  'pickup_id?': PickupResourceIdSchema,
  'pickup_notes?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Used by some carriers to give special instructions for a package pickup'),
  'pickup_window?': PickupWindowSchema,
  'pickup_windows?': type(PickupWindowsSchema)
    .array()
    .describe(
      'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
    ),
  'warehouse_id?': SeIdSchema.describe('The warehouse_id associated with the pickup'),
  '+': 'reject',
}).describe('The information necessary to schedule a package pickup\n')

export type Pickup = typeof PickupSchema.infer

export const PickupResponseBodySchema = PickupSchema.describe('A pickup response body')

export type PickupResponseBody = typeof PickupResponseBodySchema.infer

export const GetPickupByIdResponseBodySchema =
  type(PickupResponseBodySchema).and(ErrorResponseBodySchema)

export type GetPickupByIdResponseBody = typeof GetPickupByIdResponseBodySchema.infer

export const PaginationLinkSchema = type({
  first: LinkSchema.describe(
    'The link to the first page of results.  This object will _always_ have an `href` field. If there are no results, then the first page will contain an empty array of items.\n',
  ),
  last: LinkSchema.describe(
    'The link to the final page of results.  This object will _always_ have an `href` field. If there are no results, then the final page will contain an empty array of items.\n',
  ),
  next: OptionalLinkSchema.describe(
    'The link to the next page of results.  The `href` field will only be set when the `page` is less than `pages`.\n',
  ),
  prev: OptionalLinkSchema.describe(
    'The link to the previous page of results.  The `href` field will only be set when the `page` is 2 or greater.\n',
  ),
  '+': 'reject',
}).describe('Helpful links to other pages of results')

export type PaginationLink = typeof PaginationLinkSchema.infer

export const ListPickupResponseBodySchema = type({
  links: PaginationLinkSchema.describe('Helpful links to other pages of results'),
  page: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Current page of the list pickups results'),
  pages: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Total number of pages for list pickups results'),
  pickups: type(PickupSchema)
    .array()
    .describe("An array of pickups associated with the user's account."),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The total number of pickups returned'),
  '+': 'reject',
}).describe('A list pickup response body')

export type ListPickupResponseBody = typeof ListPickupResponseBodySchema.infer

export const GetPickupsResponseBodySchema = type(ListPickupResponseBodySchema).and(
  ErrorResponseBodySchema,
)

export type GetPickupsResponseBody = typeof GetPickupsResponseBodySchema.infer

export const GetRateByIdResponseBodySchema = RateSchema.describe('A rate response body')

export type GetRateByIdResponseBody = typeof GetRateByIdResponseBodySchema.infer

export const GetServicePointByIdResponseBodySchema = type({
  'service_point?': type({
    'address_line1?': 'string',
    'carrier_code?': 'string',
    'city_locality?': 'string',
    'company_name?': 'string',
    'country_code?': 'string',
    'features?': type(
      "'drop_off_point' | 'pickup_point' | 'print_services' | 'after_hours_locker' | 'after_hours_dropbox'",
    ).array(),
    'hours_of_operation?': type({
      'friday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'monday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'saturday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'sunday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'thursday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'tuesday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      'wednesday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
    }),
    'lat?': 'number',
    'long?': 'number',
    'phone_number?': 'string',
    'postal_code?': 'string',
    'service_codes?': 'string[]',
    'service_point_id?': 'string',
    'state_province?': 'string',
  }),
}).describe('A get service point by ID response body')

export type GetServicePointByIdResponseBody = typeof GetServicePointByIdResponseBodySchema.infer

export const GetServicePointsRequestBodySchema = type({
  'address?': type({
    'address_line1?': 'string',
    'address_line2?': 'string',
    'address_line3?': 'string',
    'city_locality?': 'string',
    country_code: 'string',
    'postal_code?': 'string',
    'state_province?': 'string',
  }).describe('Structured address to search by.'),
  'address_query?': type('string').describe('Unstructured text to search for service points by.'),
  'lat?': type('number').describe(
    'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
  ),
  'long?': type('number').describe(
    'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
  ),
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of service points to return',
  ),
  providers: type(
    type({
      'carrier_id?': type('string').describe('Uniquely identifies a carrier connection'),
      'service_code?': type(
        type('string').describe('Uniquely identifies a shipping service'),
      ).array(),
    }),
  )
    .array()
    .describe('An array of shipping service providers and service codes'),
  'radius?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Search radius in kilometers',
  ),
}).describe(
  'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
)

export type GetServicePointsRequestBody = typeof GetServicePointsRequestBodySchema.infer

export const GetServicePointsRequestSchema = GetServicePointsRequestBodySchema

export type GetServicePointsRequest = typeof GetServicePointsRequestSchema.infer

export const GetShipmentByExternalIdResponseBodySchema = ShipmentSchema.describe(
  'A get shipment by external id response body',
)

export type GetShipmentByExternalIdResponseBody =
  typeof GetShipmentByExternalIdResponseBodySchema.infer

export const GetShipmentByIdResponseBodySchema = ShipmentSchema.describe(
  'A get shipment by id response body',
)

export type GetShipmentByIdResponseBody = typeof GetShipmentByIdResponseBodySchema.infer

export const StatusCodeSchema = type("'un' | 'ac' | 'it' | 'de' | 'ex' | 'at' | 'ny'").describe(
  'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
)

export type StatusCode = typeof StatusCodeSchema.infer

export const TrackEventSchema = type({
  carrier_detail_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Carrier detail code'),
  'carrier_occurred_at?': DateTimeSchema.describe(
    'Carrier timestamp for the event, it is assumed to be the local time of where the event occurred.',
  ),
  carrier_status_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Carrier status code'),
  carrier_status_description: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('carrier status description'),
  city_locality: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('City locality'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Company Name'),
  'country_code?': CountryCodeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Event description'),
  'event_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Event Code'),
  'latitude?': type('number >= -90 & number <= 90').describe(
    'Latitude coordinate of tracking event.',
  ),
  'longitude?': type('number >= -180 & number <= 180').describe(
    'Longitude coordinate of tracking event.',
  ),
  occurred_at: DateTimeSchema.describe('Timestamp for carrier event'),
  postal_code: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Postal code'),
  'signer?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Signer information'),
  state_province: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .describe('State province'),
  status_code: StatusCodeSchema,
  status_description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Event Status Description'),
  '+': 'reject',
}).describe('A track event')

export type TrackEvent = typeof TrackEventSchema.infer

export const TrackingInformationSchema = type({
  'actual_delivery_date?': DateTimeSchema,
  'carrier_code?': CarrierCodeSchema,
  'carrier_detail_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Carrier detail code'),
  'carrier_id?': SeIdSchema,
  'carrier_status_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Carrier status code'),
  'carrier_status_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('carrier status description'),
  'estimated_delivery_date?': DateTimeSchema,
  'events?': type(TrackEventSchema)
    .array()
    .describe('The events that have occured during the lifetime of this tracking number.'),
  'exception_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Exception description'),
  'ship_date?': DateTimeSchema,
  'status_code?': StatusCodeSchema,
  'status_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .describe('Status description'),
  'tracking_number?': TrackingNumberSchema,
  'tracking_url?': type('string').describe('Carrier Tracking Url, if available'),
  '+': 'reject',
}).describe('A tracking information resource')

export type TrackingInformation = typeof TrackingInformationSchema.infer

export const GetTrackingLogFromLabelResponseBodySchema = TrackingInformationSchema.describe(
  'A get tracking log from label response body',
)

export type GetTrackingLogFromLabelResponseBody =
  typeof GetTrackingLogFromLabelResponseBodySchema.infer

export const GetTrackingLogResponseBodySchema = TrackingInformationSchema.describe(
  'A get tracking log response body',
)

export type GetTrackingLogResponseBody = typeof GetTrackingLogResponseBodySchema.infer

export const GetWarehouseByIdResponseBodySchema = WarehouseSchema.describe(
  'A get warehouse by id response body',
)

export type GetWarehouseByIdResponseBody = typeof GetWarehouseByIdResponseBodySchema.infer

export const GetWebhookByIdResponseBodySchema = WebhookSchema.describe(
  'A get webhook id response body',
)

export type GetWebhookByIdResponseBody = typeof GetWebhookByIdResponseBodySchema.infer

export const ListBatchErrorsResponseBodySchema = type({
  errors: type(BatchResponseErrorSchema)
    .array()
    .describe('The errors currently associated with the batch'),
  links: PaginationLinkSchema,
  '+': 'reject',
}).describe('A batch errors response body')

export type ListBatchErrorsResponseBody = typeof ListBatchErrorsResponseBodySchema.infer

export const ListBatchesResponseBodySchema = type({
  batches: type(type(BatchSchema.describe('Batch')).array())
    .and(type('unknown[] >= 0'))
    .describe('Batch List'),
  links: PaginationLinkSchema,
  page: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The page that is currently being read'),
  pages: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The total number of batch pages the API call returned'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The total number of batches the API call returned'),
  '+': 'reject',
}).describe('A list batch response body')

export type ListBatchesResponseBody = typeof ListBatchesResponseBodySchema.infer

export const ListCarrierPackageTypesResponseBodySchema = type({
  'packages?': type(PackageTypeSchema.describe('Custom Package Type items'))
    .array()
    .describe('An array of custom package types'),
  '+': 'reject',
}).describe('A list carrier package types response body')

export type ListCarrierPackageTypesResponseBody =
  typeof ListCarrierPackageTypesResponseBodySchema.infer

export const ListCarrierServicesResponseBodySchema = type({
  'services?': type(ServiceSchema.describe('A carrier service'))
    .array()
    .describe('An array of services associated with the carrier'),
  '+': 'reject',
}).describe('A carrier list services response body')

export type ListCarrierServicesResponseBody = typeof ListCarrierServicesResponseBodySchema.infer

export const PagedListResponseBodySchema = type({
  links: PaginationLinkSchema,
  page: type('number.integer >= 1').describe(
    'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
  ),
  pages: type('number.integer >= 0').describe(
    'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
  ),
  total: type('number.integer >= 0').describe(
    'The total number of items across all pages of results',
  ),
  '+': 'delete',
}).describe(
  'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
)

export type PagedListResponseBody = typeof PagedListResponseBodySchema.infer

export const ListLabelsResponseBodySchema = PagedListResponseBodySchema.describe(
  'A list label response body',
)

export type ListLabelsResponseBody = typeof ListLabelsResponseBodySchema.infer

export const ListManifestsResponseBodySchema = type({
  links: PaginationLinkSchema.describe('Helpful links to other pages of results'),
  manifests: type(ManifestSchema.describe('A single manifest'))
    .array()
    .describe('The list of available manifests'),
  page: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Current page of the list manifests results'),
  pages: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Total number of pages for list manifests results'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The total number of manifests returned'),
  '+': 'reject',
}).describe('A list manifests response body')

export type ListManifestsResponseBody = typeof ListManifestsResponseBodySchema.infer

export const ListPackageTypesResponseBodySchema = type({
  'packages?': type(PackageTypeSchema.describe('Custom Package Types items'))
    .array()
    .describe('An array of custom package types'),
  '+': 'reject',
}).describe('A list package types response body')

export type ListPackageTypesResponseBody = typeof ListPackageTypesResponseBodySchema.infer

export const ListServicePointsResponseBodySchema = type({
  'errors?': type(ErrorSchema).array().describe('The errors associated with the failed API call'),
  'lat?': 'number',
  'long?': 'number',
  'service_points?': type(
    type({
      'address_line1?': 'string',
      'carrier_code?': 'string',
      'city_locality?': 'string',
      'company_name?': 'string',
      'country_code?': 'string',
      'distance_in_meters?': 'number',
      'features?': type(
        "'drop_off_point' | 'pickup_point' | 'print_services' | 'after_hours_locker' | 'after_hours_dropbox'",
      ).array(),
      'hours_of_operation?': type({
        'friday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'monday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'saturday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'sunday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'thursday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'tuesday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
        'wednesday?': type(type({ 'close?': 'string', 'open?': 'string' })).array(),
      }),
      'lat?': 'number',
      'long?': 'number',
      'phone_number?': 'string',
      'postal_code?': 'string',
      'service_codes?': 'string[]',
      'service_point_id?': 'string',
      'state_province?': 'string',
    }),
  ).array(),
}).describe('A list service points response body')

export type ListServicePointsResponseBody = typeof ListServicePointsResponseBodySchema.infer

export const ListShipmentRatesResponseBodySchema = RatesInformationSchema.describe(
  'A list shipment rates response body',
)

export type ListShipmentRatesResponseBody = typeof ListShipmentRatesResponseBodySchema.infer

export const ListShipmentsResponseBodySchema = type({
  links: PaginationLinkSchema,
  page: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  pages: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  shipments: type(ShipmentSchema.describe('A shipment object'))
    .array()
    .describe('The list of shipments returned by the api call'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Total number of shipments returned by the api call'),
  '+': 'reject',
}).describe('A list shipment response body')

export type ListShipmentsResponseBody = typeof ListShipmentsResponseBodySchema.infer

export const ListTagsResponseBodySchema = type({
  'tags?': type(TagSchema).array().describe('The array of tags returned by the API call'),
  '+': 'reject',
}).describe('Response body from a successful GET /tags API call')

export type ListTagsResponseBody = typeof ListTagsResponseBodySchema.infer

export const ListWarehousesResponseBodySchema = type({
  warehouses: type(WarehouseSchema)
    .array()
    .describe('The array of warehouses returned by the API call'),
  '+': 'reject',
}).describe('A warehouse list response body')

export type ListWarehousesResponseBody = typeof ListWarehousesResponseBodySchema.infer

export const ListWebhooksResponseBodySchema = type(
  WebhookSchema.describe('The webhook list response body'),
)
  .array()
  .describe('A webhook list response body')

export type ListWebhooksResponseBody = typeof ListWebhooksResponseBodySchema.infer

export const NormalizedEntitySchema = type({ '+': 'delete' }).describe(
  'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
)

export type NormalizedEntity = typeof NormalizedEntitySchema.infer

export const ParseAddressRequestBodySchema = type({
  'address?': PartialAddressSchema.describe(
    "You can optionally provide any already-known address values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  ),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unstructured text that contains address-related entities'),
  '+': 'reject',
}).describe(
  "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
)

export type ParseAddressRequestBody = typeof ParseAddressRequestBodySchema.infer

export const RecognizedEntitySchema = type({
  end_index: type('number.integer >= 0').describe(
    'The index of the last character of this entity within the original text',
  ),
  'result?': NormalizedEntitySchema,
  score: type('number >= 0 & number <= 1').describe(
    'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
  ),
  start_index: type('number.integer >= 0').describe(
    'The index of the first character of this entity within the original text',
  ),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The substring from the original text that was recognized as this entity'),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The Entity type (e.g. "weight", "person", "address_line1", etc.)'),
  '+': 'reject',
}).describe(
  'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
)

export type RecognizedEntity = typeof RecognizedEntitySchema.infer

export const ParseAddressResponseBodySchema = type({
  address: PartialAddressSchema.describe(
    'The parsed address.  This address may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The address-recognition API does not currently perform any validation of the parsed address, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the address is correct.\n',
  ),
  entities: type(type(RecognizedEntitySchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
    ),
  score: type('number >= 0 & number <= 1').describe(
    'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
  ),
  '+': 'reject',
}).describe(
  'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
)

export type ParseAddressResponseBody = typeof ParseAddressResponseBodySchema.infer

export const ParseShipmentRequestBodySchema = type({
  'shipment?': PartialShipmentSchema.describe(
    'You can optionally provide a `shipment` object containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  ),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unstructured text that contains shipping-related entities'),
  '+': 'reject',
}).describe(
  'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
)

export type ParseShipmentRequestBody = typeof ParseShipmentRequestBodySchema.infer

export const ParseShipmentResponseBodySchema = type({
  entities: type(type(RecognizedEntitySchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
    ),
  score: type('number >= 0 & number <= 1').describe(
    'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
  ),
  shipment: PartialShipmentSchema.describe(
    'The parsed shipment.  This shipment may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The shipment-recognition API does not currently perform any validation of the parsed addresses, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the addresses are correct.\n',
  ),
  '+': 'reject',
}).describe(
  'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
)

export type ParseShipmentResponseBody = typeof ParseShipmentResponseBodySchema.infer

export const ProcessBatchRequestBodySchema = type({
  'display_scheme?': DisplaySchemeSchema.describe(
    'The display format that the label should be shown in.',
  ),
  'label_format?': LabelFormatSchema,
  'label_layout?': LabelLayoutSchema,
  'ship_date?': DateTimeSchema.describe('The Ship date the batch is being processed for'),
  '+': 'reject',
}).describe('A process batch request body')

export type ProcessBatchRequestBody = typeof ProcessBatchRequestBodySchema.infer

export const RedirectSchema = type("'shipengine-dashboard'").describe(
  'The resource to return a redirect URL to.',
)

export type Redirect = typeof RedirectSchema.infer

export const RemoveFromBatchRequestBodySchema = ModifyBatchSchema.describe(
  'A modify batch request body',
)

export type RemoveFromBatchRequestBody = typeof RemoveFromBatchRequestBodySchema.infer

export const SchedulePickupRequestBodySchema = PickupSchema.describe(
  'A schedule pickup request body',
)

export type SchedulePickupRequestBody = typeof SchedulePickupRequestBodySchema.infer

export const SchedulePickupResponseBodySchema = type(PickupSchema).and(ErrorResponseBodySchema)

export type SchedulePickupResponseBody = typeof SchedulePickupResponseBodySchema.infer

export const ShipmentsSortBySchema = type("'modified_at' | 'created_at'").describe(
  'The possible shipments sort by values',
)

export type ShipmentsSortBy = typeof ShipmentsSortBySchema.infer

export const SortDirSchema = type("'asc' | 'desc'").describe(
  'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
)

export type SortDir = typeof SortDirSchema.infer

export const TagNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  )

export type TagName = typeof TagNameSchema.infer

export const TagShipmentResponseBodySchema = type({
  shipment_id: SeIdSchema.describe('A string that uniquely identifies the shipment'),
  tag: TagSchema.describe('The tag that is now associated with this shipment'),
  '+': 'reject',
}).describe('A shipment add tag response body')

export type TagShipmentResponseBody = typeof TagShipmentResponseBodySchema.infer

export const TokensGetEphemeralTokenResponseBodyYamlSchema = type({
  'redirect_url?': type('string').describe('The redirect url formatted with the requested token.'),
  'token?': type('string').describe('The requested token that expires in 10 seconds.'),
})

export type TokensGetEphemeralTokenResponseBodyYaml =
  typeof TokensGetEphemeralTokenResponseBodyYamlSchema.infer

export const UpdateAmazonBuyShippingRequestBodySchema = type({
  'email?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Email'),
  '+': 'reject',
}).describe('An amazon buy shipping account settings request body')

export type UpdateAmazonBuyShippingRequestBody =
  typeof UpdateAmazonBuyShippingRequestBodySchema.infer

export const UpdateDhlExpressSettingsRequestBodySchema = DhlExpressAccountSettingsSchema.describe(
  'An update dhl express settings request body',
)

export type UpdateDhlExpressSettingsRequestBody =
  typeof UpdateDhlExpressSettingsRequestBodySchema.infer

export const UpdateFedexSettingsRequestBodySchema = FedexAccountSettingsSchema.describe(
  'An update Fedex settings request body',
)

export type UpdateFedexSettingsRequestBody = typeof UpdateFedexSettingsRequestBodySchema.infer

export const UpdateNewgisticsSettingsRequestBodySchema = type({
  'include_barcode_with_order_number?': 'boolean',
  'receive_email_on_manifest_processing?': 'boolean',
  '+': 'reject',
}).describe('A newgistics account settings request body')

export type UpdateNewgisticsSettingsRequestBody =
  typeof UpdateNewgisticsSettingsRequestBodySchema.infer

export const UpdateUpsSettingsRequestBodySchema = UpsAccountSettingsSchema.describe(
  'An update UPS settings request body',
)

export type UpdateUpsSettingsRequestBody = typeof UpdateUpsSettingsRequestBodySchema.infer

export const UpdateCarrierSettingsRequestBodySchema = type(
  type(
    type(
      type(UpdateDhlExpressSettingsRequestBodySchema).or(UpdateFedexSettingsRequestBodySchema),
    ).or(UpdateNewgisticsSettingsRequestBodySchema),
  ).or(UpdateUpsSettingsRequestBodySchema),
).or(UpdateAmazonBuyShippingRequestBodySchema)

export type UpdateCarrierSettingsRequestBody = typeof UpdateCarrierSettingsRequestBodySchema.infer

export const UpdatePackageTypeRequestBodySchema = PackageTypeSchema.describe(
  'An update package type request body',
)

export type UpdatePackageTypeRequestBody = typeof UpdatePackageTypeRequestBodySchema.infer

export const UpdateShipmentFieldsSchema = type({ 'validate_address?': ValidateAddressSchema })

export type UpdateShipmentFields = typeof UpdateShipmentFieldsSchema.infer

export const UpdateShipmentRequestBodySchema = type(PartialShipmentSchema)
  .and(UpdateShipmentFieldsSchema)
  .describe('An update shipment request body')

export type UpdateShipmentRequestBody = typeof UpdateShipmentRequestBodySchema.infer

export const UpdateShipmentResponseBodySchema = CreateAndValidateShipmentSchema.describe(
  'An update shipment response body',
)

export type UpdateShipmentResponseBody = typeof UpdateShipmentResponseBodySchema.infer

export const UpdateWarehouseRequestBodySchema = WarehouseSchema.describe(
  'An update warehouse request body',
)

export type UpdateWarehouseRequestBody = typeof UpdateWarehouseRequestBodySchema.infer

export const UpdateWarehouseSettingsRequestBodySchema = type({
  'is_default?': type('boolean | null').describe('The default property on the warehouse.'),
  '+': 'reject',
}).describe('An update warehouse settings request body')

export type UpdateWarehouseSettingsRequestBody =
  typeof UpdateWarehouseSettingsRequestBodySchema.infer

export const UpdateWebhookRequestBodySchema = type({
  'url?': UrlSchema.describe('The url that the wehbook sends the request'),
  '+': 'reject',
}).describe('An update webhook request body')

export type UpdateWebhookRequestBody = typeof UpdateWebhookRequestBodySchema.infer

export const ValidateAddressRequestBodySchema = type(
  AddressToValidateSchema.describe('An array of addresses to validate.'),
)
  .array()
  .describe('An address validation request body')

export type ValidateAddressRequestBody = typeof ValidateAddressRequestBodySchema.infer

export const ValidateAddressResponseBodySchema = type(
  AddressValidationResultSchema.describe('The address validation response body'),
)
  .array()
  .describe('An address validation response body')

export type ValidateAddressResponseBody = typeof ValidateAddressResponseBodySchema.infer

export const VoidLabelResponseBodySchema = type({
  approved: type('boolean').describe(
    'Indicates whether the attempt to void the label was successful',
  ),
  message: type('string').narrow(
    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
  ),
  '+': 'reject',
}).describe('A void label response body')

export type VoidLabelResponseBody = typeof VoidLabelResponseBodySchema.infer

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
  json: { '~standard': ParseAddressRequestBodySchema['~standard'] },
  response: { '~standard': ParseAddressResponseBodySchema['~standard'] },
})

export const postV1AddressesValidateHandler = defineHandler({
  json: { '~standard': ValidateAddressRequestBodySchema['~standard'] },
  response: { '~standard': ValidateAddressResponseBodySchema['~standard'] },
})

export const getV1BatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': BatchStatusSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'sort_dir?': SortDirSchema,
      'batch_number?': 'string',
      'sort_by?': BatchesSortBySchema,
    })['~standard'],
  },
  response: { '~standard': ListBatchesResponseBodySchema['~standard'] },
})

export const postV1BatchesHandler = defineHandler({
  json: { '~standard': CreateBatchRequestBodySchema['~standard'] },
  response: { '~standard': CreateBatchResponseBodySchema['~standard'] },
})

export const getV1BatchesExternalBatchIdExternalBatchIdHandler = defineHandler({
  param: { '~standard': type({ external_batch_id: 'string' })['~standard'] },
  response: { '~standard': GetBatchByExternalIdResponseBodySchema['~standard'] },
})

export const getV1BatchesBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetBatchByIdResponseBodySchema['~standard'] },
})

export const putV1BatchesBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const deleteV1BatchesBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const postV1BatchesBatchIdAddHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  json: { '~standard': AddToBatchRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1BatchesBatchIdErrorsHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'pagesize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': ListBatchErrorsResponseBodySchema['~standard'] },
})

export const postV1BatchesBatchIdProcessLabelsHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  json: { '~standard': ProcessBatchRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const postV1BatchesBatchIdRemoveHandler = defineHandler({
  param: { '~standard': type({ batch_id: SeIdSchema })['~standard'] },
  json: { '~standard': RemoveFromBatchRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1CarriersHandler = defineHandler({
  response: { '~standard': GetCarriersResponseBodySchema['~standard'] },
})

export const getV1CarriersCarrierIdHandler = defineHandler({
  param: { '~standard': type({ carrier_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetCarrierByIdResponseBodySchema['~standard'] },
})

export const putV1CarriersCarrierIdAddFundsHandler = defineHandler({
  param: { '~standard': type({ carrier_id: SeIdSchema })['~standard'] },
  json: { '~standard': AddFundsToCarrierRequestBodySchema['~standard'] },
  response: { '~standard': AddFundsToCarrierResponseBodySchema['~standard'] },
})

export const getV1CarriersCarrierIdOptionsHandler = defineHandler({
  param: { '~standard': type({ carrier_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetCarrierOptionsResponseBodySchema['~standard'] },
})

export const getV1CarriersCarrierIdPackagesHandler = defineHandler({
  param: { '~standard': type({ carrier_id: SeIdSchema })['~standard'] },
  response: { '~standard': ListCarrierPackageTypesResponseBodySchema['~standard'] },
})

export const getV1CarriersCarrierIdServicesHandler = defineHandler({
  param: { '~standard': type({ carrier_id: SeIdSchema })['~standard'] },
  response: { '~standard': ListCarrierServicesResponseBodySchema['~standard'] },
})

export const postV1ConnectionsCarriersCarrierNameHandler = defineHandler({
  param: { '~standard': type({ carrier_name: CarrierNameSchema })['~standard'] },
  json: { '~standard': ConnectCarrierRequestBodySchema['~standard'] },
  response: { '~standard': ConnectCarrierResponseBodySchema['~standard'] },
})

export const deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler = defineHandler({
  param: {
    '~standard': type({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema })['~standard'],
  },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': GetCarrierSettingsResponseBodySchema['~standard'] },
})

export const putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateCarrierSettingsRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const postV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  json: { '~standard': ConnectInsurerRequestBodySchema['~standard'] },
  response: { '~standard': ConnectInsurerResponseBodySchema['~standard'] },
})

export const deleteV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  response: { '~standard': DisconnectInsurerResponseBodySchema['~standard'] },
})

export const getV1DownloadsDirSubdirFilenameHandler = defineHandler({
  param: {
    '~standard': type({ subdir: 'string', filename: 'string', dir: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'download?': 'string',
      'rotation?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getV1EnvironmentWebhooksHandler = defineHandler({
  response: { '~standard': ListWebhooksResponseBodySchema['~standard'] },
})

export const postV1EnvironmentWebhooksHandler = defineHandler({
  json: { '~standard': CreateWebhookRequestBodySchema['~standard'] },
  response: { '~standard': CreateWebhookResponseBodySchema['~standard'] },
})

export const getV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetWebhookByIdResponseBodySchema['~standard'] },
})

export const putV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: SeIdSchema })['~standard'] },
  json: { '~standard': UpdateWebhookRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const deleteV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const patchV1InsuranceShipsuranceAddFundsHandler = defineHandler({
  json: { '~standard': AddFundsToInsuranceRequestBodySchema['~standard'] },
  response: { '~standard': AddFundsToInsuranceResponseBodySchema['~standard'] },
})

export const getV1InsuranceShipsuranceBalanceHandler = defineHandler({
  response: { '~standard': GetInsuranceBalanceResponseBodySchema['~standard'] },
})

export const getV1LabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'label_status?': LabelStatusSchema,
      'service_code?': ServiceCodeSchema,
      'carrier_id?': SeIdSchema,
      'tracking_number?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'batch_id?': SeIdSchema,
      'rate_id?': SeIdSchema,
      'shipment_id?': SeIdSchema,
      'warehouse_id?': SeIdSchema,
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'sort_dir?': SortDirSchema,
      'sort_by?': "'modified_at' | 'created_at'",
    })['~standard'],
  },
  response: { '~standard': ListLabelsResponseBodySchema['~standard'] },
})

export const postV1LabelsHandler = defineHandler({
  json: { '~standard': CreateLabelRequestBodySchema['~standard'] },
  response: { '~standard': CreateLabelResponseBodySchema['~standard'] },
})

export const getV1LabelsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: { '~standard': type({ external_shipment_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'label_download_type?': LabelDownloadTypeSchema })['~standard'] },
  response: { '~standard': GetLabelByExternalShipmentIdResponseBodySchema['~standard'] },
})

export const postV1LabelsRatesRateIdHandler = defineHandler({
  param: { '~standard': type({ rate_id: SeIdSchema })['~standard'] },
  json: { '~standard': CreateLabelFromRateRequestBodySchema['~standard'] },
  response: { '~standard': CreateLabelFromRateResponseBodySchema['~standard'] },
})

export const postV1LabelsShipmentShipmentIdHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema })['~standard'] },
  json: { '~standard': CreateLabelFromShipmentRequestBodySchema['~standard'] },
  response: { '~standard': CreateLabelFromShipmentResponseBodySchema['~standard'] },
})

export const getV1LabelsLabelIdHandler = defineHandler({
  param: { '~standard': type({ label_id: SeIdSchema })['~standard'] },
  query: { '~standard': type({ 'label_download_type?': LabelDownloadTypeSchema })['~standard'] },
  response: { '~standard': GetLabelByIdResponseBodySchema['~standard'] },
})

export const postV1LabelsLabelIdReturnHandler = defineHandler({
  param: { '~standard': type({ label_id: SeIdSchema })['~standard'] },
  json: { '~standard': CreateReturnLabelRequestBodySchema['~standard'] },
  response: { '~standard': CreateReturnLabelResponseBodySchema['~standard'] },
})

export const getV1LabelsLabelIdTrackHandler = defineHandler({
  param: { '~standard': type({ label_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetTrackingLogFromLabelResponseBodySchema['~standard'] },
})

export const putV1LabelsLabelIdVoidHandler = defineHandler({
  param: { '~standard': type({ label_id: SeIdSchema })['~standard'] },
  response: { '~standard': VoidLabelResponseBodySchema['~standard'] },
})

export const getV1ManifestsHandler = defineHandler({
  query: {
    '~standard': type({
      'warehouse_id?': SeIdSchema,
      'ship_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ship_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'carrier_id?': SeIdSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'label_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .and(/^se(-[a-z0-9]+)+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
              .describe(
                'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
              ),
          ).array(),
        )
        .describe('Array of label ids'),
    })['~standard'],
  },
  response: { '~standard': ListManifestsResponseBodySchema['~standard'] },
})

export const postV1ManifestsHandler = defineHandler({
  json: { '~standard': CreateManifestRequestBodySchema['~standard'] },
  response: { '~standard': CreateManifestResponseBodySchema['~standard'] },
})

export const getV1ManifestsRequestsManifestRequestIdHandler = defineHandler({
  param: { '~standard': type({ manifest_request_id: SeIdSchema })['~standard'] },
  response: { '~standard': CreateManifestResponseBodySchema['~standard'] },
})

export const getV1ManifestsManifestIdHandler = defineHandler({
  param: { '~standard': type({ manifest_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetManifestByIdResponseBodySchema['~standard'] },
})

export const getV1PackagesHandler = defineHandler({
  response: { '~standard': ListPackageTypesResponseBodySchema['~standard'] },
})

export const postV1PackagesHandler = defineHandler({
  json: { '~standard': CreatePackageTypeRequestBodySchema['~standard'] },
  response: { '~standard': CreatePackageTypeResponseBodySchema['~standard'] },
})

export const getV1PackagesPackageIdHandler = defineHandler({
  param: { '~standard': type({ package_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetPackageTypeByIdResponseBodySchema['~standard'] },
})

export const putV1PackagesPackageIdHandler = defineHandler({
  param: { '~standard': type({ package_id: SeIdSchema })['~standard'] },
  json: { '~standard': UpdatePackageTypeRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const deleteV1PackagesPackageIdHandler = defineHandler({
  param: { '~standard': type({ package_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1PickupsHandler = defineHandler({
  query: {
    '~standard': type({
      'carrier_id?': SeIdSchema,
      'warehouse_id?': SeIdSchema,
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': GetPickupsResponseBodySchema['~standard'] },
})

export const postV1PickupsHandler = defineHandler({
  json: { '~standard': SchedulePickupRequestBodySchema['~standard'] },
  response: { '~standard': SchedulePickupResponseBodySchema['~standard'] },
})

export const getV1PickupsPickupIdHandler = defineHandler({
  param: { '~standard': type({ pickup_id: PickupResourceIdSchema })['~standard'] },
  response: { '~standard': GetPickupByIdResponseBodySchema['~standard'] },
})

export const deleteV1PickupsPickupIdHandler = defineHandler({
  param: { '~standard': type({ pickup_id: PickupResourceIdSchema })['~standard'] },
  response: { '~standard': DeletePickupByIdResponseBodySchema['~standard'] },
})

export const postV1RatesHandler = defineHandler({
  json: { '~standard': CalculateRatesRequestBodySchema['~standard'] },
  response: { '~standard': CalculateRatesResponseBodySchema['~standard'] },
})

export const postV1RatesBulkHandler = defineHandler({
  json: { '~standard': CompareBulkRatesRequestBodySchema['~standard'] },
  response: { '~standard': CompareBulkRatesResponseBodySchema['~standard'] },
})

export const postV1RatesEstimateHandler = defineHandler({
  json: { '~standard': EstimateRatesRequestBodySchema['~standard'] },
  response: { '~standard': EstimateRatesResponseBodySchema['~standard'] },
})

export const getV1RatesRateIdHandler = defineHandler({
  param: { '~standard': type({ rate_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetRateByIdResponseBodySchema['~standard'] },
})

export const postV1ServicePointsListHandler = defineHandler({
  json: { '~standard': GetServicePointsRequestSchema['~standard'] },
  response: { '~standard': ListServicePointsResponseBodySchema['~standard'] },
})

export const getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler = defineHandler({
  param: {
    '~standard': type({
      carrier_code: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      country_code: type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      service_point_id: 'string',
    })['~standard'],
  },
  response: { '~standard': GetServicePointByIdResponseBodySchema['~standard'] },
})

export const getV1ShipmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'shipment_status?': ShipmentStatusSchema,
      'batch_id?': SeIdSchema,
      'tag?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_at_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'sales_order_id?': 'string',
      'sort_dir?': SortDirSchema,
      'sort_by?': ShipmentsSortBySchema,
    })['~standard'],
  },
  response: { '~standard': ListShipmentsResponseBodySchema['~standard'] },
})

export const postV1ShipmentsHandler = defineHandler({
  json: { '~standard': CreateShipmentsRequestBodySchema['~standard'] },
  response: { '~standard': CreateShipmentsResponseBodySchema['~standard'] },
})

export const getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: { '~standard': type({ external_shipment_id: 'string' })['~standard'] },
  response: { '~standard': GetShipmentByExternalIdResponseBodySchema['~standard'] },
})

export const putV1ShipmentsRecognizeHandler = defineHandler({
  json: { '~standard': ParseShipmentRequestBodySchema['~standard'] },
  response: { '~standard': ParseShipmentResponseBodySchema['~standard'] },
})

export const getV1ShipmentsShipmentIdHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetShipmentByIdResponseBodySchema['~standard'] },
})

export const putV1ShipmentsShipmentIdHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema })['~standard'] },
  json: { '~standard': UpdateShipmentRequestBodySchema['~standard'] },
  response: { '~standard': UpdateShipmentResponseBodySchema['~standard'] },
})

export const putV1ShipmentsShipmentIdCancelHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1ShipmentsShipmentIdRatesHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'created_at_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListShipmentRatesResponseBodySchema['~standard'] },
})

export const postV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema, tag_name: TagNameSchema })['~standard'] },
  response: { '~standard': TagShipmentResponseBodySchema['~standard'] },
})

export const deleteV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: { '~standard': type({ shipment_id: SeIdSchema, tag_name: TagNameSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1TagsHandler = defineHandler({
  response: { '~standard': ListTagsResponseBodySchema['~standard'] },
})

export const postV1TagsTagNameHandler = defineHandler({
  param: { '~standard': type({ tag_name: TagNameSchema })['~standard'] },
  response: { '~standard': CreateTagResponseBodySchema['~standard'] },
})

export const deleteV1TagsTagNameHandler = defineHandler({
  param: { '~standard': type({ tag_name: TagNameSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const putV1TagsTagNameNewTagNameHandler = defineHandler({
  param: {
    '~standard': type({ tag_name: TagNameSchema, new_tag_name: TagNameSchema })['~standard'],
  },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const postV1TokensEphemeralHandler = defineHandler({
  query: { '~standard': type({ 'redirect?': RedirectSchema })['~standard'] },
  response: { '~standard': TokensGetEphemeralTokenResponseBodyYamlSchema['~standard'] },
})

export const getV1TrackingHandler = defineHandler({
  query: {
    '~standard': type({
      'carrier_code?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'tracking_number?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTrackingLogResponseBodySchema['~standard'] },
})

export const postV1TrackingStartHandler = defineHandler({
  query: {
    '~standard': type({
      'carrier_code?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'tracking_number?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const postV1TrackingStopHandler = defineHandler({
  query: {
    '~standard': type({
      'carrier_code?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'tracking_number?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const getV1WarehousesHandler = defineHandler({
  response: { '~standard': ListWarehousesResponseBodySchema['~standard'] },
})

export const postV1WarehousesHandler = defineHandler({
  json: { '~standard': CreateWarehouseRequestBodySchema['~standard'] },
  response: { '~standard': CreateWarehouseResponseBodySchema['~standard'] },
})

export const getV1WarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ warehouse_id: SeIdSchema })['~standard'] },
  response: { '~standard': GetWarehouseByIdResponseBodySchema['~standard'] },
})

export const putV1WarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ warehouse_id: SeIdSchema })['~standard'] },
  json: { '~standard': UpdateWarehouseRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const deleteV1WarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ warehouse_id: SeIdSchema })['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})

export const putV1WarehousesWarehouseIdSettingsHandler = defineHandler({
  param: { '~standard': type({ warehouse_id: SeIdSchema })['~standard'] },
  json: { '~standard': UpdateWarehouseSettingsRequestBodySchema['~standard'] },
  response: { '~standard': EmptyResponseBodySchema['~standard'] },
})
