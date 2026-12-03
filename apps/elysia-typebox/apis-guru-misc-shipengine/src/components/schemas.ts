import { t } from 'elysia'

export const CurrencySchema = t.String({
  title: 'currency',
  description:
    'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
})

export const MonetaryValueSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      minimum: 0,
      description: 'The monetary amount, in the specified currency.',
    }),
    currency: CurrencySchema,
  },
  {
    additionalProperties: false,
    title: 'monetary_value',
    description:
      'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
  },
)

export const AddFundsToCarrierRequestBodySchema = MonetaryValueSchema

export const AddFundsToCarrierResponseBodySchema = t.Object(
  { balance: t.Readonly(MonetaryValueSchema) },
  {
    additionalProperties: false,
    title: 'add_funds_to_carrier_response_body',
    description: 'The current balance of the requested carrier account',
  },
)

export const AddFundsToInsuranceRequestBodySchema = MonetaryValueSchema

export const AddFundsToInsuranceResponseBodySchema = MonetaryValueSchema

export const SeIdSchema = t.String({
  pattern: '^se(-[a-z0-9]+)+$',
  minLength: 1,
  maxLength: 25,
  example: 'se-28529731',
  title: 'se_id',
  description:
    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
})

export const ModifyBatchSchema = t.Object(
  {
    rate_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'Array of Rate IDs to be modifed on the batch' }),
    ),
    shipment_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'The Shipment Ids to be modified on the batch' }),
    ),
  },
  { additionalProperties: false, title: 'modify_batch', description: 'A modify batch object' },
)

export const AddToBatchRequestBodySchema = ModifyBatchSchema

export const AddressResidentialIndicatorSchema = t.UnionEnum(['unknown', 'yes', 'no'], {
  title: 'address_residential_indicator',
  description: 'Indicates whether an address is residential.',
  default: undefined,
})

export const CountryCodeSchema = t.String({
  minLength: 2,
  maxLength: 2,
  example: 'CA',
  title: 'country_code',
  description: 'A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
})

export const PostalCodeSchema = t.String({
  minLength: 1,
  example: '78756-3717',
  title: 'postal_code',
  description: 'postal code',
})

export const PartialAddressSchema = t.Object(
  {
    address_line1: t.Optional(
      t.String({
        minLength: 1,
        example: '1999 Bishop Grandin Blvd.',
        description:
          'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
      }),
    ),
    address_line2: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          example: 'Unit 408',
          description:
            'The second line of the street address.  For some addresses, this line may not be needed.\n',
        }),
        t.Null(),
      ]),
    ),
    address_line3: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          example: 'Building #7',
          description:
            'The third line of the street address.  For some addresses, this line may not be needed.\n',
        }),
        t.Null(),
      ]),
    ),
    address_residential_indicator: t.Optional(AddressResidentialIndicatorSchema),
    city_locality: t.Optional(
      t.String({
        minLength: 1,
        example: 'Winnipeg',
        description: 'The name of the city or locality',
      }),
    ),
    company_name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          example: 'The Home Depot',
          description:
            'If this is a business address, then the company name should be specified here.\n',
        }),
        t.Null(),
      ]),
    ),
    country_code: t.Optional(CountryCodeSchema),
    email: t.Optional(
      t.Union([
        t.String({ example: 'example@example.com', description: 'Email for the address owner.\n' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        example: 'John Doe',
        description:
          'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
      }),
    ),
    phone: t.Optional(
      t.String({
        minLength: 1,
        example: '+1 204-253-9411 ext. 123',
        description:
          'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
      }),
    ),
    postal_code: t.Optional(PostalCodeSchema),
    state_province: t.Optional(
      t.String({
        minLength: 1,
        example: 'Manitoba',
        description:
          'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'partial_address',
    description: 'A complete or partial mailing address.',
  },
)

export const AddressSchema = PartialAddressSchema

export const AddressToValidateSchema = PartialAddressSchema

export const ValidateAddressSchema = t.UnionEnum(
  ['no_validation', 'validate_only', 'validate_and_clean'],
  {
    title: 'validate_address',
    description: 'The possible validate address values',
    default: undefined,
  },
)

export const ValidateShipmentFieldsSchema = t.Object(
  { validate_address: t.Optional(ValidateAddressSchema) },
  { title: 'validate_shipment_fields' },
)

export const BillToPartySchema = t.UnionEnum(['recipient', 'third_party'], {
  title: 'bill_to_party',
  description: 'The possible bill to party values',
  default: undefined,
})

export const PaymentAmountSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', minimum: 0 })),
    currency: t.Optional(CurrencySchema),
  },
  { title: 'payment_amount' },
)

export const CollectOnDeliveryPaymentTypeSchema = t.UnionEnum(
  ['any', 'cash', 'cash_equivalent', 'none'],
  {
    title: 'collect_on_delivery_payment_type',
    description: 'Types of payment that are supported',
    default: undefined,
  },
)

export const CollectOnDeliverySchema = t.Object(
  {
    payment_amount: t.Optional(PaymentAmountSchema),
    payment_type: t.Optional(CollectOnDeliveryPaymentTypeSchema),
  },
  {
    title: 'collect_on_delivery',
    description: 'Defer payment until package is delivered, instead of when it is ordered.',
  },
)

export const WeightUnitSchema = t.UnionEnum(['pound', 'ounce', 'gram', 'kilogram'], {
  title: 'weight_unit',
  description: 'The possible weight unit values',
  default: undefined,
})

export const WeightSchema = t.Object(
  {
    unit: WeightUnitSchema,
    value: t.Number({
      format: 'double',
      exclusiveMinimum: 0,
      description: 'The weight, in the specified unit',
    }),
  },
  { additionalProperties: false, title: 'weight', description: 'The weight of a package' },
)

export const OriginTypeSchema = t.UnionEnum(['pickup', 'drop_off'], {
  title: 'origin_type',
  description: 'Indicates if the package will be picked up or dropped off by the carrier',
  default: undefined,
})

export const AdvancedShipmentOptionsSchema = t.Object(
  {
    bill_to_account: t.Optional(
      t.Union([
        t.String({
          description:
            'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    bill_to_country_code: t.Optional(t.Union([CountryCodeSchema, t.Null()])),
    bill_to_party: t.Optional(t.Union([BillToPartySchema, t.Null()])),
    bill_to_postal_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The postal code of the third-party that is responsible for shipping costs.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    collect_on_delivery: t.Optional(CollectOnDeliverySchema),
    contains_alcohol: t.Optional(
      t.Boolean({ description: 'Indicates that the shipment contains alcohol.', default: false }),
    ),
    custom_field1: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    custom_field2: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    custom_field3: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'An arbitrary field that can be used to store information about the shipment.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    delivered_duty_paid: t.Optional(
      t.Boolean({
        description:
          'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
        default: false,
      }),
    ),
    dry_ice: t.Optional(
      t.Boolean({ description: 'Indicates if the shipment contain dry ice', default: false }),
    ),
    dry_ice_weight: t.Optional(t.Union([WeightSchema, t.Null()])),
    fedex_freight: t.Optional(
      t.Object(
        {
          booking_confirmation: t.Optional(t.String()),
          shipper_load_and_count: t.Optional(t.String()),
        },
        { description: 'Provide details for the Fedex freight service' },
      ),
    ),
    freight_class: t.Optional(
      t.Union([
        t.String({
          example: 77.5,
          description:
            'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    non_machinable: t.Optional(
      t.Boolean({
        description:
          'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
        default: false,
      }),
    ),
    origin_type: t.Optional(t.Union([OriginTypeSchema, t.Null()])),
    saturday_delivery: t.Optional(
      t.Boolean({
        description: 'Enables Saturday delivery, if supported by the carrier.',
        default: false,
      }),
    ),
    shipper_release: t.Optional(t.Union([t.Boolean({ default: null }), t.Null()])),
    third_party_consignee: t.Optional(
      t.Boolean({
        description:
          'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
        default: false,
      }),
    ),
    use_ups_ground_freight_pricing: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'advanced_shipment_options',
    description: 'Advanced shipment options',
  },
)

export const DeliveryConfirmationSchema = t.UnionEnum(
  [
    'none',
    'delivery',
    'signature',
    'adult_signature',
    'direct_signature',
    'delivery_mailed',
    'verbal_confirmation',
  ],
  {
    title: 'delivery_confirmation',
    description: 'The possible delivery confirmation values',
    default: undefined,
  },
)

export const DateTimeSchema = t.Date({
  example: '2018-09-23T15:00:00.000Z',
  title: 'date_time',
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
})

export const PackageContentsSchema = t.UnionEnum(
  ['merchandise', 'documents', 'gift', 'returned_goods', 'sample'],
  {
    title: 'package_contents',
    description: 'The possible package contents values',
    default: undefined,
  },
)

export const CustomsItemSchema = t.Object(
  {
    country_of_origin: t.Optional(t.Union([CountryCodeSchema, t.Null()])),
    customs_item_id: t.Readonly(SeIdSchema),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 100, description: 'A description of the item', default: null }),
        t.Null(),
      ]),
    ),
    harmonized_tariff_code: t.Optional(
      t.Union([
        t.String({
          example: 3926.1,
          description:
            'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'The quantity of this item in the shipment.',
        default: 0,
      }),
    ),
    sku: t.Optional(
      t.Union([
        t.String({ description: 'The SKU (Stock Keeping Unit) of the customs item' }),
        t.Null(),
      ]),
    ),
    sku_description: t.Optional(
      t.Union([t.String({ description: "Description of the Custom Item's SKU" }), t.Null()]),
    ),
    unit_of_measure: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(MonetaryValueSchema),
    weight: t.Optional(WeightSchema),
  },
  {
    additionalProperties: false,
    title: 'customs_item',
    description: 'The customs declaration for a single item in the shipment.',
  },
)

export const NonDeliverySchema = t.UnionEnum(['return_to_sender', 'treat_as_abandoned'], {
  title: 'non_delivery',
  description: 'The possible non delivery values',
  default: undefined,
})

export const InternationalShipmentOptionsSchema = t.Object(
  {
    contents: PackageContentsSchema,
    customs_items: t.Optional(
      t.Array(CustomsItemSchema, {
        minItems: 0,
        description: 'Customs declarations for each item in the shipment.',
        default: [],
      }),
    ),
    non_delivery: NonDeliverySchema,
  },
  {
    additionalProperties: false,
    title: 'international_shipment_options',
    description: 'Options for international shipments, such as customs declarations.',
  },
)

export const InsuranceProviderSchema = t.UnionEnum(
  ['none', 'shipsurance', 'carrier', 'third_party'],
  {
    title: 'insurance_provider',
    description: 'The possible insurance provider values',
    default: undefined,
  },
)

export const OrderSourceNameSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'order_source_name',
    description: 'The order sources that are supported by ShipEngine',
    default: undefined,
  },
)

export const ShipmentItemSchema = t.Object(
  {
    asin: t.Optional(
      t.Union([
        t.String({
          minLength: 10,
          maxLength: 10,
          example: 'B00005N5PF',
          description: 'Amazon Standard Identification Number',
        }),
        t.Null(),
      ]),
    ),
    external_order_id: t.Optional(
      t.Union([t.String({ description: 'external order id' }), t.Null()]),
    ),
    external_order_item_id: t.Optional(
      t.Union([t.String({ description: 'external order item id' }), t.Null()]),
    ),
    name: t.Optional(t.String({ minLength: 0, description: 'item name' })),
    order_source_code: t.Optional(OrderSourceNameSchema),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'The quantity of this item included in the shipment',
      }),
    ),
    sales_order_id: t.Optional(t.Union([t.String({ description: 'sales order id' }), t.Null()])),
    sales_order_item_id: t.Optional(
      t.Union([t.String({ description: 'sales order item id' }), t.Null()]),
    ),
    sku: t.Optional(t.Union([t.String({ description: 'Item Stock Keeping Unit' }), t.Null()])),
  },
  { additionalProperties: false, title: 'shipment_item', description: 'A shipment item' },
)

export const DimensionUnitSchema = t.UnionEnum(['inch', 'centimeter'], {
  title: 'dimension_unit',
  description: 'The dimension units that are supported by ShipEngine.',
  default: undefined,
})

export const DimensionsSchema = t.Object(
  {
    height: t.Number({
      format: 'double',
      minimum: 0,
      description: 'The length of the package, in the specified unit',
      default: 0,
    }),
    length: t.Number({
      format: 'double',
      minimum: 0,
      description: 'The length of the package, in the specified unit',
      default: 0,
    }),
    unit: DimensionUnitSchema,
    width: t.Number({
      format: 'double',
      minimum: 0,
      description: 'The width of the package, in the specified unit',
      default: 0,
    }),
  },
  { additionalProperties: false, title: 'dimensions', description: 'The dimensions of a package' },
)

export const UrlSchema = t.String({
  format: 'url',
  minLength: 1,
  example: 'http://api.shipengine.com/v1/labels/se-28529731',
  title: 'url',
  description: 'A URL',
})

export const OptionalLinkSchema = t.Object(
  {
    href: t.Optional(UrlSchema),
    type: t.Optional(
      t.String({
        minLength: 1,
        description: 'The type of resource, or the type of relationship to the parent resource',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'optional_link',
    description:
      'A link to a related resource, or an empty object if there is no resource to link to',
  },
)

export const LabelDownloadSchema = t.Object(
  {
    href: t.Optional(UrlSchema),
    pdf: t.Optional(UrlSchema),
    png: t.Optional(UrlSchema),
    zpl: t.Optional(UrlSchema),
  },
  {
    additionalProperties: false,
    title: 'label_download',
    description: 'Reference to the various downloadable file formats for the generated label\n',
  },
)

export const LabelMessagesSchema = t.Object(
  {
    reference1: t.Union([
      t.String({
        description:
          'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
        default: null,
      }),
      t.Null(),
    ]),
    reference2: t.Union([
      t.String({
        description:
          'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
        default: null,
      }),
      t.Null(),
    ]),
    reference3: t.Union([
      t.String({
        description:
          'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
        default: null,
      }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    title: 'label_messages',
    description:
      'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
  },
)

export const PackageCodeSchema = t.String({
  pattern: '^[a-z0-9]+(_[a-z0-9]+)*$',
  example: 'small_flat_rate_box',
  title: 'package_code',
  description:
    'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
})

export const TrackingNumberSchema = t.String({
  minLength: 1,
  example: '1Z932R800392060079',
  title: 'tracking_number',
  description: 'A tracking number for a package. The format depends on the carrier.',
})

export const PackageSchema = t.Object(
  {
    content_description: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          example: 'Hand knitted wool socks',
          description:
            'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
        }),
        t.Null(),
      ]),
    ),
    dimensions: t.Optional(DimensionsSchema),
    external_package_id: t.Optional(
      t.String({ minLength: 1, description: 'An external package id.' }),
    ),
    form_download: t.ReadonlyOptional(OptionalLinkSchema),
    insured_value: t.Optional(MonetaryValueSchema),
    label_download: t.ReadonlyOptional(LabelDownloadSchema),
    label_messages: t.Optional(LabelMessagesSchema),
    package_code: t.Optional(PackageCodeSchema),
    package_id: t.Optional(SeIdSchema),
    sequence: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Package sequence',
        readOnly: true,
      }),
    ),
    tracking_number: t.ReadonlyOptional(TrackingNumberSchema),
    weight: WeightSchema,
  },
  {
    additionalProperties: false,
    title: 'package',
    description:
      'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
  },
)

