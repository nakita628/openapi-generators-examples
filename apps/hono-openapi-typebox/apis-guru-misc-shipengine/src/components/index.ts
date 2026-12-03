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

export const CurrencySchema = Type.String({
  ref: 'currency',
  description:
    'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
})

export type Currency = Static<typeof CurrencySchema>

export const MonetaryValueSchema = Type.Object(
  {
    amount: Type.Number({
      minimum: 0,
      description: 'The monetary amount, in the specified currency.',
    }),
    currency: CurrencySchema,
  },
  {
    ref: 'monetary_value',
    additionalProperties: false,
    description:
      'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
  },
)

export type MonetaryValue = Static<typeof MonetaryValueSchema>

export const AddFundsToCarrierRequestBodySchema = MonetaryValueSchema

export type AddFundsToCarrierRequestBody = Static<typeof AddFundsToCarrierRequestBodySchema>

export const AddFundsToCarrierResponseBodySchema = Type.Object(
  { balance: MonetaryValueSchema },
  {
    ref: 'add_funds_to_carrier_response_body',
    additionalProperties: false,
    description: 'The current balance of the requested carrier account',
  },
)

export type AddFundsToCarrierResponseBody = Static<typeof AddFundsToCarrierResponseBodySchema>

export const AddFundsToInsuranceRequestBodySchema = MonetaryValueSchema

export type AddFundsToInsuranceRequestBody = Static<typeof AddFundsToInsuranceRequestBodySchema>

export const AddFundsToInsuranceResponseBodySchema = MonetaryValueSchema

export type AddFundsToInsuranceResponseBody = Static<typeof AddFundsToInsuranceResponseBodySchema>

export const SeIdSchema = Type.String({
  ref: 'se_id',
  pattern: '^se(-[a-z0-9]+)+$',
  minLength: 1,
  maxLength: 25,
  description:
    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
  examples: ['se-28529731'],
})

export type SeId = Static<typeof SeIdSchema>

export const ModifyBatchSchema = Type.Object(
  {
    rate_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'Array of Rate IDs to be modifed on the batch' }),
    ),
    shipment_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'The Shipment Ids to be modified on the batch' }),
    ),
  },
  { ref: 'modify_batch', additionalProperties: false, description: 'A modify batch object' },
)

export type ModifyBatch = Static<typeof ModifyBatchSchema>

export const AddToBatchRequestBodySchema = ModifyBatchSchema

export type AddToBatchRequestBody = Static<typeof AddToBatchRequestBodySchema>

export const AddressResidentialIndicatorSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('yes'), Type.Literal('no')],
  {
    ref: 'address_residential_indicator',
    description: 'Indicates whether an address is residential.',
  },
)

export type AddressResidentialIndicator = Static<typeof AddressResidentialIndicatorSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  minLength: 2,
  maxLength: 2,
  description: 'A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
  examples: ['CA'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const PostalCodeSchema = Type.String({
  ref: 'postal_code',
  minLength: 1,
  description: 'postal code',
  examples: ['78756-3717'],
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const PartialAddressSchema = Type.Object(
  {
    address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
        examples: ['1999 Bishop Grandin Blvd.'],
      }),
    ),
    address_line2: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'The second line of the street address.  For some addresses, this line may not be needed.\n',
          examples: ['Unit 408'],
        }),
        Type.Null(),
      ]),
    ),
    address_line3: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'The third line of the street address.  For some addresses, this line may not be needed.\n',
          examples: ['Building #7'],
        }),
        Type.Null(),
      ]),
    ),
    address_residential_indicator: Type.Optional(
      Type.Intersect([AddressResidentialIndicatorSchema], {
        default: 'unknown',
        description: 'Indicates whether this is a residential address.',
        examples: ['no'],
      }),
    ),
    city_locality: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The name of the city or locality',
        examples: ['Winnipeg'],
      }),
    ),
    company_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'If this is a business address, then the company name should be specified here.\n',
          examples: ['The Home Depot'],
        }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(CountryCodeSchema),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Email for the address owner.\n',
          examples: ['example@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
        examples: ['John Doe'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
        examples: ['+1 204-253-9411 ext. 123'],
      }),
    ),
    postal_code: Type.Optional(PostalCodeSchema),
    state_province: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
        examples: ['Manitoba'],
      }),
    ),
  },
  {
    ref: 'partial_address',
    additionalProperties: false,
    description: 'A complete or partial mailing address.',
  },
)

export type PartialAddress = Static<typeof PartialAddressSchema>

export const AddressSchema = PartialAddressSchema

export type Address = Static<typeof AddressSchema>

export const AddressToValidateSchema = PartialAddressSchema

export type AddressToValidate = Static<typeof AddressToValidateSchema>

export const ValidateAddressSchema = Type.Union(
  [
    Type.Literal('no_validation'),
    Type.Literal('validate_only'),
    Type.Literal('validate_and_clean'),
  ],
  { ref: 'validate_address', description: 'The possible validate address values' },
)

export type ValidateAddress = Static<typeof ValidateAddressSchema>

export const ValidateShipmentFieldsSchema = Type.Object(
  {
    validate_address: Type.Optional(
      Type.Intersect([ValidateAddressSchema], { default: 'no_validation' }),
    ),
  },
  { ref: 'validate_shipment_fields' },
)

export type ValidateShipmentFields = Static<typeof ValidateShipmentFieldsSchema>

export const BillToPartySchema = Type.Union(
  [Type.Literal('recipient'), Type.Literal('third_party')],
  { ref: 'bill_to_party', description: 'The possible bill to party values' },
)

export type BillToParty = Static<typeof BillToPartySchema>

export const PaymentAmountSchema = Type.Object(
  { amount: Type.Optional(Type.Number({ minimum: 0 })), currency: Type.Optional(CurrencySchema) },
  { ref: 'payment_amount' },
)

export type PaymentAmount = Static<typeof PaymentAmountSchema>

export const CollectOnDeliveryPaymentTypeSchema = Type.Union(
  [
    Type.Literal('any'),
    Type.Literal('cash'),
    Type.Literal('cash_equivalent'),
    Type.Literal('none'),
  ],
  { ref: 'collect_on_delivery_payment_type', description: 'Types of payment that are supported' },
)

export type CollectOnDeliveryPaymentType = Static<typeof CollectOnDeliveryPaymentTypeSchema>

export const CollectOnDeliverySchema = Type.Object(
  {
    payment_amount: Type.Optional(PaymentAmountSchema),
    payment_type: Type.Optional(CollectOnDeliveryPaymentTypeSchema),
  },
  {
    ref: 'collect_on_delivery',
    description: 'Defer payment until package is delivered, instead of when it is ordered.',
  },
)

export type CollectOnDelivery = Static<typeof CollectOnDeliverySchema>

export const WeightUnitSchema = Type.Union(
  [Type.Literal('pound'), Type.Literal('ounce'), Type.Literal('gram'), Type.Literal('kilogram')],
  { ref: 'weight_unit', description: 'The possible weight unit values' },
)

export type WeightUnit = Static<typeof WeightUnitSchema>

export const WeightSchema = Type.Object(
  {
    unit: WeightUnitSchema,
    value: Type.Number({ exclusiveMinimum: 0, description: 'The weight, in the specified unit' }),
  },
  { ref: 'weight', additionalProperties: false, description: 'The weight of a package' },
)

export type Weight = Static<typeof WeightSchema>

export const OriginTypeSchema = Type.Union([Type.Literal('pickup'), Type.Literal('drop_off')], {
  ref: 'origin_type',
  description: 'Indicates if the package will be picked up or dropped off by the carrier',
})

export type OriginType = Static<typeof OriginTypeSchema>

export const AdvancedShipmentOptionsSchema = Type.Object(
  {
    bill_to_account: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    bill_to_country_code: Type.Optional(
      Type.Union([
        Type.Intersect([CountryCodeSchema], {
          default: null,
          description:
            'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the third-party that is responsible for shipping costs.\n',
        }),
        Type.Null(),
      ]),
    ),
    bill_to_party: Type.Optional(
      Type.Union([
        Type.Intersect([BillToPartySchema], {
          default: null,
          description:
            'Indicates whether to bill shipping costs to the recipient or to a third-party.  When billing to a third-party, the `bill_to_account`, `bill_to_country_code`, and `bill_to_postal_code` fields must also be set.\n',
        }),
        Type.Null(),
      ]),
    ),
    bill_to_postal_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The postal code of the third-party that is responsible for shipping costs.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    collect_on_delivery: Type.Optional(CollectOnDeliverySchema),
    contains_alcohol: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the shipment contains alcohol.',
        default: false,
      }),
    ),
    custom_field1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    custom_field2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    custom_field3: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    delivered_duty_paid: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
        default: false,
      }),
    ),
    dry_ice: Type.Optional(
      Type.Boolean({ description: 'Indicates if the shipment contain dry ice', default: false }),
    ),
    dry_ice_weight: Type.Optional(Type.Union([WeightSchema, Type.Null()])),
    fedex_freight: Type.Optional(
      Type.Object(
        {
          booking_confirmation: Type.Optional(Type.String()),
          shipper_load_and_count: Type.Optional(Type.String()),
        },
        { description: 'Provide details for the Fedex freight service' },
      ),
    ),
    freight_class: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
          examples: [77.5],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    non_machinable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
        default: false,
      }),
    ),
    origin_type: Type.Optional(
      Type.Union([Type.Intersect([OriginTypeSchema], { default: null }), Type.Null()]),
    ),
    saturday_delivery: Type.Optional(
      Type.Boolean({
        description: 'Enables Saturday delivery, if supported by the carrier.',
        default: false,
      }),
    ),
    shipper_release: Type.Optional(Type.Union([Type.Boolean({ default: null }), Type.Null()])),
    third_party_consignee: Type.Optional(
      Type.Boolean({
        description:
          'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
        default: false,
      }),
    ),
    use_ups_ground_freight_pricing: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'advanced_shipment_options',
    additionalProperties: false,
    description: 'Advanced shipment options',
  },
)

export type AdvancedShipmentOptions = Static<typeof AdvancedShipmentOptionsSchema>

export const DeliveryConfirmationSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('delivery'),
    Type.Literal('signature'),
    Type.Literal('adult_signature'),
    Type.Literal('direct_signature'),
    Type.Literal('delivery_mailed'),
    Type.Literal('verbal_confirmation'),
  ],
  { ref: 'delivery_confirmation', description: 'The possible delivery confirmation values' },
)

export type DeliveryConfirmation = Static<typeof DeliveryConfirmationSchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  format: 'date-time',
  pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[-+]\\d{2}:\\d{2})$',
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
  examples: ['2018-09-23T15:00:00.000Z'],
})

export type DateTime = Static<typeof DateTimeSchema>

export const PackageContentsSchema = Type.Union(
  [
    Type.Literal('merchandise'),
    Type.Literal('documents'),
    Type.Literal('gift'),
    Type.Literal('returned_goods'),
    Type.Literal('sample'),
  ],
  { ref: 'package_contents', description: 'The possible package contents values' },
)

export type PackageContents = Static<typeof PackageContentsSchema>

export const CustomsItemSchema = Type.Object(
  {
    country_of_origin: Type.Optional(
      Type.Union([
        Type.Intersect([CountryCodeSchema], {
          default: null,
          description:
            'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) where this item originated\n',
        }),
        Type.Null(),
      ]),
    ),
    customs_item_id: SeIdSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'A description of the item', default: null }),
        Type.Null(),
      ]),
    ),
    harmonized_tariff_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
          examples: [3926.1],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The quantity of this item in the shipment.',
        default: 0,
      }),
    ),
    sku: Type.Optional(
      Type.Union([
        Type.String({ description: 'The SKU (Stock Keeping Unit) of the customs item' }),
        Type.Null(),
      ]),
    ),
    sku_description: Type.Optional(
      Type.Union([
        Type.String({ description: "Description of the Custom Item's SKU" }),
        Type.Null(),
      ]),
    ),
    unit_of_measure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(MonetaryValueSchema),
    weight: Type.Optional(WeightSchema),
  },
  {
    ref: 'customs_item',
    additionalProperties: false,
    description: 'The customs declaration for a single item in the shipment.',
  },
)

export type CustomsItem = Static<typeof CustomsItemSchema>

export const NonDeliverySchema = Type.Union(
  [Type.Literal('return_to_sender'), Type.Literal('treat_as_abandoned')],
  { ref: 'non_delivery', description: 'The possible non delivery values' },
)

export type NonDelivery = Static<typeof NonDeliverySchema>

export const InternationalShipmentOptionsSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Intersect([PackageContentsSchema], {
        default: 'merchandise',
        description:
          'The type of contents in this shipment.  This may impact import duties or customs treatment.',
      }),
    ),
    customs_items: Type.Optional(
      Type.Array(CustomsItemSchema, {
        minItems: 0,
        description: 'Customs declarations for each item in the shipment.',
        default: [],
      }),
    ),
    non_delivery: Type.Optional(
      Type.Intersect([NonDeliverySchema], {
        default: 'return_to_sender',
        description: 'Indicates what to do if a package is unable to be delivered.',
      }),
    ),
  },
  {
    ref: 'international_shipment_options',
    additionalProperties: false,
    description: 'Options for international shipments, such as customs declarations.',
  },
)

export type InternationalShipmentOptions = Static<typeof InternationalShipmentOptionsSchema>

export const InsuranceProviderSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('shipsurance'),
    Type.Literal('carrier'),
    Type.Literal('third_party'),
  ],
  { ref: 'insurance_provider', description: 'The possible insurance provider values' },
)

export type InsuranceProvider = Static<typeof InsuranceProviderSchema>

export const OrderSourceNameSchema = Type.Union(
  [
    Type.Literal('amazon_ca'),
    Type.Literal('amazon_us'),
    Type.Literal('brightpearl'),
    Type.Literal('channel_advisor'),
    Type.Literal('cratejoy'),
    Type.Literal('ebay'),
    Type.Literal('etsy'),
    Type.Literal('jane'),
    Type.Literal('groupon_goods'),
    Type.Literal('magento'),
    Type.Literal('paypal'),
    Type.Literal('seller_active'),
    Type.Literal('shopify'),
    Type.Literal('stitch_labs'),
    Type.Literal('squarespace'),
    Type.Literal('three_dcart'),
    Type.Literal('tophatter'),
    Type.Literal('walmart'),
    Type.Literal('woo_commerce'),
    Type.Literal('volusion'),
  ],
  { ref: 'order_source_name', description: 'The order sources that are supported by ShipEngine' },
)

export type OrderSourceName = Static<typeof OrderSourceNameSchema>

export const ShipmentItemSchema = Type.Object(
  {
    asin: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 10,
          maxLength: 10,
          description: 'Amazon Standard Identification Number',
          examples: ['B00005N5PF'],
        }),
        Type.Null(),
      ]),
    ),
    external_order_id: Type.Optional(
      Type.Union([Type.String({ description: 'external order id' }), Type.Null()]),
    ),
    external_order_item_id: Type.Optional(
      Type.Union([Type.String({ description: 'external order item id' }), Type.Null()]),
    ),
    name: Type.Optional(Type.String({ minLength: 0, description: 'item name' })),
    order_source_code: Type.Optional(OrderSourceNameSchema),
    quantity: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The quantity of this item included in the shipment',
      }),
    ),
    sales_order_id: Type.Optional(
      Type.Union([Type.String({ description: 'sales order id' }), Type.Null()]),
    ),
    sales_order_item_id: Type.Optional(
      Type.Union([Type.String({ description: 'sales order item id' }), Type.Null()]),
    ),
    sku: Type.Optional(
      Type.Union([Type.String({ description: 'Item Stock Keeping Unit' }), Type.Null()]),
    ),
  },
  { ref: 'shipment_item', additionalProperties: false, description: 'A shipment item' },
)

export type ShipmentItem = Static<typeof ShipmentItemSchema>

export const DimensionUnitSchema = Type.Union([Type.Literal('inch'), Type.Literal('centimeter')], {
  ref: 'dimension_unit',
  description: 'The dimension units that are supported by ShipEngine.',
})

export type DimensionUnit = Static<typeof DimensionUnitSchema>

export const DimensionsSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The length of the package, in the specified unit',
        default: 0,
      }),
    ),
    length: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The length of the package, in the specified unit',
        default: 0,
      }),
    ),
    unit: Type.Optional(Type.Intersect([DimensionUnitSchema], { default: 'inch' })),
    width: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The width of the package, in the specified unit',
        default: 0,
      }),
    ),
  },
  { ref: 'dimensions', additionalProperties: false, description: 'The dimensions of a package' },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const UrlSchema = Type.String({
  ref: 'url',
  minLength: 1,
  description: 'A URL',
  examples: ['http://api.shipengine.com/v1/labels/se-28529731'],
})

export type Url = Static<typeof UrlSchema>

export const OptionalLinkSchema = Type.Object(
  {
    href: Type.Optional(UrlSchema),
    type: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The type of resource, or the type of relationship to the parent resource',
      }),
    ),
  },
  {
    ref: 'optional_link',
    additionalProperties: false,
    description:
      'A link to a related resource, or an empty object if there is no resource to link to',
  },
)

export type OptionalLink = Static<typeof OptionalLinkSchema>

export const LabelDownloadSchema = Type.Object(
  {
    href: Type.Optional(UrlSchema),
    pdf: Type.Optional(UrlSchema),
    png: Type.Optional(UrlSchema),
    zpl: Type.Optional(UrlSchema),
  },
  {
    ref: 'label_download',
    additionalProperties: false,
    description: 'Reference to the various downloadable file formats for the generated label\n',
  },
)

export type LabelDownload = Static<typeof LabelDownloadSchema>

export const LabelMessagesSchema = Type.Object(
  {
    reference1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    reference2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    reference3: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'label_messages',
    additionalProperties: false,
    description:
      'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
  },
)