export const PartialShippingAddressSchema = t.Object(
  {
    instructions: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description: 'Additional text about how to handle the shipment at this address.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'partial_shipping_address',
    description: 'A complete or partial mailing address.',
  },
)

export const ShippingAddressSchema = t.Intersect([AddressSchema, PartialShippingAddressSchema], {
  title: 'shipping_address',
})

export const ServiceCodeSchema = t.String({
  pattern: '^[a-z0-9]+(_[a-z0-9-]+)* ?$',
  example: 'usps_first_class_mail',
  title: 'service_code',
  description:
    'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
})

export const DateSchema = t.Date({
  example: '2018-09-23T00:00:00.000Z',
  title: 'date',
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
})

export const ShipmentStatusSchema = t.UnionEnum(
  ['pending', 'processing', 'label_purchased', 'cancelled'],
  {
    title: 'shipment_status',
    description: 'The possible shipment status values',
    default: undefined,
  },
)

export const TagSchema = t.Object(
  { name: t.String({ minLength: 1, example: 'Fragile', description: 'The tag name.' }) },
  {
    additionalProperties: false,
    title: 'tag',
    description:
      'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  },
)

export const IdentifierTypeSchema = t.UnionEnum(
  ['vat', 'eori', 'ssn', 'ein', 'tin', 'ioss', 'pan', 'voec'],
  {
    title: 'identifier_type',
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
    default: undefined,
  },
)

export const TaxableEntityTypeSchema = t.UnionEnum(['shipper', 'recipient'], {
  title: 'taxable_entity_type',
  description:
    'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
  default: undefined,
})

export const TaxIdentifierSchema = t.Object(
  {
    identifier_type: IdentifierTypeSchema,
    issuing_authority: t.String({
      description:
        'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
    }),
    taxable_entity_type: TaxableEntityTypeSchema,
    value: t.String({ description: 'The value of the identifier' }),
  },
  { additionalProperties: false, title: 'tax_identifier', description: 'A tax identifier object' },
)

export const PartialShipmentSchema = t.Object(
  {
    advanced_options: t.Optional(AdvancedShipmentOptionsSchema),
    carrier_id: t.Optional(SeIdSchema),
    confirmation: t.Optional(DeliveryConfirmationSchema),
    created_at: t.ReadonlyOptional(DateTimeSchema),
    customs: t.Optional(t.Union([InternationalShipmentOptionsSchema, t.Null()])),
    external_order_id: t.Optional(
      t.Union([t.String({ description: 'ID that the Order Source assigned' }), t.Null()]),
    ),
    external_shipment_id: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
        }),
        t.Null(),
      ]),
    ),
    insurance_provider: t.Optional(InsuranceProviderSchema),
    items: t.Optional(
      t.Array(ShipmentItemSchema, {
        description:
          'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
        default: [],
      }),
    ),
    modified_at: t.ReadonlyOptional(DateTimeSchema),
    order_source_code: t.Optional(OrderSourceNameSchema),
    origin_type: t.Optional(t.Union([OriginTypeSchema, t.Null()])),
    packages: t.Optional(
      t.Array(PackageSchema, {
        minItems: 1,
        description:
          "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
      }),
    ),
    return_to: t.Optional(ShippingAddressSchema),
    service_code: t.Optional(ServiceCodeSchema),
    ship_date: t.Optional(DateSchema),
    ship_from: t.Optional(ShippingAddressSchema),
    ship_to: t.Optional(ShippingAddressSchema),
    shipment_id: t.ReadonlyOptional(SeIdSchema),
    shipment_number: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
        }),
        t.Null(),
      ]),
    ),
    shipment_status: t.ReadonlyOptional(ShipmentStatusSchema),
    tags: t.ReadonlyOptional(
      t.Array(TagSchema, {
        minItems: 0,
        description:
          'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
        default: [],
        readOnly: true,
      }),
    ),
    tax_identifiers: t.Optional(t.Union([t.Array(TaxIdentifierSchema), t.Null()])),
    total_weight: t.ReadonlyOptional(WeightSchema),
    warehouse_id: t.Optional(t.Union([SeIdSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'partial_shipment',
    description:
      'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
  },
)

export const AddressValidatingShipmentSchema = t.Intersect(
  [ValidateShipmentFieldsSchema, PartialShipmentSchema],
  { title: 'address_validating_shipment', description: 'An address validating shipment' },
)

export const AddressValidationCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'address_validation_code',
    description: 'The error codes that can be returned by the address validation API',
    default: undefined,
  },
)

export const AddressValidationDetailCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'address_validation_detail_code',
    description: 'The detailed error codes that can be returned by the address validation API',
    default: undefined,
  },
)

export const AddressValidationMessageTypeSchema = t.UnionEnum(['error', 'warning', 'info'], {
  title: 'address_validation_message_type',
  description: 'The different types of messages that can be returned by the address validation API',
  default: undefined,
})

export const ResponseMessageSchema = t.Object(
  {
    code: t.Readonly(AddressValidationCodeSchema),
    detail_code: t.Union([AddressValidationDetailCodeSchema, t.Null()]),
    message: t.Readonly(
      t.String({
        minLength: 1,
        example: 'Invalid Postal Code',
        description: 'Message explaining the address validation error',
        readOnly: true,
      }),
    ),
    type: t.Readonly(AddressValidationMessageTypeSchema),
  },
  {
    additionalProperties: false,
    title: 'response_message',
    description:
      'A response message that displays when additional info is needed for an address validation request.',
  },
)

export const AddressValidationStatusSchema = t.UnionEnum(
  ['unverified', 'verified', 'warning', 'error'],
  {
    title: 'address_validation_status',
    description: 'The possible address validation status values',
    default: undefined,
  },
)

export const AddressValidationResultSchema = t.Object(
  {
    matched_address: t.Readonly(t.Union([AddressSchema, t.Null()])),
    messages: t.Readonly(
      t.Array(ResponseMessageSchema, {
        description:
          'The list of messages that were generated during the address validation request.',
        default: [],
        readOnly: true,
      }),
    ),
    original_address: AddressSchema,
    status: AddressValidationStatusSchema,
  },
  {
    additionalProperties: false,
    title: 'address_validation_result',
    description: 'An address validation result',
  },
)

export const AlternativeIdentifierSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        minLength: 1,
        example: 'last_mile_tracking_number',
        description: 'The type of alternative_identifier that corresponds to the value.\n',
      }),
    ),
    value: t.Optional(
      t.String({
        minLength: 1,
        example: '12345678912345678912',
        description: 'The value of the alternative_identifier.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'alternative_identifier',
    description:
      'Additional information some carriers may provide by which to identify a given label in their system. \n',
  },
)

export const AncillaryServiceEndorsementSchema = t.UnionEnum(
  [
    'none',
    'return_service_requested',
    'forwarding_service_requested',
    'address_service_requested',
    'change_service_requested',
    'leave_if_no_response',
  ],
  {
    title: 'ancillary_service_endorsement',
    description:
      "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
    default: undefined,
  },
)

export const LabelFormatSchema = t.UnionEnum(['pdf', 'png', 'zpl'], {
  title: 'label_format',
  description:
    'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
  default: undefined,
})

export const LabelLayoutSchema = t.UnionEnum(['4x6', 'letter'], {
  title: 'label_layout',
  description:
    'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
  default: undefined,
})

export const BatchStatusSchema = t.UnionEnum(
  [
    'open',
    'queued',
    'processing',
    'completed',
    'completed_with_errors',
    'archived',
    'notifying',
    'invalid',
  ],
  { title: 'batch_status', description: 'The possible batch status values', default: undefined },
)

export const BatchSchema = t.Object(
  {
    batch_errors_url: t.Readonly(OptionalLinkSchema),
    batch_id: t.Readonly(SeIdSchema),
    batch_labels_url: OptionalLinkSchema,
    batch_notes: t.Readonly(
      t.Union([
        t.String({
          example: 'Batch for morning shipment',
          description: 'Custom notes you can add for each created batch',
          default: '',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    batch_number: t.Readonly(
      t.String({ minLength: 0, description: 'The batch number.', readOnly: true }),
    ),
    batch_shipments_url: OptionalLinkSchema,
    completed: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: 'The number of labels generated in the batch',
        readOnly: true,
      }),
    ),
    count: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 2,
        description: 'The total of errors, warnings, and completed properties',
        readOnly: true,
      }),
    ),
    created_at: t.Readonly(DateTimeSchema),
    errors: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 2,
        description: 'The number of errors that occurred while generating the batch',
        readOnly: true,
      }),
    ),
    external_batch_id: t.Readonly(
      t.Union([
        t.String({
          minLength: 0,
          description: 'A string that uniquely identifies the external batch',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    form_download: t.Readonly(OptionalLinkSchema),
    forms: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 3,
        description: 'The number of forms for customs that are available for download',
        readOnly: true,
      }),
    ),
    label_download: t.Readonly(LabelDownloadSchema),
    label_format: t.Readonly(LabelFormatSchema),
    label_layout: t.Readonly(LabelLayoutSchema),
    processed_at: t.Readonly(t.Union([DateTimeSchema, t.Null()])),
    status: t.Readonly(BatchStatusSchema),
    warnings: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: 'The number of warnings that occurred while generating the batch',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'batch',
    description:
      'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
  },
)

export const BatchResponseErrorSchema = t.Object(
  {
    error: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'Recipient address has not been verified.',
        description: 'Error message associated with the shipment.',
        readOnly: true,
      }),
    ),
    external_shipment_id: t.ReadonlyOptional(
      t.String({
        description: 'An external shipment id associated with the shipment',
        readOnly: true,
      }),
    ),
    shipment_id: t.ReadonlyOptional(SeIdSchema),
  },
  {
    additionalProperties: false,
    title: 'batch_response_error',
    description: 'A batch response error',
  },
)

export const BatchesSortBySchema = t.UnionEnum(['ship_date', 'processed_at', 'created_at'], {
  title: 'batches_sort_by',
  description: 'The possible batches sort by values',
  default: undefined,
})

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'error_code',
    description: 'The error code specified for the failed API Call',
    default: undefined,
  },
)

export const ErrorSourceSchema = t.UnionEnum(['carrier', 'order_source', 'shipengine'], {
  title: 'error_source',
  description:
    'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
  default: undefined,
})

export const ErrorTypeSchema = t.UnionEnum(
  ['account_status', 'business_rules', 'validation', 'security', 'system', 'integrations'],
  { title: 'error_type', description: 'The type of error\n', default: undefined },
)