export type LabelMessages = Static<typeof LabelMessagesSchema>

export const PackageCodeSchema = Type.String({
  ref: 'package_code',
  pattern: '^[a-z0-9]+(_[a-z0-9]+)*$',
  description:
    'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
  examples: ['small_flat_rate_box'],
})

export type PackageCode = Static<typeof PackageCodeSchema>

export const TrackingNumberSchema = Type.String({
  ref: 'tracking_number',
  minLength: 1,
  description: 'A tracking number for a package. The format depends on the carrier.',
  examples: ['1Z932R800392060079'],
})

export type TrackingNumber = Static<typeof TrackingNumberSchema>

export const PackageSchema = Type.Object(
  {
    content_description: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
          examples: ['Hand knitted wool socks'],
        }),
        Type.Null(),
      ]),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    external_package_id: Type.Optional(
      Type.String({ minLength: 1, description: 'An external package id.' }),
    ),
    form_download: Type.Optional(OptionalLinkSchema),
    insured_value: Type.Optional(
      Type.Intersect([MonetaryValueSchema], {
        default: [{ amount: 0, currency: 'usd' }],
        description:
          'The insured value of the package.  Requires the `insurance_provider` field of the shipment to be set.\n',
      }),
    ),
    label_download: Type.Optional(LabelDownloadSchema),
    label_messages: Type.Optional(LabelMessagesSchema),
    package_code: Type.Optional(PackageCodeSchema),
    package_id: Type.Optional(SeIdSchema),
    sequence: Type.Optional(Type.Integer({ description: 'Package sequence', readOnly: true })),
    tracking_number: Type.Optional(TrackingNumberSchema),
    weight: WeightSchema,
  },
  {
    ref: 'package',
    additionalProperties: false,
    description:
      'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
  },
)

export type Package = Static<typeof PackageSchema>

export const PartialShippingAddressSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description: 'Additional text about how to handle the shipment at this address.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'partial_shipping_address',
    additionalProperties: false,
    description: 'A complete or partial mailing address.',
  },
)

export type PartialShippingAddress = Static<typeof PartialShippingAddressSchema>

export const ShippingAddressSchema = Type.Intersect([AddressSchema, PartialShippingAddressSchema], {
  ref: 'shipping_address',
})

export type ShippingAddress = Static<typeof ShippingAddressSchema>

export const ServiceCodeSchema = Type.String({
  ref: 'service_code',
  pattern: '^[a-z0-9]+(_[a-z0-9-]+)* ?$',
  description:
    'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  examples: ['usps_first_class_mail'],
})

export type ServiceCode = Static<typeof ServiceCodeSchema>

export const DateSchema = Type.String({
  ref: 'date',
  format: 'date-time',
  pattern: '^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[-+]\\d{2}:\\d{2}))?$',
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
  examples: ['2018-09-23T00:00:00.000Z'],
})

export type Date = Static<typeof DateSchema>

export const ShipmentStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('label_purchased'),
    Type.Literal('cancelled'),
  ],
  { ref: 'shipment_status', description: 'The possible shipment status values' },
)

export type ShipmentStatus = Static<typeof ShipmentStatusSchema>

export const TagSchema = Type.Object(
  { name: Type.String({ minLength: 1, description: 'The tag name.', examples: ['Fragile'] }) },
  {
    ref: 'tag',
    additionalProperties: false,
    description:
      'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  },
)

export type Tag = Static<typeof TagSchema>

export const IdentifierTypeSchema = Type.Union(
  [
    Type.Literal('vat'),
    Type.Literal('eori'),
    Type.Literal('ssn'),
    Type.Literal('ein'),
    Type.Literal('tin'),
    Type.Literal('ioss'),
    Type.Literal('pan'),
    Type.Literal('voec'),
  ],
  {
    ref: 'identifier_type',
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
  },
)

export type IdentifierType = Static<typeof IdentifierTypeSchema>

export const TaxableEntityTypeSchema = Type.Union(
  [Type.Literal('shipper'), Type.Literal('recipient')],
  {
    ref: 'taxable_entity_type',
    description:
      'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
  },
)

export type TaxableEntityType = Static<typeof TaxableEntityTypeSchema>

export const TaxIdentifierSchema = Type.Object(
  {
    identifier_type: IdentifierTypeSchema,
    issuing_authority: Type.String({
      description:
        'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
    }),
    taxable_entity_type: TaxableEntityTypeSchema,
    value: Type.String({ description: 'The value of the identifier' }),
  },
  { ref: 'tax_identifier', additionalProperties: false, description: 'A tax identifier object' },
)

export type TaxIdentifier = Static<typeof TaxIdentifierSchema>

export const PartialShipmentSchema = Type.Object(
  {
    advanced_options: Type.Optional(AdvancedShipmentOptionsSchema),
    carrier_id: Type.Optional(SeIdSchema),
    confirmation: Type.Optional(
      Type.Intersect([DeliveryConfirmationSchema], {
        default: 'none',
        description: 'The type of delivery confirmation that is required for this shipment.',
      }),
    ),
    created_at: Type.Optional(DateTimeSchema),
    customs: Type.Optional(
      Type.Union([
        Type.Intersect([InternationalShipmentOptionsSchema], {
          default: null,
          description:
            'Customs information.  This is usually only needed for international shipments.\n',
        }),
        Type.Null(),
      ]),
    ),
    external_order_id: Type.Optional(
      Type.Union([Type.String({ description: 'ID that the Order Source assigned' }), Type.Null()]),
    ),
    external_shipment_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
        }),
        Type.Null(),
      ]),
    ),
    insurance_provider: Type.Optional(
      Type.Intersect([InsuranceProviderSchema], {
        default: 'none',
        description: 'The insurance provider to use for any insured packages in the shipment.\n',
      }),
    ),
    items: Type.Optional(
      Type.Array(ShipmentItemSchema, {
        description:
          'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
        default: [],
      }),
    ),
    modified_at: Type.Optional(DateTimeSchema),
    order_source_code: Type.Optional(OrderSourceNameSchema),
    origin_type: Type.Optional(Type.Union([OriginTypeSchema, Type.Null()])),
    packages: Type.Optional(
      Type.Array(PackageSchema, {
        minItems: 1,
        description:
          "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
      }),
    ),
    return_to: Type.Optional(ShippingAddressSchema),
    service_code: Type.Optional(ServiceCodeSchema),
    ship_date: Type.Optional(DateSchema),
    ship_from: Type.Optional(ShippingAddressSchema),
    ship_to: Type.Optional(ShippingAddressSchema),
    shipment_id: Type.Optional(SeIdSchema),
    shipment_number: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
        }),
        Type.Null(),
      ]),
    ),
    shipment_status: Type.Optional(
      Type.Intersect([ShipmentStatusSchema], {
        default: 'pending',
        description: 'The current status of the shipment',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagSchema, {
        minItems: 0,
        description:
          'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
        readOnly: true,
        default: [],
      }),
    ),
    tax_identifiers: Type.Optional(Type.Union([Type.Array(TaxIdentifierSchema), Type.Null()])),
    total_weight: Type.Optional(WeightSchema),
    warehouse_id: Type.Optional(
      Type.Union([
        Type.Intersect([SeIdSchema], {
          default: null,
          description:
            'The [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/) that the shipment is being shipped from.  Either `warehouse_id` or `ship_from` must be specified.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'partial_shipment',
    additionalProperties: false,
    description:
      'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
  },
)

export type PartialShipment = Static<typeof PartialShipmentSchema>

export const AddressValidatingShipmentSchema = Type.Intersect(
  [ValidateShipmentFieldsSchema, PartialShipmentSchema],
  { ref: 'address_validating_shipment', description: 'An address validating shipment' },
)

export type AddressValidatingShipment = Static<typeof AddressValidatingShipmentSchema>

export const AddressValidationCodeSchema = Type.Union(
  [
    Type.Literal('a1000'),
    Type.Literal('a1001'),
    Type.Literal('a1002'),
    Type.Literal('a1003'),
    Type.Literal('a1004'),
    Type.Literal('a1005'),
    Type.Literal('a1006'),
    Type.Literal('a1007'),
    Type.Literal('a1008'),
    Type.Literal('r1000'),
    Type.Literal('r1001'),
    Type.Literal('r1002'),
    Type.Literal('r1003'),
  ],
  {
    ref: 'address_validation_code',
    description: 'The error codes that can be returned by the address validation API',
  },
)

export type AddressValidationCode = Static<typeof AddressValidationCodeSchema>

export const AddressValidationDetailCodeSchema = Type.Union(
  [
    Type.Literal('unsupported_country'),
    Type.Literal('non_supported_country'),
    Type.Literal('minimum_postal_code_verification_failed'),
    Type.Literal('street_does_not_match_unique_street_name'),
    Type.Literal('multiple_directionals'),
    Type.Literal('multiple_matches'),
    Type.Literal('suite_not_valid'),
    Type.Literal('suite_missing'),
    Type.Literal('incompatible_paired_labels'),
    Type.Literal('invalid_house_number'),
    Type.Literal('missing_house_number'),
    Type.Literal('invalid_box_number'),
    Type.Literal('invalid_charge_event'),
    Type.Literal('missing_box_number'),
    Type.Literal('missing_cmra_or_private_mail_box_number'),
    Type.Literal('suite_has_no_secondaries'),
    Type.Literal('postal_code_changed_or_added'),
    Type.Literal('state_province_changed_or_added'),
    Type.Literal('city_locality_changed_or_added'),
    Type.Literal('urbanization_changed'),
    Type.Literal('street_name_spelling_changed_or_added'),
    Type.Literal('street_name_type_changed_or_added'),
    Type.Literal('street_direction_changed_or_added'),
    Type.Literal('suite_type_changed_or_added'),
    Type.Literal('suite_unit_number_changed_or_added'),
    Type.Literal('double_dependent_locality_changed_or_added'),
    Type.Literal('subadministrative_area_changed_or_added'),
    Type.Literal('subnational_area_changed_or_added'),
    Type.Literal('po_box_changed_or_added'),
    Type.Literal('premise_type_changed_or_added'),
    Type.Literal('house_number_changed'),
    Type.Literal('organization_changed_or_added'),
    Type.Literal('partially_verified_to_state_level'),
    Type.Literal('partially_verified_to_city_level'),
    Type.Literal('partially_verified_to_street_level'),
    Type.Literal('partially_verified_to_premise_level'),
    Type.Literal('verified_to_state_level'),
    Type.Literal('verified_to_city_level'),
    Type.Literal('verified_to_street_level'),
    Type.Literal('verified_to_premise_level'),
    Type.Literal('verified_to_suite_level'),
    Type.Literal('coded_to_street_lavel'),
    Type.Literal('coded_to_neighborhood_level'),
    Type.Literal('coded_to_community_level'),
    Type.Literal('coded_to_state_level'),
    Type.Literal('coded_to_rooftop_level'),
    Type.Literal('coded_to_rooftop_interpolation_level'),
    Type.Literal('name_max_length_exceeded'),
    Type.Literal('phone_max_length_exceeded'),
    Type.Literal('company_name_max_length_exceeded'),
    Type.Literal('line1_min_max_length'),
    Type.Literal('line2_max_length_exceeded'),
    Type.Literal('line3_max_length_exceeded'),
    Type.Literal('city_locality_max_length_exceeded'),
    Type.Literal('state_province_max_length_exceeded'),
    Type.Literal('invalid_postal_code'),
    Type.Literal('country_invalid_length'),
    Type.Literal('address_not_found'),
  ],
  {
    ref: 'address_validation_detail_code',
    description: 'The detailed error codes that can be returned by the address validation API',
  },
)

export type AddressValidationDetailCode = Static<typeof AddressValidationDetailCodeSchema>

export const AddressValidationMessageTypeSchema = Type.Union(
  [Type.Literal('error'), Type.Literal('warning'), Type.Literal('info')],
  {
    ref: 'address_validation_message_type',
    description:
      'The different types of messages that can be returned by the address validation API',
  },
)

export type AddressValidationMessageType = Static<typeof AddressValidationMessageTypeSchema>

export const ResponseMessageSchema = Type.Object(
  {
    code: AddressValidationCodeSchema,
    detail_code: Type.Union([AddressValidationDetailCodeSchema, Type.Null()]),
    message: Type.String({
      minLength: 1,
      description: 'Message explaining the address validation error',
      examples: ['Invalid Postal Code'],
      readOnly: true,
    }),
    type: AddressValidationMessageTypeSchema,
  },
  {
    ref: 'response_message',
    additionalProperties: false,
    description:
      'A response message that displays when additional info is needed for an address validation request.',
  },
)

export type ResponseMessage = Static<typeof ResponseMessageSchema>

export const AddressValidationStatusSchema = Type.Union(
  [
    Type.Literal('unverified'),
    Type.Literal('verified'),
    Type.Literal('warning'),
    Type.Literal('error'),
  ],
  {
    ref: 'address_validation_status',
    description: 'The possible address validation status values',
  },
)

export type AddressValidationStatus = Static<typeof AddressValidationStatusSchema>

export const AddressValidationResultSchema = Type.Object(
  {
    matched_address: Type.Union([AddressSchema, Type.Null()]),
    messages: Type.Optional(
      Type.Array(ResponseMessageSchema, {
        description:
          'The list of messages that were generated during the address validation request.',
        readOnly: true,
        default: [],
      }),
    ),
    original_address: AddressSchema,
    status: AddressValidationStatusSchema,
  },
  {
    ref: 'address_validation_result',
    additionalProperties: false,
    description: 'An address validation result',
  },
)

export type AddressValidationResult = Static<typeof AddressValidationResultSchema>

export const AlternativeIdentifierSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The type of alternative_identifier that corresponds to the value.\n',
        examples: ['last_mile_tracking_number'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The value of the alternative_identifier.\n',
        examples: ['12345678912345678912'],
      }),
    ),
  },
  {
    ref: 'alternative_identifier',
    additionalProperties: false,
    description:
      'Additional information some carriers may provide by which to identify a given label in their system. \n',
  },
)

export type AlternativeIdentifier = Static<typeof AlternativeIdentifierSchema>

export const AncillaryServiceEndorsementSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('return_service_requested'),
    Type.Literal('forwarding_service_requested'),
    Type.Literal('address_service_requested'),
    Type.Literal('change_service_requested'),
    Type.Literal('leave_if_no_response'),
  ],
  {
    ref: 'ancillary_service_endorsement',
    description:
      "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
  },
)

export type AncillaryServiceEndorsement = Static<typeof AncillaryServiceEndorsementSchema>

export const LabelFormatSchema = Type.Union(
  [Type.Literal('pdf'), Type.Literal('png'), Type.Literal('zpl')],
  {
    ref: 'label_format',
    description:
      'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
  },
)

export type LabelFormat = Static<typeof LabelFormatSchema>

export const LabelLayoutSchema = Type.Union([Type.Literal('4x6'), Type.Literal('letter')], {
  ref: 'label_layout',
  description:
    'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
})

export type LabelLayout = Static<typeof LabelLayoutSchema>

export const BatchStatusSchema = Type.Union(
  [
    Type.Literal('open'),
    Type.Literal('queued'),
    Type.Literal('processing'),
    Type.Literal('completed'),
    Type.Literal('completed_with_errors'),
    Type.Literal('archived'),
    Type.Literal('notifying'),
    Type.Literal('invalid'),
  ],
  { ref: 'batch_status', description: 'The possible batch status values' },
)

export type BatchStatus = Static<typeof BatchStatusSchema>

export const BatchSchema = Type.Object(
  {
    batch_errors_url: OptionalLinkSchema,
    batch_id: SeIdSchema,
    batch_labels_url: OptionalLinkSchema,
    batch_notes: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom notes you can add for each created batch',
          examples: ['Batch for morning shipment'],
          readOnly: true,
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    batch_number: Type.String({ minLength: 0, description: 'The batch number.', readOnly: true }),
    batch_shipments_url: OptionalLinkSchema,
    completed: Type.Integer({
      minimum: 0,
      description: 'The number of labels generated in the batch',
      examples: [1],
      readOnly: true,
    }),
    count: Type.Integer({
      minimum: 0,
      description: 'The total of errors, warnings, and completed properties',
      examples: [2],
      readOnly: true,
    }),
    created_at: DateTimeSchema,
    errors: Type.Integer({
      minimum: 0,
      description: 'The number of errors that occurred while generating the batch',
      examples: [2],
      readOnly: true,
    }),
    external_batch_id: Type.Union([
      Type.String({
        minLength: 0,
        description: 'A string that uniquely identifies the external batch',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    form_download: OptionalLinkSchema,
    forms: Type.Integer({
      minimum: 0,
      description: 'The number of forms for customs that are available for download',
      examples: [3],
      readOnly: true,
    }),
    label_download: LabelDownloadSchema,
    label_format: Type.Optional(
      Type.Intersect([LabelFormatSchema], { default: 'pdf', readOnly: true }),
    ),
    label_layout: Type.Optional(
      Type.Intersect([LabelLayoutSchema], {
        default: '4x6',
        description: 'label layout',
        readOnly: true,
      }),
    ),
    processed_at: Type.Union([DateTimeSchema, Type.Null()]),
    status: BatchStatusSchema,
    warnings: Type.Integer({
      minimum: 0,
      description: 'The number of warnings that occurred while generating the batch',
      examples: [1],
      readOnly: true,
    }),
  },
  {
    ref: 'batch',
    additionalProperties: false,
    description:
      'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
  },
)

export type Batch = Static<typeof BatchSchema>

export const BatchResponseErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Error message associated with the shipment.',
        examples: ['Recipient address has not been verified.'],
        readOnly: true,
      }),
    ),
    external_shipment_id: Type.Optional(
      Type.String({
        description: 'An external shipment id associated with the shipment',
        readOnly: true,
      }),
    ),
    shipment_id: Type.Optional(SeIdSchema),
  },
  {
    ref: 'batch_response_error',
    additionalProperties: false,
    description: 'A batch response error',
  },
)

export type BatchResponseError = Static<typeof BatchResponseErrorSchema>

export const BatchesSortBySchema = Type.Union(
  [Type.Literal('ship_date'), Type.Literal('processed_at'), Type.Literal('created_at')],
  { ref: 'batches_sort_by', description: 'The possible batches sort by values' },
)

export type BatchesSortBy = Static<typeof BatchesSortBySchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('auto_fund_not_supported'),
    Type.Literal('batch_cannot_be_modified'),
    Type.Literal('carrier_conflict'),
    Type.Literal('carrier_disconnected'),
    Type.Literal('carrier_not_connected'),
    Type.Literal('carrier_not_supported'),
    Type.Literal('confirmation_not_supported'),
    Type.Literal('default_warehouse_cannot_be_deleted'),
    Type.Literal('field_conflict'),
    Type.Literal('field_value_required'),
    Type.Literal('forbidden'),
    Type.Literal('identifier_conflict'),
    Type.Literal('identifiers_must_match'),
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_address'),
    Type.Literal('invalid_billing_plan'),
    Type.Literal('invalid_field_value'),
    Type.Literal('invalid_identifier'),
    Type.Literal('invalid_status'),
    Type.Literal('invalid_string_length'),
    Type.Literal('label_images_not_supported'),
    Type.Literal('meter_failure'),
    Type.Literal('order_source_not_active'),
    Type.Literal('rate_limit_exceeded'),
    Type.Literal('refresh_not_supported'),
    Type.Literal('request_body_required'),
    Type.Literal('return_label_not_supported'),
    Type.Literal('settings_not_supported'),
    Type.Literal('subscription_inactive'),
    Type.Literal('terms_not_accepted'),
    Type.Literal('tracking_not_supported'),
    Type.Literal('trial_expired'),
    Type.Literal('unauthorized'),
    Type.Literal('unknown'),
    Type.Literal('unspecified'),
    Type.Literal('verification_failure'),
    Type.Literal('warehouse_conflict'),
    Type.Literal('webhook_event_type_conflict'),
  ],
  { ref: 'error_code', description: 'The error code specified for the failed API Call' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorSourceSchema = Type.Union(
  [Type.Literal('carrier'), Type.Literal('order_source'), Type.Literal('shipengine')],
  {
    ref: 'error_source',
    description:
      'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
  },
)

export type ErrorSource = Static<typeof ErrorSourceSchema>

export const ErrorTypeSchema = Type.Union(
  [
    Type.Literal('account_status'),
    Type.Literal('business_rules'),
    Type.Literal('validation'),
    Type.Literal('security'),
    Type.Literal('system'),
    Type.Literal('integrations'),
  ],
  { ref: 'error_type', description: 'The type of error\n' },
)

export type ErrorType = Static<typeof ErrorTypeSchema>

export const ErrorSchema = Type.Object(
  {
    error_code: ErrorCodeSchema,
    error_source: ErrorSourceSchema,
    error_type: ErrorTypeSchema,
    message: Type.String({
      minLength: 1,
      description: 'An error message associated with the failed API call',
      examples: ['Body of request cannot be null.'],
      readOnly: true,
    }),
  },
  {
    ref: 'error',
    additionalProperties: false,
    description: 'The error structure that gets returned with almost all failed API calls\n',
  },
)

export type Error = Static<typeof ErrorSchema>

export const RateResponseStatusSchema = Type.Union(
  [
    Type.Literal('working'),
    Type.Literal('completed'),
    Type.Literal('partial'),
    Type.Literal('error'),
  ],
  { ref: 'rate_response_status', description: 'The possible rate response status values' },
)

export type RateResponseStatus = Static<typeof RateResponseStatusSchema>

export const BulkRateSchema = Type.Object(
  {
    created_at: DateTimeSchema,
    errors: Type.Array(ErrorSchema, {
      description: 'An array of errors that were returned while retrieving the bulk rate',
      readOnly: true,
    }),
    rate_request_id: SeIdSchema,
    shipment_id: SeIdSchema,
    status: RateResponseStatusSchema,
  },
  { ref: 'bulk_rate', additionalProperties: false, description: 'A bulk rate' },
)

export type BulkRate = Static<typeof BulkRateSchema>

export const RateRequestBodySchema = Type.Object(
  {
    calculate_tax_amount: Type.Optional(
      Type.Boolean({ description: 'Calculate the duties and tariffs for cross border shipments.' }),
    ),
    carrier_ids: Type.Array(SeIdSchema, {
      minItems: 1,
      description: 'Array of carrier ids to get rates for',
    }),
    is_return: Type.Optional(Type.Boolean({ description: "Indicate if it's a return shipment" })),
    package_types: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
    preferred_currency: Type.Optional(CurrencySchema),
    service_codes: Type.Optional(
      Type.Array(Type.String({ minLength: 1, description: 'Item Service Codes' })),
    ),
  },
  { ref: 'rate_request_body', additionalProperties: false, description: 'A rate request body' },
)

export type RateRequestBody = Static<typeof RateRequestBodySchema>

export const RateRequestOptionsSchema = Type.Object(
  { rate_options: Type.Optional(RateRequestBodySchema) },
  { ref: 'rate_request_options' },
)

export type RateRequestOptions = Static<typeof RateRequestOptionsSchema>

export const ShipmentIdRequestSchema = Type.Object(
  { shipment_id: Type.Optional(SeIdSchema) },
  { ref: 'shipment_id_request' },
)

export type ShipmentIdRequest = Static<typeof ShipmentIdRequestSchema>

export const ShipmentRequestSchema = Type.Object(
  { shipment: Type.Optional(AddressValidatingShipmentSchema) },
  { ref: 'shipment_request' },
)

export type ShipmentRequest = Static<typeof ShipmentRequestSchema>

export const CalculateRatesRequestBodySchema = Type.Union(
  [ShipmentIdRequestSchema, ShipmentRequestSchema],
  { ref: 'calculate_rates_request_body', description: 'A rate shipment request body' },
)

export type CalculateRatesRequestBody = Static<typeof CalculateRatesRequestBodySchema>

export const RateTypeSchema = Type.Union([Type.Literal('check'), Type.Literal('shipment')], {
  ref: 'rate_type',
  description: 'The possible rate type values',
})

export type RateType = Static<typeof RateTypeSchema>

export const ValidationStatusSchema = Type.Union(
  [
    Type.Literal('valid'),
    Type.Literal('invalid'),
    Type.Literal('has_warnings'),
    Type.Literal('unknown'),
  ],
  { ref: 'validation_status', description: 'The possible validation status values' },
)

export type ValidationStatus = Static<typeof ValidationStatusSchema>

export const RateSchema = Type.Object(
  {
    carrier_code: Type.String({ minLength: 1, description: 'carrier code', readOnly: true }),
    carrier_delivery_days: Type.Optional(
      Type.String({ minLength: 1, description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: Type.String({
      minLength: 1,
      description: 'carrier friendly name',
      readOnly: true,
    }),
    carrier_id: SeIdSchema,
    carrier_nickname: Type.String({
      minLength: 1,
      description: 'carrier nickname',
      readOnly: true,
    }),
    confirmation_amount: MonetaryValueSchema,
    delivery_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        examples: [5],
        readOnly: true,
      }),
    ),
    error_messages: Type.Array(
      Type.String({ minLength: 0, description: 'error message', readOnly: true }),
      { minItems: 0, description: 'The error messages', readOnly: true },
    ),
    estimated_delivery_date: Type.Optional(DateSchema),
    guaranteed_service: Type.Boolean({
      description: 'Indicates if the rate is guaranteed.',
      readOnly: true,
    }),
    insurance_amount: MonetaryValueSchema,
    negotiated_rate: Type.Boolean({
      description: 'Indicates if the rates been negotiated',
      readOnly: true,
    }),
    other_amount: MonetaryValueSchema,
    package_type: Type.Union([
      Type.String({
        minLength: 1,
        description: 'package type that this rate was estimated for',
        examples: ['package'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    rate_id: SeIdSchema,
    rate_type: RateTypeSchema,
    service_code: Type.String({
      minLength: 1,
      description: 'service code for the rate',
      readOnly: true,
    }),
    service_type: Type.String({ minLength: 1, description: 'service type', readOnly: true }),
    ship_date: Type.Optional(
      Type.String({ format: 'date-time', minLength: 1, description: 'ship date', readOnly: true }),
    ),
    shipping_amount: MonetaryValueSchema,
    tax_amount: Type.Optional(MonetaryValueSchema),
    trackable: Type.Boolean({ description: 'Indicates if rate is trackable', readOnly: true }),
    validation_status: ValidationStatusSchema,
    warning_messages: Type.Array(
      Type.String({ minLength: 0, description: 'warning message', readOnly: true }),
      { minItems: 0, description: 'The warning messages', readOnly: true },
    ),
    zone: Type.Union([
      Type.Integer({
        minimum: 0,
        description:
          'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
        examples: [6],
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'rate', additionalProperties: false, description: 'A rate' },
)

export type Rate = Static<typeof RateSchema>

export const RatesInformationSchema = Type.Object(
  {
    created_at: Type.Optional(SeIdSchema),
    errors: Type.Optional(Type.Array(ErrorSchema)),
    invalid_rates: Type.Optional(
      Type.Array(RateSchema, {
        description: 'An array of invalid shipment rates',
        readOnly: true,
        default: [],
      }),
    ),
    rate_request_id: Type.Optional(SeIdSchema),
    rates: Type.Optional(
      Type.Array(RateSchema, { description: 'An array of shipment rates', readOnly: true }),
    ),
    shipment_id: Type.Optional(SeIdSchema),
    status: Type.Optional(RateResponseStatusSchema),
  },
  {
    ref: 'rates_information',
    additionalProperties: false,
    description: 'A rates information resource',
  },
)

export type RatesInformation = Static<typeof RatesInformationSchema>

export const RateResponseSchema = Type.Object(
  { rate_response: Type.Optional(RatesInformationSchema) },
  { ref: 'rate_response', additionalProperties: false },
)

export type RateResponse = Static<typeof RateResponseSchema>

export const CalculateRatesResponseBodySchema = Type.Intersect(
  [PartialShipmentSchema, RateResponseSchema],
  { ref: 'calculate_rates_response_body', description: 'A rate shipment response body' },
)

export type CalculateRatesResponseBody = Static<typeof CalculateRatesResponseBodySchema>

export const CarrierAdvancedOptionSchema = Type.Object(
  {
    default_value: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Default value of option',
        examples: [false],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 0, description: 'Description of option', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Name of advanced option',
        examples: ['contains_alcohol'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'carrier_advanced_option',
    additionalProperties: false,
    description: 'Advanced options that are specific to the carrier',
  },
)

export type CarrierAdvancedOption = Static<typeof CarrierAdvancedOptionSchema>

export const PackageTypeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Provides a helpful description for the custom package.',
          examples: ['Packaging for laptops'],
        }),
        Type.Null(),
      ]),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    name: Type.String({ minLength: 1, examples: ['laptop_box'] }),
    package_code: PackageCodeSchema,
    package_id: Type.Optional(SeIdSchema),
  },
  {
    ref: 'package_type',
    additionalProperties: false,
    description: 'A package type that a carrier supports for shipment.',
  },
)

export type PackageType = Static<typeof PackageTypeSchema>

export const ServiceSchema = Type.Object(
  {
    carrier_code: Type.Optional(SeIdSchema),
    carrier_id: Type.Optional(SeIdSchema),
    domestic: Type.Optional(
      Type.Boolean({ description: 'Supports domestic shipping', readOnly: true }),
    ),
    international: Type.Optional(
      Type.Boolean({ description: 'Supports international shipping.', readOnly: true }),
    ),
    is_multi_package_supported: Type.Optional(
      Type.Boolean({
        description: 'Carrier supports multiple packages per shipment',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'User friendly service name',
        examples: ['USPS First Class Mail'],
        readOnly: true,
      }),
    ),
    service_code: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'service code',
        examples: ['usps_media_mail'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'service', additionalProperties: false, description: 'A service offered by the carrier' },
)

export type Service = Static<typeof ServiceSchema>

export const CarrierSchema = Type.Object(
  {
    account_number: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The account number that the carrier is connected to.',
        examples: ['account_570827'],
        readOnly: true,
      }),
    ),
    balance: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'Current available balance',
        examples: [3799.52],
        readOnly: true,
      }),
    ),
    carrier_code: Type.Optional(SeIdSchema),
    carrier_id: Type.Optional(SeIdSchema),
    friendly_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Screen readable name',
        examples: ['Stamps.com'],
        readOnly: true,
      }),
    ),
    has_multi_package_supporting_services: Type.Optional(
      Type.Boolean({
        description: 'Carrier supports multiple packages per shipment',
        readOnly: true,
      }),
    ),
    nickname: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Nickname given to the account when initially setting up the carrier.',
        examples: ['ShipEngine Account - Stamps.com'],
        readOnly: true,
      }),
    ),
    options: Type.Optional(
      Type.Array(CarrierAdvancedOptionSchema, {
        description: 'A list of options that are available to that carrier',
        readOnly: true,
      }),
    ),
    packages: Type.Optional(
      Type.Array(PackageTypeSchema, {
        description: 'A list of package types that are supported by the carrier',
        readOnly: true,
      }),
    ),
    primary: Type.Optional(
      Type.Boolean({
        description:
          'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
        readOnly: true,
      }),
    ),
    requires_funded_amount: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the carrier requires funding to use its services',
        readOnly: true,
      }),
    ),
    services: Type.Optional(
      Type.Array(ServiceSchema, {
        description: 'A list of services that are offered by the carrier',
        readOnly: true,
      }),
    ),
    supports_label_messages: Type.Optional(
      Type.Boolean({
        description: 'The carrier supports adding custom label messages to an order.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'carrier',
    additionalProperties: false,
    description:
      'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
  },
)

export type Carrier = Static<typeof CarrierSchema>

export const CarrierCodeSchema = Type.String({
  ref: 'carrier_code',
  pattern: '^[a-z0-9]+(_[a-z0-9]+)*$',
  description:
    'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
  examples: ['dhl_express'],
})

export type CarrierCode = Static<typeof CarrierCodeSchema>

export const CarrierNameSchema = Type.Union(
  [
    Type.Literal('access_worldwide'),
    Type.Literal('amazon_buy_shipping'),
    Type.Literal('amazon_shipping_uk'),
    Type.Literal('apc'),
    Type.Literal('asendia'),
    Type.Literal('australia_post'),
    Type.Literal('canada_post'),
    Type.Literal('dhl_ecommerce'),
    Type.Literal('dhl_express'),
    Type.Literal('dhl_express_au'),
    Type.Literal('dhl_express_ca'),
    Type.Literal('dhl_express_uk'),
    Type.Literal('dpd'),
    Type.Literal('endicia'),
    Type.Literal('fedex'),
    Type.Literal('fedex_uk'),
    Type.Literal('firstmile'),
    Type.Literal('imex'),
    Type.Literal('newgistics'),
    Type.Literal('ontrac'),
    Type.Literal('purolator_canada'),
    Type.Literal('royal_mail'),
    Type.Literal('rr_donnelley'),
    Type.Literal('seko'),
    Type.Literal('sendle'),
    Type.Literal('stamps_com'),
    Type.Literal('ups'),
  ],
  { ref: 'carrier_name', description: 'The shipping carriers that are supported by ShipEngine' },
)

export type CarrierName = Static<typeof CarrierNameSchema>

export const CarrierNameWithSettingsSchema = Type.Union(
  [
    Type.Literal('dhl_express'),
    Type.Literal('fedex'),
    Type.Literal('newgistics'),
    Type.Literal('ups'),
  ],
  {
    ref: 'carrier_name_with_settings',
    description: 'The shipping carriers for which ShipEngine supports carrier settings',
  },
)

export type CarrierNameWithSettings = Static<typeof CarrierNameWithSettingsSchema>

export const RateRequestRateOptionsSchema = Type.Object(
  { rate_options: Type.Optional(RateRequestBodySchema) },
  { ref: 'rate_request_rate_options' },
)

export type RateRequestRateOptions = Static<typeof RateRequestRateOptionsSchema>

export const RateRequestByShipmentIdsSchema = Type.Object(
  { shipment_ids: Type.Array(SeIdSchema, { description: 'The array of shipment IDs' }) },
  { ref: 'rate_request_by_shipment_ids' },
)

export type RateRequestByShipmentIds = Static<typeof RateRequestByShipmentIdsSchema>

export const RateRequestByShipmentsSchema = Type.Object(
  {
    shipments: Type.Array(AddressValidatingShipmentSchema, {
      minItems: 1,
      description: 'The array of shipments to get bulk rate estimates for',
    }),
  },
  { ref: 'rate_request_by_shipments' },
)

export type RateRequestByShipments = Static<typeof RateRequestByShipmentsSchema>

export const CompareBulkRatesRequestBodySchema = Type.Union(
  [RateRequestByShipmentIdsSchema, RateRequestByShipmentsSchema],
  { ref: 'compare_bulk_rates_request_body', description: 'A rate shipments request body' },
)

export type CompareBulkRatesRequestBody = Static<typeof CompareBulkRatesRequestBodySchema>

export const CompareBulkRatesResponseBodySchema = Type.Array(BulkRateSchema, {
  ref: 'compare_bulk_rates_response_body',
  description: 'A bulk rate response body',
})

export type CompareBulkRatesResponseBody = Static<typeof CompareBulkRatesResponseBodySchema>

export const ConnectAccessWorldwideRequestBodySchema = Type.Object(
  {
    nickname: Type.String({
      minLength: 1,
      description: 'The nickname associated with the carrier connection',
      examples: ['Stamps.com'],
    }),
    password: Type.String({ minLength: 1, description: 'Access Worldwide Password' }),
    username: Type.String({ minLength: 1, description: 'Access Worldwide Username' }),
  },
  {
    ref: 'connect_access_worldwide_request_body',
    additionalProperties: false,
    description: 'An Access Worldwide account information request body',
  },
)

export type ConnectAccessWorldwideRequestBody = Static<
  typeof ConnectAccessWorldwideRequestBodySchema
>

export const EmailSchema = Type.String({
  ref: 'email',
  format: 'email',
  minLength: 1,
  description: 'An email address.',
  examples: ['john.doe@example.com'],
})

export type Email = Static<typeof EmailSchema>

export const ConnectAmazonBuyShippingRequestBodySchema = Type.Object(
  {
    email: EmailSchema,
    merchant_seller_id: Type.String({ minLength: 1 }),
    mws_auth_token: Type.String({ minLength: 1 }),
    nickname: Type.String({
      minLength: 1,
      description: 'Nickname to be associated with the account connection',
      examples: ['Test Amazon Buy Shipping'],
    }),
  },
  {
    ref: 'connect_amazon_buy_shipping_request_body',
    additionalProperties: false,
    description: 'An Amazon account information request body',
  },
)

export type ConnectAmazonBuyShippingRequestBody = Static<
  typeof ConnectAmazonBuyShippingRequestBodySchema
>

export const ConnectAmazonShippingUkSchema = Type.Object(
  {
    auth_code: Type.String({ minLength: 1, description: 'Amazon UK Shipping auth code.' }),
    nickname: Type.String({
      minLength: 1,
      description: 'The nickname associated with the carrier connection',
      examples: ['Stamps.com'],
    }),
  },
  {
    ref: 'connect_amazon_shipping_uk',
    additionalProperties: false,
    description: 'An Amazon Shipping UK account information request body',
  },
)

export type ConnectAmazonShippingUk = Static<typeof ConnectAmazonShippingUkSchema>

export const ConnectApcRequestBodySchema = Type.Object(
  {
    nickname: Type.String({
      minLength: 1,
      description: 'The nickname for the APC account',
      examples: ['APC carrier account'],
    }),
    password: Type.String({
      minLength: 1,
      description: 'The password for the APC account',
      examples: [12345],
    }),
    username: Type.String({
      minLength: 1,
      description: 'The username for the APC account',
      examples: ['john_doe'],
    }),
  },
  {
    ref: 'connect_apc_request_body',
    additionalProperties: false,
    description: 'An APC account information request body',
  },
)

export type ConnectApcRequestBody = Static<typeof ConnectApcRequestBodySchema>

export const ConnectAsendiaRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Asendia account number' }),
    ftp_password: Type.String({ minLength: 1, description: 'FTP password' }),
    ftp_username: Type.String({ minLength: 1, description: 'FTP username' }),
    nickname: Type.String({
      minLength: 1,
      description: 'The nickname of the Asendia account',
      examples: ['Asendia account'],
    }),
  },
  {
    ref: 'connect_asendia_request_body',
    additionalProperties: false,
    description: 'An Asendia account information request body',
  },
)