export const ErrorSchema = t.Object(
  {
    error_code: ErrorCodeSchema,
    error_source: ErrorSourceSchema,
    error_type: ErrorTypeSchema,
    message: t.Readonly(
      t.String({
        minLength: 1,
        example: 'Body of request cannot be null.',
        description: 'An error message associated with the failed API call',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'error',
    description: 'The error structure that gets returned with almost all failed API calls\n',
  },
)

export const RateResponseStatusSchema = t.UnionEnum(['working', 'completed', 'partial', 'error'], {
  title: 'rate_response_status',
  description: 'The possible rate response status values',
  default: undefined,
})

export const BulkRateSchema = t.Object(
  {
    created_at: t.Readonly(DateTimeSchema),
    errors: t.Readonly(
      t.Array(ErrorSchema, {
        description: 'An array of errors that were returned while retrieving the bulk rate',
        readOnly: true,
      }),
    ),
    rate_request_id: t.Readonly(SeIdSchema),
    shipment_id: t.Readonly(SeIdSchema),
    status: t.Readonly(RateResponseStatusSchema),
  },
  { additionalProperties: false, title: 'bulk_rate', description: 'A bulk rate' },
)

export const ShipmentIdRequestSchema = t.Object(
  { shipment_id: t.Optional(SeIdSchema) },
  { title: 'shipment_id_request' },
)

export const ShipmentRequestSchema = t.Object(
  { shipment: t.Optional(AddressValidatingShipmentSchema) },
  { title: 'shipment_request' },
)

export const RateRequestBodySchema = t.Object(
  {
    calculate_tax_amount: t.Optional(
      t.Boolean({ description: 'Calculate the duties and tariffs for cross border shipments.' }),
    ),
    carrier_ids: t.Array(SeIdSchema, {
      minItems: 1,
      description: 'Array of carrier ids to get rates for',
    }),
    is_return: t.Optional(t.Boolean({ description: "Indicate if it's a return shipment" })),
    package_types: t.Optional(t.Array(t.String({ minLength: 1 }))),
    preferred_currency: t.Optional(CurrencySchema),
    service_codes: t.Optional(
      t.Array(t.String({ minLength: 1, description: 'Item Service Codes' })),
    ),
  },
  { additionalProperties: false, title: 'rate_request_body', description: 'A rate request body' },
)

export const RateRequestOptionsSchema = t.Object(
  { rate_options: t.Optional(RateRequestBodySchema) },
  { title: 'rate_request_options' },
)

export const CalculateRatesRequestBodySchema = RateRequestOptionsSchema

export const RateTypeSchema = t.UnionEnum(['check', 'shipment'], {
  title: 'rate_type',
  description: 'The possible rate type values',
  default: undefined,
})

export const ValidationStatusSchema = t.UnionEnum(['valid', 'invalid', 'has_warnings', 'unknown'], {
  title: 'validation_status',
  description: 'The possible validation status values',
  default: undefined,
})

export const RateSchema = t.Object(
  {
    carrier_code: t.Readonly(
      t.String({ minLength: 1, description: 'carrier code', readOnly: true }),
    ),
    carrier_delivery_days: t.ReadonlyOptional(
      t.String({ minLength: 1, description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: t.Readonly(
      t.String({ minLength: 1, description: 'carrier friendly name', readOnly: true }),
    ),
    carrier_id: t.Readonly(SeIdSchema),
    carrier_nickname: t.Readonly(
      t.String({ minLength: 1, description: 'carrier nickname', readOnly: true }),
    ),
    confirmation_amount: t.Readonly(MonetaryValueSchema),
    delivery_days: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 5,
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        readOnly: true,
      }),
    ),
    error_messages: t.Readonly(
      t.Array(t.String({ minLength: 0, description: 'error message', readOnly: true }), {
        minItems: 0,
        description: 'The error messages',
        readOnly: true,
      }),
    ),
    estimated_delivery_date: t.ReadonlyOptional(DateSchema),
    guaranteed_service: t.Readonly(
      t.Boolean({ description: 'Indicates if the rate is guaranteed.', readOnly: true }),
    ),
    insurance_amount: t.Readonly(MonetaryValueSchema),
    negotiated_rate: t.Readonly(
      t.Boolean({ description: 'Indicates if the rates been negotiated', readOnly: true }),
    ),
    other_amount: t.Readonly(MonetaryValueSchema),
    package_type: t.Readonly(
      t.Union([
        t.String({
          minLength: 1,
          example: 'package',
          description: 'package type that this rate was estimated for',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    rate_id: t.Readonly(SeIdSchema),
    rate_type: t.Readonly(RateTypeSchema),
    service_code: t.Readonly(
      t.String({ minLength: 1, description: 'service code for the rate', readOnly: true }),
    ),
    service_type: t.Readonly(
      t.String({ minLength: 1, description: 'service type', readOnly: true }),
    ),
    ship_date: t.ReadonlyOptional(t.Date({ description: 'ship date', readOnly: true })),
    shipping_amount: t.Readonly(MonetaryValueSchema),
    tax_amount: t.ReadonlyOptional(MonetaryValueSchema),
    trackable: t.Readonly(
      t.Boolean({ description: 'Indicates if rate is trackable', readOnly: true }),
    ),
    validation_status: t.Readonly(ValidationStatusSchema),
    warning_messages: t.Readonly(
      t.Array(t.String({ minLength: 0, description: 'warning message', readOnly: true }), {
        minItems: 0,
        description: 'The warning messages',
        readOnly: true,
      }),
    ),
    zone: t.Readonly(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 2147483647,
          example: 6,
          description:
            'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'rate', description: 'A rate' },
)

export const RatesInformationSchema = t.Object(
  {
    created_at: t.Optional(SeIdSchema),
    errors: t.Optional(t.Array(ErrorSchema)),
    invalid_rates: t.ReadonlyOptional(
      t.Array(RateSchema, {
        description: 'An array of invalid shipment rates',
        default: [],
        readOnly: true,
      }),
    ),
    rate_request_id: t.ReadonlyOptional(SeIdSchema),
    rates: t.ReadonlyOptional(
      t.Array(RateSchema, { description: 'An array of shipment rates', readOnly: true }),
    ),
    shipment_id: t.ReadonlyOptional(SeIdSchema),
    status: t.ReadonlyOptional(RateResponseStatusSchema),
  },
  {
    additionalProperties: false,
    title: 'rates_information',
    description: 'A rates information resource',
  },
)

export const RateResponseSchema = t.Object(
  { rate_response: t.Optional(RatesInformationSchema) },
  { additionalProperties: false, title: 'rate_response' },
)

export const CalculateRatesResponseBodySchema = t.Intersect(
  [PartialShipmentSchema, RateResponseSchema],
  { title: 'calculate_rates_response_body', description: 'A rate shipment response body' },
)

export const CarrierAdvancedOptionSchema = t.Object(
  {
    default_value: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: false,
        description: 'Default value of option',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ minLength: 0, description: 'Description of option', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'contains_alcohol',
        description: 'Name of advanced option',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'carrier_advanced_option',
    description: 'Advanced options that are specific to the carrier',
  },
)

export const PackageTypeSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Packaging for laptops',
          description: 'Provides a helpful description for the custom package.',
        }),
        t.Null(),
      ]),
    ),
    dimensions: t.Optional(DimensionsSchema),
    name: t.String({ minLength: 1, example: 'laptop_box' }),
    package_code: PackageCodeSchema,
    package_id: t.Optional(SeIdSchema),
  },
  {
    additionalProperties: false,
    title: 'package_type',
    description: 'A package type that a carrier supports for shipment.',
  },
)

export const ServiceSchema = t.Object(
  {
    carrier_code: t.Optional(SeIdSchema),
    carrier_id: t.ReadonlyOptional(SeIdSchema),
    domestic: t.ReadonlyOptional(
      t.Boolean({ description: 'Supports domestic shipping', readOnly: true }),
    ),
    international: t.ReadonlyOptional(
      t.Boolean({ description: 'Supports international shipping.', readOnly: true }),
    ),
    is_multi_package_supported: t.ReadonlyOptional(
      t.Boolean({ description: 'Carrier supports multiple packages per shipment', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'USPS First Class Mail',
        description: 'User friendly service name',
        readOnly: true,
      }),
    ),
    service_code: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'usps_media_mail',
        description: 'service code',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'service',
    description: 'A service offered by the carrier',
  },
)

export const CarrierSchema = t.Object(
  {
    account_number: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'account_570827',
        description: 'The account number that the carrier is connected to.',
        readOnly: true,
      }),
    ),
    balance: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        minimum: 0,
        example: 3799.52,
        description: 'Current available balance',
        readOnly: true,
      }),
    ),
    carrier_code: t.Optional(SeIdSchema),
    carrier_id: t.ReadonlyOptional(SeIdSchema),
    friendly_name: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'Stamps.com',
        description: 'Screen readable name',
        readOnly: true,
      }),
    ),
    has_multi_package_supporting_services: t.ReadonlyOptional(
      t.Boolean({ description: 'Carrier supports multiple packages per shipment', readOnly: true }),
    ),
    nickname: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: 'ShipEngine Account - Stamps.com',
        description: 'Nickname given to the account when initially setting up the carrier.',
        readOnly: true,
      }),
    ),
    options: t.ReadonlyOptional(
      t.Array(CarrierAdvancedOptionSchema, {
        description: 'A list of options that are available to that carrier',
        readOnly: true,
      }),
    ),
    packages: t.ReadonlyOptional(
      t.Array(PackageTypeSchema, {
        description: 'A list of package types that are supported by the carrier',
        readOnly: true,
      }),
    ),
    primary: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
        readOnly: true,
      }),
    ),
    requires_funded_amount: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether the carrier requires funding to use its services',
        readOnly: true,
      }),
    ),
    services: t.ReadonlyOptional(
      t.Array(ServiceSchema, {
        description: 'A list of services that are offered by the carrier',
        readOnly: true,
      }),
    ),
    supports_label_messages: t.ReadonlyOptional(
      t.Boolean({
        description: 'The carrier supports adding custom label messages to an order.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'carrier',
    description:
      'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
  },
)

export const CarrierCodeSchema = t.String({
  pattern: '^[a-z0-9]+(_[a-z0-9]+)*$',
  example: 'dhl_express',
  title: 'carrier_code',
  description:
    'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
})

export const CarrierNameSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'carrier_name',
    description: 'The shipping carriers that are supported by ShipEngine',
    default: undefined,
  },
)

export const CarrierNameWithSettingsSchema = t.UnionEnum(
  ['dhl_express', 'fedex', 'newgistics', 'ups'],
  {
    title: 'carrier_name_with_settings',
    description: 'The shipping carriers for which ShipEngine supports carrier settings',
    default: undefined,
  },
)

export const RateRequestByShipmentIdsSchema = t.Object(
  { shipment_ids: t.Array(SeIdSchema, { description: 'The array of shipment IDs' }) },
  { title: 'rate_request_by_shipment_ids' },
)

export const RateRequestByShipmentsSchema = t.Object(
  {
    shipments: t.Array(AddressValidatingShipmentSchema, {
      minItems: 1,
      description: 'The array of shipments to get bulk rate estimates for',
    }),
  },
  { title: 'rate_request_by_shipments' },
)

export const RateRequestRateOptionsSchema = t.Object(
  { rate_options: t.Optional(RateRequestBodySchema) },
  { title: 'rate_request_rate_options' },
)

export const CompareBulkRatesRequestBodySchema = RateRequestRateOptionsSchema

export const CompareBulkRatesResponseBodySchema = t.Array(BulkRateSchema, {
  title: 'compare_bulk_rates_response_body',
  description: 'A bulk rate response body',
})

export const ConnectAccessWorldwideRequestBodySchema = t.Object(
  {
    nickname: t.String({
      minLength: 1,
      example: 'Stamps.com',
      description: 'The nickname associated with the carrier connection',
    }),
    password: t.String({ minLength: 1, description: 'Access Worldwide Password' }),
    username: t.String({ minLength: 1, description: 'Access Worldwide Username' }),
  },
  {
    additionalProperties: false,
    title: 'connect_access_worldwide_request_body',
    description: 'An Access Worldwide account information request body',
  },
)

export const EmailSchema = t.String({
  format: 'email',
  minLength: 1,
  example: 'john.doe@example.com',
  title: 'email',
  description: 'An email address.',
})

export const ConnectAmazonBuyShippingRequestBodySchema = t.Object(
  {
    email: EmailSchema,
    merchant_seller_id: t.String({ minLength: 1 }),
    mws_auth_token: t.String({ minLength: 1 }),
    nickname: t.String({
      minLength: 1,
      example: 'Test Amazon Buy Shipping',
      description: 'Nickname to be associated with the account connection',
    }),
  },
  {
    additionalProperties: false,
    title: 'connect_amazon_buy_shipping_request_body',
    description: 'An Amazon account information request body',
  },
)

export const ConnectAmazonShippingUkSchema = t.Object(
  {
    auth_code: t.String({ minLength: 1, description: 'Amazon UK Shipping auth code.' }),
    nickname: t.String({
      minLength: 1,
      example: 'Stamps.com',
      description: 'The nickname associated with the carrier connection',
    }),
  },
  {
    additionalProperties: false,
    title: 'connect_amazon_shipping_uk',
    description: 'An Amazon Shipping UK account information request body',
  },
)