export type ConnectAsendiaRequestBody = Static<typeof ConnectAsendiaRequestBodySchema>

export const ConnectAustraliaPostRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    api_key: Type.String({ minLength: 1, description: 'API key' }),
    api_secret: Type.String({ minLength: 1, description: 'API secret' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_australia_post_request_body',
    additionalProperties: false,
    description: 'An Australia Post account information request body',
  },
)

export type ConnectAustraliaPostRequestBody = Static<typeof ConnectAustraliaPostRequestBodySchema>

export const ConnectCanadaPostRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Canada Post Account Number' }),
    api_key: Type.String({ minLength: 1, description: 'Canada Post Account API Key' }),
    api_secret: Type.String({ minLength: 1, description: 'Canada Post Account API Secret' }),
    contract_id: Type.String({ minLength: 1, description: 'Canada Post Account Contract ID' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_canada_post_request_body',
    additionalProperties: false,
    description: 'A Canada Post account information request body',
  },
)

export type ConnectCanadaPostRequestBody = Static<typeof ConnectCanadaPostRequestBodySchema>

export const ConnectDhlEcommerceRequestBodySchema = Type.Object(
  {
    account_number: Type.Optional(
      Type.String({ minLength: 1, description: 'Account number', deprecated: true }),
    ),
    ancillary_endorsement: Type.Optional(AncillaryServiceEndorsementSchema),
    api_key: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    api_secret: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    client_id: Type.String({ minLength: 1, description: 'The client id' }),
    distribution_center: Type.String({ minLength: 1, description: 'The distribution center' }),
    ftp_password: Type.Optional(
      Type.String({ minLength: 1, description: 'FTP password', deprecated: true }),
    ),
    ftp_username: Type.Optional(
      Type.String({ minLength: 1, description: 'FTP username', deprecated: true }),
    ),
    nickname: Type.String({
      minLength: 1,
      description: 'A nickname to help you identify this account',
    }),
    password: Type.String({ minLength: 1, description: 'The account password' }),
    pickup_number: Type.String({ minLength: 1, description: 'The pickup number' }),
    registration_id: Type.Optional(Type.String()),
    software_name: Type.Optional(Type.String()),
    sold_to: Type.Optional(Type.String({ description: 'Sold To field' })),
    username: Type.String({ minLength: 1, description: 'The account username' }),
  },
  {
    ref: 'connect_dhl_ecommerce_request_body',
    additionalProperties: false,
    description: 'A DHL Ecommerce account information request body',
  },
)

export type ConnectDhlEcommerceRequestBody = Static<typeof ConnectDhlEcommerceRequestBodySchema>

export const ConnectDhlExpressRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    country_code: Type.Optional(CountryCodeSchema),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.Optional(
      Type.String({ minLength: 1, description: 'Required if site id is provided' }),
    ),
    site_id: Type.Optional(
      Type.String({ minLength: 1, description: 'Required if password is provided' }),
    ),
  },
  {
    ref: 'connect_dhl_express_request_body',
    additionalProperties: false,
    description: 'A DHL express account information request body',
  },
)

export type ConnectDhlExpressRequestBody = Static<typeof ConnectDhlExpressRequestBodySchema>

export const ConnectDhlExpressAuRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_dhl_express_au_request_body',
    additionalProperties: false,
    description: 'A DHL Express AU account information request body',
  },
)

export type ConnectDhlExpressAuRequestBody = Static<typeof ConnectDhlExpressAuRequestBodySchema>

export const ConnectDhlExpressCaRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_dhl_express_ca_request_body',
    additionalProperties: false,
    description: 'A DHL Express CA account information request body',
  },
)

export type ConnectDhlExpressCaRequestBody = Static<typeof ConnectDhlExpressCaRequestBodySchema>

export const ConnectDhlExpressUkRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
    site_id: SeIdSchema,
  },
  {
    ref: 'connect_dhl_express_uk_request_body',
    additionalProperties: false,
    description: 'A DHL Express UK account information request body',
  },
)

export type ConnectDhlExpressUkRequestBody = Static<typeof ConnectDhlExpressUkRequestBodySchema>

export const ConnectDpdRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
  },
  {
    ref: 'connect_dpd_request_body',
    additionalProperties: false,
    description: 'A DPD account information request body',
  },
)

export type ConnectDpdRequestBody = Static<typeof ConnectDpdRequestBodySchema>

export const ConnectEndiciaRequestBodySchema = Type.Object(
  {
    account: Type.String({ minLength: 1, description: 'Account' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    passphrase: Type.String({ minLength: 1, description: 'Passphrase' }),
  },
  {
    ref: 'connect_endicia_request_body',
    additionalProperties: false,
    description: 'An Endicia account information request body',
  },
)

export type ConnectEndiciaRequestBody = Static<typeof ConnectEndiciaRequestBodySchema>

export const ConnectFedexRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    address1: Type.String({ minLength: 1, description: 'Address' }),
    address2: Type.Optional(Type.String({ minLength: 1, description: 'Address' })),
    agree_to_eula: Type.Boolean({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: Type.String({ minLength: 1, description: 'The city' }),
    company: Type.Optional(Type.String({ minLength: 1, description: 'The company' })),
    country_code: Type.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: Type.String({ minLength: 1, description: 'First name' }),
    last_name: Type.String({ minLength: 1, description: 'Last name' }),
    meter_number: Type.Optional(Type.String({ minLength: 1, description: 'Meter number' })),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    phone: Type.String({ minLength: 1, description: 'Phone number' }),
    postal_code: Type.String({ minLength: 1, description: 'Postal Code' }),
    state: Type.String({ minLength: 1, description: 'State' }),
  },
  {
    ref: 'connect_fedex_request_body',
    additionalProperties: false,
    description: 'A Fedex account information request body',
  },
)

export type ConnectFedexRequestBody = Static<typeof ConnectFedexRequestBodySchema>

export const ConnectFedexUkRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    address1: Type.String({ minLength: 1, description: 'Address' }),
    address2: Type.Optional(Type.String({ minLength: 1, description: 'Address' })),
    agree_to_eula: Type.Boolean({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: Type.String({ minLength: 1, description: 'The city' }),
    company: Type.Optional(Type.String({ minLength: 1, description: 'The company' })),
    country_code: Type.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: Type.String({ minLength: 1, description: 'First name' }),
    last_name: Type.String({ minLength: 1, description: 'Last name' }),
    meter_number: Type.Optional(Type.String({ minLength: 1, description: 'Meter number' })),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    phone: Type.String({ minLength: 1, description: 'Phone number' }),
    postal_code: Type.String({ minLength: 1, description: 'Postal Code' }),
    state: Type.String({ minLength: 1, description: 'State' }),
  },
  {
    ref: 'connect_fedex_uk_request_body',
    additionalProperties: false,
    description: 'A Fedex UK account information request body',
  },
)

export type ConnectFedexUkRequestBody = Static<typeof ConnectFedexUkRequestBodySchema>

export const ConnectFirstmileRequestBodySchema = Type.Object(
  {
    mailer_id: SeIdSchema,
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
    profile_name: Type.Optional(Type.String({ minLength: 1, description: 'Profile name' })),
  },
  {
    ref: 'connect_firstmile_request_body',
    additionalProperties: false,
    description: 'A First Mile account information request body',
  },
)

export type ConnectFirstmileRequestBody = Static<typeof ConnectFirstmileRequestBodySchema>

export const ConnectImexRequestBodySchema = Type.Object(
  {
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
    username: Type.String({ minLength: 1, description: 'Username' }),
  },
  {
    ref: 'connect_imex_request_body',
    additionalProperties: false,
    description: 'An Imex account information request body',
  },
)

export type ConnectImexRequestBody = Static<typeof ConnectImexRequestBodySchema>

export const ConnectNewgisticsRequestBodySchema = Type.Object(
  {
    induction_site: Type.String({ minLength: 1, description: 'Induction site' }),
    mailer_id: Type.Optional(Type.Integer({ minimum: 0, description: 'Mailer id' })),
    merchant_id: Type.Optional(Type.Integer({ minimum: 0, description: 'Merchant id' })),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_newgistics_request_body',
    additionalProperties: false,
    description: 'A Newgistics account information request body',
  },
)

export type ConnectNewgisticsRequestBody = Static<typeof ConnectNewgisticsRequestBodySchema>

export const ConnectOntracRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
  },
  {
    ref: 'connect_ontrac_request_body',
    additionalProperties: false,
    description: 'An Ontrac account information request body',
  },
)

export type ConnectOntracRequestBody = Static<typeof ConnectOntracRequestBodySchema>

export const ConnectPurolatorRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    activation_key: Type.String({ minLength: 1, description: 'Activation key' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_purolator_request_body',
    additionalProperties: false,
    description: 'A Purolator account information request body',
  },
)

export type ConnectPurolatorRequestBody = Static<typeof ConnectPurolatorRequestBodySchema>

export const ConnectRoyalMailRequestBodySchema = Type.Object(
  {
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    city: Type.String({ minLength: 1, description: 'City' }),
    company_name: Type.Optional(Type.String({ minLength: 1, description: 'Company name' })),
    contact_name: Type.String({ minLength: 1, description: 'Contact name' }),
    email: Type.Optional(EmailSchema),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    oba_email: Type.Optional(EmailSchema),
    phone: Type.Optional(Type.String({ minLength: 1, description: 'Phone' })),
    postal_code: Type.String({ minLength: 1, description: 'Postal code' }),
    street_line1: Type.Optional(Type.String({ minLength: 1, description: 'Street line1' })),
    street_line2: Type.Optional(Type.String({ minLength: 1, description: 'Street line2' })),
    street_line3: Type.Optional(Type.String({ minLength: 1, description: 'Street line3' })),
  },
  {
    ref: 'connect_royal_mail_request_body',
    additionalProperties: false,
    description: 'A Royal Mail account information request body',
  },
)

export type ConnectRoyalMailRequestBody = Static<typeof ConnectRoyalMailRequestBodySchema>

export const ConnectRrDonnelleyRequestBodySchema = Type.Object(
  {
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
    username: Type.String({ minLength: 1, description: 'Username' }),
  },
  {
    ref: 'connect_rr_donnelley_request_body',
    additionalProperties: false,
    description: 'A RR Donnelley account information request body',
  },
)

export type ConnectRrDonnelleyRequestBody = Static<typeof ConnectRrDonnelleyRequestBodySchema>

export const ConnectSekoRequestBodySchema = Type.Object(
  {
    access_key: Type.String({ minLength: 1, description: 'Seko Account Access Key' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    ref: 'connect_seko_request_body',
    additionalProperties: false,
    description: 'A SEKO account information request body',
  },
)

export type ConnectSekoRequestBody = Static<typeof ConnectSekoRequestBodySchema>

export const ConnectSendleRequestBodySchema = Type.Object(
  {
    api_key: Type.String({ minLength: 1, description: 'API key' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    sendle_id: SeIdSchema,
  },
  {
    ref: 'connect_sendle_request_body',
    additionalProperties: false,
    description: 'A Sendle account information request body',
  },
)

export type ConnectSendleRequestBody = Static<typeof ConnectSendleRequestBodySchema>

export const ConnectStampsRequestBodySchema = Type.Object(
  {
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    password: Type.String({ minLength: 1, description: 'Password' }),
    username: Type.String({ minLength: 1, description: 'Username' }),
  },
  {
    ref: 'connect_stamps_request_body',
    additionalProperties: false,
    description: 'A Stamps account information request body',
  },
)

export type ConnectStampsRequestBody = Static<typeof ConnectStampsRequestBodySchema>

export const UpsInvoiceSchema = Type.Object(
  {
    control_id: Type.Optional(SeIdSchema),
    invoice_amount: Type.Optional(Type.Number({ minimum: 0 })),
    invoice_currency_code: Type.Optional(Type.String()),
    invoice_date: Type.Optional(
      Type.String({ format: 'date-time', minLength: 1, description: 'invoice date' }),
    ),
    invoice_number: Type.Optional(Type.String({ minLength: 1, description: 'invoice number' })),
  },
  { ref: 'ups_invoice', additionalProperties: false, description: 'UPS invoice' },
)

export type UpsInvoice = Static<typeof UpsInvoiceSchema>

export const ConnectUpsRequestBodySchema = Type.Object(
  {
    account_country_code: Type.String({ minLength: 1, description: 'Account country code' }),
    account_number: Type.String({ minLength: 1, description: 'Account number' }),
    account_postal_code: Type.String({ minLength: 1, description: 'Account postal code' }),
    address1: Type.String({ minLength: 1, description: 'Address Line 1' }),
    address2: Type.Optional(Type.String({ minLength: 1, description: 'Address Line 2' })),
    agree_to_technology_agreement: Type.Boolean({
      description:
        'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
    }),
    city: Type.String({ minLength: 1, description: 'City' }),
    company: Type.String({ minLength: 1, description: 'Company' }),
    country_code: Type.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: Type.String({ minLength: 1, description: 'First name' }),
    invoice: Type.Optional(UpsInvoiceSchema),
    invoice_amount: Type.Optional(Type.Number({ description: 'The invoice amount' })),
    invoice_currency_code: Type.Optional(Type.String({ description: 'The invoice currency code' })),
    last_name: Type.String({ minLength: 1, description: 'Last name' }),
    nickname: Type.String({ minLength: 1, description: 'Nickname' }),
    phone: Type.String({ minLength: 1, description: 'Phone' }),
    postal_code: Type.String({ minLength: 1, description: 'Postal code' }),
    state: Type.String({ minLength: 1, description: 'State' }),
    title: Type.Optional(Type.String({ minLength: 1, description: 'Title' })),
  },
  {
    ref: 'connect_ups_request_body',
    additionalProperties: false,
    description: 'A UPS account information request body',
  },
)

export type ConnectUpsRequestBody = Static<typeof ConnectUpsRequestBodySchema>

export const ConnectCarrierRequestBodySchema = Type.Union(
  [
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
  ],
  { ref: 'connect_carrier_request_body' },
)

export type ConnectCarrierRequestBody = Static<typeof ConnectCarrierRequestBodySchema>

export const ConnectCarrierResponseBodySchema = Type.Object(
  { carrier_id: SeIdSchema },
  {
    ref: 'connect_carrier_response_body',
    additionalProperties: false,
    description: 'A connect account response body',
  },
)

export type ConnectCarrierResponseBody = Static<typeof ConnectCarrierResponseBodySchema>

export const ConnectInsurerRequestBodySchema = Type.Object(
  { email: EmailSchema, policy_id: Type.String({ minLength: 1 }) },
  {
    ref: 'connect_insurer_request_body',
    additionalProperties: false,
    description: 'A create shipsurance connection request body',
  },
)

export type ConnectInsurerRequestBody = Static<typeof ConnectInsurerRequestBodySchema>

export const ConnectInsurerResponseBodySchema = Type.Object(
  {},
  { ref: 'connect_insurer_response_body' },
)

export type ConnectInsurerResponseBody = Static<typeof ConnectInsurerResponseBodySchema>

export const ContactDetailsSchema = Type.Object(
  {
    email: EmailSchema,
    name: Type.String({ minLength: 1 }),
    phone: Type.String({ minLength: 7, description: 'Phone number associated' }),
  },
  { ref: 'contact_details' },
)

export type ContactDetails = Static<typeof ContactDetailsSchema>

export const CreateShipmentResponseBodyFieldsSchema = Type.Object(
  {
    address_validation: Type.Optional(AddressValidationResultSchema),
    errors: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          description: 'An error that occurred while creating a shipment.',
          examples: ["Parameter value '100000000.00' is out of range."],
        }),
        {
          description: 'An array of errors that occurred while creating shipment.',
          deprecated: true,
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'create_shipment_response_body_fields' },
)

export type CreateShipmentResponseBodyFields = Static<typeof CreateShipmentResponseBodyFieldsSchema>

export const CreateAndValidateShipmentSchema = Type.Intersect(
  [PartialShipmentSchema, CreateShipmentResponseBodyFieldsSchema],
  { ref: 'create_and_validate_shipment', description: 'A create and validate shipment resource' },
)

export type CreateAndValidateShipment = Static<typeof CreateAndValidateShipmentSchema>

export const CreateBatchRequestBodySchema = Type.Object(
  {
    batch_notes: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Add custom messages for a particular batch',
        examples: ['This is my batch'],
      }),
    ),
    external_batch_id: Type.Optional(SeIdSchema),
    rate_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'Array of rate IDs used in the batch' }),
    ),
    shipment_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'Array of shipment IDs used in the batch' }),
    ),
  },
  {
    ref: 'create_batch_request_body',
    additionalProperties: false,
    description: 'A create batch request body',
  },
)

export type CreateBatchRequestBody = Static<typeof CreateBatchRequestBodySchema>

export const CreateBatchResponseBodySchema = BatchSchema

export type CreateBatchResponseBody = Static<typeof CreateBatchResponseBodySchema>

export const DisplaySchemeSchema = Type.Union(
  [Type.Literal('label'), Type.Literal('qr_code'), Type.Literal('label_and_qr_code')],
  { ref: 'display_scheme', description: 'The display format that the label should be shown in.' },
)

export type DisplayScheme = Static<typeof DisplaySchemeSchema>

export const LabelDownloadTypeSchema = Type.Union([Type.Literal('url'), Type.Literal('inline')], {
  ref: 'label_download_type',
  description:
    'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
})

export type LabelDownloadType = Static<typeof LabelDownloadTypeSchema>

export const PurchaseLabelWithoutShipmentSchema = Type.Object(
  {
    display_scheme: Type.Optional(
      Type.Intersect([DisplaySchemeSchema], {
        default: 'label',
        description: 'The display format that the label should be shown in.',
      }),
    ),
    label_download_type: Type.Optional(LabelDownloadTypeSchema),
    label_format: Type.Optional(Type.Intersect([LabelFormatSchema], { default: 'pdf' })),
    label_layout: Type.Optional(Type.Intersect([LabelLayoutSchema], { default: '4x6' })),
    validate_address: Type.Optional(ValidateAddressSchema),
  },
  {
    ref: 'purchase_label_without_shipment',
    additionalProperties: false,
    description: 'A purchase label without shipment resource',
  },
)

export type PurchaseLabelWithoutShipment = Static<typeof PurchaseLabelWithoutShipmentSchema>

export const CreateLabelFromRateRequestBodySchema = PurchaseLabelWithoutShipmentSchema

export type CreateLabelFromRateRequestBody = Static<typeof CreateLabelFromRateRequestBodySchema>

export const LabelChargeEventSchema = Type.Union(
  [
    Type.Literal('carrier_default'),
    Type.Literal('on_creation'),
    Type.Literal('on_carrier_acceptance'),
  ],
  {
    ref: 'label_charge_event',
    description: "Determines when the user's account will be charged for the label.",
  },
)

export type LabelChargeEvent = Static<typeof LabelChargeEventSchema>

export const LinkSchema = OptionalLinkSchema

export type Link = Static<typeof LinkSchema>

export const ImageIdSchema = Type.String({
  ref: 'image_id',
  minLength: 4,
  description: 'Used to identify an image resource.',
  examples: ['img_DtBXupDBxREpHnwEXhTfgK'],
})

export type ImageId = Static<typeof ImageIdSchema>

export const ShipmentSchema = PartialShipmentSchema

export type Shipment = Static<typeof ShipmentSchema>

export const LabelStatusSchema = Type.Union(
  [
    Type.Literal('processing'),
    Type.Literal('completed'),
    Type.Literal('error'),
    Type.Literal('voided'),
  ],
  {
    ref: 'label_status',
    description:
      'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
  },
)

export type LabelStatus = Static<typeof LabelStatusSchema>

export const TrackingStatusSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('in_transit'),
    Type.Literal('error'),
    Type.Literal('delivered'),
  ],
  { ref: 'tracking_status', description: 'The different statuses that can apply to a shipment.' },
)

export type TrackingStatus = Static<typeof TrackingStatusSchema>

export const LabelSchema = Type.Object(
  {
    alternative_identifiers: Type.Optional(
      Type.Union([
        Type.Array(AlternativeIdentifierSchema, {
          description:
            'Additional information some carriers may provide by which to identify a given label in their system. \n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    batch_id: Type.Optional(SeIdSchema),
    carrier_code: Type.Optional(CarrierCodeSchema),
    carrier_id: Type.Optional(SeIdSchema),
    charge_event: Type.Optional(LabelChargeEventSchema),
    created_at: Type.Optional(DateTimeSchema),
    display_scheme: Type.Optional(
      Type.Intersect([DisplaySchemeSchema], {
        default: 'label',
        description: 'The display format that the label should be shown in.',
      }),
    ),
    form_download: Type.Optional(Type.Union([LinkSchema, Type.Null()])),
    insurance_claim: Type.Optional(Type.Union([LinkSchema, Type.Null()])),
    insurance_cost: Type.Optional(MonetaryValueSchema),
    is_international: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
        readOnly: true,
      }),
    ),
    is_return_label: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
      }),
    ),
    label_download: Type.Optional(LabelDownloadSchema),
    label_download_type: Type.Optional(
      Type.Intersect([LabelDownloadTypeSchema], { default: 'url', writeOnly: true }),
    ),
    label_format: Type.Optional(
      Type.Intersect([LabelFormatSchema], {
        default: 'pdf',
        description:
          'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      }),
    ),
    label_id: Type.Optional(SeIdSchema),
    label_image_id: Type.Optional(Type.Union([ImageIdSchema, Type.Null()])),
    label_layout: Type.Optional(
      Type.Intersect([LabelLayoutSchema], {
        default: '4x6',
        description:
          'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      }),
    ),
    outbound_label_id: Type.Optional(SeIdSchema),
    package_code: Type.Optional(PackageCodeSchema),
    packages: Type.Optional(
      Type.Array(PackageSchema, {
        description:
          "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
        readOnly: true,
      }),
    ),
    rma_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
        }),
        Type.Null(),
      ]),
    ),
    service_code: Type.Optional(ServiceCodeSchema),
    ship_date: Type.Optional(DateSchema),
    shipment: Type.Optional(ShipmentSchema),
    shipment_cost: Type.Optional(MonetaryValueSchema),
    shipment_id: Type.Optional(SeIdSchema),
    status: Type.Optional(LabelStatusSchema),
    test_label: Type.Optional(
      Type.Boolean({
        description:
          'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
        deprecated: true,
        writeOnly: true,
        default: false,
      }),
    ),
    trackable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
        readOnly: true,
      }),
    ),
    tracking_number: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The tracking number for the package. Tracking number formats vary across carriers.',
        examples: ['782758401696'],
        readOnly: true,
      }),
    ),
    tracking_status: Type.Optional(TrackingStatusSchema),
    validate_address: Type.Optional(
      Type.Intersect([ValidateAddressSchema], { default: 'validate_and_clean', writeOnly: true }),
    ),
    voided: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        readOnly: true,
      }),
    ),
    voided_at: Type.Optional(Type.Union([DateTimeSchema, Type.Null()])),
  },
  {
    ref: 'label',
    additionalProperties: false,
    description:
      'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
  },
)

export type Label = Static<typeof LabelSchema>

export const CreateLabelFromRateResponseBodySchema = LabelSchema

export type CreateLabelFromRateResponseBody = Static<typeof CreateLabelFromRateResponseBodySchema>

export const CreateLabelFromShipmentRequestBodySchema = Type.Object(
  {
    display_scheme: Type.Optional(
      Type.Intersect([DisplaySchemeSchema], {
        default: 'label',
        description: 'The display format that the label should be shown in.',
      }),
    ),
    label_download_type: Type.Optional(LabelDownloadTypeSchema),
    label_format: Type.Optional(Type.Intersect([LabelFormatSchema], { default: 'pdf' })),
    label_layout: Type.Optional(Type.Intersect([LabelLayoutSchema], { default: '4x6' })),
    validate_address: Type.Optional(ValidateAddressSchema),
  },
  {
    ref: 'create_label_from_shipment_request_body',
    additionalProperties: false,
    description: 'A purchase label without shipment request body',
  },
)

export type CreateLabelFromShipmentRequestBody = Static<
  typeof CreateLabelFromShipmentRequestBodySchema
>

export const CreateLabelFromShipmentResponseBodySchema = LabelSchema

export type CreateLabelFromShipmentResponseBody = Static<
  typeof CreateLabelFromShipmentResponseBodySchema
>

export const CreateLabelRequestBodySchema = LabelSchema

export type CreateLabelRequestBody = Static<typeof CreateLabelRequestBodySchema>

export const CreateLabelResponseBodySchema = LabelSchema

export type CreateLabelResponseBody = Static<typeof CreateLabelResponseBodySchema>

export const CreateManifestByObjectRequestBodySchema = Type.Object(
  {
    carrier_id: SeIdSchema,
    excluded_label_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'The list of label ids to exclude from the manifest' }),
    ),
    label_ids: Type.Optional(
      Type.Array(SeIdSchema, { description: 'The list of label ids to include for the manifest' }),
    ),
    ship_date: Type.String({
      format: 'date-time',
      minLength: 1,
      description: 'The ship date that the shipment will be sent out on',
      examples: ['2018-09-23T15:00:00.000Z'],
    }),
    warehouse_id: SeIdSchema,
  },
  {
    ref: 'create_manifest_by_object_request_body',
    additionalProperties: false,
    description: 'A create manifest request body',
  },
)

export type CreateManifestByObjectRequestBody = Static<
  typeof CreateManifestByObjectRequestBodySchema
>

export const CreateManifestLabelIdsRequestBodySchema = Type.Object(
  {
    label_ids: Type.Array(SeIdSchema, {
      description: 'The list of label ids to include in the manifest',
    }),
  },
  {
    ref: 'create_manifest_label_ids_request_body',
    additionalProperties: false,
    description: 'A create manifest request body',
  },
)

export type CreateManifestLabelIdsRequestBody = Static<
  typeof CreateManifestLabelIdsRequestBodySchema
>

export const CreateManifestRequestBodySchema = Type.Union(
  [CreateManifestByObjectRequestBodySchema, CreateManifestLabelIdsRequestBodySchema],
  { ref: 'create_manifest_request_body' },
)

export type CreateManifestRequestBody = Static<typeof CreateManifestRequestBodySchema>

export const ManifestDownloadSchema = Type.Object(
  { href: Type.Optional(UrlSchema) },
  {
    ref: 'manifest_download',
    additionalProperties: false,
    description: 'Object containing the href link to download the manifest file',
  },
)

export type ManifestDownload = Static<typeof ManifestDownloadSchema>

export const ManifestSchema = Type.Object(
  {
    carrier_id: Type.Optional(SeIdSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'The date-time that the manifest was created',
        examples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      }),
    ),
    form_id: Type.Optional(SeIdSchema),
    label_ids: Type.Optional(
      Type.Array(SeIdSchema, {
        description: 'An array of the label ids used in this manifest.',
        readOnly: true,
      }),
    ),
    manifest_download: Type.Optional(ManifestDownloadSchema),
    manifest_id: Type.Optional(SeIdSchema),
    ship_date: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'The date-time that the manifests shipments will be picked up',
        examples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      }),
    ),
    shipments: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The number of shipments that are included in this manifest',
        examples: [100],
        readOnly: true,
      }),
    ),
    submission_id: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'A string that uniquely identifies the submission',
        examples: ['9475711899564878915476'],
        readOnly: true,
      }),
    ),
    warehouse_id: Type.Optional(SeIdSchema),
  },
  {
    ref: 'manifest',
    additionalProperties: false,
    description:
      'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
  },
)

export type Manifest = Static<typeof ManifestSchema>

export const ManifestsSchema = Type.Object(
  { manifests: Type.Optional(Type.Array(ManifestSchema, { description: 'Resulting Manifests' })) },
  { ref: 'manifests', additionalProperties: false, description: 'An array of manifest resources' },
)

export type Manifests = Static<typeof ManifestsSchema>

export const ManifestRequestStatusSchema = Type.Union(
  [Type.Literal('in_progress'), Type.Literal('completed')],
  { ref: 'manifest_request_status', description: 'The possible statuses of a manifest request' },
)

export type ManifestRequestStatus = Static<typeof ManifestRequestStatusSchema>

export const ManifestRequestSchema = Type.Object(
  {
    manifest_request_id: Type.Optional(SeIdSchema),
    status: Type.Optional(ManifestRequestStatusSchema),
  },
  {
    ref: 'manifest_request',
    additionalProperties: false,
    description: 'A reference to the manifest request',
  },
)

export type ManifestRequest = Static<typeof ManifestRequestSchema>

export const ManifestsRequestsSchema = Type.Object(
  {
    manifest_requests: Type.Optional(
      Type.Array(ManifestRequestSchema, {
        description: 'Resulting manifest requests with statuses',
      }),
    ),
  },
  {
    ref: 'manifests_requests',
    additionalProperties: false,
    description: 'An array of manifest requests',
  },
)

export type ManifestsRequests = Static<typeof ManifestsRequestsSchema>

export const DeprecatedManifestSchema = Type.Object(
  {
    carrier_id: Type.Optional(SeIdSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'The date-time that the manifest was created',
        examples: ['2019-07-12T13:37:39.050Z'],
        deprecated: true,
      }),
    ),
    form_id: Type.Optional(SeIdSchema),
    label_ids: Type.Optional(
      Type.Array(SeIdSchema, {
        description: 'An array of the label ids used in this manifest.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    manifest_download: Type.Optional(ManifestDownloadSchema),
    manifest_id: Type.Optional(SeIdSchema),
    ship_date: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'The date-time that the manifests shipments will be picked up',
        examples: ['2019-07-12T13:37:39.050Z'],
        deprecated: true,
      }),
    ),
    shipments: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The number of shipments that are included in this manifest',
        examples: [100],
        deprecated: true,
        readOnly: true,
      }),
    ),
    submission_id: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'A string that uniquely identifies the submission',
        examples: ['9475711899564878915476'],
        deprecated: true,
      }),
    ),
    warehouse_id: Type.Optional(SeIdSchema),
  },
  {
    ref: 'deprecated_manifest',
    additionalProperties: false,
    description: 'Deprecated manifest resource',
  },
)

export type DeprecatedManifest = Static<typeof DeprecatedManifestSchema>

export const UuidSchema = Type.String({
  ref: 'uuid',
  format: 'uuid',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
  description: 'A UUID (a.k.a. GUID) that uniquely identifies a resource',
  examples: ['aa3d8e8e-462b-4476-9618-72db7f7b7009'],
})

export type Uuid = Static<typeof UuidSchema>

export const ErrorWithLabelIdResponseBodySchema = Type.Object(
  {
    errors: Type.Array(ErrorSchema, {
      description: 'The errors associated with the failed API call',
      readOnly: true,
    }),
    request_id: UuidSchema,
  },
  {
    ref: 'error_with_label_id_response_body',
    additionalProperties: false,
    description: 'An error response body',
  },
)

export type ErrorWithLabelIdResponseBody = Static<typeof ErrorWithLabelIdResponseBodySchema>

export const CreateManifestResponseBodySchema = Type.Intersect(
  [
    ManifestsSchema,
    ManifestsRequestsSchema,
    DeprecatedManifestSchema,
    ErrorWithLabelIdResponseBodySchema,
  ],
  { ref: 'create_manifest_response_body', description: 'A create manifest response body' },
)

export type CreateManifestResponseBody = Static<typeof CreateManifestResponseBodySchema>

export const CreatePackageTypeRequestBodySchema = PackageTypeSchema

export type CreatePackageTypeRequestBody = Static<typeof CreatePackageTypeRequestBodySchema>

export const CreatePackageTypeResponseBodySchema = PackageTypeSchema

export type CreatePackageTypeResponseBody = Static<typeof CreatePackageTypeResponseBodySchema>