export const ConnectApcRequestBodySchema = t.Object(
  {
    nickname: t.String({
      minLength: 1,
      example: 'APC carrier account',
      description: 'The nickname for the APC account',
    }),
    password: t.String({
      minLength: 1,
      example: 12345,
      description: 'The password for the APC account',
    }),
    username: t.String({
      minLength: 1,
      example: 'john_doe',
      description: 'The username for the APC account',
    }),
  },
  {
    additionalProperties: false,
    title: 'connect_apc_request_body',
    description: 'An APC account information request body',
  },
)

export const ConnectAsendiaRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Asendia account number' }),
    ftp_password: t.String({ minLength: 1, description: 'FTP password' }),
    ftp_username: t.String({ minLength: 1, description: 'FTP username' }),
    nickname: t.String({
      minLength: 1,
      example: 'Asendia account',
      description: 'The nickname of the Asendia account',
    }),
  },
  {
    additionalProperties: false,
    title: 'connect_asendia_request_body',
    description: 'An Asendia account information request body',
  },
)

export const ConnectAustraliaPostRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    api_key: t.String({ minLength: 1, description: 'API key' }),
    api_secret: t.String({ minLength: 1, description: 'API secret' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_australia_post_request_body',
    description: 'An Australia Post account information request body',
  },
)

export const ConnectCanadaPostRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Canada Post Account Number' }),
    api_key: t.String({ minLength: 1, description: 'Canada Post Account API Key' }),
    api_secret: t.String({ minLength: 1, description: 'Canada Post Account API Secret' }),
    contract_id: t.String({ minLength: 1, description: 'Canada Post Account Contract ID' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_canada_post_request_body',
    description: 'A Canada Post account information request body',
  },
)

export const ConnectDhlEcommerceRequestBodySchema = t.Object(
  {
    account_number: t.Optional(
      t.String({ minLength: 1, description: 'Account number', deprecated: true }),
    ),
    ancillary_endorsement: t.Optional(AncillaryServiceEndorsementSchema),
    api_key: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    api_secret: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    client_id: t.String({ minLength: 1, description: 'The client id' }),
    distribution_center: t.String({ minLength: 1, description: 'The distribution center' }),
    ftp_password: t.Optional(
      t.String({ minLength: 1, description: 'FTP password', deprecated: true }),
    ),
    ftp_username: t.Optional(
      t.String({ minLength: 1, description: 'FTP username', deprecated: true }),
    ),
    nickname: t.String({
      minLength: 1,
      description: 'A nickname to help you identify this account',
    }),
    password: t.String({ minLength: 1, description: 'The account password' }),
    pickup_number: t.String({ minLength: 1, description: 'The pickup number' }),
    registration_id: t.Optional(t.String()),
    software_name: t.Optional(t.String()),
    sold_to: t.Optional(t.String({ description: 'Sold To field' })),
    username: t.String({ minLength: 1, description: 'The account username' }),
  },
  {
    additionalProperties: false,
    title: 'connect_dhl_ecommerce_request_body',
    description: 'A DHL Ecommerce account information request body',
  },
)

export const ConnectDhlExpressRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    country_code: t.Optional(CountryCodeSchema),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.Optional(
      t.String({ minLength: 1, description: 'Required if site id is provided' }),
    ),
    site_id: t.Optional(
      t.String({ minLength: 1, description: 'Required if password is provided' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'connect_dhl_express_request_body',
    description: 'A DHL express account information request body',
  },
)

export const ConnectDhlExpressAuRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_dhl_express_au_request_body',
    description: 'A DHL Express AU account information request body',
  },
)

export const ConnectDhlExpressCaRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_dhl_express_ca_request_body',
    description: 'A DHL Express CA account information request body',
  },
)

export const ConnectDhlExpressUkRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
    site_id: SeIdSchema,
  },
  {
    additionalProperties: false,
    title: 'connect_dhl_express_uk_request_body',
    description: 'A DHL Express UK account information request body',
  },
)

export const ConnectDpdRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
  },
  {
    additionalProperties: false,
    title: 'connect_dpd_request_body',
    description: 'A DPD account information request body',
  },
)

export const ConnectEndiciaRequestBodySchema = t.Object(
  {
    account: t.String({ minLength: 1, description: 'Account' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    passphrase: t.String({ minLength: 1, description: 'Passphrase' }),
  },
  {
    additionalProperties: false,
    title: 'connect_endicia_request_body',
    description: 'An Endicia account information request body',
  },
)

export const ConnectFedexRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    address1: t.String({ minLength: 1, description: 'Address' }),
    address2: t.Optional(t.String({ minLength: 1, description: 'Address' })),
    agree_to_eula: t.Boolean({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: t.String({ minLength: 1, description: 'The city' }),
    company: t.Optional(t.String({ minLength: 1, description: 'The company' })),
    country_code: t.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: t.String({ minLength: 1, description: 'First name' }),
    last_name: t.String({ minLength: 1, description: 'Last name' }),
    meter_number: t.Optional(t.String({ minLength: 1, description: 'Meter number' })),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    phone: t.String({ minLength: 1, description: 'Phone number' }),
    postal_code: t.String({ minLength: 1, description: 'Postal Code' }),
    state: t.String({ minLength: 1, description: 'State' }),
  },
  {
    additionalProperties: false,
    title: 'connect_fedex_request_body',
    description: 'A Fedex account information request body',
  },
)

export const ConnectFedexUkRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    address1: t.String({ minLength: 1, description: 'Address' }),
    address2: t.Optional(t.String({ minLength: 1, description: 'Address' })),
    agree_to_eula: t.Boolean({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: t.String({ minLength: 1, description: 'The city' }),
    company: t.Optional(t.String({ minLength: 1, description: 'The company' })),
    country_code: t.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: t.String({ minLength: 1, description: 'First name' }),
    last_name: t.String({ minLength: 1, description: 'Last name' }),
    meter_number: t.Optional(t.String({ minLength: 1, description: 'Meter number' })),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    phone: t.String({ minLength: 1, description: 'Phone number' }),
    postal_code: t.String({ minLength: 1, description: 'Postal Code' }),
    state: t.String({ minLength: 1, description: 'State' }),
  },
  {
    additionalProperties: false,
    title: 'connect_fedex_uk_request_body',
    description: 'A Fedex UK account information request body',
  },
)

export const ConnectFirstmileRequestBodySchema = t.Object(
  {
    mailer_id: SeIdSchema,
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
    profile_name: t.Optional(t.String({ minLength: 1, description: 'Profile name' })),
  },
  {
    additionalProperties: false,
    title: 'connect_firstmile_request_body',
    description: 'A First Mile account information request body',
  },
)

export const ConnectImexRequestBodySchema = t.Object(
  {
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
    username: t.String({ minLength: 1, description: 'Username' }),
  },
  {
    additionalProperties: false,
    title: 'connect_imex_request_body',
    description: 'An Imex account information request body',
  },
)

export const ConnectNewgisticsRequestBodySchema = t.Object(
  {
    induction_site: t.String({ minLength: 1, description: 'Induction site' }),
    mailer_id: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, description: 'Mailer id' }),
    ),
    merchant_id: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, description: 'Merchant id' }),
    ),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_newgistics_request_body',
    description: 'A Newgistics account information request body',
  },
)

export const ConnectOntracRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
  },
  {
    additionalProperties: false,
    title: 'connect_ontrac_request_body',
    description: 'An Ontrac account information request body',
  },
)

export const ConnectPurolatorRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    activation_key: t.String({ minLength: 1, description: 'Activation key' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_purolator_request_body',
    description: 'A Purolator account information request body',
  },
)

export const ConnectRoyalMailRequestBodySchema = t.Object(
  {
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    city: t.String({ minLength: 1, description: 'City' }),
    company_name: t.Optional(t.String({ minLength: 1, description: 'Company name' })),
    contact_name: t.String({ minLength: 1, description: 'Contact name' }),
    email: t.Optional(EmailSchema),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    oba_email: t.Optional(EmailSchema),
    phone: t.Optional(t.String({ minLength: 1, description: 'Phone' })),
    postal_code: t.String({ minLength: 1, description: 'Postal code' }),
    street_line1: t.Optional(t.String({ minLength: 1, description: 'Street line1' })),
    street_line2: t.Optional(t.String({ minLength: 1, description: 'Street line2' })),
    street_line3: t.Optional(t.String({ minLength: 1, description: 'Street line3' })),
  },
  {
    additionalProperties: false,
    title: 'connect_royal_mail_request_body',
    description: 'A Royal Mail account information request body',
  },
)

export const ConnectRrDonnelleyRequestBodySchema = t.Object(
  {
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
    username: t.String({ minLength: 1, description: 'Username' }),
  },
  {
    additionalProperties: false,
    title: 'connect_rr_donnelley_request_body',
    description: 'A RR Donnelley account information request body',
  },
)