export const CreateReturnLabelRequestBodySchema = Type.Object(
  {
    charge_event: Type.Optional(LabelChargeEventSchema),
    display_scheme: Type.Optional(
      Type.Intersect([DisplaySchemeSchema], {
        default: 'label',
        description: 'The display format that the label should be shown in.',
      }),
    ),
    label_download_type: Type.Optional(
      Type.Intersect([LabelDownloadTypeSchema], { default: 'url', writeOnly: true }),
    ),
    label_format: Type.Optional(
      Type.Intersect([LabelFormatSchema], {
        default: 'pdf',
        description:
          'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      }),
    ),
    label_image_id: Type.Optional(Type.Union([ImageIdSchema, Type.Null()])),
    label_layout: Type.Optional(
      Type.Intersect([LabelLayoutSchema], {
        default: '4x6',
        description:
          'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      }),
    ),
  },
  {
    ref: 'create_return_label_request_body',
    additionalProperties: false,
    description: 'A create return label request body',
  },
)

export type CreateReturnLabelRequestBody = Static<typeof CreateReturnLabelRequestBodySchema>

export const CreateReturnLabelResponseBodySchema = LabelSchema

export type CreateReturnLabelResponseBody = Static<typeof CreateReturnLabelResponseBodySchema>

export const CreateShipmentsRequestBodySchema = Type.Object(
  {
    shipments: Type.Array(AddressValidatingShipmentSchema, {
      minItems: 1,
      description: 'An array of shipments to be created.',
    }),
  },
  {
    ref: 'create_shipments_request_body',
    additionalProperties: false,
    description: 'A create shipments request body',
  },
)

export type CreateShipmentsRequestBody = Static<typeof CreateShipmentsRequestBodySchema>

export const CreateShipmentsResponseBodySchema = Type.Object(
  {
    has_errors: Type.Optional(
      Type.Boolean({
        description: 'Indicates if errors occured while creating the shipments',
        default: false,
      }),
    ),
    shipments: Type.Array(CreateAndValidateShipmentSchema, {
      description: 'An array of shipments that were created.',
    }),
  },
  {
    ref: 'create_shipments_response_body',
    additionalProperties: false,
    description: 'A create shipments response body',
  },
)

export type CreateShipmentsResponseBody = Static<typeof CreateShipmentsResponseBodySchema>

export const CreateTagResponseBodySchema = TagSchema

export type CreateTagResponseBody = Static<typeof CreateTagResponseBodySchema>

export const WarehouseSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'Timestamp that indicates when the warehouse was created',
        examples: ['2019-06-25T18:12:35.583Z'],
        readOnly: true,
      }),
    ),
    is_default: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Designates which single warehouse is the default on the account',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Name of the warehouse',
        examples: ['Zero Cool HQ'],
      }),
    ),
    origin_address: Type.Optional(AddressSchema),
    return_address: Type.Optional(AddressSchema),
    warehouse_id: Type.Optional(SeIdSchema),
  },
  { ref: 'warehouse', additionalProperties: false, description: 'A warehouse' },
)

export type Warehouse = Static<typeof WarehouseSchema>

export const CreateWarehouseRequestBodySchema = WarehouseSchema

export type CreateWarehouseRequestBody = Static<typeof CreateWarehouseRequestBodySchema>

export const CreateWarehouseResponseBodySchema = WarehouseSchema

export type CreateWarehouseResponseBody = Static<typeof CreateWarehouseResponseBodySchema>

export const WebhookEventSchema = Type.Union(
  [
    Type.Literal('batch'),
    Type.Literal('carrier_connected'),
    Type.Literal('order_source_refresh_complete'),
    Type.Literal('rate'),
    Type.Literal('report_complete'),
    Type.Literal('sales_orders_imported'),
    Type.Literal('track'),
  ],
  { ref: 'webhook_event', description: 'The possible webook event values' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const CreateWebhookRequestBodySchema = Type.Object(
  { event: WebhookEventSchema, url: UrlSchema },
  {
    ref: 'create_webhook_request_body',
    additionalProperties: false,
    description: 'A create webhook request body',
  },
)

export type CreateWebhookRequestBody = Static<typeof CreateWebhookRequestBodySchema>

export const WebhookSchema = Type.Object(
  {
    event: Type.Optional(WebhookEventSchema),
    url: Type.Optional(UrlSchema),
    webhook_id: Type.Optional(SeIdSchema),
  },
  { ref: 'webhook', additionalProperties: false, description: 'A webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const CreateWebhookResponseBodySchema = WebhookSchema

export type CreateWebhookResponseBody = Static<typeof CreateWebhookResponseBodySchema>

export const ErrorResponseBodySchema = Type.Object(
  {
    errors: Type.Array(ErrorSchema, {
      description: 'The errors associated with the failed API call',
      readOnly: true,
    }),
    request_id: UuidSchema,
  },
  {
    ref: 'error_response_body',
    additionalProperties: false,
    description: 'An error response body',
  },
)

export type ErrorResponseBody = Static<typeof ErrorResponseBodySchema>

export const PickupResourceIdSchema = Type.String({
  ref: 'pickup_resource_id',
  minLength: 4,
  description: 'Pickup Resource ID',
  examples: ['pik_3YcKU5zdtJuCqoeNwyqqbW'],
})

export type PickupResourceId = Static<typeof PickupResourceIdSchema>

export const DeleteScheduledPickupResponseBodySchema = Type.Object(
  { pickup_id: PickupResourceIdSchema },
  {
    ref: 'delete_scheduled_pickup_response_body',
    additionalProperties: false,
    description: 'A delete scheduled pickup response body',
  },
)

export type DeleteScheduledPickupResponseBody = Static<
  typeof DeleteScheduledPickupResponseBodySchema
>

export const DeletePickupByIdResponseBodySchema = Type.Intersect(
  [ErrorResponseBodySchema, DeleteScheduledPickupResponseBodySchema],
  { ref: 'delete_pickup_by_id_response_body' },
)

export type DeletePickupByIdResponseBody = Static<typeof DeletePickupByIdResponseBodySchema>

export const DhlExpressAccountSettingsSchema = Type.Object(
  {
    is_primary_account: Type.Optional(
      Type.Boolean({ description: 'Indicates if this is primary account' }),
    ),
    nickname: Type.Optional(Type.String({ minLength: 1, description: 'Account nickname' })),
    should_hide_account_number_on_archive_doc: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the account number should be hidden on the archive documentation',
      }),
    ),
  },
  {
    ref: 'dhl_express_account_settings',
    additionalProperties: false,
    description: 'A DHL Express account settings',
  },
)

export type DhlExpressAccountSettings = Static<typeof DhlExpressAccountSettingsSchema>

export const DhlExpressSettingsResponseBodySchema = DhlExpressAccountSettingsSchema

export type DhlExpressSettingsResponseBody = Static<typeof DhlExpressSettingsResponseBodySchema>

export const DisconnectInsurerResponseBodySchema = Type.Object(
  {},
  { ref: 'disconnect_insurer_response_body' },
)

export type DisconnectInsurerResponseBody = Static<typeof DisconnectInsurerResponseBodySchema>

export const DownloadFilePdfResponseBodySchema = Type.String({
  ref: 'download_file_pdf_response_body',
})

export type DownloadFilePdfResponseBody = Static<typeof DownloadFilePdfResponseBodySchema>

export const DownloadFilePngResponseBodySchema = Type.String({
  ref: 'download_file_png_response_body',
})

export type DownloadFilePngResponseBody = Static<typeof DownloadFilePngResponseBodySchema>

export const DownloadFileZplResponseBodySchema = Type.String({
  ref: 'download_file_zpl_response_body',
})

export type DownloadFileZplResponseBody = Static<typeof DownloadFileZplResponseBodySchema>

export const EmptyResponseBodySchema = Type.String({ ref: 'empty_response_body', maxLength: 0 })

export type EmptyResponseBody = Static<typeof EmptyResponseBodySchema>

export const RateEstimateOptionsSchema = Type.Object(
  {
    address_residential_indicator: Type.Optional(AddressResidentialIndicatorSchema),
    confirmation: Type.Optional(DeliveryConfirmationSchema),
    dimensions: Type.Optional(DimensionsSchema),
    from_city_locality: Type.Optional(
      Type.String({ minLength: 1, description: 'from postal code', examples: ['Austin'] }),
    ),
    from_country_code: Type.Optional(CountryCodeSchema),
    from_postal_code: Type.Optional(PostalCodeSchema),
    from_state_province: Type.Optional(
      Type.String({ minLength: 1, description: 'From state province', examples: ['Austin'] }),
    ),
    ship_date: Type.Optional(DateTimeSchema),
    to_city_locality: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The city locality the package is being shipped to',
        examples: ['Austin'],
      }),
    ),
    to_country_code: Type.Optional(CountryCodeSchema),
    to_postal_code: Type.Optional(PostalCodeSchema),
    to_state_province: Type.Optional(
      Type.String({ minLength: 1, description: 'To state province', examples: ['Houston'] }),
    ),
    weight: Type.Optional(WeightSchema),
  },
  { ref: 'rate_estimate_options' },
)

export type RateEstimateOptions = Static<typeof RateEstimateOptionsSchema>

export const RateEstimateByCarrierIdSchema = Type.Object(
  { carrier_id: Type.Optional(SeIdSchema) },
  { ref: 'rate_estimate_by_carrier_id' },
)

export type RateEstimateByCarrierId = Static<typeof RateEstimateByCarrierIdSchema>

export const RateEstimateByCarrierIdsSchema = Type.Object(
  {
    carrier_ids: Type.Optional(
      Type.Array(SeIdSchema, { minItems: 1, description: 'Array of Carrier Ids' }),
    ),
  },
  { ref: 'rate_estimate_by_carrier_ids' },
)

export type RateEstimateByCarrierIds = Static<typeof RateEstimateByCarrierIdsSchema>

export const EstimateRatesRequestBodySchema = Type.Union(
  [RateEstimateByCarrierIdSchema, RateEstimateByCarrierIdsSchema],
  { ref: 'estimate_rates_request_body', description: 'A rate estimate request body' },
)

export type EstimateRatesRequestBody = Static<typeof EstimateRatesRequestBodySchema>

export const RateEstimateSchema = Type.Object(
  {
    carrier_code: Type.String({ minLength: 1, description: 'carrier code', readOnly: true }),
    carrier_delivery_days: Type.Optional(
      Type.String({ minLength: 1, description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: Type.String({
      minLength: 1,
      description: 'carrier friendly name',
      readOnly: true,
    }),
    carrier_id: SeIdSchema,
    carrier_nickname: Type.String({
      minLength: 1,
      description: 'carrier nickname',
      readOnly: true,
    }),
    confirmation_amount: MonetaryValueSchema,
    delivery_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        examples: [5],
        readOnly: true,
      }),
    ),
    error_messages: Type.Array(
      Type.String({ minLength: 0, description: 'error message', readOnly: true }),
      { minItems: 0, description: 'The error messages', readOnly: true },
    ),
    estimated_delivery_date: Type.Optional(DateSchema),
    guaranteed_service: Type.Boolean({
      description: 'Indicates if the rate is guaranteed.',
      readOnly: true,
    }),
    insurance_amount: MonetaryValueSchema,
    negotiated_rate: Type.Boolean({
      description: 'Indicates if the rates been negotiated',
      readOnly: true,
    }),
    other_amount: MonetaryValueSchema,
    package_type: Type.Union([
      Type.String({
        minLength: 1,
        description: 'package type that this rate was estimated for',
        examples: ['package'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    rate_type: RateTypeSchema,
    service_code: Type.String({
      minLength: 1,
      description: 'service code for the rate',
      readOnly: true,
    }),
    service_type: Type.String({ minLength: 1, description: 'service type', readOnly: true }),
    ship_date: Type.Optional(
      Type.String({ format: 'date-time', minLength: 1, description: 'ship date', readOnly: true }),
    ),
    shipping_amount: MonetaryValueSchema,
    tax_amount: Type.Optional(MonetaryValueSchema),
    trackable: Type.Boolean({ description: 'Indicates if rate is trackable', readOnly: true }),
    validation_status: ValidationStatusSchema,
    warning_messages: Type.Array(
      Type.String({ minLength: 0, description: 'warning message', readOnly: true }),
      { minItems: 0, description: 'The warning messages', readOnly: true },
    ),
    zone: Type.Union([
      Type.Integer({
        minimum: 0,
        description:
          'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
        examples: [6],
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'rate_estimate', additionalProperties: false, description: 'A rate estimate' },
)

export type RateEstimate = Static<typeof RateEstimateSchema>

export const EstimateRatesResponseBodySchema = Type.Array(RateEstimateSchema, {
  ref: 'estimate_rates_response_body',
  description: 'A rate estimate response body',
})

export type EstimateRatesResponseBody = Static<typeof EstimateRatesResponseBodySchema>

export const FedexPickupTypeSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('regular_pickup'),
    Type.Literal('request_courier'),
    Type.Literal('drop_box'),
    Type.Literal('business_service_center'),
    Type.Literal('station'),
  ],
  {
    ref: 'fedex_pickup_type',
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
  },
)

export type FedexPickupType = Static<typeof FedexPickupTypeSchema>

export const SmartPostHubSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('allentown_pa'),
    Type.Literal('atlanta_ga'),
    Type.Literal('baltimore_md'),
    Type.Literal('charlotte_nc'),
    Type.Literal('chino_ca'),
    Type.Literal('dallas_tx'),
    Type.Literal('denver_co'),
    Type.Literal('detroit_mi'),
    Type.Literal('edison_nj'),
    Type.Literal('grove_city_oh'),
    Type.Literal('groveport_oh'),
    Type.Literal('houston_tx'),
    Type.Literal('indianapolis_in'),
    Type.Literal('kansas_city_ks'),
    Type.Literal('los_angeles_ca'),
    Type.Literal('martinsburg_wv'),
    Type.Literal('memphis_tn'),
    Type.Literal('minneapolis_mn'),
    Type.Literal('new_berlin_wi'),
    Type.Literal('northborough_ma'),
    Type.Literal('orlando_fl'),
    Type.Literal('phoneix_az'),
    Type.Literal('pittsburgh_pa'),
    Type.Literal('reno_nv'),
    Type.Literal('sacramento_ca'),
    Type.Literal('salt_lake_city_ut'),
    Type.Literal('seattle_wa'),
    Type.Literal('st_louis_mo'),
    Type.Literal('windsor_ct'),
    Type.Literal('newark_ny'),
    Type.Literal('south_brunswick_nj'),
    Type.Literal('scranton_pa'),
    Type.Literal('wheeling_il'),
  ],
  { ref: 'smart_post_hub', description: 'The possible smart post hub values' },
)

export type SmartPostHub = Static<typeof SmartPostHubSchema>

export const FedexAccountSettingsSchema = Type.Object(
  {
    is_primary_account: Type.Optional(Type.Boolean()),
    letterhead_image: Type.Optional(Type.String()),
    nickname: Type.Optional(Type.String({ minLength: 1, description: 'Account nickname' })),
    pickup_type: Type.Optional(FedexPickupTypeSchema),
    signature_image: Type.Optional(Type.String()),
    smart_post_endorsement: Type.Optional(AncillaryServiceEndorsementSchema),
    smart_post_hub: Type.Optional(SmartPostHubSchema),
  },
  {
    ref: 'fedex_account_settings',
    additionalProperties: false,
    description: 'A Fedex account settings request body',
  },
)

export type FedexAccountSettings = Static<typeof FedexAccountSettingsSchema>

export const FedexAccountSettingsRequestBodySchema = FedexAccountSettingsSchema

export type FedexAccountSettingsRequestBody = Static<typeof FedexAccountSettingsRequestBodySchema>

export const FedexSettingsResponseBodySchema = FedexAccountSettingsRequestBodySchema

export type FedexSettingsResponseBody = Static<typeof FedexSettingsResponseBodySchema>

export const GetBatchByExternalIdResponseBodySchema = BatchSchema

export type GetBatchByExternalIdResponseBody = Static<typeof GetBatchByExternalIdResponseBodySchema>

export const GetBatchByIdResponseBodySchema = BatchSchema

export type GetBatchByIdResponseBody = Static<typeof GetBatchByIdResponseBodySchema>

export const GetCarrierByIdResponseBodySchema = CarrierSchema

export type GetCarrierByIdResponseBody = Static<typeof GetCarrierByIdResponseBodySchema>

export const GetCarrierOptionsResponseBodySchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(CarrierAdvancedOptionSchema, {
        description: 'AN array of carrier options',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'get_carrier_options_response_body',
    additionalProperties: false,
    description: 'A carrier list options response body',
  },
)

export type GetCarrierOptionsResponseBody = Static<typeof GetCarrierOptionsResponseBodySchema>

export const UpsPickupTypeSchema = Type.Union(
  [
    Type.Literal('daily_pickup'),
    Type.Literal('occasional_pickup'),
    Type.Literal('customer_counter'),
  ],
  { ref: 'ups_pickup_type', description: 'The possible ups pickup type values' },
)

export type UpsPickupType = Static<typeof UpsPickupTypeSchema>

export const UpsAccountSettingsSchema = Type.Object(
  {
    account_postal_code: Type.Optional(
      Type.String({ minLength: 5, description: 'account postal code' }),
    ),
    invoice: Type.Optional(UpsInvoiceSchema),
    is_primary_account: Type.Optional(
      Type.Boolean({ description: 'Indicates if this is the primary UPS account' }),
    ),
    mail_innovations_cost_center: Type.Optional(
      Type.String({ minLength: 0, description: 'mail innovations cost center' }),
    ),
    mail_innovations_endorsement: Type.Optional(AncillaryServiceEndorsementSchema),
    nickname: Type.Optional(Type.String({ minLength: 1, description: 'nickname' })),
    pickup_type: Type.Optional(UpsPickupTypeSchema),
    use_carbon_neutral_shipping_program: Type.Optional(
      Type.Boolean({ description: 'The use carbon neutral shipping program' }),
    ),
    use_consolidation_services: Type.Optional(
      Type.Boolean({ description: 'The use consolidation services' }),
    ),
    use_ground_freight_pricing: Type.Optional(
      Type.Boolean({ description: 'The use ground freight pricing' }),
    ),
    use_negotiated_rates: Type.Optional(Type.Boolean({ description: 'The use negotiated rates' })),
    use_order_number_on_mail_innovations_labels: Type.Optional(
      Type.Boolean({ description: 'The use order number on mail innovations labels' }),
    ),
  },
  { ref: 'ups_account_settings', additionalProperties: false, description: 'UPS account settings' },
)

export type UpsAccountSettings = Static<typeof UpsAccountSettingsSchema>

export const UpsSettingsResponseBodySchema = UpsAccountSettingsSchema

export type UpsSettingsResponseBody = Static<typeof UpsSettingsResponseBodySchema>

export const GetCarrierSettingsResponseBodySchema = Type.Union(
  [
    DhlExpressSettingsResponseBodySchema,
    FedexSettingsResponseBodySchema,
    UpsSettingsResponseBodySchema,
  ],
  { ref: 'get_carrier_settings_response_body' },
)

export type GetCarrierSettingsResponseBody = Static<typeof GetCarrierSettingsResponseBodySchema>

export const ListCarriersResponseBodySchema = Type.Object(
  {
    carriers: Type.Array(CarrierSchema, {
      description: 'The carrier response body',
      readOnly: true,
    }),
  },
  {
    ref: 'list_carriers_response_body',
    additionalProperties: false,
    description: 'A carrier list response body',
  },
)

export type ListCarriersResponseBody = Static<typeof ListCarriersResponseBodySchema>

export const GetCarriersResponseBodySchema = Type.Intersect(
  [ListCarriersResponseBodySchema, ErrorResponseBodySchema],
  { ref: 'get_carriers_response_body' },
)

export type GetCarriersResponseBody = Static<typeof GetCarriersResponseBodySchema>

export const GetInsuranceBalanceResponseBodySchema = MonetaryValueSchema

export type GetInsuranceBalanceResponseBody = Static<typeof GetInsuranceBalanceResponseBodySchema>

export const GetLabelByExternalShipmentIdResponseBodySchema = LabelSchema

export type GetLabelByExternalShipmentIdResponseBody = Static<
  typeof GetLabelByExternalShipmentIdResponseBodySchema
>

export const GetLabelByIdResponseBodySchema = LabelSchema

export type GetLabelByIdResponseBody = Static<typeof GetLabelByIdResponseBodySchema>

export const GetManifestByIdResponseBodySchema = ManifestSchema

export type GetManifestByIdResponseBody = Static<typeof GetManifestByIdResponseBodySchema>

export const GetPackageTypeByIdResponseBodySchema = PackageTypeSchema

export type GetPackageTypeByIdResponseBody = Static<typeof GetPackageTypeByIdResponseBodySchema>

export const PickupWindowSchema = Type.Object(
  { end_at: DateTimeSchema, start_at: DateTimeSchema },
  {
    ref: 'pickup_window',
    description: 'The desired time range for the package pickup.',
    writeOnly: true,
  },
)

export type PickupWindow = Static<typeof PickupWindowSchema>

export const PickupWindowsSchema = Type.Object(
  { end_at: Type.Optional(DateTimeSchema), start_at: Type.Optional(DateTimeSchema) },
  { ref: 'pickup_windows' },
)

export type PickupWindows = Static<typeof PickupWindowsSchema>

export const PickupSchema = Type.Object(
  {
    cancelled_at: Type.Optional(DateTimeSchema),
    carrier_id: Type.Optional(SeIdSchema),
    confirmation_number: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The carrier confirmation number for the scheduled pickup.',
          examples: ['292513CL4A3'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    contact_details: Type.Optional(ContactDetailsSchema),
    created_at: Type.Optional(DateTimeSchema),
    label_ids: Type.Optional(
      Type.Array(SeIdSchema, {
        description: 'Label IDs that will be included in the pickup request',
      }),
    ),
    pickup_address: Type.Optional(AddressSchema),
    pickup_id: Type.Optional(PickupResourceIdSchema),
    pickup_notes: Type.Optional(
      Type.String({
        minLength: 0,
        description: 'Used by some carriers to give special instructions for a package pickup',
      }),
    ),
    pickup_window: Type.Optional(PickupWindowSchema),
    pickup_windows: Type.Optional(
      Type.Array(PickupWindowsSchema, {
        description:
          'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
        readOnly: true,
      }),
    ),
    warehouse_id: Type.Optional(SeIdSchema),
  },
  {
    ref: 'pickup',
    additionalProperties: false,
    description: 'The information necessary to schedule a package pickup\n',
  },
)

export type Pickup = Static<typeof PickupSchema>

export const PickupResponseBodySchema = PickupSchema

export type PickupResponseBody = Static<typeof PickupResponseBodySchema>

export const GetPickupByIdResponseBodySchema = Type.Intersect(
  [PickupResponseBodySchema, ErrorResponseBodySchema],
  { ref: 'get_pickup_by_id_response_body' },
)

export type GetPickupByIdResponseBody = Static<typeof GetPickupByIdResponseBodySchema>

export const PaginationLinkSchema = Type.Object(
  { first: LinkSchema, last: LinkSchema, next: OptionalLinkSchema, prev: OptionalLinkSchema },
  {
    ref: 'pagination_link',
    additionalProperties: false,
    description: 'Helpful links to other pages of results',
  },
)

export type PaginationLink = Static<typeof PaginationLinkSchema>

export const ListPickupResponseBodySchema = Type.Object(
  {
    links: PaginationLinkSchema,
    page: Type.Integer({
      minimum: 1,
      description: 'Current page of the list pickups results',
      examples: [3],
      readOnly: true,
    }),
    pages: Type.Integer({
      minimum: 1,
      description: 'Total number of pages for list pickups results',
      examples: [4],
      readOnly: true,
    }),
    pickups: Type.Array(PickupSchema, {
      description: "An array of pickups associated with the user's account.",
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The total number of pickups returned',
      examples: [3],
      readOnly: true,
    }),
  },
  {
    ref: 'list_pickup_response_body',
    additionalProperties: false,
    description: 'A list pickup response body',
  },
)

export type ListPickupResponseBody = Static<typeof ListPickupResponseBodySchema>

export const GetPickupsResponseBodySchema = Type.Intersect(
  [ListPickupResponseBodySchema, ErrorResponseBodySchema],
  { ref: 'get_pickups_response_body' },
)

export type GetPickupsResponseBody = Static<typeof GetPickupsResponseBodySchema>

export const GetRateByIdResponseBodySchema = RateSchema

export type GetRateByIdResponseBody = Static<typeof GetRateByIdResponseBodySchema>

export const GetServicePointByIdResponseBodySchema = Type.Object(
  {
    service_point: Type.Optional(
      Type.Object({
        address_line1: Type.Optional(Type.String({ examples: ['PLACE DU CANADA'] })),
        carrier_code: Type.Optional(Type.String({ examples: ['chronopost'] })),
        city_locality: Type.Optional(Type.String({ examples: ['TRUN'] })),
        company_name: Type.Optional(Type.String({ examples: ['My fancy company name'] })),
        country_code: Type.Optional(Type.String({ examples: ['FR'] })),
        features: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('drop_off_point'),
              Type.Literal('pickup_point'),
              Type.Literal('print_services'),
              Type.Literal('after_hours_locker'),
              Type.Literal('after_hours_dropbox'),
            ]),
          ),
        ),
        hours_of_operation: Type.Optional(
          Type.Object({
            friday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            monday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            saturday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            sunday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            thursday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            tuesday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
            wednesday: Type.Optional(
              Type.Array(
                Type.Object({
                  close: Type.Optional(Type.String({ examples: ['12:00'] })),
                  open: Type.Optional(Type.String({ examples: ['09:15'] })),
                }),
              ),
            ),
          }),
        ),
        lat: Type.Optional(Type.Number({ examples: [48.842608] })),
        long: Type.Optional(Type.Number({ examples: [0.032875] })),
        phone_number: Type.Optional(Type.String({ examples: ['555-555-5555'] })),
        postal_code: Type.Optional(Type.String({ examples: ['61160'] })),
        service_codes: Type.Optional(Type.Array(Type.String())),
        service_point_id: Type.Optional(Type.String({ examples: ['614940'] })),
        state_province: Type.Optional(Type.String({ examples: ['TRUN'] })),
      }),
    ),
  },
  {
    ref: 'get_service_point_by_id_response_body',
    description: 'A get service point by ID response body',
  },
)

export type GetServicePointByIdResponseBody = Static<typeof GetServicePointByIdResponseBodySchema>

export const GetServicePointsRequestBodySchema = Type.Object(
  {
    address: Type.Optional(
      Type.Object(
        {
          address_line1: Type.Optional(Type.String()),
          address_line2: Type.Optional(Type.String()),
          address_line3: Type.Optional(Type.String()),
          city_locality: Type.Optional(Type.String()),
          country_code: Type.String(),
          postal_code: Type.Optional(Type.String()),
          state_province: Type.Optional(Type.String()),
        },
        { description: 'Structured address to search by.' },
      ),
    ),
    address_query: Type.Optional(
      Type.String({
        description: 'Unstructured text to search for service points by.',
        examples: ['177A Bleecker Street New York'],
      }),
    ),
    lat: Type.Optional(
      Type.Number({
        description:
          'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
        examples: [48.874518928233094],
      }),
    ),
    long: Type.Optional(
      Type.Number({
        description:
          'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
        examples: [2.3591775711639404],
      }),
    ),
    max_results: Type.Optional(
      Type.Integer({
        description: 'The maximum number of service points to return',
        examples: [25],
      }),
    ),
    providers: Type.Array(
      Type.Object({
        carrier_id: Type.Optional(
          Type.String({
            description: 'Uniquely identifies a carrier connection',
            examples: ['se-123456'],
          }),
        ),
        service_code: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Uniquely identifies a shipping service',
              examples: ['chronoclassic'],
            }),
          ),
        ),
      }),
      { description: 'An array of shipping service providers and service codes' },
    ),
    radius: Type.Optional(
      Type.Integer({ description: 'Search radius in kilometers', examples: [500] }),
    ),
  },
  {
    ref: 'get_service_points_request_body',
    description:
      'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
  },
)

export type GetServicePointsRequestBody = Static<typeof GetServicePointsRequestBodySchema>

export const GetServicePointsRequestSchema = Type.Union([GetServicePointsRequestBodySchema], {
  ref: 'get_service_points_request',
})

export type GetServicePointsRequest = Static<typeof GetServicePointsRequestSchema>

export const GetShipmentByExternalIdResponseBodySchema = ShipmentSchema

export type GetShipmentByExternalIdResponseBody = Static<
  typeof GetShipmentByExternalIdResponseBodySchema
>

export const GetShipmentByIdResponseBodySchema = ShipmentSchema

export type GetShipmentByIdResponseBody = Static<typeof GetShipmentByIdResponseBodySchema>

export const StatusCodeSchema = Type.Union(
  [
    Type.Literal('un'),
    Type.Literal('ac'),
    Type.Literal('it'),
    Type.Literal('de'),
    Type.Literal('ex'),
    Type.Literal('at'),
    Type.Literal('ny'),
  ],
  {
    ref: 'status_code',
    description:
      'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
    readOnly: true,
  },
)

export type StatusCode = Static<typeof StatusCodeSchema>

export const TrackEventSchema = Type.Object(
  {
    carrier_detail_code: Type.String({
      minLength: 1,
      description: 'Carrier detail code',
      examples: ['OT'],
      readOnly: true,
    }),
    carrier_occurred_at: Type.Optional(DateTimeSchema),
    carrier_status_code: Type.String({
      minLength: 1,
      description: 'Carrier status code',
      examples: [1],
      readOnly: true,
    }),
    carrier_status_description: Type.String({
      minLength: 0,
      description: 'carrier status description',
      examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
      readOnly: true,
    }),
    city_locality: Type.String({
      minLength: 0,
      description: 'City locality',
      examples: ['AUSTIN'],
      readOnly: true,
    }),
    company_name: Type.Optional(
      Type.String({
        minLength: 0,
        description: 'Company Name',
        examples: ['Stamps.com'],
        readOnly: true,
      }),
    ),
    country_code: Type.Optional(CountryCodeSchema),
    description: Type.Optional(
      Type.String({
        minLength: 0,
        description: 'Event description',
        examples: ['Delivered, In/At Mailbox'],
        readOnly: true,
      }),
    ),
    event_code: Type.Optional(Type.String({ minLength: 0, description: 'Event Code' })),
    latitude: Type.Optional(
      Type.Number({
        minimum: -90,
        maximum: 90,
        description: 'Latitude coordinate of tracking event.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        minimum: -180,
        maximum: 180,
        description: 'Longitude coordinate of tracking event.',
      }),
    ),
    occurred_at: DateTimeSchema,
    postal_code: Type.String({
      minLength: 0,
      description: 'Postal code',
      examples: [78756],
      readOnly: true,
    }),
    signer: Type.Optional(
      Type.String({ minLength: 0, description: 'Signer information', readOnly: true }),
    ),
    state_province: Type.String({
      minLength: 2,
      description: 'State province',
      examples: ['TX'],
      readOnly: true,
    }),
    status_code: StatusCodeSchema,
    status_description: Type.String({
      minLength: 1,
      description: 'Event Status Description',
      examples: ['In Transit'],
      readOnly: true,
    }),
  },
  { ref: 'track_event', additionalProperties: false, description: 'A track event' },
)

export type TrackEvent = Static<typeof TrackEventSchema>

export const TrackingInformationSchema = Type.Object(
  {
    actual_delivery_date: Type.Optional(DateTimeSchema),
    carrier_code: Type.Optional(CarrierCodeSchema),
    carrier_detail_code: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Carrier detail code',
        examples: ['OT'],
        readOnly: true,
      }),
    ),
    carrier_id: Type.Optional(SeIdSchema),
    carrier_status_code: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Carrier status code',
        examples: [1],
        readOnly: true,
      }),
    ),
    carrier_status_description: Type.Optional(
      Type.String({
        minLength: 0,
        description: 'carrier status description',
        examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
        readOnly: true,
      }),
    ),
    estimated_delivery_date: Type.Optional(DateTimeSchema),
    events: Type.Optional(
      Type.Array(TrackEventSchema, {
        description: 'The events that have occured during the lifetime of this tracking number.',
        readOnly: true,
      }),
    ),
    exception_description: Type.Optional(
      Type.String({ minLength: 0, description: 'Exception description', readOnly: true }),
    ),
    ship_date: Type.Optional(DateTimeSchema),
    status_code: Type.Optional(StatusCodeSchema),
    status_description: Type.Optional(
      Type.String({
        minLength: 0,
        description: 'Status description',
        examples: ['Delivered'],
        readOnly: true,
      }),
    ),
    tracking_number: Type.Optional(TrackingNumberSchema),
    tracking_url: Type.Optional(
      Type.String({
        description: 'Carrier Tracking Url, if available',
        examples: ['https://www.fedex.com/fedextrack/?action=track&trackingnumber=1234'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'tracking_information',
    additionalProperties: false,
    description: 'A tracking information resource',
  },
)

export type TrackingInformation = Static<typeof TrackingInformationSchema>

export const GetTrackingLogFromLabelResponseBodySchema = TrackingInformationSchema

export type GetTrackingLogFromLabelResponseBody = Static<
  typeof GetTrackingLogFromLabelResponseBodySchema
>

export const GetTrackingLogResponseBodySchema = TrackingInformationSchema

export type GetTrackingLogResponseBody = Static<typeof GetTrackingLogResponseBodySchema>

export const GetWarehouseByIdResponseBodySchema = WarehouseSchema

export type GetWarehouseByIdResponseBody = Static<typeof GetWarehouseByIdResponseBodySchema>

export const GetWebhookByIdResponseBodySchema = WebhookSchema

export type GetWebhookByIdResponseBody = Static<typeof GetWebhookByIdResponseBodySchema>

export const ListBatchErrorsResponseBodySchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(BatchResponseErrorSchema, {
        description: 'The errors currently associated with the batch',
        readOnly: true,
        default: [],
      }),
    ),
    links: PaginationLinkSchema,
  },
  {
    ref: 'list_batch_errors_response_body',
    additionalProperties: false,
    description: 'A batch errors response body',
  },
)

export type ListBatchErrorsResponseBody = Static<typeof ListBatchErrorsResponseBodySchema>

export const ListBatchesResponseBodySchema = Type.Object(
  {
    batches: Type.Array(BatchSchema, { minItems: 0, description: 'Batch List', readOnly: true }),
    links: PaginationLinkSchema,
    page: Type.Integer({
      minimum: 1,
      description: 'The page that is currently being read',
      examples: [1],
      readOnly: true,
    }),
    pages: Type.Integer({
      minimum: 1,
      description: 'The total number of batch pages the API call returned',
      examples: [10],
      readOnly: true,
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The total number of batches the API call returned',
      examples: [10],
      readOnly: true,
    }),
  },
  {
    ref: 'list_batches_response_body',
    additionalProperties: false,
    description: 'A list batch response body',
  },
)

export type ListBatchesResponseBody = Static<typeof ListBatchesResponseBodySchema>