export const ConnectSekoRequestBodySchema = t.Object(
  {
    access_key: t.String({ minLength: 1, description: 'Seko Account Access Key' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
  },
  {
    additionalProperties: false,
    title: 'connect_seko_request_body',
    description: 'A SEKO account information request body',
  },
)

export const ConnectSendleRequestBodySchema = t.Object(
  {
    api_key: t.String({ minLength: 1, description: 'API key' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    sendle_id: SeIdSchema,
  },
  {
    additionalProperties: false,
    title: 'connect_sendle_request_body',
    description: 'A Sendle account information request body',
  },
)

export const ConnectStampsRequestBodySchema = t.Object(
  {
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    password: t.String({ minLength: 1, description: 'Password' }),
    username: t.String({ minLength: 1, description: 'Username' }),
  },
  {
    additionalProperties: false,
    title: 'connect_stamps_request_body',
    description: 'A Stamps account information request body',
  },
)

export const UpsInvoiceSchema = t.Object(
  {
    control_id: t.Optional(SeIdSchema),
    invoice_amount: t.Optional(t.Number({ format: 'double', minimum: 0 })),
    invoice_currency_code: t.Optional(t.String()),
    invoice_date: t.Optional(t.Date({ description: 'invoice date' })),
    invoice_number: t.Optional(t.String({ minLength: 1, description: 'invoice number' })),
  },
  { additionalProperties: false, title: 'ups_invoice', description: 'UPS invoice' },
)

export const ConnectUpsRequestBodySchema = t.Object(
  {
    account_country_code: t.String({ minLength: 1, description: 'Account country code' }),
    account_number: t.String({ minLength: 1, description: 'Account number' }),
    account_postal_code: t.String({ minLength: 1, description: 'Account postal code' }),
    address1: t.String({ minLength: 1, description: 'Address Line 1' }),
    address2: t.Optional(t.String({ minLength: 1, description: 'Address Line 2' })),
    agree_to_technology_agreement: t.Boolean({
      description:
        'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
    }),
    city: t.String({ minLength: 1, description: 'City' }),
    company: t.String({ minLength: 1, description: 'Company' }),
    country_code: t.String({ minLength: 1, description: 'Country code' }),
    email: EmailSchema,
    first_name: t.String({ minLength: 1, description: 'First name' }),
    invoice: t.Optional(UpsInvoiceSchema),
    invoice_amount: t.Optional(t.Number({ format: 'double', description: 'The invoice amount' })),
    invoice_currency_code: t.Optional(t.String({ description: 'The invoice currency code' })),
    last_name: t.String({ minLength: 1, description: 'Last name' }),
    nickname: t.String({ minLength: 1, description: 'Nickname' }),
    phone: t.String({ minLength: 1, description: 'Phone' }),
    postal_code: t.String({ minLength: 1, description: 'Postal code' }),
    state: t.String({ minLength: 1, description: 'State' }),
    title: t.Optional(t.String({ minLength: 1, description: 'Title' })),
  },
  {
    additionalProperties: false,
    title: 'connect_ups_request_body',
    description: 'A UPS account information request body',
  },
)

export const ConnectCarrierRequestBodySchema = t.Union(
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
  { title: 'connect_carrier_request_body' },
)

export const ConnectCarrierResponseBodySchema = t.Object(
  { carrier_id: SeIdSchema },
  {
    additionalProperties: false,
    title: 'connect_carrier_response_body',
    description: 'A connect account response body',
  },
)

export const ConnectInsurerRequestBodySchema = t.Object(
  { email: EmailSchema, policy_id: t.String({ minLength: 1 }) },
  {
    additionalProperties: false,
    title: 'connect_insurer_request_body',
    description: 'A create shipsurance connection request body',
  },
)

export const ConnectInsurerResponseBodySchema = t.Object(
  {},
  { title: 'connect_insurer_response_body' },
)

export const ContactDetailsSchema = t.Object(
  {
    email: EmailSchema,
    name: t.String({ minLength: 1 }),
    phone: t.String({ minLength: 7, description: 'Phone number associated' }),
  },
  { title: 'contact_details' },
)

export const CreateShipmentResponseBodyFieldsSchema = t.Object(
  {
    address_validation: t.Optional(AddressValidationResultSchema),
    errors: t.ReadonlyOptional(
      t.Array(
        t.String({
          minLength: 1,
          example: "Parameter value '100000000.00' is out of range.",
          description: 'An error that occurred while creating a shipment.',
        }),
        {
          description: 'An array of errors that occurred while creating shipment.',
          readOnly: true,
          deprecated: true,
        },
      ),
    ),
  },
  { title: 'create_shipment_response_body_fields' },
)

export const CreateAndValidateShipmentSchema = t.Intersect(
  [PartialShipmentSchema, CreateShipmentResponseBodyFieldsSchema],
  { title: 'create_and_validate_shipment', description: 'A create and validate shipment resource' },
)

export const CreateBatchRequestBodySchema = t.Object(
  {
    batch_notes: t.Optional(
      t.String({
        minLength: 1,
        example: 'This is my batch',
        description: 'Add custom messages for a particular batch',
      }),
    ),
    external_batch_id: t.Optional(SeIdSchema),
    rate_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'Array of rate IDs used in the batch' }),
    ),
    shipment_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'Array of shipment IDs used in the batch' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'create_batch_request_body',
    description: 'A create batch request body',
  },
)

export const CreateBatchResponseBodySchema = BatchSchema

export const DisplaySchemeSchema = t.UnionEnum(['label', 'qr_code', 'label_and_qr_code'], {
  title: 'display_scheme',
  description: 'The display format that the label should be shown in.',
  default: undefined,
})

export const LabelDownloadTypeSchema = t.UnionEnum(['url', 'inline'], {
  title: 'label_download_type',
  description:
    'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
  default: undefined,
})

export const PurchaseLabelWithoutShipmentSchema = t.Object(
  {
    display_scheme: t.Optional(DisplaySchemeSchema),
    label_download_type: t.Optional(LabelDownloadTypeSchema),
    label_format: t.Optional(LabelFormatSchema),
    label_layout: t.Optional(LabelLayoutSchema),
    validate_address: t.Optional(ValidateAddressSchema),
  },
  {
    additionalProperties: false,
    title: 'purchase_label_without_shipment',
    description: 'A purchase label without shipment resource',
  },
)

export const CreateLabelFromRateRequestBodySchema = PurchaseLabelWithoutShipmentSchema

export const LabelChargeEventSchema = t.UnionEnum(
  ['carrier_default', 'on_creation', 'on_carrier_acceptance'],
  {
    title: 'label_charge_event',
    description: "Determines when the user's account will be charged for the label.",
    default: undefined,
  },
)

export const LinkSchema = OptionalLinkSchema

export const ImageIdSchema = t.String({
  minLength: 4,
  example: 'img_DtBXupDBxREpHnwEXhTfgK',
  title: 'image_id',
  description: 'Used to identify an image resource.',
})

export const ShipmentSchema = PartialShipmentSchema

export const LabelStatusSchema = t.UnionEnum(['processing', 'completed', 'error', 'voided'], {
  title: 'label_status',
  description:
    'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
  default: undefined,
})

export const TrackingStatusSchema = t.UnionEnum(['unknown', 'in_transit', 'error', 'delivered'], {
  title: 'tracking_status',
  description: 'The different statuses that can apply to a shipment.',
  default: undefined,
})

export const LabelSchema = t.Object(
  {
    alternative_identifiers: t.ReadonlyOptional(
      t.Union([
        t.Array(AlternativeIdentifierSchema, {
          description:
            'Additional information some carriers may provide by which to identify a given label in their system. \n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    batch_id: t.ReadonlyOptional(SeIdSchema),
    carrier_code: t.ReadonlyOptional(CarrierCodeSchema),
    carrier_id: t.ReadonlyOptional(SeIdSchema),
    charge_event: t.Optional(LabelChargeEventSchema),
    created_at: t.ReadonlyOptional(DateTimeSchema),
    display_scheme: t.Optional(DisplaySchemeSchema),
    form_download: t.ReadonlyOptional(t.Union([LinkSchema, t.Null()])),
    insurance_claim: t.ReadonlyOptional(t.Union([LinkSchema, t.Null()])),
    insurance_cost: t.ReadonlyOptional(MonetaryValueSchema),
    is_international: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
        readOnly: true,
      }),
    ),
    is_return_label: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
      }),
    ),
    label_download: t.ReadonlyOptional(LabelDownloadSchema),
    label_download_type: t.Optional(LabelDownloadTypeSchema),
    label_format: t.Optional(LabelFormatSchema),
    label_id: t.ReadonlyOptional(SeIdSchema),
    label_image_id: t.Optional(t.Union([ImageIdSchema, t.Null()])),
    label_layout: t.Optional(LabelLayoutSchema),
    outbound_label_id: t.Optional(SeIdSchema),
    package_code: t.ReadonlyOptional(PackageCodeSchema),
    packages: t.ReadonlyOptional(
      t.Array(PackageSchema, {
        description:
          "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
        readOnly: true,
      }),
    ),
    rma_number: t.Optional(
      t.Union([
        t.String({
          description:
            'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
        }),
        t.Null(),
      ]),
    ),
    service_code: t.ReadonlyOptional(ServiceCodeSchema),
    ship_date: t.ReadonlyOptional(DateSchema),
    shipment: t.Optional(ShipmentSchema),
    shipment_cost: t.ReadonlyOptional(MonetaryValueSchema),
    shipment_id: t.ReadonlyOptional(SeIdSchema),
    status: t.ReadonlyOptional(LabelStatusSchema),
    test_label: t.Optional(
      t.Boolean({
        description:
          'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
        default: false,
        writeOnly: true,
        deprecated: true,
      }),
    ),
    trackable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
        readOnly: true,
      }),
    ),
    tracking_number: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: '782758401696',
        description:
          'The tracking number for the package. Tracking number formats vary across carriers.',
        readOnly: true,
      }),
    ),
    tracking_status: t.ReadonlyOptional(TrackingStatusSchema),
    validate_address: t.Optional(ValidateAddressSchema),
    voided: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        readOnly: true,
      }),
    ),
    voided_at: t.ReadonlyOptional(t.Union([DateTimeSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'label',
    description:
      'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
  },
)

export const CreateLabelFromRateResponseBodySchema = LabelSchema

export const CreateLabelFromShipmentRequestBodySchema = t.Object(
  {
    display_scheme: t.Optional(DisplaySchemeSchema),
    label_download_type: t.Optional(LabelDownloadTypeSchema),
    label_format: t.Optional(LabelFormatSchema),
    label_layout: t.Optional(LabelLayoutSchema),
    validate_address: t.Optional(ValidateAddressSchema),
  },
  {
    additionalProperties: false,
    title: 'create_label_from_shipment_request_body',
    description: 'A purchase label without shipment request body',
  },
)

export const CreateLabelFromShipmentResponseBodySchema = LabelSchema

export const CreateLabelRequestBodySchema = LabelSchema

export const CreateLabelResponseBodySchema = LabelSchema

export const CreateManifestByObjectRequestBodySchema = t.Object(
  {
    carrier_id: SeIdSchema,
    excluded_label_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'The list of label ids to exclude from the manifest' }),
    ),
    label_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'The list of label ids to include for the manifest' }),
    ),
    ship_date: t.Date({
      example: '2018-09-23T15:00:00.000Z',
      description: 'The ship date that the shipment will be sent out on',
    }),
    warehouse_id: SeIdSchema,
  },
  {
    additionalProperties: false,
    title: 'create_manifest_by_object_request_body',
    description: 'A create manifest request body',
  },
)

export const CreateManifestLabelIdsRequestBodySchema = t.Object(
  {
    label_ids: t.Array(SeIdSchema, {
      description: 'The list of label ids to include in the manifest',
    }),
  },
  {
    additionalProperties: false,
    title: 'create_manifest_label_ids_request_body',
    description: 'A create manifest request body',
  },
)

export const CreateManifestRequestBodySchema = t.Union(
  [CreateManifestByObjectRequestBodySchema, CreateManifestLabelIdsRequestBodySchema],
  { title: 'create_manifest_request_body' },
)

export const ManifestDownloadSchema = t.Object(
  { href: t.Optional(UrlSchema) },
  {
    additionalProperties: false,
    title: 'manifest_download',
    description: 'Object containing the href link to download the manifest file',
  },
)

export const ManifestSchema = t.Object(
  {
    carrier_id: t.ReadonlyOptional(SeIdSchema),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-07-12T13:37:39.050Z',
        description: 'The date-time that the manifest was created',
        readOnly: true,
      }),
    ),
    form_id: t.ReadonlyOptional(SeIdSchema),
    label_ids: t.ReadonlyOptional(
      t.Array(SeIdSchema, {
        description: 'An array of the label ids used in this manifest.',
        readOnly: true,
      }),
    ),
    manifest_download: t.ReadonlyOptional(ManifestDownloadSchema),
    manifest_id: t.ReadonlyOptional(SeIdSchema),
    ship_date: t.ReadonlyOptional(
      t.Date({
        example: '2019-07-12T13:37:39.050Z',
        description: 'The date-time that the manifests shipments will be picked up',
        readOnly: true,
      }),
    ),
    shipments: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 100,
        description: 'The number of shipments that are included in this manifest',
        readOnly: true,
      }),
    ),
    submission_id: t.ReadonlyOptional(
      t.String({
        minLength: 1,
        example: '9475711899564878915476',
        description: 'A string that uniquely identifies the submission',
        readOnly: true,
      }),
    ),
    warehouse_id: t.ReadonlyOptional(SeIdSchema),
  },
  {
    additionalProperties: false,
    title: 'manifest',
    description:
      'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
  },
)

export const ManifestsSchema = t.Object(
  { manifests: t.Optional(t.Array(ManifestSchema, { description: 'Resulting Manifests' })) },
  {
    additionalProperties: false,
    title: 'manifests',
    description: 'An array of manifest resources',
  },
)

export const ManifestRequestStatusSchema = t.UnionEnum(['in_progress', 'completed'], {
  title: 'manifest_request_status',
  description: 'The possible statuses of a manifest request',
  default: undefined,
})

export const ManifestRequestSchema = t.Object(
  {
    manifest_request_id: t.ReadonlyOptional(SeIdSchema),
    status: t.Optional(ManifestRequestStatusSchema),
  },
  {
    additionalProperties: false,
    title: 'manifest_request',
    description: 'A reference to the manifest request',
  },
)

export const ManifestsRequestsSchema = t.Object(
  {
    manifest_requests: t.Optional(
      t.Array(ManifestRequestSchema, { description: 'Resulting manifest requests with statuses' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'manifests_requests',
    description: 'An array of manifest requests',
  },
)

export const DeprecatedManifestSchema = t.Object(
  {
    carrier_id: t.Optional(SeIdSchema),
    created_at: t.Optional(
      t.Date({
        example: '2019-07-12T13:37:39.050Z',
        description: 'The date-time that the manifest was created',
        deprecated: true,
      }),
    ),
    form_id: t.Optional(SeIdSchema),
    label_ids: t.ReadonlyOptional(
      t.Array(SeIdSchema, {
        description: 'An array of the label ids used in this manifest.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    manifest_download: t.Optional(ManifestDownloadSchema),
    manifest_id: t.Optional(SeIdSchema),
    ship_date: t.Optional(
      t.Date({
        example: '2019-07-12T13:37:39.050Z',
        description: 'The date-time that the manifests shipments will be picked up',
        deprecated: true,
      }),
    ),
    shipments: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 100,
        description: 'The number of shipments that are included in this manifest',
        readOnly: true,
        deprecated: true,
      }),
    ),
    submission_id: t.Optional(
      t.String({
        minLength: 1,
        example: '9475711899564878915476',
        description: 'A string that uniquely identifies the submission',
        deprecated: true,
      }),
    ),
    warehouse_id: t.Optional(SeIdSchema),
  },
  {
    additionalProperties: false,
    title: 'deprecated_manifest',
    description: 'Deprecated manifest resource',
  },
)

export const UuidSchema = t.String({
  format: 'uuid',
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
  example: 'aa3d8e8e-462b-4476-9618-72db7f7b7009',
  title: 'uuid',
  description: 'A UUID (a.k.a. GUID) that uniquely identifies a resource',
})

export const ErrorWithLabelIdResponseBodySchema = t.Object(
  {
    errors: t.Readonly(
      t.Array(ErrorSchema, {
        description: 'The errors associated with the failed API call',
        readOnly: true,
      }),
    ),
    request_id: UuidSchema,
  },
  {
    additionalProperties: false,
    title: 'error_with_label_id_response_body',
    description: 'An error response body',
  },
)

export const CreateManifestResponseBodySchema = t.Intersect(
  [
    ManifestsSchema,
    ManifestsRequestsSchema,
    DeprecatedManifestSchema,
    ErrorWithLabelIdResponseBodySchema,
  ],
  { title: 'create_manifest_response_body', description: 'A create manifest response body' },
)

export const CreatePackageTypeRequestBodySchema = PackageTypeSchema

export const CreatePackageTypeResponseBodySchema = PackageTypeSchema

export const CreateReturnLabelRequestBodySchema = t.Object(
  {
    charge_event: t.Optional(LabelChargeEventSchema),
    display_scheme: t.Optional(DisplaySchemeSchema),
    label_download_type: t.Optional(LabelDownloadTypeSchema),
    label_format: t.Optional(LabelFormatSchema),
    label_image_id: t.Optional(t.Union([ImageIdSchema, t.Null()])),
    label_layout: t.Optional(LabelLayoutSchema),
  },
  {
    additionalProperties: false,
    title: 'create_return_label_request_body',
    description: 'A create return label request body',
  },
)

export const CreateReturnLabelResponseBodySchema = LabelSchema

export const CreateShipmentsRequestBodySchema = t.Object(
  {
    shipments: t.Array(AddressValidatingShipmentSchema, {
      minItems: 1,
      description: 'An array of shipments to be created.',
    }),
  },
  {
    additionalProperties: false,
    title: 'create_shipments_request_body',
    description: 'A create shipments request body',
  },
)

export const CreateShipmentsResponseBodySchema = t.Object(
  {
    has_errors: t.Boolean({
      description: 'Indicates if errors occured while creating the shipments',
      default: false,
    }),
    shipments: t.Array(CreateAndValidateShipmentSchema, {
      description: 'An array of shipments that were created.',
    }),
  },
  {
    additionalProperties: false,
    title: 'create_shipments_response_body',
    description: 'A create shipments response body',
  },
)

export const CreateTagResponseBodySchema = TagSchema

export const WarehouseSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-06-25T18:12:35.583Z',
        description: 'Timestamp that indicates when the warehouse was created',
        readOnly: true,
      }),
    ),
    is_default: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Designates which single warehouse is the default on the account',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({ minLength: 1, example: 'Zero Cool HQ', description: 'Name of the warehouse' }),
    ),
    origin_address: t.Optional(AddressSchema),
    return_address: t.Optional(AddressSchema),
    warehouse_id: t.ReadonlyOptional(SeIdSchema),
  },
  { additionalProperties: false, title: 'warehouse', description: 'A warehouse' },
)