export const ListCarrierPackageTypesResponseBodySchema = Type.Object(
  {
    packages: Type.Optional(
      Type.Array(PackageTypeSchema, {
        description: 'An array of custom package types',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'list_carrier_package_types_response_body',
    additionalProperties: false,
    description: 'A list carrier package types response body',
  },
)

export type ListCarrierPackageTypesResponseBody = Static<
  typeof ListCarrierPackageTypesResponseBodySchema
>

export const ListCarrierServicesResponseBodySchema = Type.Object(
  {
    services: Type.Optional(
      Type.Array(ServiceSchema, {
        description: 'An array of services associated with the carrier',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'list_carrier_services_response_body',
    additionalProperties: false,
    description: 'A carrier list services response body',
  },
)

export type ListCarrierServicesResponseBody = Static<typeof ListCarrierServicesResponseBodySchema>

export const PagedListResponseBodySchema = Type.Object(
  {
    links: PaginationLinkSchema,
    page: Type.Integer({
      minimum: 1,
      description:
        'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
      examples: [1],
    }),
    pages: Type.Integer({
      minimum: 0,
      description:
        'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
      examples: [4],
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The total number of items across all pages of results',
      examples: [2750],
    }),
  },
  {
    ref: 'paged_list_response_body',
    description:
      'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
  },
)

export type PagedListResponseBody = Static<typeof PagedListResponseBodySchema>

export const ListLabelsResponseBodySchema = PagedListResponseBodySchema

export type ListLabelsResponseBody = Static<typeof ListLabelsResponseBodySchema>

export const ListManifestsResponseBodySchema = Type.Object(
  {
    links: PaginationLinkSchema,
    manifests: Type.Optional(
      Type.Array(ManifestSchema, {
        description: 'The list of available manifests',
        readOnly: true,
        default: [],
      }),
    ),
    page: Type.Integer({
      minimum: 1,
      description: 'Current page of the list manifests results',
      examples: [3],
      readOnly: true,
    }),
    pages: Type.Integer({
      minimum: 1,
      description: 'Total number of pages for list manifests results',
      examples: [4],
      readOnly: true,
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The total number of manifests returned',
      examples: [3],
      readOnly: true,
    }),
  },
  {
    ref: 'list_manifests_response_body',
    additionalProperties: false,
    description: 'A list manifests response body',
  },
)

export type ListManifestsResponseBody = Static<typeof ListManifestsResponseBodySchema>

export const ListPackageTypesResponseBodySchema = Type.Object(
  {
    packages: Type.Optional(
      Type.Array(PackageTypeSchema, {
        description: 'An array of custom package types',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'list_package_types_response_body',
    additionalProperties: false,
    description: 'A list package types response body',
  },
)

export type ListPackageTypesResponseBody = Static<typeof ListPackageTypesResponseBodySchema>

export const ListServicePointsResponseBodySchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The errors associated with the failed API call',
        readOnly: true,
      }),
    ),
    lat: Type.Optional(Type.Number({ examples: [48.842608] })),
    long: Type.Optional(Type.Number({ examples: [0.032875] })),
    service_points: Type.Optional(
      Type.Array(
        Type.Object({
          address_line1: Type.Optional(Type.String({ examples: ['PLACE DU CANADA'] })),
          carrier_code: Type.Optional(Type.String({ examples: ['chronopost'] })),
          city_locality: Type.Optional(Type.String({ examples: ['TRUN'] })),
          company_name: Type.Optional(Type.String({ examples: ['My fancy company name'] })),
          country_code: Type.Optional(Type.String({ examples: ['FR'] })),
          distance_in_meters: Type.Optional(Type.Number({ examples: [728.9959308847579] })),
          features: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('drop_off_point'),
                Type.Literal('pickup_point'),
                Type.Literal('print_services'),
                Type.Literal('after_hours_locker'),
                Type.Literal('after_hours_dropbox'),
              ]),
            ),
          ),
          hours_of_operation: Type.Optional(
            Type.Object({
              friday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              monday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              saturday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              sunday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              thursday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              tuesday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
              wednesday: Type.Optional(
                Type.Array(
                  Type.Object({
                    close: Type.Optional(Type.String({ examples: ['12:00'] })),
                    open: Type.Optional(Type.String({ examples: ['09:15'] })),
                  }),
                ),
              ),
            }),
          ),
          lat: Type.Optional(Type.Number({ examples: [48.842608] })),
          long: Type.Optional(Type.Number({ examples: [0.032875] })),
          phone_number: Type.Optional(Type.String({ examples: ['555-555-5555'] })),
          postal_code: Type.Optional(Type.String({ examples: ['61160'] })),
          service_codes: Type.Optional(Type.Array(Type.String({ examples: ['chronoclassic'] }))),
          service_point_id: Type.Optional(Type.String({ examples: ['614940'] })),
          state_province: Type.Optional(Type.String({ examples: ['TRUN'] })),
        }),
      ),
    ),
  },
  { ref: 'list_service_points_response_body', description: 'A list service points response body' },
)

export type ListServicePointsResponseBody = Static<typeof ListServicePointsResponseBodySchema>

export const ListShipmentRatesResponseBodySchema = RatesInformationSchema

export type ListShipmentRatesResponseBody = Static<typeof ListShipmentRatesResponseBodySchema>

export const ListShipmentsResponseBodySchema = Type.Object(
  {
    links: PaginationLinkSchema,
    page: Type.Integer({ minimum: 1, examples: ['????'], readOnly: true }),
    pages: Type.Integer({ minimum: 1, readOnly: true }),
    shipments: Type.Array(ShipmentSchema, {
      description: 'The list of shipments returned by the api call',
      readOnly: true,
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'Total number of shipments returned by the api call',
      examples: [1990],
      readOnly: true,
    }),
  },
  {
    ref: 'list_shipments_response_body',
    additionalProperties: false,
    description: 'A list shipment response body',
  },
)

export type ListShipmentsResponseBody = Static<typeof ListShipmentsResponseBodySchema>

export const ListTagsResponseBodySchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(TagSchema, { description: 'The array of tags returned by the API call' }),
    ),
  },
  {
    ref: 'list_tags_response_body',
    additionalProperties: false,
    description: 'Response body from a successful GET /tags API call',
  },
)

export type ListTagsResponseBody = Static<typeof ListTagsResponseBodySchema>

export const ListWarehousesResponseBodySchema = Type.Object(
  {
    warehouses: Type.Array(WarehouseSchema, {
      description: 'The array of warehouses returned by the API call',
      readOnly: true,
    }),
  },
  {
    ref: 'list_warehouses_response_body',
    additionalProperties: false,
    description: 'A warehouse list response body',
  },
)

export type ListWarehousesResponseBody = Static<typeof ListWarehousesResponseBodySchema>

export const ListWebhooksResponseBodySchema = Type.Array(WebhookSchema, {
  ref: 'list_webhooks_response_body',
  description: 'A webhook list response body',
})

export type ListWebhooksResponseBody = Static<typeof ListWebhooksResponseBodySchema>

export const NormalizedEntitySchema = Type.Object(
  {},
  {
    ref: 'normalized_entity',
    description:
      'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
  },
)

export type NormalizedEntity = Static<typeof NormalizedEntitySchema>

export const ParseAddressRequestBodySchema = Type.Object(
  {
    address: Type.Optional(PartialAddressSchema),
    text: Type.String({
      minLength: 1,
      description: 'The unstructured text that contains address-related entities',
      examples: [
        'Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.',
      ],
    }),
  },
  {
    ref: 'parse_address_request_body',
    additionalProperties: false,
    description:
      "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  },
)

export type ParseAddressRequestBody = Static<typeof ParseAddressRequestBodySchema>

export const RecognizedEntitySchema = Type.Object(
  {
    end_index: Type.Integer({
      minimum: 0,
      description: 'The index of the last character of this entity within the original text',
    }),
    result: Type.Optional(NormalizedEntitySchema),
    score: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
    }),
    start_index: Type.Integer({
      minimum: 0,
      description: 'The index of the first character of this entity within the original text',
    }),
    text: Type.String({
      minLength: 1,
      description: 'The substring from the original text that was recognized as this entity',
    }),
    type: Type.String({
      minLength: 1,
      description: 'The Entity type (e.g. "weight", "person", "address_line1", etc.)',
    }),
  },
  {
    ref: 'recognized_entity',
    additionalProperties: false,
    description:
      'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
  },
)

export type RecognizedEntity = Static<typeof RecognizedEntitySchema>

export const ParseAddressResponseBodySchema = Type.Object(
  {
    address: PartialAddressSchema,
    entities: Type.Array(RecognizedEntitySchema, {
      minItems: 0,
      description:
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
    }),
    score: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
  },
  {
    ref: 'parse_address_response_body',
    additionalProperties: false,
    description:
      'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  },
)

export type ParseAddressResponseBody = Static<typeof ParseAddressResponseBodySchema>

export const ParseShipmentRequestBodySchema = Type.Object(
  {
    shipment: Type.Optional(PartialShipmentSchema),
    text: Type.String({
      minLength: 1,
      description: 'The unstructured text that contains shipping-related entities',
      examples: [
        "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
      ],
    }),
  },
  {
    ref: 'parse_shipment_request_body',
    additionalProperties: false,
    description:
      'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  },
)

export type ParseShipmentRequestBody = Static<typeof ParseShipmentRequestBodySchema>

export const ParseShipmentResponseBodySchema = Type.Object(
  {
    entities: Type.Array(RecognizedEntitySchema, {
      minItems: 0,
      description:
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
    }),
    score: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
    shipment: PartialShipmentSchema,
  },
  {
    ref: 'parse_shipment_response_body',
    additionalProperties: false,
    description:
      'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  },
)

export type ParseShipmentResponseBody = Static<typeof ParseShipmentResponseBodySchema>

export const ProcessBatchRequestBodySchema = Type.Object(
  {
    display_scheme: Type.Optional(
      Type.Intersect([DisplaySchemeSchema], {
        default: 'label',
        description: 'The display format that the label should be shown in.',
      }),
    ),
    label_format: Type.Optional(Type.Intersect([LabelFormatSchema], { default: 'pdf' })),
    label_layout: Type.Optional(Type.Intersect([LabelLayoutSchema], { default: '4x6' })),
    ship_date: Type.Optional(DateTimeSchema),
  },
  {
    ref: 'process_batch_request_body',
    additionalProperties: false,
    description: 'A process batch request body',
  },
)

export type ProcessBatchRequestBody = Static<typeof ProcessBatchRequestBodySchema>

export const RedirectSchema = Type.Literal('shipengine-dashboard', {
  ref: 'redirect',
  description: 'The resource to return a redirect URL to.',
})

export type Redirect = Static<typeof RedirectSchema>

export const RemoveFromBatchRequestBodySchema = ModifyBatchSchema

export type RemoveFromBatchRequestBody = Static<typeof RemoveFromBatchRequestBodySchema>

export const SchedulePickupRequestBodySchema = PickupSchema

export type SchedulePickupRequestBody = Static<typeof SchedulePickupRequestBodySchema>

export const SchedulePickupResponseBodySchema = Type.Intersect(
  [PickupSchema, ErrorResponseBodySchema],
  { ref: 'schedule_pickup_response_body' },
)

export type SchedulePickupResponseBody = Static<typeof SchedulePickupResponseBodySchema>

export const ShipmentsSortBySchema = Type.Union(
  [Type.Literal('modified_at'), Type.Literal('created_at')],
  { ref: 'shipments_sort_by', description: 'The possible shipments sort by values' },
)

export type ShipmentsSortBy = Static<typeof ShipmentsSortBySchema>

export const SortDirSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'sort_dir',
  description:
    'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
})

export type SortDir = Static<typeof SortDirSchema>

export const TagNameSchema = Type.String({
  ref: 'tag_name',
  minLength: 1,
  description:
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  examples: ['Fragile'],
})

export type TagName = Static<typeof TagNameSchema>

export const TagShipmentResponseBodySchema = Type.Object(
  { shipment_id: SeIdSchema, tag: TagSchema },
  {
    ref: 'tag_shipment_response_body',
    additionalProperties: false,
    description: 'A shipment add tag response body',
  },
)

export type TagShipmentResponseBody = Static<typeof TagShipmentResponseBodySchema>

export const TokensGetEphemeralTokenResponseBodyYamlSchema = Type.Object(
  {
    redirect_url: Type.Optional(
      Type.String({ description: 'The redirect url formatted with the requested token.' }),
    ),
    token: Type.Optional(
      Type.String({ description: 'The requested token that expires in 10 seconds.' }),
    ),
  },
  { ref: 'tokens_get_ephemeral_token_response_body.yaml' },
)

export type TokensGetEphemeralTokenResponseBodyYaml = Static<
  typeof TokensGetEphemeralTokenResponseBodyYamlSchema
>

export const UpdateAmazonBuyShippingRequestBodySchema = Type.Object(
  { email: Type.Optional(Type.String({ minLength: 1, description: 'Email' })) },
  {
    ref: 'update_amazon_buy_shipping_request_body',
    additionalProperties: false,
    description: 'An amazon buy shipping account settings request body',
  },
)

export type UpdateAmazonBuyShippingRequestBody = Static<
  typeof UpdateAmazonBuyShippingRequestBodySchema
>

export const UpdateDhlExpressSettingsRequestBodySchema = DhlExpressAccountSettingsSchema

export type UpdateDhlExpressSettingsRequestBody = Static<
  typeof UpdateDhlExpressSettingsRequestBodySchema
>

export const UpdateFedexSettingsRequestBodySchema = FedexAccountSettingsSchema

export type UpdateFedexSettingsRequestBody = Static<typeof UpdateFedexSettingsRequestBodySchema>

export const UpdateNewgisticsSettingsRequestBodySchema = Type.Object(
  {
    include_barcode_with_order_number: Type.Optional(Type.Boolean()),
    receive_email_on_manifest_processing: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'update_newgistics_settings_request_body',
    additionalProperties: false,
    description: 'A newgistics account settings request body',
  },
)

export type UpdateNewgisticsSettingsRequestBody = Static<
  typeof UpdateNewgisticsSettingsRequestBodySchema
>

export const UpdateUpsSettingsRequestBodySchema = UpsAccountSettingsSchema

export type UpdateUpsSettingsRequestBody = Static<typeof UpdateUpsSettingsRequestBodySchema>

export const UpdateCarrierSettingsRequestBodySchema = Type.Union(
  [
    UpdateDhlExpressSettingsRequestBodySchema,
    UpdateFedexSettingsRequestBodySchema,
    UpdateNewgisticsSettingsRequestBodySchema,
    UpdateUpsSettingsRequestBodySchema,
    UpdateAmazonBuyShippingRequestBodySchema,
  ],
  { ref: 'update_carrier_settings_request_body' },
)

export type UpdateCarrierSettingsRequestBody = Static<typeof UpdateCarrierSettingsRequestBodySchema>

export const UpdatePackageTypeRequestBodySchema = PackageTypeSchema

export type UpdatePackageTypeRequestBody = Static<typeof UpdatePackageTypeRequestBodySchema>

export const UpdateShipmentFieldsSchema = Type.Object(
  {
    validate_address: Type.Optional(
      Type.Intersect([ValidateAddressSchema], { default: 'no_validation' }),
    ),
  },
  { ref: 'update_shipment_fields' },
)

export type UpdateShipmentFields = Static<typeof UpdateShipmentFieldsSchema>

export const UpdateShipmentRequestBodySchema = Type.Intersect(
  [PartialShipmentSchema, UpdateShipmentFieldsSchema],
  { ref: 'update_shipment_request_body', description: 'An update shipment request body' },
)

export type UpdateShipmentRequestBody = Static<typeof UpdateShipmentRequestBodySchema>

export const UpdateShipmentResponseBodySchema = CreateAndValidateShipmentSchema

export type UpdateShipmentResponseBody = Static<typeof UpdateShipmentResponseBodySchema>

export const UpdateWarehouseRequestBodySchema = WarehouseSchema

export type UpdateWarehouseRequestBody = Static<typeof UpdateWarehouseRequestBodySchema>

export const UpdateWarehouseSettingsRequestBodySchema = Type.Object(
  {
    is_default: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'The default property on the warehouse.', examples: [true] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'update_warehouse_settings_request_body',
    additionalProperties: false,
    description: 'An update warehouse settings request body',
  },
)

export type UpdateWarehouseSettingsRequestBody = Static<
  typeof UpdateWarehouseSettingsRequestBodySchema
>

export const UpdateWebhookRequestBodySchema = Type.Object(
  { url: Type.Optional(UrlSchema) },
  {
    ref: 'update_webhook_request_body',
    additionalProperties: false,
    description: 'An update webhook request body',
  },
)

export type UpdateWebhookRequestBody = Static<typeof UpdateWebhookRequestBodySchema>

export const ValidateAddressRequestBodySchema = Type.Array(AddressToValidateSchema, {
  ref: 'validate_address_request_body',
  description: 'An address validation request body',
})

export type ValidateAddressRequestBody = Static<typeof ValidateAddressRequestBodySchema>

export const ValidateAddressResponseBodySchema = Type.Array(AddressValidationResultSchema, {
  ref: 'validate_address_response_body',
  description: 'An address validation response body',
})

export type ValidateAddressResponseBody = Static<typeof ValidateAddressResponseBodySchema>

export const VoidLabelResponseBodySchema = Type.Object(
  {
    approved: Type.Boolean({
      description: 'Indicates whether the attempt to void the label was successful',
      readOnly: true,
    }),
    message: Type.String({
      minLength: 0,
      examples: ['Request for refund submitted.  This label has been voided.'],
      readOnly: true,
    }),
  },
  {
    ref: 'void_label_response_body',
    additionalProperties: false,
    description: 'A void label response body',
  },
)

export type VoidLabelResponseBody = Static<typeof VoidLabelResponseBodySchema>

export const ApiKeySecurityScheme = {
  description:
    "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
  in: 'header',
  name: 'API-Key',
  type: 'apiKey',
}

export const _400ErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseBodySchema)) },
  },
  description: 'The request contained errors.',
}
export const _404ErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseBodySchema)) },
  },
  description: 'The specified resource does not exist.',
}
export const _409ErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseBodySchema)) },
  },
  description: 'The request conflicts with an existing resource.',
}
export const _500ErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseBodySchema)) },
  },
  description:
    "An error occurred on ShipEngine's side.\n\n> This error will automatically be reported to our engineers.\n",
}