export const CreateWarehouseRequestBodySchema = WarehouseSchema

export const CreateWarehouseResponseBodySchema = WarehouseSchema

export const WebhookEventSchema = t.UnionEnum(
  [
    'batch',
    'carrier_connected',
    'order_source_refresh_complete',
    'rate',
    'report_complete',
    'sales_orders_imported',
    'track',
  ],
  { title: 'webhook_event', description: 'The possible webook event values', default: undefined },
)

export const CreateWebhookRequestBodySchema = t.Object(
  { event: WebhookEventSchema, url: UrlSchema },
  {
    additionalProperties: false,
    title: 'create_webhook_request_body',
    description: 'A create webhook request body',
  },
)

export const WebhookSchema = t.Object(
  {
    event: t.Optional(WebhookEventSchema),
    url: t.Optional(UrlSchema),
    webhook_id: t.ReadonlyOptional(SeIdSchema),
  },
  { additionalProperties: false, title: 'webhook', description: 'A webhook' },
)

export const CreateWebhookResponseBodySchema = WebhookSchema

export const ErrorResponseBodySchema = t.Object(
  {
    errors: t.Readonly(
      t.Array(ErrorSchema, {
        description: 'The errors associated with the failed API call',
        readOnly: true,
      }),
    ),
    request_id: UuidSchema,
  },
  {
    additionalProperties: false,
    title: 'error_response_body',
    description: 'An error response body',
  },
)

export const PickupResourceIdSchema = t.String({
  minLength: 4,
  example: 'pik_3YcKU5zdtJuCqoeNwyqqbW',
  title: 'pickup_resource_id',
  description: 'Pickup Resource ID',
})

export const DeleteScheduledPickupResponseBodySchema = t.Object(
  { pickup_id: PickupResourceIdSchema },
  {
    additionalProperties: false,
    title: 'delete_scheduled_pickup_response_body',
    description: 'A delete scheduled pickup response body',
  },
)

export const DeletePickupByIdResponseBodySchema = t.Intersect(
  [ErrorResponseBodySchema, DeleteScheduledPickupResponseBodySchema],
  { title: 'delete_pickup_by_id_response_body' },
)

export const DhlExpressAccountSettingsSchema = t.Object(
  {
    is_primary_account: t.Optional(
      t.Boolean({ description: 'Indicates if this is primary account' }),
    ),
    nickname: t.Optional(t.String({ minLength: 1, description: 'Account nickname' })),
    should_hide_account_number_on_archive_doc: t.Optional(
      t.Boolean({
        description:
          'Indicates if the account number should be hidden on the archive documentation',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'dhl_express_account_settings',
    description: 'A DHL Express account settings',
  },
)

export const DhlExpressSettingsResponseBodySchema = DhlExpressAccountSettingsSchema

export const DisconnectInsurerResponseBodySchema = t.Object(
  {},
  { title: 'disconnect_insurer_response_body' },
)

export const DownloadFilePdfResponseBodySchema = t.File({
  title: 'download_file_pdf_response_body',
})

export const DownloadFilePngResponseBodySchema = t.File({
  title: 'download_file_png_response_body',
})

export const DownloadFileZplResponseBodySchema = t.File({
  title: 'download_file_zpl_response_body',
})

export const EmptyResponseBodySchema = t.String({ maxLength: 0, title: 'empty_response_body' })

export const RateEstimateByCarrierIdSchema = t.Object(
  { carrier_id: t.Optional(SeIdSchema) },
  { title: 'rate_estimate_by_carrier_id' },
)

export const RateEstimateByCarrierIdsSchema = t.Object(
  {
    carrier_ids: t.Optional(
      t.Array(SeIdSchema, { minItems: 1, description: 'Array of Carrier Ids' }),
    ),
  },
  { title: 'rate_estimate_by_carrier_ids' },
)

export const RateEstimateOptionsSchema = t.Object(
  {
    address_residential_indicator: t.Optional(AddressResidentialIndicatorSchema),
    confirmation: t.Optional(DeliveryConfirmationSchema),
    dimensions: t.Optional(DimensionsSchema),
    from_city_locality: t.Optional(
      t.String({ minLength: 1, example: 'Austin', description: 'from postal code' }),
    ),
    from_country_code: t.Optional(CountryCodeSchema),
    from_postal_code: t.Optional(PostalCodeSchema),
    from_state_province: t.Optional(
      t.String({ minLength: 1, example: 'Austin', description: 'From state province' }),
    ),
    ship_date: t.Optional(DateTimeSchema),
    to_city_locality: t.Optional(
      t.String({
        minLength: 1,
        example: 'Austin',
        description: 'The city locality the package is being shipped to',
      }),
    ),
    to_country_code: t.Optional(CountryCodeSchema),
    to_postal_code: t.Optional(PostalCodeSchema),
    to_state_province: t.Optional(
      t.String({ minLength: 1, example: 'Houston', description: 'To state province' }),
    ),
    weight: t.Optional(WeightSchema),
  },
  { title: 'rate_estimate_options' },
)

export const EstimateRatesRequestBodySchema = RateEstimateOptionsSchema

export const RateEstimateSchema = t.Object(
  {
    carrier_code: t.Readonly(
      t.String({ minLength: 1, description: 'carrier code', readOnly: true }),
    ),
    carrier_delivery_days: t.ReadonlyOptional(
      t.String({ minLength: 1, description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: t.Readonly(
      t.String({ minLength: 1, description: 'carrier friendly name', readOnly: true }),
    ),
    carrier_id: t.Readonly(SeIdSchema),
    carrier_nickname: t.Readonly(
      t.String({ minLength: 1, description: 'carrier nickname', readOnly: true }),
    ),
    confirmation_amount: t.Readonly(MonetaryValueSchema),
    delivery_days: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 5,
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        readOnly: true,
      }),
    ),
    error_messages: t.Readonly(
      t.Array(t.String({ minLength: 0, description: 'error message', readOnly: true }), {
        minItems: 0,
        description: 'The error messages',
        readOnly: true,
      }),
    ),
    estimated_delivery_date: t.ReadonlyOptional(DateSchema),
    guaranteed_service: t.Readonly(
      t.Boolean({ description: 'Indicates if the rate is guaranteed.', readOnly: true }),
    ),
    insurance_amount: t.Readonly(MonetaryValueSchema),
    negotiated_rate: t.Readonly(
      t.Boolean({ description: 'Indicates if the rates been negotiated', readOnly: true }),
    ),
    other_amount: t.Readonly(MonetaryValueSchema),
    package_type: t.Readonly(
      t.Union([
        t.String({
          minLength: 1,
          example: 'package',
          description: 'package type that this rate was estimated for',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    rate_type: t.Readonly(RateTypeSchema),
    service_code: t.Readonly(
      t.String({ minLength: 1, description: 'service code for the rate', readOnly: true }),
    ),
    service_type: t.Readonly(
      t.String({ minLength: 1, description: 'service type', readOnly: true }),
    ),
    ship_date: t.ReadonlyOptional(t.Date({ description: 'ship date', readOnly: true })),
    shipping_amount: t.Readonly(MonetaryValueSchema),
    tax_amount: t.ReadonlyOptional(MonetaryValueSchema),
    trackable: t.Readonly(
      t.Boolean({ description: 'Indicates if rate is trackable', readOnly: true }),
    ),
    validation_status: t.Readonly(ValidationStatusSchema),
    warning_messages: t.Readonly(
      t.Array(t.String({ minLength: 0, description: 'warning message', readOnly: true }), {
        minItems: 0,
        description: 'The warning messages',
        readOnly: true,
      }),
    ),
    zone: t.Readonly(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 2147483647,
          example: 6,
          description:
            'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'rate_estimate', description: 'A rate estimate' },
)

export const EstimateRatesResponseBodySchema = t.Array(RateEstimateSchema, {
  title: 'estimate_rates_response_body',
  description: 'A rate estimate response body',
})

export const FedexPickupTypeSchema = t.UnionEnum(
  ['none', 'regular_pickup', 'request_courier', 'drop_box', 'business_service_center', 'station'],
  {
    title: 'fedex_pickup_type',
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
    default: undefined,
  },
)

export const SmartPostHubSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'smart_post_hub',
    description: 'The possible smart post hub values',
    default: undefined,
  },
)

export const FedexAccountSettingsSchema = t.Object(
  {
    is_primary_account: t.Optional(t.Boolean()),
    letterhead_image: t.Optional(t.String()),
    nickname: t.Optional(t.String({ minLength: 1, description: 'Account nickname' })),
    pickup_type: t.Optional(FedexPickupTypeSchema),
    signature_image: t.Optional(t.String()),
    smart_post_endorsement: t.Optional(AncillaryServiceEndorsementSchema),
    smart_post_hub: t.Optional(SmartPostHubSchema),
  },
  {
    additionalProperties: false,
    title: 'fedex_account_settings',
    description: 'A Fedex account settings request body',
  },
)

export const FedexAccountSettingsRequestBodySchema = FedexAccountSettingsSchema

export const FedexSettingsResponseBodySchema = FedexAccountSettingsRequestBodySchema

export const GetBatchByExternalIdResponseBodySchema = BatchSchema

export const GetBatchByIdResponseBodySchema = BatchSchema

export const GetCarrierByIdResponseBodySchema = CarrierSchema

export const GetCarrierOptionsResponseBodySchema = t.Object(
  {
    options: t.ReadonlyOptional(
      t.Array(CarrierAdvancedOptionSchema, {
        description: 'AN array of carrier options',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'get_carrier_options_response_body',
    description: 'A carrier list options response body',
  },
)

export const UpsPickupTypeSchema = t.UnionEnum(
  ['daily_pickup', 'occasional_pickup', 'customer_counter'],
  {
    title: 'ups_pickup_type',
    description: 'The possible ups pickup type values',
    default: undefined,
  },
)

export const UpsAccountSettingsSchema = t.Object(
  {
    account_postal_code: t.Optional(t.String({ minLength: 5, description: 'account postal code' })),
    invoice: t.Optional(UpsInvoiceSchema),
    is_primary_account: t.Optional(
      t.Boolean({ description: 'Indicates if this is the primary UPS account' }),
    ),
    mail_innovations_cost_center: t.Optional(
      t.String({ minLength: 0, description: 'mail innovations cost center' }),
    ),
    mail_innovations_endorsement: t.Optional(AncillaryServiceEndorsementSchema),
    nickname: t.Optional(t.String({ minLength: 1, description: 'nickname' })),
    pickup_type: t.Optional(UpsPickupTypeSchema),
    use_carbon_neutral_shipping_program: t.Optional(
      t.Boolean({ description: 'The use carbon neutral shipping program' }),
    ),
    use_consolidation_services: t.Optional(
      t.Boolean({ description: 'The use consolidation services' }),
    ),
    use_ground_freight_pricing: t.Optional(
      t.Boolean({ description: 'The use ground freight pricing' }),
    ),
    use_negotiated_rates: t.Optional(t.Boolean({ description: 'The use negotiated rates' })),
    use_order_number_on_mail_innovations_labels: t.Optional(
      t.Boolean({ description: 'The use order number on mail innovations labels' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ups_account_settings',
    description: 'UPS account settings',
  },
)

export const UpsSettingsResponseBodySchema = UpsAccountSettingsSchema

export const GetCarrierSettingsResponseBodySchema = t.Union(
  [
    DhlExpressSettingsResponseBodySchema,
    FedexSettingsResponseBodySchema,
    UpsSettingsResponseBodySchema,
  ],
  { title: 'get_carrier_settings_response_body' },
)

export const ListCarriersResponseBodySchema = t.Object(
  {
    carriers: t.Readonly(
      t.Array(CarrierSchema, { description: 'The carrier response body', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_carriers_response_body',
    description: 'A carrier list response body',
  },
)

export const GetCarriersResponseBodySchema = t.Intersect(
  [ListCarriersResponseBodySchema, ErrorResponseBodySchema],
  { title: 'get_carriers_response_body' },
)

export const GetInsuranceBalanceResponseBodySchema = MonetaryValueSchema

export const GetLabelByExternalShipmentIdResponseBodySchema = LabelSchema

export const GetLabelByIdResponseBodySchema = LabelSchema

export const GetManifestByIdResponseBodySchema = ManifestSchema

export const GetPackageTypeByIdResponseBodySchema = PackageTypeSchema

export const PickupWindowSchema = t.Object(
  { end_at: DateTimeSchema, start_at: DateTimeSchema },
  {
    title: 'pickup_window',
    description: 'The desired time range for the package pickup.',
    writeOnly: true,
  },
)

export const PickupWindowsSchema = t.Object(
  { end_at: t.Optional(DateTimeSchema), start_at: t.Optional(DateTimeSchema) },
  { title: 'pickup_windows' },
)

export const PickupSchema = t.Object(
  {
    cancelled_at: t.ReadonlyOptional(DateTimeSchema),
    carrier_id: t.ReadonlyOptional(SeIdSchema),
    confirmation_number: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '292513CL4A3',
          description: 'The carrier confirmation number for the scheduled pickup.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    contact_details: t.Optional(ContactDetailsSchema),
    created_at: t.ReadonlyOptional(DateTimeSchema),
    label_ids: t.Optional(
      t.Array(SeIdSchema, { description: 'Label IDs that will be included in the pickup request' }),
    ),
    pickup_address: t.ReadonlyOptional(AddressSchema),
    pickup_id: t.ReadonlyOptional(PickupResourceIdSchema),
    pickup_notes: t.Optional(
      t.String({
        minLength: 0,
        description: 'Used by some carriers to give special instructions for a package pickup',
      }),
    ),
    pickup_window: t.Optional(PickupWindowSchema),
    pickup_windows: t.ReadonlyOptional(
      t.Array(PickupWindowsSchema, {
        description:
          'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
        readOnly: true,
      }),
    ),
    warehouse_id: t.ReadonlyOptional(SeIdSchema),
  },
  {
    additionalProperties: false,
    title: 'pickup',
    description: 'The information necessary to schedule a package pickup\n',
  },
)

export const PickupResponseBodySchema = PickupSchema

export const GetPickupByIdResponseBodySchema = t.Intersect(
  [PickupResponseBodySchema, ErrorResponseBodySchema],
  { title: 'get_pickup_by_id_response_body' },
)

export const PaginationLinkSchema = t.Object(
  { first: LinkSchema, last: LinkSchema, next: OptionalLinkSchema, prev: OptionalLinkSchema },
  {
    additionalProperties: false,
    title: 'pagination_link',
    description: 'Helpful links to other pages of results',
  },
)

export const ListPickupResponseBodySchema = t.Object(
  {
    links: t.Readonly(PaginationLinkSchema),
    page: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 3,
        description: 'Current page of the list pickups results',
        readOnly: true,
      }),
    ),
    pages: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 4,
        description: 'Total number of pages for list pickups results',
        readOnly: true,
      }),
    ),
    pickups: t.Array(PickupSchema, {
      description: "An array of pickups associated with the user's account.",
    }),
    total: t.Readonly(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'The total number of pickups returned',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_pickup_response_body',
    description: 'A list pickup response body',
  },
)

export const GetPickupsResponseBodySchema = t.Intersect(
  [ListPickupResponseBodySchema, ErrorResponseBodySchema],
  { title: 'get_pickups_response_body' },
)

export const GetRateByIdResponseBodySchema = RateSchema

export const GetServicePointByIdResponseBodySchema = t.Object(
  {
    service_point: t.Optional(
      t.Object({
        address_line1: t.Optional(t.String({ example: 'PLACE DU CANADA' })),
        carrier_code: t.Optional(t.String({ example: 'chronopost' })),
        city_locality: t.Optional(t.String({ example: 'TRUN' })),
        company_name: t.Optional(t.String({ example: 'My fancy company name' })),
        country_code: t.Optional(t.String({ example: 'FR' })),
        features: t.Optional(
          t.Array(
            t.UnionEnum(
              [
                'drop_off_point',
                'pickup_point',
                'print_services',
                'after_hours_locker',
                'after_hours_dropbox',
              ],
              { default: undefined },
            ),
          ),
        ),
        hours_of_operation: t.Optional(
          t.Object({
            friday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            monday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            saturday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            sunday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            thursday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            tuesday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
            wednesday: t.Optional(
              t.Array(
                t.Object({
                  close: t.Optional(t.String({ example: '12:00' })),
                  open: t.Optional(t.String({ example: '09:15' })),
                }),
              ),
            ),
          }),
        ),
        lat: t.Optional(t.Number({ format: 'double', example: 48.842608 })),
        long: t.Optional(t.Number({ format: 'double', example: 0.032875 })),
        phone_number: t.Optional(t.String({ example: '555-555-5555' })),
        postal_code: t.Optional(t.String({ example: '61160' })),
        service_codes: t.Optional(t.Array(t.String())),
        service_point_id: t.Optional(t.String({ example: '614940' })),
        state_province: t.Optional(t.String({ example: 'TRUN' })),
      }),
    ),
  },
  {
    title: 'get_service_point_by_id_response_body',
    description: 'A get service point by ID response body',
  },
)

export const GetServicePointsRequestBodySchema = t.Object(
  {
    address: t.Optional(
      t.Object(
        {
          address_line1: t.Optional(t.String()),
          address_line2: t.Optional(t.String()),
          address_line3: t.Optional(t.String()),
          city_locality: t.Optional(t.String()),
          country_code: t.String(),
          postal_code: t.Optional(t.String()),
          state_province: t.Optional(t.String()),
        },
        { description: 'Structured address to search by.' },
      ),
    ),
    address_query: t.Optional(
      t.String({
        example: '177A Bleecker Street New York',
        description: 'Unstructured text to search for service points by.',
      }),
    ),
    lat: t.Optional(
      t.Number({
        format: 'double',
        example: 48.874518928233094,
        description:
          'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
      }),
    ),
    long: t.Optional(
      t.Number({
        format: 'double',
        example: 2.3591775711639404,
        description:
          'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
      }),
    ),
    max_results: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 25,
        description: 'The maximum number of service points to return',
      }),
    ),
    providers: t.Array(
      t.Object({
        carrier_id: t.Optional(
          t.String({
            example: 'se-123456',
            description: 'Uniquely identifies a carrier connection',
          }),
        ),
        service_code: t.Optional(
          t.Array(
            t.String({
              example: 'chronoclassic',
              description: 'Uniquely identifies a shipping service',
            }),
          ),
        ),
      }),
      { description: 'An array of shipping service providers and service codes' },
    ),
    radius: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 500,
        description: 'Search radius in kilometers',
      }),
    ),
  },
  {
    title: 'get_service_points_request_body',
    description:
      'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
  },
)

export const GetServicePointsRequestSchema = GetServicePointsRequestBodySchema

export const GetShipmentByExternalIdResponseBodySchema = ShipmentSchema

export const GetShipmentByIdResponseBodySchema = ShipmentSchema

export const StatusCodeSchema = t.UnionEnum(['un', 'ac', 'it', 'de', 'ex', 'at', 'ny'], {
  title: 'status_code',
  description:
    'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
  readOnly: true,
  default: undefined,
})

export const TrackEventSchema = t.Object(
  {
    carrier_detail_code: t.Readonly(
      t.String({ minLength: 1, example: 'OT', description: 'Carrier detail code', readOnly: true }),
    ),
    carrier_occurred_at: t.Optional(DateTimeSchema),
    carrier_status_code: t.Readonly(
      t.String({ minLength: 1, example: 1, description: 'Carrier status code', readOnly: true }),
    ),
    carrier_status_description: t.Readonly(
      t.String({
        minLength: 0,
        example: 'Your item was delivered in or at the mailbox at 9:10 am on March',
        description: 'carrier status description',
        readOnly: true,
      }),
    ),
    city_locality: t.Readonly(
      t.String({ minLength: 0, example: 'AUSTIN', description: 'City locality', readOnly: true }),
    ),
    company_name: t.ReadonlyOptional(
      t.String({
        minLength: 0,
        example: 'Stamps.com',
        description: 'Company Name',
        readOnly: true,
      }),
    ),
    country_code: t.Optional(CountryCodeSchema),
    description: t.ReadonlyOptional(
      t.String({
        minLength: 0,
        example: 'Delivered, In/At Mailbox',
        description: 'Event description',
        readOnly: true,
      }),
    ),
    event_code: t.Optional(t.String({ minLength: 0, description: 'Event Code' })),
    latitude: t.Optional(
      t.Number({
        format: 'double',
        minimum: -90,
        maximum: 90,
        description: 'Latitude coordinate of tracking event.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        minimum: -180,
        maximum: 180,
        description: 'Longitude coordinate of tracking event.',
      }),
    ),
    occurred_at: DateTimeSchema,
    postal_code: t.Readonly(
      t.String({ minLength: 0, example: 78756, description: 'Postal code', readOnly: true }),
    ),
    signer: t.ReadonlyOptional(
      t.String({ minLength: 0, description: 'Signer information', readOnly: true }),
    ),
    state_province: t.Readonly(
      t.String({ minLength: 2, example: 'TX', description: 'State province', readOnly: true }),
    ),
    status_code: StatusCodeSchema,
    status_description: t.Readonly(
      t.String({
        minLength: 1,
        example: 'In Transit',
        description: 'Event Status Description',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, title: 'track_event', description: 'A track event' },
)

export const TrackingInformationSchema = t.Object(
  {
    actual_delivery_date: t.Optional(DateTimeSchema),
    carrier_code: t.Optional(CarrierCodeSchema),
    carrier_detail_code: t.ReadonlyOptional(
      t.String({ minLength: 1, example: 'OT', description: 'Carrier detail code', readOnly: true }),
    ),
    carrier_id: t.Optional(SeIdSchema),
    carrier_status_code: t.ReadonlyOptional(
      t.String({ minLength: 1, example: 1, description: 'Carrier status code', readOnly: true }),
    ),
    carrier_status_description: t.ReadonlyOptional(
      t.String({
        minLength: 0,
        example: 'Your item was delivered in or at the mailbox at 9:10 am on March',
        description: 'carrier status description',
        readOnly: true,
      }),
    ),
    estimated_delivery_date: t.Optional(DateTimeSchema),
    events: t.ReadonlyOptional(
      t.Array(TrackEventSchema, {
        description: 'The events that have occured during the lifetime of this tracking number.',
        readOnly: true,
      }),
    ),
    exception_description: t.ReadonlyOptional(
      t.String({ minLength: 0, description: 'Exception description', readOnly: true }),
    ),
    ship_date: t.Optional(DateTimeSchema),
    status_code: t.Optional(StatusCodeSchema),
    status_description: t.ReadonlyOptional(
      t.String({
        minLength: 0,
        example: 'Delivered',
        description: 'Status description',
        readOnly: true,
      }),
    ),
    tracking_number: t.Optional(TrackingNumberSchema),
    tracking_url: t.ReadonlyOptional(
      t.String({
        example: 'https://www.fedex.com/fedextrack/?action=track&trackingnumber=1234',
        description: 'Carrier Tracking Url, if available',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'tracking_information',
    description: 'A tracking information resource',
  },
)

export const GetTrackingLogFromLabelResponseBodySchema = TrackingInformationSchema

export const GetTrackingLogResponseBodySchema = TrackingInformationSchema

export const GetWarehouseByIdResponseBodySchema = WarehouseSchema

export const GetWebhookByIdResponseBodySchema = WebhookSchema

export const ListBatchErrorsResponseBodySchema = t.Object(
  {
    errors: t.Readonly(
      t.Array(BatchResponseErrorSchema, {
        description: 'The errors currently associated with the batch',
        default: [],
        readOnly: true,
      }),
    ),
    links: t.Readonly(PaginationLinkSchema),
  },
  {
    additionalProperties: false,
    title: 'list_batch_errors_response_body',
    description: 'A batch errors response body',
  },
)

export const ListBatchesResponseBodySchema = t.Object(
  {
    batches: t.Readonly(
      t.Array(BatchSchema, { minItems: 0, description: 'Batch List', readOnly: true }),
    ),
    links: t.Readonly(PaginationLinkSchema),
    page: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: 'The page that is currently being read',
        readOnly: true,
      }),
    ),
    pages: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 10,
        description: 'The total number of batch pages the API call returned',
        readOnly: true,
      }),
    ),
    total: t.Readonly(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 10,
        description: 'The total number of batches the API call returned',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_batches_response_body',
    description: 'A list batch response body',
  },
)

export const ListCarrierPackageTypesResponseBodySchema = t.Object(
  {
    packages: t.ReadonlyOptional(
      t.Array(PackageTypeSchema, {
        description: 'An array of custom package types',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_carrier_package_types_response_body',
    description: 'A list carrier package types response body',
  },
)

export const ListCarrierServicesResponseBodySchema = t.Object(
  {
    services: t.ReadonlyOptional(
      t.Array(ServiceSchema, {
        description: 'An array of services associated with the carrier',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_carrier_services_response_body',
    description: 'A carrier list services response body',
  },
)

export const PagedListResponseBodySchema = t.Object(
  {
    links: PaginationLinkSchema,
    page: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
    }),
    pages: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 4,
      description:
        'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2750,
      description: 'The total number of items across all pages of results',
    }),
  },
  {
    title: 'paged_list_response_body',
    description:
      'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
  },
)

export const ListLabelsResponseBodySchema = PagedListResponseBodySchema

export const ListManifestsResponseBodySchema = t.Object(
  {
    links: t.Readonly(PaginationLinkSchema),
    manifests: t.Readonly(
      t.Array(ManifestSchema, {
        description: 'The list of available manifests',
        default: [],
        readOnly: true,
      }),
    ),
    page: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 3,
        description: 'Current page of the list manifests results',
        readOnly: true,
      }),
    ),
    pages: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 4,
        description: 'Total number of pages for list manifests results',
        readOnly: true,
      }),
    ),
    total: t.Readonly(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'The total number of manifests returned',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_manifests_response_body',
    description: 'A list manifests response body',
  },
)

export const ListPackageTypesResponseBodySchema = t.Object(
  {
    packages: t.ReadonlyOptional(
      t.Array(PackageTypeSchema, {
        description: 'An array of custom package types',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_package_types_response_body',
    description: 'A list package types response body',
  },
)

export const ListServicePointsResponseBodySchema = t.Object(
  {
    errors: t.ReadonlyOptional(
      t.Array(ErrorSchema, {
        description: 'The errors associated with the failed API call',
        readOnly: true,
      }),
    ),
    lat: t.Optional(t.Number({ format: 'double', example: 48.842608 })),
    long: t.Optional(t.Number({ format: 'double', example: 0.032875 })),
    service_points: t.Optional(
      t.Array(
        t.Object({
          address_line1: t.Optional(t.String({ example: 'PLACE DU CANADA' })),
          carrier_code: t.Optional(t.String({ example: 'chronopost' })),
          city_locality: t.Optional(t.String({ example: 'TRUN' })),
          company_name: t.Optional(t.String({ example: 'My fancy company name' })),
          country_code: t.Optional(t.String({ example: 'FR' })),
          distance_in_meters: t.Optional(
            t.Number({ format: 'double', example: 728.9959308847579 }),
          ),
          features: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'drop_off_point',
                  'pickup_point',
                  'print_services',
                  'after_hours_locker',
                  'after_hours_dropbox',
                ],
                { default: undefined },
              ),
            ),
          ),
          hours_of_operation: t.Optional(
            t.Object({
              friday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              monday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              saturday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              sunday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              thursday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              tuesday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
              wednesday: t.Optional(
                t.Array(
                  t.Object({
                    close: t.Optional(t.String({ example: '12:00' })),
                    open: t.Optional(t.String({ example: '09:15' })),
                  }),
                ),
              ),
            }),
          ),
          lat: t.Optional(t.Number({ format: 'double', example: 48.842608 })),
          long: t.Optional(t.Number({ format: 'double', example: 0.032875 })),
          phone_number: t.Optional(t.String({ example: '555-555-5555' })),
          postal_code: t.Optional(t.String({ example: '61160' })),
          service_codes: t.Optional(t.Array(t.String({ example: 'chronoclassic' }))),
          service_point_id: t.Optional(t.String({ example: '614940' })),
          state_province: t.Optional(t.String({ example: 'TRUN' })),
        }),
      ),
    ),
  },
  {
    title: 'list_service_points_response_body',
    description: 'A list service points response body',
  },
)

export const ListShipmentRatesResponseBodySchema = RatesInformationSchema

export const ListShipmentsResponseBodySchema = t.Object(
  {
    links: t.Readonly(PaginationLinkSchema),
    page: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: '????',
        readOnly: true,
      }),
    ),
    pages: t.Readonly(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, readOnly: true }),
    ),
    shipments: t.Readonly(
      t.Array(ShipmentSchema, {
        description: 'The list of shipments returned by the api call',
        readOnly: true,
      }),
    ),
    total: t.Readonly(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1990,
        description: 'Total number of shipments returned by the api call',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_shipments_response_body',
    description: 'A list shipment response body',
  },
)

export const ListTagsResponseBodySchema = t.Object(
  {
    tags: t.Optional(
      t.Array(TagSchema, { description: 'The array of tags returned by the API call' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_tags_response_body',
    description: 'Response body from a successful GET /tags API call',
  },
)

export const ListWarehousesResponseBodySchema = t.Object(
  {
    warehouses: t.Readonly(
      t.Array(WarehouseSchema, {
        description: 'The array of warehouses returned by the API call',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'list_warehouses_response_body',
    description: 'A warehouse list response body',
  },
)

export const ListWebhooksResponseBodySchema = t.Array(WebhookSchema, {
  title: 'list_webhooks_response_body',
  description: 'A webhook list response body',
})

export const NormalizedEntitySchema = t.Object(
  {},
  {
    title: 'normalized_entity',
    description:
      'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
  },
)

export const ParseAddressRequestBodySchema = t.Object(
  {
    address: t.Optional(PartialAddressSchema),
    text: t.String({
      minLength: 1,
      example:
        'Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.',
      description: 'The unstructured text that contains address-related entities',
    }),
  },
  {
    additionalProperties: false,
    title: 'parse_address_request_body',
    description:
      "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  },
)

export const RecognizedEntitySchema = t.Object(
  {
    end_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The index of the last character of this entity within the original text',
    }),
    result: t.Optional(NormalizedEntitySchema),
    score: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
    }),
    start_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The index of the first character of this entity within the original text',
    }),
    text: t.String({
      minLength: 1,
      description: 'The substring from the original text that was recognized as this entity',
    }),
    type: t.String({
      minLength: 1,
      description: 'The Entity type (e.g. "weight", "person", "address_line1", etc.)',
    }),
  },
  {
    additionalProperties: false,
    title: 'recognized_entity',
    description:
      'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
  },
)

export const ParseAddressResponseBodySchema = t.Object(
  {
    address: PartialAddressSchema,
    entities: t.Array(RecognizedEntitySchema, {
      minItems: 0,
      description:
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
    }),
    score: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
  },
  {
    additionalProperties: false,
    title: 'parse_address_response_body',
    description:
      'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  },
)

export const ParseShipmentRequestBodySchema = t.Object(
  {
    shipment: t.Optional(PartialShipmentSchema),
    text: t.String({
      minLength: 1,
      example:
        "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
      description: 'The unstructured text that contains shipping-related entities',
    }),
  },
  {
    additionalProperties: false,
    title: 'parse_shipment_request_body',
    description:
      'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  },
)

export const ParseShipmentResponseBodySchema = t.Object(
  {
    entities: t.Array(RecognizedEntitySchema, {
      minItems: 0,
      description:
        'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
    }),
    score: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
    shipment: PartialShipmentSchema,
  },
  {
    additionalProperties: false,
    title: 'parse_shipment_response_body',
    description:
      'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  },
)

export const ProcessBatchRequestBodySchema = t.Object(
  {
    display_scheme: t.Optional(DisplaySchemeSchema),
    label_format: t.Optional(LabelFormatSchema),
    label_layout: t.Optional(LabelLayoutSchema),
    ship_date: t.Optional(DateTimeSchema),
  },
  {
    additionalProperties: false,
    title: 'process_batch_request_body',
    description: 'A process batch request body',
  },
)

export const RedirectSchema = t.Literal('shipengine-dashboard', {
  title: 'redirect',
  description: 'The resource to return a redirect URL to.',
})

export const RemoveFromBatchRequestBodySchema = ModifyBatchSchema

export const SchedulePickupRequestBodySchema = PickupSchema

export const SchedulePickupResponseBodySchema = t.Intersect(
  [PickupSchema, ErrorResponseBodySchema],
  { title: 'schedule_pickup_response_body' },
)

export const ShipmentsSortBySchema = t.UnionEnum(['modified_at', 'created_at'], {
  title: 'shipments_sort_by',
  description: 'The possible shipments sort by values',
  default: undefined,
})

export const SortDirSchema = t.UnionEnum(['asc', 'desc'], {
  title: 'sort_dir',
  description:
    'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
  default: undefined,
})

export const TagNameSchema = t.String({
  minLength: 1,
  example: 'Fragile',
  title: 'tag_name',
  description:
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
})

export const TagShipmentResponseBodySchema = t.Object(
  { shipment_id: t.Readonly(SeIdSchema), tag: t.Readonly(TagSchema) },
  {
    additionalProperties: false,
    title: 'tag_shipment_response_body',
    description: 'A shipment add tag response body',
  },
)

export const TokensGetEphemeralTokenResponseBodyYamlSchema = t.Object(
  {
    redirect_url: t.Optional(
      t.String({ description: 'The redirect url formatted with the requested token.' }),
    ),
    token: t.Optional(t.String({ description: 'The requested token that expires in 10 seconds.' })),
  },
  { title: 'tokens_get_ephemeral_token_response_body.yaml' },
)

export const UpdateAmazonBuyShippingRequestBodySchema = t.Object(
  { email: t.Optional(t.String({ minLength: 1, description: 'Email' })) },
  {
    additionalProperties: false,
    title: 'update_amazon_buy_shipping_request_body',
    description: 'An amazon buy shipping account settings request body',
  },
)

export const UpdateDhlExpressSettingsRequestBodySchema = DhlExpressAccountSettingsSchema

export const UpdateFedexSettingsRequestBodySchema = FedexAccountSettingsSchema

export const UpdateNewgisticsSettingsRequestBodySchema = t.Object(
  {
    include_barcode_with_order_number: t.Optional(t.Boolean()),
    receive_email_on_manifest_processing: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    title: 'update_newgistics_settings_request_body',
    description: 'A newgistics account settings request body',
  },
)

export const UpdateUpsSettingsRequestBodySchema = UpsAccountSettingsSchema

export const UpdateCarrierSettingsRequestBodySchema = t.Union(
  [
    UpdateDhlExpressSettingsRequestBodySchema,
    UpdateFedexSettingsRequestBodySchema,
    UpdateNewgisticsSettingsRequestBodySchema,
    UpdateUpsSettingsRequestBodySchema,
    UpdateAmazonBuyShippingRequestBodySchema,
  ],
  { title: 'update_carrier_settings_request_body' },
)

export const UpdatePackageTypeRequestBodySchema = PackageTypeSchema

export const UpdateShipmentFieldsSchema = t.Object(
  { validate_address: t.Optional(ValidateAddressSchema) },
  { title: 'update_shipment_fields' },
)

export const UpdateShipmentRequestBodySchema = t.Intersect(
  [PartialShipmentSchema, UpdateShipmentFieldsSchema],
  { title: 'update_shipment_request_body', description: 'An update shipment request body' },
)

export const UpdateShipmentResponseBodySchema = CreateAndValidateShipmentSchema

export const UpdateWarehouseRequestBodySchema = WarehouseSchema

export const UpdateWarehouseSettingsRequestBodySchema = t.Object(
  {
    is_default: t.Optional(
      t.Union([
        t.Boolean({ example: true, description: 'The default property on the warehouse.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'update_warehouse_settings_request_body',
    description: 'An update warehouse settings request body',
  },
)

export const UpdateWebhookRequestBodySchema = t.Object(
  { url: t.Optional(UrlSchema) },
  {
    additionalProperties: false,
    title: 'update_webhook_request_body',
    description: 'An update webhook request body',
  },
)

export const ValidateAddressRequestBodySchema = t.Array(AddressToValidateSchema, {
  title: 'validate_address_request_body',
  description: 'An address validation request body',
})

export const ValidateAddressResponseBodySchema = t.Array(AddressValidationResultSchema, {
  title: 'validate_address_response_body',
  description: 'An address validation response body',
})

export const VoidLabelResponseBodySchema = t.Object(
  {
    approved: t.Readonly(
      t.Boolean({
        description: 'Indicates whether the attempt to void the label was successful',
        readOnly: true,
      }),
    ),
    message: t.Readonly(
      t.String({
        minLength: 0,
        example: 'Request for refund submitted.  This label has been voided.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'void_label_response_body',
    description: 'A void label response body',
  },
)
