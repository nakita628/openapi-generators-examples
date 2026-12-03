import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CurrencySchema = Schema.String.annotate({
  description:
    'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const MonetaryValueSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The monetary amount, in the specified currency.',
    }),
    currency: CurrencySchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'currency'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
  })

export type MonetaryValue = Schema.Schema.Type<typeof MonetaryValueSchema>

export const AddFundsToCarrierRequestBodySchema = MonetaryValueSchema.annotate({
  description: 'An add funds to carrier request body',
})

export type AddFundsToCarrierRequestBody = Schema.Schema.Type<
  typeof AddFundsToCarrierRequestBodySchema
>

export const AddFundsToCarrierResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    balance: MonetaryValueSchema.annotate({
      description: 'The current balance of the account',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['balance'].includes(key))))
  .annotate({ description: 'The current balance of the requested carrier account' })

export type AddFundsToCarrierResponseBody = Schema.Schema.Type<
  typeof AddFundsToCarrierResponseBodySchema
>

export const AddFundsToInsuranceRequestBodySchema = MonetaryValueSchema.annotate({
  description: 'An add funds to insurance request body',
})

export type AddFundsToInsuranceRequestBody = Schema.Schema.Type<
  typeof AddFundsToInsuranceRequestBodySchema
>

export const AddFundsToInsuranceResponseBodySchema = MonetaryValueSchema.annotate({
  description: 'Add funds to insurance response body',
})

export type AddFundsToInsuranceResponseBody = Schema.Schema.Type<
  typeof AddFundsToInsuranceResponseBodySchema
>

export const SeIdSchema = Schema.String.check(
  Schema.isPattern(/^se(-[a-z0-9]+)+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 25, {
    expected: 'a string of at most 25 characters',
  }),
).annotate({
  description:
    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
  jsonSchemaExamples: ['se-28529731'],
})

export type SeId = Schema.Schema.Type<typeof SeIdSchema>

export const ModifyBatchSchema = Schema.StructWithRest(
  Schema.Struct({
    rate_ids: Schema.optionalKey(
      Schema.Array(
        SeIdSchema.annotate({ description: 'The Rate ID to be modified on the batch' }),
      ).annotate({ description: 'Array of Rate IDs to be modifed on the batch' }),
    ),
    shipment_ids: Schema.optionalKey(
      Schema.Array(
        SeIdSchema.annotate({ description: 'The Shipment ID to be modified on the batch' }),
      ).annotate({ description: 'The Shipment Ids to be modified on the batch' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rate_ids', 'shipment_ids'].includes(key)),
    ),
  )
  .annotate({ description: 'A modify batch object' })

export type ModifyBatch = Schema.Schema.Type<typeof ModifyBatchSchema>

export const AddToBatchRequestBodySchema = ModifyBatchSchema.annotate({
  description: 'An add to batch request body',
})

export type AddToBatchRequestBody = Schema.Schema.Type<typeof AddToBatchRequestBodySchema>

export const AddressResidentialIndicatorSchema = Schema.Literals(['unknown', 'yes', 'no']).annotate(
  { description: 'Indicates whether an address is residential.' },
)

export type AddressResidentialIndicator = Schema.Schema.Type<
  typeof AddressResidentialIndicatorSchema
>

export const CountryCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description: 'A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
  jsonSchemaExamples: ['CA'],
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const PostalCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'postal code', jsonSchemaExamples: ['78756-3717'] })

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const PartialAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    address_line1: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
        jsonSchemaExamples: ['1999 Bishop Grandin Blvd.'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ).annotate({
        description:
          'The second line of the street address.  For some addresses, this line may not be needed.\n',
        jsonSchemaExamples: ['Unit 408'],
      }),
    ),
    address_line3: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ).annotate({
        description:
          'The third line of the street address.  For some addresses, this line may not be needed.\n',
        jsonSchemaExamples: ['Building #7'],
      }),
    ),
    address_residential_indicator: AddressResidentialIndicatorSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('unknown')),
    ).annotate({
      description: 'Indicates whether this is a residential address.',
      jsonSchemaExamples: ['no'],
    }),
    city_locality: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The name of the city or locality',
        jsonSchemaExamples: ['Winnipeg'],
      }),
    ),
    company_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ).annotate({
        description:
          'If this is a business address, then the company name should be specified here.\n',
        jsonSchemaExamples: ['The Home Depot'],
      }),
    ),
    country_code: Schema.optionalKey(
      CountryCodeSchema.annotate({
        description:
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Email for the address owner.\n',
        jsonSchemaExamples: ['example@example.com'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
        jsonSchemaExamples: ['John Doe'],
      }),
    ),
    phone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
        jsonSchemaExamples: ['+1 204-253-9411 ext. 123'],
      }),
    ),
    postal_code: Schema.optionalKey(PostalCodeSchema),
    state_province: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
        jsonSchemaExamples: ['Manitoba'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address_line1',
          'address_line2',
          'address_line3',
          'address_residential_indicator',
          'city_locality',
          'company_name',
          'country_code',
          'email',
          'name',
          'phone',
          'postal_code',
          'state_province',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A complete or partial mailing address.' })

export type PartialAddress = Schema.Schema.Type<typeof PartialAddressSchema>

export const AddressSchema = PartialAddressSchema.annotate({
  description:
    'Any residential or business mailing address, anywhere in the world.\n\n> **Note:** Either `name` or `company_name` must be set. Both may be specified, if relevant.\n',
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AddressToValidateSchema = PartialAddressSchema.annotate({
  description: 'Any residential or business mailing address, anywhere in the world.\n',
})

export type AddressToValidate = Schema.Schema.Type<typeof AddressToValidateSchema>

export const ValidateAddressSchema = Schema.Literals([
  'no_validation',
  'validate_only',
  'validate_and_clean',
]).annotate({ description: 'The possible validate address values' })

export type ValidateAddress = Schema.Schema.Type<typeof ValidateAddressSchema>

export const ValidateShipmentFieldsSchema = Schema.Struct({
  validate_address: ValidateAddressSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('no_validation')),
  ),
})

export type ValidateShipmentFields = Schema.Schema.Type<typeof ValidateShipmentFieldsSchema>

export const BillToPartySchema = Schema.Literals(['recipient', 'third_party']).annotate({
  description: 'The possible bill to party values',
})

export type BillToParty = Schema.Schema.Type<typeof BillToPartySchema>

export const PaymentAmountSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
  currency: Schema.optionalKey(CurrencySchema),
})

export type PaymentAmount = Schema.Schema.Type<typeof PaymentAmountSchema>

export const CollectOnDeliveryPaymentTypeSchema = Schema.Literals([
  'any',
  'cash',
  'cash_equivalent',
  'none',
]).annotate({ description: 'Types of payment that are supported' })

export type CollectOnDeliveryPaymentType = Schema.Schema.Type<
  typeof CollectOnDeliveryPaymentTypeSchema
>

export const CollectOnDeliverySchema = Schema.Struct({
  payment_amount: Schema.optionalKey(PaymentAmountSchema),
  payment_type: Schema.optionalKey(CollectOnDeliveryPaymentTypeSchema),
}).annotate({
  description: 'Defer payment until package is delivered, instead of when it is ordered.',
})

export type CollectOnDelivery = Schema.Schema.Type<typeof CollectOnDeliverySchema>

export const WeightUnitSchema = Schema.Literals(['pound', 'ounce', 'gram', 'kilogram']).annotate({
  description: 'The possible weight unit values',
})

export type WeightUnit = Schema.Schema.Type<typeof WeightUnitSchema>

export const WeightSchema = Schema.StructWithRest(
  Schema.Struct({
    unit: WeightUnitSchema,
    value: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
      description: 'The weight, in the specified unit',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['unit', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'The weight of a package' })

export type Weight = Schema.Schema.Type<typeof WeightSchema>

export const OriginTypeSchema = Schema.Literals(['pickup', 'drop_off']).annotate({
  description: 'Indicates if the package will be picked up or dropped off by the carrier',
})

export type OriginType = Schema.Schema.Type<typeof OriginTypeSchema>

export const AdvancedShipmentOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    bill_to_account: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
      }),
    bill_to_country_code: Schema.NullOr(CountryCodeSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the third-party that is responsible for shipping costs.\n',
      }),
    bill_to_party: Schema.NullOr(BillToPartySchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'Indicates whether to bill shipping costs to the recipient or to a third-party.  When billing to a third-party, the `bill_to_account`, `bill_to_country_code`, and `bill_to_postal_code` fields must also be set.\n',
      }),
    bill_to_postal_code: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description: 'The postal code of the third-party that is responsible for shipping costs.\n',
      }),
    collect_on_delivery: Schema.optionalKey(CollectOnDeliverySchema),
    contains_alcohol: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Indicates that the shipment contains alcohol.' }),
    custom_field1: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      }),
    custom_field2: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      }),
    custom_field3: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      }),
    delivered_duty_paid: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
    }),
    dry_ice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Indicates if the shipment contain dry ice',
    }),
    dry_ice_weight: Schema.optionalKey(
      Schema.NullOr(WeightSchema).annotate({
        description: 'The weight of the dry ice in the shipment',
      }),
    ),
    fedex_freight: Schema.optionalKey(
      Schema.Struct({
        booking_confirmation: Schema.optionalKey(Schema.String),
        shipper_load_and_count: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Provide details for the Fedex freight service' }),
    ),
    freight_class: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
        jsonSchemaExamples: [77.5],
      }),
    non_machinable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
      },
    ),
    origin_type: Schema.NullOr(OriginTypeSchema).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    saturday_delivery: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enables Saturday delivery, if supported by the carrier.' }),
    shipper_release: Schema.NullOr(Schema.Boolean).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    third_party_consignee: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
    }),
    use_ups_ground_freight_pricing: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bill_to_account',
          'bill_to_country_code',
          'bill_to_party',
          'bill_to_postal_code',
          'collect_on_delivery',
          'contains_alcohol',
          'custom_field1',
          'custom_field2',
          'custom_field3',
          'delivered_duty_paid',
          'dry_ice',
          'dry_ice_weight',
          'fedex_freight',
          'freight_class',
          'non_machinable',
          'origin_type',
          'saturday_delivery',
          'shipper_release',
          'third_party_consignee',
          'use_ups_ground_freight_pricing',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Advanced shipment options' })

export type AdvancedShipmentOptions = Schema.Schema.Type<typeof AdvancedShipmentOptionsSchema>

export const DeliveryConfirmationSchema = Schema.Literals([
  'none',
  'delivery',
  'signature',
  'adult_signature',
  'direct_signature',
  'delivery_mailed',
  'verbal_confirmation',
]).annotate({ description: 'The possible delivery confirmation values' })

export type DeliveryConfirmation = Schema.Schema.Type<typeof DeliveryConfirmationSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.isPattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2})$/),
).annotate({
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
  jsonSchemaExamples: ['2018-09-23T15:00:00.000Z'],
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const PackageContentsSchema = Schema.Literals([
  'merchandise',
  'documents',
  'gift',
  'returned_goods',
  'sample',
]).annotate({ description: 'The possible package contents values' })

export type PackageContents = Schema.Schema.Type<typeof PackageContentsSchema>

export const CustomsItemSchema = Schema.StructWithRest(
  Schema.Struct({
    country_of_origin: Schema.NullOr(CountryCodeSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) where this item originated\n',
      }),
    customs_item_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the customs item',
      readOnly: true,
    }),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'A description of the item' }),
    harmonized_tariff_code: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
        jsonSchemaExamples: [3926.1],
      }),
    quantity: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The quantity of this item in the shipment.' }),
    sku: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SKU (Stock Keeping Unit) of the customs item',
      }),
    ),
    sku_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Description of the Custom Item's SKU",
      }),
    ),
    unit_of_measure: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(
      MonetaryValueSchema.annotate({ description: 'The declared customs value of each item' }),
    ),
    weight: Schema.optionalKey(WeightSchema.annotate({ description: 'The item weight' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'country_of_origin',
          'customs_item_id',
          'description',
          'harmonized_tariff_code',
          'quantity',
          'sku',
          'sku_description',
          'unit_of_measure',
          'value',
          'weight',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The customs declaration for a single item in the shipment.' })

export type CustomsItem = Schema.Schema.Type<typeof CustomsItemSchema>

export const NonDeliverySchema = Schema.Literals([
  'return_to_sender',
  'treat_as_abandoned',
]).annotate({ description: 'The possible non delivery values' })

export type NonDelivery = Schema.Schema.Type<typeof NonDeliverySchema>

export const InternationalShipmentOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    contents: PackageContentsSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('merchandise')),
    ).annotate({
      description:
        'The type of contents in this shipment.  This may impact import duties or customs treatment.',
    }),
    customs_items: Schema.Array(CustomsItemSchema)
      .check(Schema.isMinLength(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'Customs declarations for each item in the shipment.' }),
    non_delivery: NonDeliverySchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('return_to_sender')),
    ).annotate({ description: 'Indicates what to do if a package is unable to be delivered.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contents', 'customs_items', 'non_delivery'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options for international shipments, such as customs declarations.' })

export type InternationalShipmentOptions = Schema.Schema.Type<
  typeof InternationalShipmentOptionsSchema
>

export const InsuranceProviderSchema = Schema.Literals([
  'none',
  'shipsurance',
  'carrier',
  'third_party',
]).annotate({ description: 'The possible insurance provider values' })

export type InsuranceProvider = Schema.Schema.Type<typeof InsuranceProviderSchema>

export const OrderSourceNameSchema = Schema.Literals([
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
]).annotate({ description: 'The order sources that are supported by ShipEngine' })

export type OrderSourceName = Schema.Schema.Type<typeof OrderSourceNameSchema>

export const ShipmentItemSchema = Schema.StructWithRest(
  Schema.Struct({
    asin: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 10, {
            expected: 'a string of 10 characters',
          }),
        ),
      ).annotate({
        description: 'Amazon Standard Identification Number',
        jsonSchemaExamples: ['B00005N5PF'],
      }),
    ),
    external_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'external order id' }),
    ),
    external_order_item_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'external order item id' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'item name' }),
    ),
    order_source_code: Schema.optionalKey(OrderSourceNameSchema),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The quantity of this item included in the shipment',
      }),
    ),
    sales_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'sales order id' }),
    ),
    sales_order_item_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'sales order item id' }),
    ),
    sku: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Item Stock Keeping Unit' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'asin',
          'external_order_id',
          'external_order_item_id',
          'name',
          'order_source_code',
          'quantity',
          'sales_order_id',
          'sales_order_item_id',
          'sku',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A shipment item' })

export type ShipmentItem = Schema.Schema.Type<typeof ShipmentItemSchema>

export const DimensionUnitSchema = Schema.Literals(['inch', 'centimeter']).annotate({
  description: 'The dimension units that are supported by ShipEngine.',
})

export type DimensionUnit = Schema.Schema.Type<typeof DimensionUnitSchema>

export const DimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The length of the package, in the specified unit' }),
    length: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The length of the package, in the specified unit' }),
    unit: DimensionUnitSchema.pipe(Schema.withDecodingDefault(Effect.succeed('inch'))),
    width: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The width of the package, in the specified unit' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['height', 'length', 'unit', 'width'].includes(key)),
    ),
  )
  .annotate({ description: 'The dimensions of a package' })

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const UrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description: 'A URL',
  jsonSchemaExamples: ['http://api.shipengine.com/v1/labels/se-28529731'],
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const OptionalLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL of the linked resource, if any' }),
    ),
    type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The type of resource, or the type of relationship to the parent resource',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['href', 'type'].includes(key))),
  )
  .annotate({
    description:
      'A link to a related resource, or an empty object if there is no resource to link to',
  })

export type OptionalLink = Schema.Schema.Type<typeof OptionalLinkSchema>

export const LabelDownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL of the linked resource, if any' }),
    ),
    pdf: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL for the pdf generated label' }),
    ),
    png: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL for the png generated label' }),
    ),
    zpl: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL for the zpl generated label' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['href', 'pdf', 'png', 'zpl'].includes(key)),
    ),
  )
  .annotate({
    description: 'Reference to the various downloadable file formats for the generated label\n',
  })

export type LabelDownload = Schema.Schema.Type<typeof LabelDownloadSchema>

export const LabelMessagesSchema = Schema.StructWithRest(
  Schema.Struct({
    reference1: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
      }),
    reference2: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
      }),
    reference3: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['reference1', 'reference2', 'reference3'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
  })

export type LabelMessages = Schema.Schema.Type<typeof LabelMessagesSchema>

export const PackageCodeSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9]+(_[a-z0-9]+)*$/),
).annotate({
  description:
    'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
  jsonSchemaExamples: ['small_flat_rate_box'],
})

export type PackageCode = Schema.Schema.Type<typeof PackageCodeSchema>

export const TrackingNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description: 'A tracking number for a package. The format depends on the carrier.',
  jsonSchemaExamples: ['1Z932R800392060079'],
})

export type TrackingNumber = Schema.Schema.Type<typeof TrackingNumberSchema>

export const PackageSchema = Schema.StructWithRest(
  Schema.Struct({
    content_description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description:
          'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
        jsonSchemaExamples: ['Hand knitted wool socks'],
      }),
    ),
    dimensions: Schema.optionalKey(
      DimensionsSchema.annotate({ description: 'The package dimensions' }),
    ),
    external_package_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'An external package id.' }),
    ),
    form_download: Schema.optionalKey(
      OptionalLinkSchema.annotate({
        description: 'The form download for any customs that are needed',
        readOnly: true,
      }),
    ),
    insured_value: MonetaryValueSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed([{ amount: 0, currency: 'usd' }])),
    ).annotate({
      description:
        'The insured value of the package.  Requires the `insurance_provider` field of the shipment to be set.\n',
    }),
    label_download: Schema.optionalKey(
      LabelDownloadSchema.annotate({
        description: 'The label download for the package',
        readOnly: true,
      }),
    ),
    label_messages: Schema.optionalKey(LabelMessagesSchema),
    package_code: Schema.optionalKey(
      PackageCodeSchema.annotate({
        description:
          'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
      }),
    ),
    package_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'A string that uniquely identifies this [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/)',
      }),
    ),
    sequence: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Package sequence',
        readOnly: true,
      }),
    ),
    tracking_number: Schema.optionalKey(
      TrackingNumberSchema.annotate({
        description: 'The tracking number for the package.  The format depends on the carrier.\n',
        readOnly: true,
      }),
    ),
    weight: WeightSchema.annotate({ description: 'The package weight' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'content_description',
          'dimensions',
          'external_package_id',
          'form_download',
          'insured_value',
          'label_download',
          'label_messages',
          'package_code',
          'package_id',
          'sequence',
          'tracking_number',
          'weight',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
  })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const PartialShippingAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    instructions: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ).annotate({
        description: 'Additional text about how to handle the shipment at this address.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['instructions'].includes(key))),
  )
  .annotate({ description: 'A complete or partial mailing address.' })

export type PartialShippingAddress = Schema.Schema.Type<typeof PartialShippingAddressSchema>

export const ShippingAddressSchema = (() => {
  const M0 = AddressSchema
  const M1 = PartialShippingAddressSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ShippingAddress = Schema.Schema.Type<typeof ShippingAddressSchema>

export const ServiceCodeSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9]+(_[a-z0-9-]+)* ?$/),
).annotate({
  description:
    'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
  jsonSchemaExamples: ['usps_first_class_mail'],
})

export type ServiceCode = Schema.Schema.Type<typeof ServiceCodeSchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  Schema.isPattern(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2}))?$/),
).annotate({
  description:
    'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
  jsonSchemaExamples: ['2018-09-23T00:00:00.000Z'],
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const ShipmentStatusSchema = Schema.Literals([
  'pending',
  'processing',
  'label_purchased',
  'cancelled',
]).annotate({ description: 'The possible shipment status values' })

export type ShipmentStatus = Schema.Schema.Type<typeof ShipmentStatusSchema>

export const TagSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The tag name.', jsonSchemaExamples: ['Fragile'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({
    description:
      'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const IdentifierTypeSchema = Schema.Literals([
  'vat',
  'eori',
  'ssn',
  'ein',
  'tin',
  'ioss',
  'pan',
  'voec',
]).annotate({
  description:
    'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
})

export type IdentifierType = Schema.Schema.Type<typeof IdentifierTypeSchema>

export const TaxableEntityTypeSchema = Schema.Literals(['shipper', 'recipient']).annotate({
  description:
    'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
})

export type TaxableEntityType = Schema.Schema.Type<typeof TaxableEntityTypeSchema>

export const TaxIdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    identifier_type: IdentifierTypeSchema,
    issuing_authority: Schema.String.annotate({
      description:
        'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
    }),
    taxable_entity_type: TaxableEntityTypeSchema,
    value: Schema.String.annotate({ description: 'The value of the identifier' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['identifier_type', 'issuing_authority', 'taxable_entity_type', 'value'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A tax identifier object' })

export type TaxIdentifier = Schema.Schema.Type<typeof TaxIdentifierSchema>

export const PartialShipmentSchema = Schema.StructWithRest(
  Schema.Struct({
    advanced_options: Schema.optionalKey(
      AdvancedShipmentOptionsSchema.annotate({
        description: 'Advanced shipment options.  These are entirely optional.',
      }),
    ),
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'The carrier account that is billed for the shipping charges',
      }),
    ),
    confirmation: DeliveryConfirmationSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('none')),
    ).annotate({
      description: 'The type of delivery confirmation that is required for this shipment.',
    }),
    created_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description: 'The date and time that the shipment was created in ShipEngine.',
        readOnly: true,
      }),
    ),
    customs: Schema.NullOr(InternationalShipmentOptionsSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'Customs information.  This is usually only needed for international shipments.\n',
      }),
    external_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'ID that the Order Source assigned' }),
    ),
    external_shipment_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
      ).annotate({
        description:
          'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
      }),
    ),
    insurance_provider: InsuranceProviderSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('none')),
    ).annotate({
      description: 'The insurance provider to use for any insured packages in the shipment.\n',
    }),
    items: Schema.Array(ShipmentItemSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
      }),
    modified_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description: 'The date and time that the shipment was created or last modified.',
        readOnly: true,
      }),
    ),
    order_source_code: Schema.optionalKey(OrderSourceNameSchema),
    origin_type: Schema.optionalKey(
      Schema.NullOr(OriginTypeSchema).annotate({
        description: 'Indicates if the package will be picked up or dropped off by the carrier',
      }),
    ),
    packages: Schema.optionalKey(
      Schema.Array(PackageSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
        }),
    ),
    return_to: Schema.optionalKey(
      ShippingAddressSchema.annotate({
        description:
          'The return address for this shipment.  Defaults to the `ship_from` address.\n',
      }),
    ),
    service_code: Schema.optionalKey(
      ServiceCodeSchema.annotate({
        description:
          'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
      }),
    ),
    ship_date: Schema.optionalKey(
      DateSchema.annotate({
        description:
          'The date that the shipment was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
      }),
    ),
    ship_from: Schema.optionalKey(
      ShippingAddressSchema.annotate({
        description:
          "The shipment's origin address. If you frequently ship from the same location, consider [creating a warehouse](https://www.shipengine.com/docs/reference/create-warehouse/).  Then you can simply specify the `warehouse_id` rather than the complete address each time.\n",
      }),
    ),
    ship_to: Schema.optionalKey(
      ShippingAddressSchema.annotate({ description: "The recipient's mailing address" }),
    ),
    shipment_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the shipment',
        readOnly: true,
      }),
    ),
    shipment_number: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
      ).annotate({
        description:
          'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
      }),
    ),
    shipment_status: ShipmentStatusSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('pending')),
    ).annotate({ description: 'The current status of the shipment', readOnly: true }),
    tags: Schema.Array(TagSchema)
      .check(Schema.isMinLength(0))
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
        readOnly: true,
      }),
    tax_identifiers: Schema.optionalKey(Schema.NullOr(Schema.Array(TaxIdentifierSchema))),
    total_weight: Schema.optionalKey(
      WeightSchema.annotate({
        description: 'The combined weight of all packages in the shipment',
        readOnly: true,
      }),
    ),
    warehouse_id: Schema.NullOr(SeIdSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'The [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/) that the shipment is being shipped from.  Either `warehouse_id` or `ship_from` must be specified.\n',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'advanced_options',
          'carrier_id',
          'confirmation',
          'created_at',
          'customs',
          'external_order_id',
          'external_shipment_id',
          'insurance_provider',
          'items',
          'modified_at',
          'order_source_code',
          'origin_type',
          'packages',
          'return_to',
          'service_code',
          'ship_date',
          'ship_from',
          'ship_to',
          'shipment_id',
          'shipment_number',
          'shipment_status',
          'tags',
          'tax_identifiers',
          'total_weight',
          'warehouse_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
  })

export type PartialShipment = Schema.Schema.Type<typeof PartialShipmentSchema>

export const AddressValidatingShipmentSchema = (() => {
  const M0 = ValidateShipmentFieldsSchema
  const M1 = PartialShipmentSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'An address validating shipment' })

export type AddressValidatingShipment = Schema.Schema.Type<typeof AddressValidatingShipmentSchema>

export const AddressValidationCodeSchema = Schema.Literals([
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
]).annotate({ description: 'The error codes that can be returned by the address validation API' })

export type AddressValidationCode = Schema.Schema.Type<typeof AddressValidationCodeSchema>

export const AddressValidationDetailCodeSchema = Schema.Literals([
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
]).annotate({
  description: 'The detailed error codes that can be returned by the address validation API',
})

export type AddressValidationDetailCode = Schema.Schema.Type<
  typeof AddressValidationDetailCodeSchema
>

export const AddressValidationMessageTypeSchema = Schema.Literals([
  'error',
  'warning',
  'info',
]).annotate({
  description: 'The different types of messages that can be returned by the address validation API',
})

export type AddressValidationMessageType = Schema.Schema.Type<
  typeof AddressValidationMessageTypeSchema
>

export const ResponseMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    code: AddressValidationCodeSchema.annotate({ readOnly: true }),
    detail_code: Schema.NullOr(AddressValidationDetailCodeSchema),
    message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Message explaining the address validation error',
      jsonSchemaExamples: ['Invalid Postal Code'],
      readOnly: true,
    }),
    type: AddressValidationMessageTypeSchema.annotate({ readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'detail_code', 'message', 'type'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A response message that displays when additional info is needed for an address validation request.',
  })

export type ResponseMessage = Schema.Schema.Type<typeof ResponseMessageSchema>

export const AddressValidationStatusSchema = Schema.Literals([
  'unverified',
  'verified',
  'warning',
  'error',
]).annotate({ description: 'The possible address validation status values' })

export type AddressValidationStatus = Schema.Schema.Type<typeof AddressValidationStatusSchema>

export const AddressValidationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    matched_address: Schema.NullOr(AddressSchema).annotate({
      description: 'The matched address found by the Shipengine API',
      readOnly: true,
    }),
    messages: Schema.Array(ResponseMessageSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'The list of messages that were generated during the address validation request.',
        readOnly: true,
      }),
    original_address: AddressSchema.annotate({
      description: 'The original address that was sent for validation',
    }),
    status: AddressValidationStatusSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['matched_address', 'messages', 'original_address', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An address validation result' })

export type AddressValidationResult = Schema.Schema.Type<typeof AddressValidationResultSchema>

export const AlternativeIdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The type of alternative_identifier that corresponds to the value.\n',
        jsonSchemaExamples: ['last_mile_tracking_number'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The value of the alternative_identifier.\n',
        jsonSchemaExamples: ['12345678912345678912'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'value'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Additional information some carriers may provide by which to identify a given label in their system. \n',
  })

export type AlternativeIdentifier = Schema.Schema.Type<typeof AlternativeIdentifierSchema>

export const AncillaryServiceEndorsementSchema = Schema.Literals([
  'none',
  'return_service_requested',
  'forwarding_service_requested',
  'address_service_requested',
  'change_service_requested',
  'leave_if_no_response',
]).annotate({
  description:
    "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
})

export type AncillaryServiceEndorsement = Schema.Schema.Type<
  typeof AncillaryServiceEndorsementSchema
>

export const LabelFormatSchema = Schema.Literals(['pdf', 'png', 'zpl']).annotate({
  description:
    'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
})

export type LabelFormat = Schema.Schema.Type<typeof LabelFormatSchema>

export const LabelLayoutSchema = Schema.Literals(['4x6', 'letter']).annotate({
  description:
    'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
})

export type LabelLayout = Schema.Schema.Type<typeof LabelLayoutSchema>

export const BatchStatusSchema = Schema.Literals([
  'open',
  'queued',
  'processing',
  'completed',
  'completed_with_errors',
  'archived',
  'notifying',
  'invalid',
]).annotate({ description: 'The possible batch status values' })

export type BatchStatus = Schema.Schema.Type<typeof BatchStatusSchema>

export const BatchSchema = Schema.StructWithRest(
  Schema.Struct({
    batch_errors_url: OptionalLinkSchema.annotate({
      description: 'Link to batch errors endpoint',
      readOnly: true,
    }),
    batch_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the batch',
      readOnly: true,
    }),
    batch_labels_url: OptionalLinkSchema.annotate({ description: 'Link to batch labels query' }),
    batch_notes: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed('')))
      .annotate({
        description: 'Custom notes you can add for each created batch',
        jsonSchemaExamples: ['Batch for morning shipment'],
        readOnly: true,
      }),
    batch_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
    ).annotate({ description: 'The batch number.', readOnly: true }),
    batch_shipments_url: OptionalLinkSchema.annotate({
      description: 'The batch shipments endpoint',
    }),
    completed: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of labels generated in the batch',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
    count: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The total of errors, warnings, and completed properties',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
    created_at: DateTimeSchema.annotate({
      description: 'The date and time the batch was created in ShipEngine',
      readOnly: true,
    }),
    errors: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of errors that occurred while generating the batch',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
    external_batch_id: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ),
    ).annotate({
      description: 'A string that uniquely identifies the external batch',
      readOnly: true,
    }),
    form_download: OptionalLinkSchema.annotate({
      description: 'The form download for any customs that are needed',
      readOnly: true,
    }),
    forms: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of forms for customs that are available for download',
      jsonSchemaExamples: [3],
      readOnly: true,
    }),
    label_download: LabelDownloadSchema.annotate({
      description: 'The label download for the batch',
      readOnly: true,
    }),
    label_format: LabelFormatSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('pdf')),
    ).annotate({ readOnly: true }),
    label_layout: LabelLayoutSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('4x6')),
    ).annotate({ description: 'label layout', readOnly: true }),
    processed_at: Schema.NullOr(DateTimeSchema).annotate({
      description: 'The date and time the batch was processed in ShipEngine',
      readOnly: true,
    }),
    status: BatchStatusSchema.annotate({ readOnly: true }),
    warnings: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of warnings that occurred while generating the batch',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'batch_errors_url',
          'batch_id',
          'batch_labels_url',
          'batch_notes',
          'batch_number',
          'batch_shipments_url',
          'completed',
          'count',
          'created_at',
          'errors',
          'external_batch_id',
          'form_download',
          'forms',
          'label_download',
          'label_format',
          'label_layout',
          'processed_at',
          'status',
          'warnings',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
  })

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const BatchResponseErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Error message associated with the shipment.',
        jsonSchemaExamples: ['Recipient address has not been verified.'],
        readOnly: true,
      }),
    ),
    external_shipment_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An external shipment id associated with the shipment',
        readOnly: true,
      }),
    ),
    shipment_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the shipment',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['error', 'external_shipment_id', 'shipment_id'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A batch response error' })

export type BatchResponseError = Schema.Schema.Type<typeof BatchResponseErrorSchema>

export const BatchesSortBySchema = Schema.Literals([
  'ship_date',
  'processed_at',
  'created_at',
]).annotate({ description: 'The possible batches sort by values' })

export type BatchesSortBy = Schema.Schema.Type<typeof BatchesSortBySchema>

export const ErrorCodeSchema = Schema.Literals([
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
]).annotate({ description: 'The error code specified for the failed API Call' })

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorSourceSchema = Schema.Literals([
  'carrier',
  'order_source',
  'shipengine',
]).annotate({
  description:
    'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
})

export type ErrorSource = Schema.Schema.Type<typeof ErrorSourceSchema>

export const ErrorTypeSchema = Schema.Literals([
  'account_status',
  'business_rules',
  'validation',
  'security',
  'system',
  'integrations',
]).annotate({ description: 'The type of error\n' })

export type ErrorType = Schema.Schema.Type<typeof ErrorTypeSchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    error_code: ErrorCodeSchema,
    error_source: ErrorSourceSchema,
    error_type: ErrorTypeSchema,
    message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'An error message associated with the failed API call',
      jsonSchemaExamples: ['Body of request cannot be null.'],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['error_code', 'error_source', 'error_type', 'message'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'The error structure that gets returned with almost all failed API calls\n',
  })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const RateResponseStatusSchema = Schema.Literals([
  'working',
  'completed',
  'partial',
  'error',
]).annotate({ description: 'The possible rate response status values' })

export type RateResponseStatus = Schema.Schema.Type<typeof RateResponseStatusSchema>

export const BulkRateSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: DateTimeSchema.annotate({ readOnly: true }),
    errors: Schema.Array(
      ErrorSchema.annotate({
        description: 'An error that occurred while retrieving the bulk rate',
        readOnly: true,
      }),
    ).annotate({
      description: 'An array of errors that were returned while retrieving the bulk rate',
      readOnly: true,
    }),
    rate_request_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the rate request',
      readOnly: true,
    }),
    shipment_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }),
    status: RateResponseStatusSchema.annotate({ readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['created_at', 'errors', 'rate_request_id', 'shipment_id', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A bulk rate' })

export type BulkRate = Schema.Schema.Type<typeof BulkRateSchema>

export const RateRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    calculate_tax_amount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Calculate the duties and tariffs for cross border shipments.',
      }),
    ),
    carrier_ids: Schema.Array(SeIdSchema.annotate({ description: 'carrier ids' }))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Array of carrier ids to get rates for' }),
    is_return: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "Indicate if it's a return shipment" }),
    ),
    package_types: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    ),
    preferred_currency: Schema.optionalKey(CurrencySchema),
    service_codes: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Item Service Codes' }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'calculate_tax_amount',
          'carrier_ids',
          'is_return',
          'package_types',
          'preferred_currency',
          'service_codes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A rate request body' })

export type RateRequestBody = Schema.Schema.Type<typeof RateRequestBodySchema>

export const RateRequestOptionsSchema = Schema.Struct({
  rate_options: Schema.optionalKey(
    RateRequestBodySchema.annotate({ description: 'The rate options' }),
  ),
})

export type RateRequestOptions = Schema.Schema.Type<typeof RateRequestOptionsSchema>

export const ShipmentIdRequestSchema = Schema.Struct({
  shipment_id: Schema.optionalKey(
    SeIdSchema.annotate({ description: 'A string that uniquely identifies the shipment' }),
  ),
})

export type ShipmentIdRequest = Schema.Schema.Type<typeof ShipmentIdRequestSchema>

export const ShipmentRequestSchema = Schema.Struct({
  shipment: Schema.optionalKey(
    AddressValidatingShipmentSchema.annotate({ description: 'The shipment object' }),
  ),
})

export type ShipmentRequest = Schema.Schema.Type<typeof ShipmentRequestSchema>

export const CalculateRatesRequestBodySchema = Schema.Union([
  ShipmentIdRequestSchema,
  ShipmentRequestSchema,
]).annotate({ description: 'A rate shipment request body' })

export type CalculateRatesRequestBody = Schema.Schema.Type<typeof CalculateRatesRequestBodySchema>

export const RateTypeSchema = Schema.Literals(['check', 'shipment']).annotate({
  description: 'The possible rate type values',
})

export type RateType = Schema.Schema.Type<typeof RateTypeSchema>

export const ValidationStatusSchema = Schema.Literals([
  'valid',
  'invalid',
  'has_warnings',
  'unknown',
]).annotate({ description: 'The possible validation status values' })

export type ValidationStatus = Schema.Schema.Type<typeof ValidationStatusSchema>

export const RateSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier code', readOnly: true }),
    carrier_delivery_days: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier friendly name', readOnly: true }),
    carrier_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }),
    carrier_nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier nickname', readOnly: true }),
    confirmation_amount: MonetaryValueSchema.annotate({
      description: 'The confirmation amount',
      readOnly: true,
    }),
    delivery_days: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    error_messages: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'error message', readOnly: true }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The error messages', readOnly: true }),
    estimated_delivery_date: Schema.optionalKey(DateSchema.annotate({ readOnly: true })),
    guaranteed_service: Schema.Boolean.annotate({
      description: 'Indicates if the rate is guaranteed.',
      readOnly: true,
    }),
    insurance_amount: MonetaryValueSchema.annotate({
      description: 'The insurance amount',
      readOnly: true,
    }),
    negotiated_rate: Schema.Boolean.annotate({
      description: 'Indicates if the rates been negotiated',
      readOnly: true,
    }),
    other_amount: MonetaryValueSchema.annotate({
      description: 'Any other charges associated with this rate',
      readOnly: true,
    }),
    package_type: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description: 'package type that this rate was estimated for',
      jsonSchemaExamples: ['package'],
      readOnly: true,
    }),
    rate_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the rate',
      readOnly: true,
    }),
    rate_type: RateTypeSchema.annotate({ readOnly: true }),
    service_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'service code for the rate', readOnly: true }),
    service_type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'service type', readOnly: true }),
    ship_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'ship date', readOnly: true }),
    ),
    shipping_amount: MonetaryValueSchema.annotate({
      description: 'The shipping amount',
      readOnly: true,
    }),
    tax_amount: Schema.optionalKey(
      MonetaryValueSchema.annotate({
        description: 'Tariff and additional taxes associated with an international shipment.',
        readOnly: true,
      }),
    ),
    trackable: Schema.Boolean.annotate({
      description: 'Indicates if rate is trackable',
      readOnly: true,
    }),
    validation_status: ValidationStatusSchema.annotate({ readOnly: true }),
    warning_messages: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'warning message', readOnly: true }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The warning messages', readOnly: true }),
    zone: Schema.NullOr(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
      jsonSchemaExamples: [6],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_code',
          'carrier_delivery_days',
          'carrier_friendly_name',
          'carrier_id',
          'carrier_nickname',
          'confirmation_amount',
          'delivery_days',
          'error_messages',
          'estimated_delivery_date',
          'guaranteed_service',
          'insurance_amount',
          'negotiated_rate',
          'other_amount',
          'package_type',
          'rate_id',
          'rate_type',
          'service_code',
          'service_type',
          'ship_date',
          'shipping_amount',
          'tax_amount',
          'trackable',
          'validation_status',
          'warning_messages',
          'zone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A rate' })

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const RatesInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      SeIdSchema.annotate({ description: 'When the rate was created' }),
    ),
    errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
    invalid_rates: Schema.Array(
      RateSchema.annotate({ description: 'Invalid Shipment Rate', readOnly: true }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'An array of invalid shipment rates', readOnly: true }),
    rate_request_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the rate request',
        readOnly: true,
      }),
    ),
    rates: Schema.optionalKey(
      Schema.Array(RateSchema.annotate({ description: 'Shipment Rates', readOnly: true })).annotate(
        { description: 'An array of shipment rates', readOnly: true },
      ),
    ),
    shipment_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the shipment',
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(RateResponseStatusSchema.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created_at',
          'errors',
          'invalid_rates',
          'rate_request_id',
          'rates',
          'shipment_id',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A rates information resource' })

export type RatesInformation = Schema.Schema.Type<typeof RatesInformationSchema>

export const RateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    rate_response: Schema.optionalKey(
      RatesInformationSchema.annotate({ description: 'The rates response' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['rate_response'].includes(key))),
)

export type RateResponse = Schema.Schema.Type<typeof RateResponseSchema>

export const CalculateRatesResponseBodySchema = (() => {
  const M0 = PartialShipmentSchema
  const M1 = RateResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A rate shipment response body' })

export type CalculateRatesResponseBody = Schema.Schema.Type<typeof CalculateRatesResponseBodySchema>

export const CarrierAdvancedOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    default_value: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Default value of option',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Description of option', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Name of advanced option',
        jsonSchemaExamples: ['contains_alcohol'],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['default_value', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Advanced options that are specific to the carrier' })

export type CarrierAdvancedOption = Schema.Schema.Type<typeof CarrierAdvancedOptionSchema>

export const PackageTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Provides a helpful description for the custom package.',
        jsonSchemaExamples: ['Packaging for laptops'],
      }),
    ),
    dimensions: Schema.optionalKey(
      DimensionsSchema.annotate({ description: 'The custom dimensions for the package.' }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['laptop_box'] }),
    package_code: PackageCodeSchema,
    package_id: Schema.optionalKey(
      SeIdSchema.annotate({ description: 'A string that uniquely identifies the package.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'dimensions', 'name', 'package_code', 'package_id'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A package type that a carrier supports for shipment.' })

export type PackageType = Schema.Schema.Type<typeof PackageTypeSchema>

export const ServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_code: Schema.optionalKey(SeIdSchema),
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the carrier',
        readOnly: true,
      }),
    ),
    domestic: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Supports domestic shipping', readOnly: true }),
    ),
    international: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Supports international shipping.', readOnly: true }),
    ),
    is_multi_package_supported: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Carrier supports multiple packages per shipment',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'User friendly service name',
        jsonSchemaExamples: ['USPS First Class Mail'],
        readOnly: true,
      }),
    ),
    service_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'service code',
        jsonSchemaExamples: ['usps_media_mail'],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_code',
          'carrier_id',
          'domestic',
          'international',
          'is_multi_package_supported',
          'name',
          'service_code',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A service offered by the carrier' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const CarrierSchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The account number that the carrier is connected to.',
        jsonSchemaExamples: ['account_570827'],
        readOnly: true,
      }),
    ),
    balance: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Current available balance',
        jsonSchemaExamples: [3799.52],
        readOnly: true,
      }),
    ),
    carrier_code: Schema.optionalKey(
      SeIdSchema.annotate({ description: 'A string that uniquely identifies the carrier.' }),
    ),
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the carrier.',
        readOnly: true,
      }),
    ),
    friendly_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Screen readable name',
        jsonSchemaExamples: ['Stamps.com'],
        readOnly: true,
      }),
    ),
    has_multi_package_supporting_services: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Carrier supports multiple packages per shipment',
        readOnly: true,
      }),
    ),
    nickname: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Nickname given to the account when initially setting up the carrier.',
        jsonSchemaExamples: ['ShipEngine Account - Stamps.com'],
        readOnly: true,
      }),
    ),
    options: Schema.optionalKey(
      Schema.Array(CarrierAdvancedOptionSchema.annotate({ readOnly: true })).annotate({
        description: 'A list of options that are available to that carrier',
        readOnly: true,
      }),
    ),
    packages: Schema.optionalKey(
      Schema.Array(PackageTypeSchema.annotate({ readOnly: true })).annotate({
        description: 'A list of package types that are supported by the carrier',
        readOnly: true,
      }),
    ),
    primary: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
        readOnly: true,
      }),
    ),
    requires_funded_amount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the carrier requires funding to use its services',
        readOnly: true,
      }),
    ),
    services: Schema.optionalKey(
      Schema.Array(ServiceSchema.annotate({ readOnly: true })).annotate({
        description: 'A list of services that are offered by the carrier',
        readOnly: true,
      }),
    ),
    supports_label_messages: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'The carrier supports adding custom label messages to an order.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_number',
          'balance',
          'carrier_code',
          'carrier_id',
          'friendly_name',
          'has_multi_package_supporting_services',
          'nickname',
          'options',
          'packages',
          'primary',
          'requires_funded_amount',
          'services',
          'supports_label_messages',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
  })

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const CarrierCodeSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9]+(_[a-z0-9]+)*$/),
).annotate({
  description:
    'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
  jsonSchemaExamples: ['dhl_express'],
})

export type CarrierCode = Schema.Schema.Type<typeof CarrierCodeSchema>

export const CarrierNameSchema = Schema.Literals([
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
]).annotate({ description: 'The shipping carriers that are supported by ShipEngine' })

export type CarrierName = Schema.Schema.Type<typeof CarrierNameSchema>

export const CarrierNameWithSettingsSchema = Schema.Literals([
  'dhl_express',
  'fedex',
  'newgistics',
  'ups',
]).annotate({ description: 'The shipping carriers for which ShipEngine supports carrier settings' })

export type CarrierNameWithSettings = Schema.Schema.Type<typeof CarrierNameWithSettingsSchema>

export const RateRequestRateOptionsSchema = Schema.Struct({
  rate_options: Schema.optionalKey(
    RateRequestBodySchema.annotate({ description: 'The rate options' }),
  ),
})

export type RateRequestRateOptions = Schema.Schema.Type<typeof RateRequestRateOptionsSchema>

export const RateRequestByShipmentIdsSchema = Schema.Struct({
  shipment_ids: Schema.Array(SeIdSchema.annotate({ description: 'shipment ids' })).annotate({
    description: 'The array of shipment IDs',
  }),
})

export type RateRequestByShipmentIds = Schema.Schema.Type<typeof RateRequestByShipmentIdsSchema>

export const RateRequestByShipmentsSchema = Schema.Struct({
  shipments: Schema.Array(
    AddressValidatingShipmentSchema.annotate({
      description: 'The shipment to get a bulk rate estimate for',
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The array of shipments to get bulk rate estimates for' }),
})

export type RateRequestByShipments = Schema.Schema.Type<typeof RateRequestByShipmentsSchema>

export const CompareBulkRatesRequestBodySchema = Schema.Union([
  RateRequestByShipmentIdsSchema,
  RateRequestByShipmentsSchema,
]).annotate({ description: 'A rate shipments request body' })

export type CompareBulkRatesRequestBody = Schema.Schema.Type<
  typeof CompareBulkRatesRequestBodySchema
>

export const CompareBulkRatesResponseBodySchema = Schema.Array(BulkRateSchema).annotate({
  description: 'A bulk rate response body',
})

export type CompareBulkRatesResponseBody = Schema.Schema.Type<
  typeof CompareBulkRatesResponseBodySchema
>

export const ConnectAccessWorldwideRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The nickname associated with the carrier connection',
      jsonSchemaExamples: ['Stamps.com'],
    }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Access Worldwide Password' }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Access Worldwide Username' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nickname', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ description: 'An Access Worldwide account information request body' })

export type ConnectAccessWorldwideRequestBody = Schema.Schema.Type<
  typeof ConnectAccessWorldwideRequestBodySchema
>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'An email address.', jsonSchemaExamples: ['john.doe@example.com'] })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const ConnectAmazonBuyShippingRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    email: EmailSchema,
    merchant_seller_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    mws_auth_token: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Nickname to be associated with the account connection',
      jsonSchemaExamples: ['Test Amazon Buy Shipping'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email', 'merchant_seller_id', 'mws_auth_token', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An Amazon account information request body' })

export type ConnectAmazonBuyShippingRequestBody = Schema.Schema.Type<
  typeof ConnectAmazonBuyShippingRequestBodySchema
>

export const ConnectAmazonShippingUkSchema = Schema.StructWithRest(
  Schema.Struct({
    auth_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Amazon UK Shipping auth code.' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The nickname associated with the carrier connection',
      jsonSchemaExamples: ['Stamps.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['auth_code', 'nickname'].includes(key)),
    ),
  )
  .annotate({ description: 'An Amazon Shipping UK account information request body' })

export type ConnectAmazonShippingUk = Schema.Schema.Type<typeof ConnectAmazonShippingUkSchema>

export const ConnectApcRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The nickname for the APC account',
      jsonSchemaExamples: ['APC carrier account'],
    }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The password for the APC account', jsonSchemaExamples: [12345] }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The username for the APC account',
      jsonSchemaExamples: ['john_doe'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nickname', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ description: 'An APC account information request body' })

export type ConnectApcRequestBody = Schema.Schema.Type<typeof ConnectApcRequestBodySchema>

export const ConnectAsendiaRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Asendia account number' }),
    ftp_password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'FTP password' }),
    ftp_username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'FTP username' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The nickname of the Asendia account',
      jsonSchemaExamples: ['Asendia account'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'ftp_password', 'ftp_username', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An Asendia account information request body' })

export type ConnectAsendiaRequestBody = Schema.Schema.Type<typeof ConnectAsendiaRequestBodySchema>

export const ConnectAustraliaPostRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    api_key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'API key' }),
    api_secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'API secret' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'api_key', 'api_secret', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An Australia Post account information request body' })

export type ConnectAustraliaPostRequestBody = Schema.Schema.Type<
  typeof ConnectAustraliaPostRequestBodySchema
>

export const ConnectCanadaPostRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Canada Post Account Number' }),
    api_key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Canada Post Account API Key' }),
    api_secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Canada Post Account API Secret' }),
    contract_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Canada Post Account Contract ID' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'api_key', 'api_secret', 'contract_id', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Canada Post account information request body' })

export type ConnectCanadaPostRequestBody = Schema.Schema.Type<
  typeof ConnectCanadaPostRequestBodySchema
>

export const ConnectDhlEcommerceRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Account number', jsonSchemaDeprecated: true }),
    ),
    ancillary_endorsement: Schema.optionalKey(AncillaryServiceEndorsementSchema),
    api_key: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    api_secret: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
      }),
    ),
    client_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The client id' }),
    distribution_center: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The distribution center' }),
    ftp_password: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'FTP password', jsonSchemaDeprecated: true }),
    ),
    ftp_username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'FTP username', jsonSchemaDeprecated: true }),
    ),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'A nickname to help you identify this account' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The account password' }),
    pickup_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The pickup number' }),
    registration_id: Schema.optionalKey(Schema.String),
    software_name: Schema.optionalKey(Schema.String),
    sold_to: Schema.optionalKey(Schema.String.annotate({ description: 'Sold To field' })),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The account username' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_number',
          'ancillary_endorsement',
          'api_key',
          'api_secret',
          'client_id',
          'distribution_center',
          'ftp_password',
          'ftp_username',
          'nickname',
          'password',
          'pickup_number',
          'registration_id',
          'software_name',
          'sold_to',
          'username',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A DHL Ecommerce account information request body' })

export type ConnectDhlEcommerceRequestBody = Schema.Schema.Type<
  typeof ConnectDhlEcommerceRequestBodySchema
>

export const ConnectDhlExpressRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    country_code: Schema.optionalKey(CountryCodeSchema),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Required if site id is provided' }),
    ),
    site_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Required if password is provided' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'country_code', 'nickname', 'password', 'site_id'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A DHL express account information request body' })

export type ConnectDhlExpressRequestBody = Schema.Schema.Type<
  typeof ConnectDhlExpressRequestBodySchema
>

export const ConnectDhlExpressAuRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['account_number', 'nickname'].includes(key)),
    ),
  )
  .annotate({ description: 'A DHL Express AU account information request body' })

export type ConnectDhlExpressAuRequestBody = Schema.Schema.Type<
  typeof ConnectDhlExpressAuRequestBodySchema
>

export const ConnectDhlExpressCaRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['account_number', 'nickname'].includes(key)),
    ),
  )
  .annotate({ description: 'A DHL Express CA account information request body' })

export type ConnectDhlExpressCaRequestBody = Schema.Schema.Type<
  typeof ConnectDhlExpressCaRequestBodySchema
>

export const ConnectDhlExpressUkRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
    site_id: SeIdSchema.annotate({ description: 'A string that uniquely identifies the site' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'nickname', 'password', 'site_id'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A DHL Express UK account information request body' })

export type ConnectDhlExpressUkRequestBody = Schema.Schema.Type<
  typeof ConnectDhlExpressUkRequestBodySchema
>

export const ConnectDpdRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['account_number', 'nickname', 'password'].includes(key)),
    ),
  )
  .annotate({ description: 'A DPD account information request body' })

export type ConnectDpdRequestBody = Schema.Schema.Type<typeof ConnectDpdRequestBodySchema>

export const ConnectEndiciaRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    passphrase: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Passphrase' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['account', 'nickname', 'passphrase'].includes(key)),
    ),
  )
  .annotate({ description: 'An Endicia account information request body' })

export type ConnectEndiciaRequestBody = Schema.Schema.Type<typeof ConnectEndiciaRequestBodySchema>

export const ConnectFedexRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    address1: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Address' }),
    address2: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Address' }),
    ),
    agree_to_eula: Schema.Boolean.annotate({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The city' }),
    company: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The company' }),
    ),
    country_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Country code' }),
    email: EmailSchema.annotate({ description: 'The email address' }),
    first_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'First name' }),
    last_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Last name' }),
    meter_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Meter number' }),
    ),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    phone: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Phone number' }),
    postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Postal Code' }),
    state: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'State' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_number',
          'address1',
          'address2',
          'agree_to_eula',
          'city',
          'company',
          'country_code',
          'email',
          'first_name',
          'last_name',
          'meter_number',
          'nickname',
          'phone',
          'postal_code',
          'state',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Fedex account information request body' })

export type ConnectFedexRequestBody = Schema.Schema.Type<typeof ConnectFedexRequestBodySchema>

export const ConnectFedexUkRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    address1: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Address' }),
    address2: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Address' }),
    ),
    agree_to_eula: Schema.Boolean.annotate({
      description: 'Boolean signaling agreement to the Fedex End User License Agreement',
    }),
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The city' }),
    company: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The company' }),
    ),
    country_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Country code' }),
    email: EmailSchema.annotate({ description: 'The email address' }),
    first_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'First name' }),
    last_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Last name' }),
    meter_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Meter number' }),
    ),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    phone: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Phone number' }),
    postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Postal Code' }),
    state: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'State' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_number',
          'address1',
          'address2',
          'agree_to_eula',
          'city',
          'company',
          'country_code',
          'email',
          'first_name',
          'last_name',
          'meter_number',
          'nickname',
          'phone',
          'postal_code',
          'state',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Fedex UK account information request body' })

export type ConnectFedexUkRequestBody = Schema.Schema.Type<typeof ConnectFedexUkRequestBodySchema>

export const ConnectFirstmileRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    mailer_id: SeIdSchema.annotate({ description: 'A string that uniquely identifies the mailer' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
    profile_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Profile name' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['mailer_id', 'nickname', 'password', 'profile_name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A First Mile account information request body' })

export type ConnectFirstmileRequestBody = Schema.Schema.Type<
  typeof ConnectFirstmileRequestBodySchema
>

export const ConnectImexRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Username' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nickname', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ description: 'An Imex account information request body' })

export type ConnectImexRequestBody = Schema.Schema.Type<typeof ConnectImexRequestBodySchema>

export const ConnectNewgisticsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    induction_site: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Induction site' }),
    mailer_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Mailer id',
      }),
    ),
    merchant_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Merchant id',
      }),
    ),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['induction_site', 'mailer_id', 'merchant_id', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Newgistics account information request body' })

export type ConnectNewgisticsRequestBody = Schema.Schema.Type<
  typeof ConnectNewgisticsRequestBodySchema
>

export const ConnectOntracRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['account_number', 'nickname', 'password'].includes(key)),
    ),
  )
  .annotate({ description: 'An Ontrac account information request body' })

export type ConnectOntracRequestBody = Schema.Schema.Type<typeof ConnectOntracRequestBodySchema>

export const ConnectPurolatorRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    activation_key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Activation key' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account_number', 'activation_key', 'nickname'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Purolator account information request body' })

export type ConnectPurolatorRequestBody = Schema.Schema.Type<
  typeof ConnectPurolatorRequestBodySchema
>

export const ConnectRoyalMailRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'City' }),
    company_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Company name' }),
    ),
    contact_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Contact name' }),
    email: Schema.optionalKey(EmailSchema.annotate({ description: 'The email address' })),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    oba_email: Schema.optionalKey(EmailSchema.annotate({ description: 'The oba email address' })),
    phone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Phone' }),
    ),
    postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Postal code' }),
    street_line1: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Street line1' }),
    ),
    street_line2: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Street line2' }),
    ),
    street_line3: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Street line3' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_number',
          'city',
          'company_name',
          'contact_name',
          'email',
          'nickname',
          'oba_email',
          'phone',
          'postal_code',
          'street_line1',
          'street_line2',
          'street_line3',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Royal Mail account information request body' })

export type ConnectRoyalMailRequestBody = Schema.Schema.Type<
  typeof ConnectRoyalMailRequestBodySchema
>

export const ConnectRrDonnelleyRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Username' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nickname', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ description: 'A RR Donnelley account information request body' })

export type ConnectRrDonnelleyRequestBody = Schema.Schema.Type<
  typeof ConnectRrDonnelleyRequestBodySchema
>

export const ConnectSekoRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    access_key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Seko Account Access Key' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['access_key', 'nickname'].includes(key)),
    ),
  )
  .annotate({ description: 'A SEKO account information request body' })

export type ConnectSekoRequestBody = Schema.Schema.Type<typeof ConnectSekoRequestBodySchema>

export const ConnectSendleRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    api_key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'API key' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    sendle_id: SeIdSchema.annotate({ description: 'A string that uniquely identifies the sendle' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['api_key', 'nickname', 'sendle_id'].includes(key)),
    ),
  )
  .annotate({ description: 'A Sendle account information request body' })

export type ConnectSendleRequestBody = Schema.Schema.Type<typeof ConnectSendleRequestBodySchema>

export const ConnectStampsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Password' }),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Username' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nickname', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ description: 'A Stamps account information request body' })

export type ConnectStampsRequestBody = Schema.Schema.Type<typeof ConnectStampsRequestBodySchema>

export const UpsInvoiceSchema = Schema.StructWithRest(
  Schema.Struct({
    control_id: Schema.optionalKey(
      SeIdSchema.annotate({ description: 'A string that uniquely identifies the control' }),
    ),
    invoice_amount: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
    invoice_currency_code: Schema.optionalKey(Schema.String),
    invoice_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'invoice date' }),
    ),
    invoice_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'invoice number' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'control_id',
          'invoice_amount',
          'invoice_currency_code',
          'invoice_date',
          'invoice_number',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'UPS invoice' })

export type UpsInvoice = Schema.Schema.Type<typeof UpsInvoiceSchema>

export const ConnectUpsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    account_country_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account country code' }),
    account_number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account number' }),
    account_postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account postal code' }),
    address1: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Address Line 1' }),
    address2: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Address Line 2' }),
    ),
    agree_to_technology_agreement: Schema.Boolean.annotate({
      description:
        'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
    }),
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'City' }),
    company: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Company' }),
    country_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Country code' }),
    email: EmailSchema.annotate({ description: 'The email address' }),
    first_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'First name' }),
    invoice: Schema.optionalKey(UpsInvoiceSchema.annotate({ description: 'The UPS invoice' })),
    invoice_amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The invoice amount' }),
    ),
    invoice_currency_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The invoice currency code' }),
    ),
    last_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Last name' }),
    nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Nickname' }),
    phone: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Phone' }),
    postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Postal code' }),
    state: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'State' }),
    title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Title' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_country_code',
          'account_number',
          'account_postal_code',
          'address1',
          'address2',
          'agree_to_technology_agreement',
          'city',
          'company',
          'country_code',
          'email',
          'first_name',
          'invoice',
          'invoice_amount',
          'invoice_currency_code',
          'last_name',
          'nickname',
          'phone',
          'postal_code',
          'state',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A UPS account information request body' })

export type ConnectUpsRequestBody = Schema.Schema.Type<typeof ConnectUpsRequestBodySchema>

export const ConnectCarrierRequestBodySchema = Schema.Union([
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

export type ConnectCarrierRequestBody = Schema.Schema.Type<typeof ConnectCarrierRequestBodySchema>

export const ConnectCarrierResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the carrier',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['carrier_id'].includes(key))),
  )
  .annotate({ description: 'A connect account response body' })

export type ConnectCarrierResponseBody = Schema.Schema.Type<typeof ConnectCarrierResponseBodySchema>

export const ConnectInsurerRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    email: EmailSchema,
    policy_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'policy_id'].includes(key)),
    ),
  )
  .annotate({ description: 'A create shipsurance connection request body' })

export type ConnectInsurerRequestBody = Schema.Schema.Type<typeof ConnectInsurerRequestBodySchema>

export const ConnectInsurerResponseBodySchema = Schema.Struct({})

export type ConnectInsurerResponseBody = Schema.Schema.Type<typeof ConnectInsurerResponseBodySchema>

export const ContactDetailsSchema = Schema.Struct({
  email: EmailSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  phone: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 7, {
      expected: 'a string of at least 7 characters',
    }),
  ).annotate({ description: 'Phone number associated' }),
})

export type ContactDetails = Schema.Schema.Type<typeof ContactDetailsSchema>

export const CreateShipmentResponseBodyFieldsSchema = Schema.Struct({
  address_validation: Schema.optionalKey(
    AddressValidationResultSchema.annotate({ description: 'The address validation' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'An error that occurred while creating a shipment.',
        jsonSchemaExamples: ["Parameter value '100000000.00' is out of range."],
      }),
    ).annotate({
      description: 'An array of errors that occurred while creating shipment.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
})

export type CreateShipmentResponseBodyFields = Schema.Schema.Type<
  typeof CreateShipmentResponseBodyFieldsSchema
>

export const CreateAndValidateShipmentSchema = (() => {
  const M0 = PartialShipmentSchema
  const M1 = CreateShipmentResponseBodyFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A create and validate shipment resource' })

export type CreateAndValidateShipment = Schema.Schema.Type<typeof CreateAndValidateShipmentSchema>

export const CreateBatchRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    batch_notes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Add custom messages for a particular batch',
        jsonSchemaExamples: ['This is my batch'],
      }),
    ),
    external_batch_id: Schema.optionalKey(
      SeIdSchema.annotate({ description: 'A string that uniquely identifies the external batch' }),
    ),
    rate_ids: Schema.optionalKey(
      Schema.Array(SeIdSchema).annotate({ description: 'Array of rate IDs used in the batch' }),
    ),
    shipment_ids: Schema.optionalKey(
      Schema.Array(SeIdSchema).annotate({ description: 'Array of shipment IDs used in the batch' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['batch_notes', 'external_batch_id', 'rate_ids', 'shipment_ids'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A create batch request body' })

export type CreateBatchRequestBody = Schema.Schema.Type<typeof CreateBatchRequestBodySchema>

export const CreateBatchResponseBodySchema = BatchSchema.annotate({
  description: 'A create batch response body',
})

export type CreateBatchResponseBody = Schema.Schema.Type<typeof CreateBatchResponseBodySchema>

export const DisplaySchemeSchema = Schema.Literals([
  'label',
  'qr_code',
  'label_and_qr_code',
]).annotate({ description: 'The display format that the label should be shown in.' })

export type DisplayScheme = Schema.Schema.Type<typeof DisplaySchemeSchema>

export const LabelDownloadTypeSchema = Schema.Literals(['url', 'inline']).annotate({
  description:
    'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
})

export type LabelDownloadType = Schema.Schema.Type<typeof LabelDownloadTypeSchema>

export const PurchaseLabelWithoutShipmentSchema = Schema.StructWithRest(
  Schema.Struct({
    display_scheme: DisplaySchemeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('label')),
    ).annotate({ description: 'The display format that the label should be shown in.' }),
    label_download_type: Schema.optionalKey(LabelDownloadTypeSchema),
    label_format: LabelFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pdf'))),
    label_layout: LabelLayoutSchema.pipe(Schema.withDecodingDefault(Effect.succeed('4x6'))),
    validate_address: Schema.optionalKey(ValidateAddressSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'display_scheme',
          'label_download_type',
          'label_format',
          'label_layout',
          'validate_address',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A purchase label without shipment resource' })

export type PurchaseLabelWithoutShipment = Schema.Schema.Type<
  typeof PurchaseLabelWithoutShipmentSchema
>

export const CreateLabelFromRateRequestBodySchema = PurchaseLabelWithoutShipmentSchema.annotate({
  description: 'A purchase label without shipment request body',
})

export type CreateLabelFromRateRequestBody = Schema.Schema.Type<
  typeof CreateLabelFromRateRequestBodySchema
>

export const LabelChargeEventSchema = Schema.Literals([
  'carrier_default',
  'on_creation',
  'on_carrier_acceptance',
]).annotate({ description: "Determines when the user's account will be charged for the label." })

export type LabelChargeEvent = Schema.Schema.Type<typeof LabelChargeEventSchema>

export const LinkSchema = OptionalLinkSchema.annotate({
  description: 'A link to a related resource',
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const ImageIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 4, {
    expected: 'a string of at least 4 characters',
  }),
).annotate({
  description: 'Used to identify an image resource.',
  jsonSchemaExamples: ['img_DtBXupDBxREpHnwEXhTfgK'],
})

export type ImageId = Schema.Schema.Type<typeof ImageIdSchema>

export const ShipmentSchema = PartialShipmentSchema.annotate({
  description:
    'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n\n> **Note:** Either `ship_from` or `warehouse_id` must be set.\n',
})

export type Shipment = Schema.Schema.Type<typeof ShipmentSchema>

export const LabelStatusSchema = Schema.Literals([
  'processing',
  'completed',
  'error',
  'voided',
]).annotate({
  description:
    'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
})

export type LabelStatus = Schema.Schema.Type<typeof LabelStatusSchema>

export const TrackingStatusSchema = Schema.Literals([
  'unknown',
  'in_transit',
  'error',
  'delivered',
]).annotate({ description: 'The different statuses that can apply to a shipment.' })

export type TrackingStatus = Schema.Schema.Type<typeof TrackingStatusSchema>

export const LabelSchema = Schema.StructWithRest(
  Schema.Struct({
    alternative_identifiers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AlternativeIdentifierSchema)).annotate({
        description:
          'Additional information some carriers may provide by which to identify a given label in their system. \n',
        readOnly: true,
      }),
    ),
    batch_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'If this label was created as part of a [batch](https://www.shipengine.com/docs/labels/bulk/), then this is the unique ID of that batch.\n',
        readOnly: true,
      }),
    ),
    carrier_code: Schema.optionalKey(
      CarrierCodeSchema.annotate({
        description:
          'The [shipping carrier](https://www.shipengine.com/docs/carriers/setup/) who will ship the package, such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
        readOnly: true,
      }),
    ),
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'The unique ID of the [carrier account](https://www.shipengine.com/docs/carriers/setup/) that was used to create this label\n',
        readOnly: true,
      }),
    ),
    charge_event: Schema.optionalKey(
      LabelChargeEventSchema.annotate({ description: 'The label charge event.\n' }),
    ),
    created_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description: 'The date and time that the label was created in ShipEngine.',
        readOnly: true,
      }),
    ),
    display_scheme: DisplaySchemeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('label')),
    ).annotate({ description: 'The display format that the label should be shown in.' }),
    form_download: Schema.optionalKey(
      Schema.NullOr(LinkSchema).annotate({
        description:
          'The link to download the customs form (a.k.a. commercial invoice) for this shipment, if any.  Forms are in PDF format. This field is null if the shipment does not require a customs form, or if the carrier does not support it.\n',
        readOnly: true,
      }),
    ),
    insurance_claim: Schema.optionalKey(
      Schema.NullOr(LinkSchema).annotate({
        description:
          'The link to submit an insurance claim for the shipment.  This field is null if the shipment is not insured or if the insurance provider does not support online claim submission.\n',
        readOnly: true,
      }),
    ),
    insurance_cost: Schema.optionalKey(
      MonetaryValueSchema.annotate({
        description:
          'The insurance cost for this package.  Add this to the `shipment_cost` field to get the total cost.\n',
        readOnly: true,
      }),
    ),
    is_international: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
        readOnly: true,
      }),
    ),
    is_return_label: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
      }),
    ),
    label_download: Schema.optionalKey(LabelDownloadSchema.annotate({ readOnly: true })),
    label_download_type: LabelDownloadTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('url')),
    ).annotate({ writeOnly: true }),
    label_format: LabelFormatSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('pdf')),
    ).annotate({
      description:
        'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
    }),
    label_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'A string that uniquely identifies the label. This ID is generated by ShipEngine when the label is created.\n',
        readOnly: true,
      }),
    ),
    label_image_id: Schema.optionalKey(
      Schema.NullOr(ImageIdSchema).annotate({
        description: 'The label image resource that was used to create a custom label image.',
      }),
    ),
    label_layout: LabelLayoutSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('4x6')),
    ).annotate({
      description:
        'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
    }),
    outbound_label_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'The `label_id` of the original (outgoing) label that the return label is for. This associates the two labels together, which is\nrequired by some carriers.\n',
        writeOnly: true,
      }),
    ),
    package_code: Schema.optionalKey(
      PackageCodeSchema.annotate({
        description:
          'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
        readOnly: true,
      }),
    ),
    packages: Schema.optionalKey(
      Schema.Array(PackageSchema).annotate({
        description:
          "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
        readOnly: true,
      }),
    ),
    rma_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
      }),
    ),
    service_code: Schema.optionalKey(
      ServiceCodeSchema.annotate({
        description:
          'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
        readOnly: true,
      }),
    ),
    ship_date: Schema.optionalKey(
      DateSchema.annotate({
        description:
          'The date that the package was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
        readOnly: true,
      }),
    ),
    shipment: Schema.optionalKey(
      ShipmentSchema.annotate({
        description: 'The shipment information used to generate the label',
        writeOnly: true,
      }),
    ),
    shipment_cost: Schema.optionalKey(
      MonetaryValueSchema.annotate({
        description:
          'The cost of shipping, delivery confirmation, and other carrier charges.  This amount **does not** include insurance costs.\n',
        readOnly: true,
      }),
    ),
    shipment_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description:
          'The shipment that this label is for.  ShipEngine can create a shipment for you automatically when you [create a label](https://www.shipengine.com/docs/labels/create-a-label/), or you can [create your own shipment](https://www.shipengine.com/docs/shipping/create-a-shipment/) and then [use it to print a label](https://www.shipengine.com/docs/labels/create-from-shipment/)\n',
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(LabelStatusSchema.annotate({ readOnly: true })),
    test_label: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
      jsonSchemaDeprecated: true,
      writeOnly: true,
    }),
    trackable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
        readOnly: true,
      }),
    ),
    tracking_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The tracking number for the package. Tracking number formats vary across carriers.',
        jsonSchemaExamples: ['782758401696'],
        readOnly: true,
      }),
    ),
    tracking_status: Schema.optionalKey(
      TrackingStatusSchema.annotate({
        description: 'The current status of the package, such as `in_transit` or `delivered`',
        readOnly: true,
      }),
    ),
    validate_address: ValidateAddressSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('validate_and_clean')),
    ).annotate({ writeOnly: true }),
    voided: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        readOnly: true,
      }),
    ),
    voided_at: Schema.optionalKey(
      Schema.NullOr(DateTimeSchema).annotate({
        description:
          'The date and time that the label was [voided](https://www.shipengine.com/docs/labels/voiding/), or `null` if the label has not been voided\n',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'alternative_identifiers',
          'batch_id',
          'carrier_code',
          'carrier_id',
          'charge_event',
          'created_at',
          'display_scheme',
          'form_download',
          'insurance_claim',
          'insurance_cost',
          'is_international',
          'is_return_label',
          'label_download',
          'label_download_type',
          'label_format',
          'label_id',
          'label_image_id',
          'label_layout',
          'outbound_label_id',
          'package_code',
          'packages',
          'rma_number',
          'service_code',
          'ship_date',
          'shipment',
          'shipment_cost',
          'shipment_id',
          'status',
          'test_label',
          'trackable',
          'tracking_number',
          'tracking_status',
          'validate_address',
          'voided',
          'voided_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
  })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const CreateLabelFromRateResponseBodySchema = LabelSchema.annotate({
  description: 'A create label from rate response body',
})

export type CreateLabelFromRateResponseBody = Schema.Schema.Type<
  typeof CreateLabelFromRateResponseBodySchema
>

export const CreateLabelFromShipmentRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    display_scheme: DisplaySchemeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('label')),
    ).annotate({ description: 'The display format that the label should be shown in.' }),
    label_download_type: Schema.optionalKey(LabelDownloadTypeSchema),
    label_format: LabelFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pdf'))),
    label_layout: LabelLayoutSchema.pipe(Schema.withDecodingDefault(Effect.succeed('4x6'))),
    validate_address: Schema.optionalKey(ValidateAddressSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'display_scheme',
          'label_download_type',
          'label_format',
          'label_layout',
          'validate_address',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A purchase label without shipment request body' })

export type CreateLabelFromShipmentRequestBody = Schema.Schema.Type<
  typeof CreateLabelFromShipmentRequestBodySchema
>

export const CreateLabelFromShipmentResponseBodySchema = LabelSchema.annotate({
  description: 'A create label from shipment response body',
})

export type CreateLabelFromShipmentResponseBody = Schema.Schema.Type<
  typeof CreateLabelFromShipmentResponseBodySchema
>

export const CreateLabelRequestBodySchema = LabelSchema.annotate({
  description: 'A purchase label request body',
})

export type CreateLabelRequestBody = Schema.Schema.Type<typeof CreateLabelRequestBodySchema>

export const CreateLabelResponseBodySchema = LabelSchema.annotate({
  description: 'A create label response body',
})

export type CreateLabelResponseBody = Schema.Schema.Type<typeof CreateLabelResponseBodySchema>

export const CreateManifestByObjectRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the carrier',
    }),
    excluded_label_ids: Schema.optionalKey(
      Schema.Array(
        SeIdSchema.annotate({ description: 'Label Id that will be excluded from the manifest' }),
      ).annotate({ description: 'The list of label ids to exclude from the manifest' }),
    ),
    label_ids: Schema.optionalKey(
      Schema.Array(
        SeIdSchema.annotate({ description: 'Label Id that will be included for the manifest' }),
      ).annotate({ description: 'The list of label ids to include for the manifest' }),
    ),
    ship_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The ship date that the shipment will be sent out on',
      jsonSchemaExamples: ['2018-09-23T15:00:00.000Z'],
    }),
    warehouse_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the warehouse',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['carrier_id', 'excluded_label_ids', 'label_ids', 'ship_date', 'warehouse_id'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'A create manifest request body' })

export type CreateManifestByObjectRequestBody = Schema.Schema.Type<
  typeof CreateManifestByObjectRequestBodySchema
>

export const CreateManifestLabelIdsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    label_ids: Schema.Array(
      SeIdSchema.annotate({ description: 'Label Id that will be included in the manifest' }),
    ).annotate({ description: 'The list of label ids to include in the manifest' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['label_ids'].includes(key))),
  )
  .annotate({ description: 'A create manifest request body' })

export type CreateManifestLabelIdsRequestBody = Schema.Schema.Type<
  typeof CreateManifestLabelIdsRequestBodySchema
>

export const CreateManifestRequestBodySchema = Schema.Union([
  CreateManifestByObjectRequestBodySchema,
  CreateManifestLabelIdsRequestBodySchema,
])

export type CreateManifestRequestBody = Schema.Schema.Type<typeof CreateManifestRequestBodySchema>

export const ManifestDownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The URL of the linked resource, if any' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['href'].includes(key))))
  .annotate({ description: 'Object containing the href link to download the manifest file' })

export type ManifestDownload = Schema.Schema.Type<typeof ManifestDownloadSchema>

export const ManifestSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the carrier',
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The date-time that the manifest was created',
        jsonSchemaExamples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      }),
    ),
    form_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the form',
        readOnly: true,
      }),
    ),
    label_ids: Schema.optionalKey(
      Schema.Array(SeIdSchema).annotate({
        description: 'An array of the label ids used in this manifest.',
        readOnly: true,
      }),
    ),
    manifest_download: Schema.optionalKey(ManifestDownloadSchema.annotate({ readOnly: true })),
    manifest_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the manifest',
        readOnly: true,
      }),
    ),
    ship_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The date-time that the manifests shipments will be picked up',
        jsonSchemaExamples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      }),
    ),
    shipments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of shipments that are included in this manifest',
        jsonSchemaExamples: [100],
        readOnly: true,
      }),
    ),
    submission_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'A string that uniquely identifies the submission',
        jsonSchemaExamples: ['9475711899564878915476'],
        readOnly: true,
      }),
    ),
    warehouse_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the warehouse',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_id',
          'created_at',
          'form_id',
          'label_ids',
          'manifest_download',
          'manifest_id',
          'ship_date',
          'shipments',
          'submission_id',
          'warehouse_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
  })

export type Manifest = Schema.Schema.Type<typeof ManifestSchema>

export const ManifestsSchema = Schema.StructWithRest(
  Schema.Struct({
    manifests: Schema.optionalKey(
      Schema.Array(ManifestSchema).annotate({ description: 'Resulting Manifests' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['manifests'].includes(key))),
  )
  .annotate({ description: 'An array of manifest resources' })

export type Manifests = Schema.Schema.Type<typeof ManifestsSchema>

export const ManifestRequestStatusSchema = Schema.Literals(['in_progress', 'completed']).annotate({
  description: 'The possible statuses of a manifest request',
})

export type ManifestRequestStatus = Schema.Schema.Type<typeof ManifestRequestStatusSchema>

export const ManifestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    manifest_request_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies a manifest request',
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(ManifestRequestStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['manifest_request_id', 'status'].includes(key)),
    ),
  )
  .annotate({ description: 'A reference to the manifest request' })

export type ManifestRequest = Schema.Schema.Type<typeof ManifestRequestSchema>

export const ManifestsRequestsSchema = Schema.StructWithRest(
  Schema.Struct({
    manifest_requests: Schema.optionalKey(
      Schema.Array(ManifestRequestSchema).annotate({
        description: 'Resulting manifest requests with statuses',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['manifest_requests'].includes(key)),
    ),
  )
  .annotate({ description: 'An array of manifest requests' })

export type ManifestsRequests = Schema.Schema.Type<typeof ManifestsRequestsSchema>

export const DeprecatedManifestSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the carrier',
        jsonSchemaDeprecated: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The date-time that the manifest was created',
        jsonSchemaExamples: ['2019-07-12T13:37:39.050Z'],
        jsonSchemaDeprecated: true,
      }),
    ),
    form_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the form',
        jsonSchemaDeprecated: true,
      }),
    ),
    label_ids: Schema.optionalKey(
      Schema.Array(SeIdSchema).annotate({
        description: 'An array of the label ids used in this manifest.',
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
    ),
    manifest_download: Schema.optionalKey(
      ManifestDownloadSchema.annotate({ jsonSchemaDeprecated: true }),
    ),
    manifest_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the manifest',
        jsonSchemaDeprecated: true,
      }),
    ),
    ship_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The date-time that the manifests shipments will be picked up',
        jsonSchemaExamples: ['2019-07-12T13:37:39.050Z'],
        jsonSchemaDeprecated: true,
      }),
    ),
    shipments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of shipments that are included in this manifest',
        jsonSchemaExamples: [100],
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
    ),
    submission_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'A string that uniquely identifies the submission',
        jsonSchemaExamples: ['9475711899564878915476'],
        jsonSchemaDeprecated: true,
      }),
    ),
    warehouse_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the warehouse',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_id',
          'created_at',
          'form_id',
          'label_ids',
          'manifest_download',
          'manifest_id',
          'ship_date',
          'shipments',
          'submission_id',
          'warehouse_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Deprecated manifest resource' })

export type DeprecatedManifest = Schema.Schema.Type<typeof DeprecatedManifestSchema>

export const UuidSchema = Schema.String.check(
  Schema.isUUID(),
  Schema.isPattern(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
  Schema.makeFilter((input) => [...input].length === 36, { expected: 'a string of 36 characters' }),
).annotate({
  description: 'A UUID (a.k.a. GUID) that uniquely identifies a resource',
  jsonSchemaExamples: ['aa3d8e8e-462b-4476-9618-72db7f7b7009'],
})

export type Uuid = Schema.Schema.Type<typeof UuidSchema>

export const ErrorWithLabelIdResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.Array(ErrorSchema).annotate({
      description: 'The errors associated with the failed API call',
      readOnly: true,
    }),
    request_id: UuidSchema.annotate({
      description:
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'request_id'].includes(key)),
    ),
  )
  .annotate({ description: 'An error response body' })

export type ErrorWithLabelIdResponseBody = Schema.Schema.Type<
  typeof ErrorWithLabelIdResponseBodySchema
>

export const CreateManifestResponseBodySchema = (() => {
  const M0 = ManifestsSchema
  const M1 = ManifestsRequestsSchema
  const M2 = DeprecatedManifestSchema
  const M3 = ErrorWithLabelIdResponseBodySchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A create manifest response body' })

export type CreateManifestResponseBody = Schema.Schema.Type<typeof CreateManifestResponseBodySchema>

export const CreatePackageTypeRequestBodySchema = PackageTypeSchema.annotate({
  description: 'A create package type request body',
})

export type CreatePackageTypeRequestBody = Schema.Schema.Type<
  typeof CreatePackageTypeRequestBodySchema
>

export const CreatePackageTypeResponseBodySchema = PackageTypeSchema.annotate({
  description: 'A create package type response body',
})

export type CreatePackageTypeResponseBody = Schema.Schema.Type<
  typeof CreatePackageTypeResponseBodySchema
>

export const CreateReturnLabelRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    charge_event: Schema.optionalKey(
      LabelChargeEventSchema.annotate({ description: 'The label charge event.\n' }),
    ),
    display_scheme: DisplaySchemeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('label')),
    ).annotate({ description: 'The display format that the label should be shown in.' }),
    label_download_type: LabelDownloadTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('url')),
    ).annotate({ writeOnly: true }),
    label_format: LabelFormatSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('pdf')),
    ).annotate({
      description:
        'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
    }),
    label_image_id: Schema.optionalKey(
      Schema.NullOr(ImageIdSchema).annotate({
        description: 'The label image resource that was used to create a custom label image.',
      }),
    ),
    label_layout: LabelLayoutSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('4x6')),
    ).annotate({
      description:
        'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'charge_event',
          'display_scheme',
          'label_download_type',
          'label_format',
          'label_image_id',
          'label_layout',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A create return label request body' })

export type CreateReturnLabelRequestBody = Schema.Schema.Type<
  typeof CreateReturnLabelRequestBodySchema
>

export const CreateReturnLabelResponseBodySchema = LabelSchema.annotate({
  description: 'A create return label response body',
})

export type CreateReturnLabelResponseBody = Schema.Schema.Type<
  typeof CreateReturnLabelResponseBodySchema
>

export const CreateShipmentsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    shipments: Schema.Array(AddressValidatingShipmentSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'An array of shipments to be created.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['shipments'].includes(key))),
  )
  .annotate({ description: 'A create shipments request body' })

export type CreateShipmentsRequestBody = Schema.Schema.Type<typeof CreateShipmentsRequestBodySchema>

export const CreateShipmentsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    has_errors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Indicates if errors occured while creating the shipments',
    }),
    shipments: Schema.Array(
      CreateAndValidateShipmentSchema.annotate({ description: 'The shipment that was created.' }),
    ).annotate({ description: 'An array of shipments that were created.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['has_errors', 'shipments'].includes(key)),
    ),
  )
  .annotate({ description: 'A create shipments response body' })

export type CreateShipmentsResponseBody = Schema.Schema.Type<
  typeof CreateShipmentsResponseBodySchema
>

export const CreateTagResponseBodySchema = TagSchema.annotate({
  description: 'Response body for creating tags',
})

export type CreateTagResponseBody = Schema.Schema.Type<typeof CreateTagResponseBodySchema>

export const WarehouseSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Timestamp that indicates when the warehouse was created',
        jsonSchemaExamples: ['2019-06-25T18:12:35.583Z'],
        readOnly: true,
      }),
    ),
    is_default: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ description: 'Designates which single warehouse is the default on the account' }),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Name of the warehouse', jsonSchemaExamples: ['Zero Cool HQ'] }),
    ),
    origin_address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The origin address of the warehouse' }),
    ),
    return_address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The return address associated with the warehouse' }),
    ),
    warehouse_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the warehouse',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created_at',
          'is_default',
          'name',
          'origin_address',
          'return_address',
          'warehouse_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A warehouse' })

export type Warehouse = Schema.Schema.Type<typeof WarehouseSchema>

export const CreateWarehouseRequestBodySchema = WarehouseSchema.annotate({
  description: 'A create warehouse request body',
})

export type CreateWarehouseRequestBody = Schema.Schema.Type<typeof CreateWarehouseRequestBodySchema>

export const CreateWarehouseResponseBodySchema = WarehouseSchema.annotate({
  description: 'A create warehouse response body',
})

export type CreateWarehouseResponseBody = Schema.Schema.Type<
  typeof CreateWarehouseResponseBodySchema
>

export const WebhookEventSchema = Schema.Literals([
  'batch',
  'carrier_connected',
  'order_source_refresh_complete',
  'rate',
  'report_complete',
  'sales_orders_imported',
  'track',
]).annotate({ description: 'The possible webook event values' })

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const CreateWebhookRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    event: WebhookEventSchema,
    url: UrlSchema.annotate({
      description: 'The url that the webhook sends the request to',
      jsonSchemaExamples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['event', 'url'].includes(key))),
  )
  .annotate({ description: 'A create webhook request body' })

export type CreateWebhookRequestBody = Schema.Schema.Type<typeof CreateWebhookRequestBodySchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    event: Schema.optionalKey(WebhookEventSchema),
    url: Schema.optionalKey(
      UrlSchema.annotate({
        description: 'The url that the webhook sends the request to',
        jsonSchemaExamples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
      }),
    ),
    webhook_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'A string that uniquely identifies the webhook',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['event', 'url', 'webhook_id'].includes(key)),
    ),
  )
  .annotate({ description: 'A webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const CreateWebhookResponseBodySchema = WebhookSchema.annotate({
  description: 'A webhook response body',
})

export type CreateWebhookResponseBody = Schema.Schema.Type<typeof CreateWebhookResponseBodySchema>

export const ErrorResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.Array(ErrorSchema).annotate({
      description: 'The errors associated with the failed API call',
      readOnly: true,
    }),
    request_id: UuidSchema.annotate({
      description:
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'request_id'].includes(key)),
    ),
  )
  .annotate({ description: 'An error response body' })

export type ErrorResponseBody = Schema.Schema.Type<typeof ErrorResponseBodySchema>

export const PickupResourceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 4, {
    expected: 'a string of at least 4 characters',
  }),
).annotate({
  description: 'Pickup Resource ID',
  jsonSchemaExamples: ['pik_3YcKU5zdtJuCqoeNwyqqbW'],
})

export type PickupResourceId = Schema.Schema.Type<typeof PickupResourceIdSchema>

export const DeleteScheduledPickupResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({ pickup_id: PickupResourceIdSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['pickup_id'].includes(key))),
  )
  .annotate({ description: 'A delete scheduled pickup response body' })

export type DeleteScheduledPickupResponseBody = Schema.Schema.Type<
  typeof DeleteScheduledPickupResponseBodySchema
>

export const DeletePickupByIdResponseBodySchema = (() => {
  const M0 = ErrorResponseBodySchema
  const M1 = DeleteScheduledPickupResponseBodySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeletePickupByIdResponseBody = Schema.Schema.Type<
  typeof DeletePickupByIdResponseBodySchema
>

export const DhlExpressAccountSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    is_primary_account: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if this is primary account' }),
    ),
    nickname: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Account nickname' }),
    ),
    should_hide_account_number_on_archive_doc: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the account number should be hidden on the archive documentation',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['is_primary_account', 'nickname', 'should_hide_account_number_on_archive_doc'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'A DHL Express account settings' })

export type DhlExpressAccountSettings = Schema.Schema.Type<typeof DhlExpressAccountSettingsSchema>

export const DhlExpressSettingsResponseBodySchema = DhlExpressAccountSettingsSchema.annotate({
  description: 'A DHL Express response body',
})

export type DhlExpressSettingsResponseBody = Schema.Schema.Type<
  typeof DhlExpressSettingsResponseBodySchema
>

export const DisconnectInsurerResponseBodySchema = Schema.Struct({})

export type DisconnectInsurerResponseBody = Schema.Schema.Type<
  typeof DisconnectInsurerResponseBodySchema
>

export const DownloadFilePdfResponseBodySchema = Schema.instanceOf(File)

export type DownloadFilePdfResponseBody = Schema.Schema.Type<
  typeof DownloadFilePdfResponseBodySchema
>

export const DownloadFilePngResponseBodySchema = Schema.instanceOf(File)

export type DownloadFilePngResponseBody = Schema.Schema.Type<
  typeof DownloadFilePngResponseBodySchema
>

export const DownloadFileZplResponseBodySchema = Schema.instanceOf(File)

export type DownloadFileZplResponseBody = Schema.Schema.Type<
  typeof DownloadFileZplResponseBodySchema
>

export const EmptyResponseBodySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 0, {
    expected: 'a string of at most 0 characters',
  }),
)

export type EmptyResponseBody = Schema.Schema.Type<typeof EmptyResponseBodySchema>

export const RateEstimateOptionsSchema = Schema.Struct({
  address_residential_indicator: Schema.optionalKey(AddressResidentialIndicatorSchema),
  confirmation: Schema.optionalKey(DeliveryConfirmationSchema),
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({ description: 'The dimensions of the package' }),
  ),
  from_city_locality: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'from postal code', jsonSchemaExamples: ['Austin'] }),
  ),
  from_country_code: Schema.optionalKey(CountryCodeSchema),
  from_postal_code: Schema.optionalKey(PostalCodeSchema),
  from_state_province: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'From state province', jsonSchemaExamples: ['Austin'] }),
  ),
  ship_date: Schema.optionalKey(DateTimeSchema.annotate({ description: 'ship date' })),
  to_city_locality: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The city locality the package is being shipped to',
      jsonSchemaExamples: ['Austin'],
    }),
  ),
  to_country_code: Schema.optionalKey(CountryCodeSchema),
  to_postal_code: Schema.optionalKey(PostalCodeSchema),
  to_state_province: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'To state province', jsonSchemaExamples: ['Houston'] }),
  ),
  weight: Schema.optionalKey(WeightSchema.annotate({ description: 'The weight of the package' })),
})

export type RateEstimateOptions = Schema.Schema.Type<typeof RateEstimateOptionsSchema>

export const RateEstimateByCarrierIdSchema = Schema.Struct({
  carrier_id: Schema.optionalKey(
    SeIdSchema.annotate({
      description: 'A string that uniquely identifies the carrier',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type RateEstimateByCarrierId = Schema.Schema.Type<typeof RateEstimateByCarrierIdSchema>

export const RateEstimateByCarrierIdsSchema = Schema.Struct({
  carrier_ids: Schema.optionalKey(
    Schema.Array(SeIdSchema.annotate({ description: 'carrier id' }))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Array of Carrier Ids' }),
  ),
})

export type RateEstimateByCarrierIds = Schema.Schema.Type<typeof RateEstimateByCarrierIdsSchema>

export const EstimateRatesRequestBodySchema = Schema.Union([
  RateEstimateByCarrierIdSchema,
  RateEstimateByCarrierIdsSchema,
]).annotate({ description: 'A rate estimate request body' })

export type EstimateRatesRequestBody = Schema.Schema.Type<typeof EstimateRatesRequestBodySchema>

export const RateEstimateSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier code', readOnly: true }),
    carrier_delivery_days: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The carrier delivery days', readOnly: true }),
    ),
    carrier_friendly_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier friendly name', readOnly: true }),
    carrier_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }),
    carrier_nickname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'carrier nickname', readOnly: true }),
    confirmation_amount: MonetaryValueSchema.annotate({
      description: 'The confirmation amount',
      readOnly: true,
    }),
    delivery_days: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    error_messages: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'error message', readOnly: true }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The error messages', readOnly: true }),
    estimated_delivery_date: Schema.optionalKey(DateSchema.annotate({ readOnly: true })),
    guaranteed_service: Schema.Boolean.annotate({
      description: 'Indicates if the rate is guaranteed.',
      readOnly: true,
    }),
    insurance_amount: MonetaryValueSchema.annotate({
      description: 'The insurance amount',
      readOnly: true,
    }),
    negotiated_rate: Schema.Boolean.annotate({
      description: 'Indicates if the rates been negotiated',
      readOnly: true,
    }),
    other_amount: MonetaryValueSchema.annotate({
      description: 'Any other charges associated with this rate',
      readOnly: true,
    }),
    package_type: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description: 'package type that this rate was estimated for',
      jsonSchemaExamples: ['package'],
      readOnly: true,
    }),
    rate_type: RateTypeSchema.annotate({ readOnly: true }),
    service_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'service code for the rate', readOnly: true }),
    service_type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'service type', readOnly: true }),
    ship_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'ship date', readOnly: true }),
    ),
    shipping_amount: MonetaryValueSchema.annotate({
      description: 'The shipping amount',
      readOnly: true,
    }),
    tax_amount: Schema.optionalKey(
      MonetaryValueSchema.annotate({
        description: 'Tariff and additional taxes associated with an international shipment.',
        readOnly: true,
      }),
    ),
    trackable: Schema.Boolean.annotate({
      description: 'Indicates if rate is trackable',
      readOnly: true,
    }),
    validation_status: ValidationStatusSchema.annotate({ readOnly: true }),
    warning_messages: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'warning message', readOnly: true }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'The warning messages', readOnly: true }),
    zone: Schema.NullOr(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
      jsonSchemaExamples: [6],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_code',
          'carrier_delivery_days',
          'carrier_friendly_name',
          'carrier_id',
          'carrier_nickname',
          'confirmation_amount',
          'delivery_days',
          'error_messages',
          'estimated_delivery_date',
          'guaranteed_service',
          'insurance_amount',
          'negotiated_rate',
          'other_amount',
          'package_type',
          'rate_type',
          'service_code',
          'service_type',
          'ship_date',
          'shipping_amount',
          'tax_amount',
          'trackable',
          'validation_status',
          'warning_messages',
          'zone',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A rate estimate' })

export type RateEstimate = Schema.Schema.Type<typeof RateEstimateSchema>

export const EstimateRatesResponseBodySchema = Schema.Array(RateEstimateSchema).annotate({
  description: 'A rate estimate response body',
})

export type EstimateRatesResponseBody = Schema.Schema.Type<typeof EstimateRatesResponseBodySchema>

export const FedexPickupTypeSchema = Schema.Literals([
  'none',
  'regular_pickup',
  'request_courier',
  'drop_box',
  'business_service_center',
  'station',
]).annotate({
  description:
    'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
})

export type FedexPickupType = Schema.Schema.Type<typeof FedexPickupTypeSchema>

export const SmartPostHubSchema = Schema.Literals([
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
]).annotate({ description: 'The possible smart post hub values' })

export type SmartPostHub = Schema.Schema.Type<typeof SmartPostHubSchema>

export const FedexAccountSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    is_primary_account: Schema.optionalKey(Schema.Boolean),
    letterhead_image: Schema.optionalKey(Schema.String),
    nickname: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Account nickname' }),
    ),
    pickup_type: Schema.optionalKey(FedexPickupTypeSchema),
    signature_image: Schema.optionalKey(Schema.String),
    smart_post_endorsement: Schema.optionalKey(AncillaryServiceEndorsementSchema),
    smart_post_hub: Schema.optionalKey(SmartPostHubSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'is_primary_account',
          'letterhead_image',
          'nickname',
          'pickup_type',
          'signature_image',
          'smart_post_endorsement',
          'smart_post_hub',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Fedex account settings request body' })

export type FedexAccountSettings = Schema.Schema.Type<typeof FedexAccountSettingsSchema>

export const FedexAccountSettingsRequestBodySchema = FedexAccountSettingsSchema.annotate({
  description: 'A Fedex account settings request body',
})

export type FedexAccountSettingsRequestBody = Schema.Schema.Type<
  typeof FedexAccountSettingsRequestBodySchema
>

export const FedexSettingsResponseBodySchema = FedexAccountSettingsRequestBodySchema.annotate({
  description: 'A Fedex settings response body',
})

export type FedexSettingsResponseBody = Schema.Schema.Type<typeof FedexSettingsResponseBodySchema>

export const GetBatchByExternalIdResponseBodySchema = BatchSchema.annotate({
  description: 'A get batch by external id response body',
})

export type GetBatchByExternalIdResponseBody = Schema.Schema.Type<
  typeof GetBatchByExternalIdResponseBodySchema
>

export const GetBatchByIdResponseBodySchema = BatchSchema.annotate({
  description: 'A get batch by id response body',
})

export type GetBatchByIdResponseBody = Schema.Schema.Type<typeof GetBatchByIdResponseBodySchema>

export const GetCarrierByIdResponseBodySchema = CarrierSchema.annotate({
  description: 'A get carrier by id response body',
})

export type GetCarrierByIdResponseBody = Schema.Schema.Type<typeof GetCarrierByIdResponseBodySchema>

export const GetCarrierOptionsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(
      Schema.Array(
        CarrierAdvancedOptionSchema.annotate({ description: 'Carrer options', readOnly: true }),
      ).annotate({ description: 'AN array of carrier options', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['options'].includes(key))))
  .annotate({ description: 'A carrier list options response body' })

export type GetCarrierOptionsResponseBody = Schema.Schema.Type<
  typeof GetCarrierOptionsResponseBodySchema
>

export const UpsPickupTypeSchema = Schema.Literals([
  'daily_pickup',
  'occasional_pickup',
  'customer_counter',
]).annotate({ description: 'The possible ups pickup type values' })

export type UpsPickupType = Schema.Schema.Type<typeof UpsPickupTypeSchema>

export const UpsAccountSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    account_postal_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 5, {
          expected: 'a string of at least 5 characters',
        }),
      ).annotate({ description: 'account postal code' }),
    ),
    invoice: Schema.optionalKey(UpsInvoiceSchema.annotate({ description: 'The invoice' })),
    is_primary_account: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates if this is the primary UPS account' }),
    ),
    mail_innovations_cost_center: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'mail innovations cost center' }),
    ),
    mail_innovations_endorsement: Schema.optionalKey(AncillaryServiceEndorsementSchema),
    nickname: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'nickname' }),
    ),
    pickup_type: Schema.optionalKey(UpsPickupTypeSchema),
    use_carbon_neutral_shipping_program: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The use carbon neutral shipping program' }),
    ),
    use_consolidation_services: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The use consolidation services' }),
    ),
    use_ground_freight_pricing: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The use ground freight pricing' }),
    ),
    use_negotiated_rates: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The use negotiated rates' }),
    ),
    use_order_number_on_mail_innovations_labels: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The use order number on mail innovations labels' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_postal_code',
          'invoice',
          'is_primary_account',
          'mail_innovations_cost_center',
          'mail_innovations_endorsement',
          'nickname',
          'pickup_type',
          'use_carbon_neutral_shipping_program',
          'use_consolidation_services',
          'use_ground_freight_pricing',
          'use_negotiated_rates',
          'use_order_number_on_mail_innovations_labels',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'UPS account settings' })

export type UpsAccountSettings = Schema.Schema.Type<typeof UpsAccountSettingsSchema>

export const UpsSettingsResponseBodySchema = UpsAccountSettingsSchema.annotate({
  description: 'A UPS settings response body',
})

export type UpsSettingsResponseBody = Schema.Schema.Type<typeof UpsSettingsResponseBodySchema>

export const GetCarrierSettingsResponseBodySchema = Schema.Union([
  DhlExpressSettingsResponseBodySchema,
  FedexSettingsResponseBodySchema,
  UpsSettingsResponseBodySchema,
])

export type GetCarrierSettingsResponseBody = Schema.Schema.Type<
  typeof GetCarrierSettingsResponseBodySchema
>

export const ListCarriersResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    carriers: Schema.Array(CarrierSchema.annotate({ readOnly: true })).annotate({
      description: 'The carrier response body',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['carriers'].includes(key))),
  )
  .annotate({ description: 'A carrier list response body' })

export type ListCarriersResponseBody = Schema.Schema.Type<typeof ListCarriersResponseBodySchema>

export const GetCarriersResponseBodySchema = (() => {
  const M0 = ListCarriersResponseBodySchema
  const M1 = ErrorResponseBodySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetCarriersResponseBody = Schema.Schema.Type<typeof GetCarriersResponseBodySchema>

export const GetInsuranceBalanceResponseBodySchema = MonetaryValueSchema.annotate({
  description: 'A get insurance balance response body',
})

export type GetInsuranceBalanceResponseBody = Schema.Schema.Type<
  typeof GetInsuranceBalanceResponseBodySchema
>

export const GetLabelByExternalShipmentIdResponseBodySchema = LabelSchema.annotate({
  description: 'A get label by external shipment id response body',
})

export type GetLabelByExternalShipmentIdResponseBody = Schema.Schema.Type<
  typeof GetLabelByExternalShipmentIdResponseBodySchema
>

export const GetLabelByIdResponseBodySchema = LabelSchema.annotate({
  description: 'A get label by id response body',
})

export type GetLabelByIdResponseBody = Schema.Schema.Type<typeof GetLabelByIdResponseBodySchema>

export const GetManifestByIdResponseBodySchema = ManifestSchema.annotate({
  description: 'A get manifest by id response body',
})

export type GetManifestByIdResponseBody = Schema.Schema.Type<
  typeof GetManifestByIdResponseBodySchema
>

export const GetPackageTypeByIdResponseBodySchema = PackageTypeSchema.annotate({
  description: 'A get package type by id response body',
})

export type GetPackageTypeByIdResponseBody = Schema.Schema.Type<
  typeof GetPackageTypeByIdResponseBodySchema
>

export const PickupWindowSchema = Schema.Struct({
  end_at: DateTimeSchema,
  start_at: DateTimeSchema,
}).annotate({ description: 'The desired time range for the package pickup.', writeOnly: true })

export type PickupWindow = Schema.Schema.Type<typeof PickupWindowSchema>

export const PickupWindowsSchema = Schema.Struct({
  end_at: Schema.optionalKey(DateTimeSchema),
  start_at: Schema.optionalKey(DateTimeSchema),
})

export type PickupWindows = Schema.Schema.Type<typeof PickupWindowsSchema>

export const PickupSchema = Schema.StructWithRest(
  Schema.Struct({
    cancelled_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description: 'The date and time that the pickup was cancelled in ShipEngine.',
        readOnly: true,
      }),
    ),
    carrier_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'The carrier_id associated with the pickup',
        readOnly: true,
      }),
    ),
    confirmation_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The carrier confirmation number for the scheduled pickup.',
        jsonSchemaExamples: ['292513CL4A3'],
        readOnly: true,
      }),
    ),
    contact_details: Schema.optionalKey(ContactDetailsSchema),
    created_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description: 'The date and time that the pickup was created in ShipEngine.',
        readOnly: true,
      }),
    ),
    label_ids: Schema.optionalKey(
      Schema.Array(
        SeIdSchema.annotate({
          description: 'Label ID that will be included in the pickup request',
        }),
      ).annotate({ description: 'Label IDs that will be included in the pickup request' }),
    ),
    pickup_address: Schema.optionalKey(AddressSchema.annotate({ readOnly: true })),
    pickup_id: Schema.optionalKey(PickupResourceIdSchema.annotate({ readOnly: true })),
    pickup_notes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'Used by some carriers to give special instructions for a package pickup',
      }),
    ),
    pickup_window: Schema.optionalKey(PickupWindowSchema),
    pickup_windows: Schema.optionalKey(
      Schema.Array(PickupWindowsSchema).annotate({
        description:
          'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
        readOnly: true,
      }),
    ),
    warehouse_id: Schema.optionalKey(
      SeIdSchema.annotate({
        description: 'The warehouse_id associated with the pickup',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cancelled_at',
          'carrier_id',
          'confirmation_number',
          'contact_details',
          'created_at',
          'label_ids',
          'pickup_address',
          'pickup_id',
          'pickup_notes',
          'pickup_window',
          'pickup_windows',
          'warehouse_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The information necessary to schedule a package pickup\n' })

export type Pickup = Schema.Schema.Type<typeof PickupSchema>

export const PickupResponseBodySchema = PickupSchema.annotate({
  description: 'A pickup response body',
})

export type PickupResponseBody = Schema.Schema.Type<typeof PickupResponseBodySchema>

export const GetPickupByIdResponseBodySchema = (() => {
  const M0 = PickupResponseBodySchema
  const M1 = ErrorResponseBodySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetPickupByIdResponseBody = Schema.Schema.Type<typeof GetPickupByIdResponseBodySchema>

export const PaginationLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    first: LinkSchema.annotate({
      description:
        'The link to the first page of results.  This object will _always_ have an `href` field. If there are no results, then the first page will contain an empty array of items.\n',
    }),
    last: LinkSchema.annotate({
      description:
        'The link to the final page of results.  This object will _always_ have an `href` field. If there are no results, then the final page will contain an empty array of items.\n',
    }),
    next: OptionalLinkSchema.annotate({
      description:
        'The link to the next page of results.  The `href` field will only be set when the `page` is less than `pages`.\n',
    }),
    prev: OptionalLinkSchema.annotate({
      description:
        'The link to the previous page of results.  The `href` field will only be set when the `page` is 2 or greater.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['first', 'last', 'next', 'prev'].includes(key)),
    ),
  )
  .annotate({ description: 'Helpful links to other pages of results' })

export type PaginationLink = Schema.Schema.Type<typeof PaginationLinkSchema>

export const ListPickupResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    links: PaginationLinkSchema.annotate({
      description: 'Helpful links to other pages of results',
      readOnly: true,
    }),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Current page of the list pickups results',
      jsonSchemaExamples: [3],
      readOnly: true,
    }),
    pages: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Total number of pages for list pickups results',
      jsonSchemaExamples: [4],
      readOnly: true,
    }),
    pickups: Schema.Array(PickupSchema).annotate({
      description: "An array of pickups associated with the user's account.",
    }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description: 'The total number of pickups returned',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['links', 'page', 'pages', 'pickups', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list pickup response body' })

export type ListPickupResponseBody = Schema.Schema.Type<typeof ListPickupResponseBodySchema>

export const GetPickupsResponseBodySchema = (() => {
  const M0 = ListPickupResponseBodySchema
  const M1 = ErrorResponseBodySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetPickupsResponseBody = Schema.Schema.Type<typeof GetPickupsResponseBodySchema>

export const GetRateByIdResponseBodySchema = RateSchema.annotate({
  description: 'A rate response body',
})

export type GetRateByIdResponseBody = Schema.Schema.Type<typeof GetRateByIdResponseBodySchema>

export const GetServicePointByIdResponseBodySchema = Schema.Struct({
  service_point: Schema.optionalKey(
    Schema.Struct({
      address_line1: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PLACE DU CANADA'] }),
      ),
      carrier_code: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['chronopost'] }),
      ),
      city_locality: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TRUN'] })),
      company_name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['My fancy company name'] }),
      ),
      country_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
      features: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'drop_off_point',
            'pickup_point',
            'print_services',
            'after_hours_locker',
            'after_hours_dropbox',
          ]),
        ),
      ),
      hours_of_operation: Schema.optionalKey(
        Schema.Struct({
          friday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          monday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          saturday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          sunday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          thursday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          tuesday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
          wednesday: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                close: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                ),
                open: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['09:15'] })),
              }),
            ),
          ),
        }),
      ),
      lat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [48.842608] })),
      long: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.032875] })),
      phone_number: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['555-555-5555'] }),
      ),
      postal_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['61160'] })),
      service_codes: Schema.optionalKey(Schema.Array(Schema.String)),
      service_point_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['614940'] }),
      ),
      state_province: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TRUN'] })),
    }),
  ),
}).annotate({ description: 'A get service point by ID response body' })

export type GetServicePointByIdResponseBody = Schema.Schema.Type<
  typeof GetServicePointByIdResponseBodySchema
>

export const GetServicePointsRequestBodySchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Struct({
      address_line1: Schema.optionalKey(Schema.String),
      address_line2: Schema.optionalKey(Schema.String),
      address_line3: Schema.optionalKey(Schema.String),
      city_locality: Schema.optionalKey(Schema.String),
      country_code: Schema.String,
      postal_code: Schema.optionalKey(Schema.String),
      state_province: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Structured address to search by.' }),
  ),
  address_query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unstructured text to search for service points by.',
      jsonSchemaExamples: ['177A Bleecker Street New York'],
    }),
  ),
  lat: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
      jsonSchemaExamples: [48.874518928233094],
    }),
  ),
  long: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
      jsonSchemaExamples: [2.3591775711639404],
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of service points to return',
      jsonSchemaExamples: [25],
    }),
  ),
  providers: Schema.Array(
    Schema.Struct({
      carrier_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Uniquely identifies a carrier connection',
          jsonSchemaExamples: ['se-123456'],
        }),
      ),
      service_code: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Uniquely identifies a shipping service',
            jsonSchemaExamples: ['chronoclassic'],
          }),
        ),
      ),
    }),
  ).annotate({ description: 'An array of shipping service providers and service codes' }),
  radius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Search radius in kilometers',
      jsonSchemaExamples: [500],
    }),
  ),
}).annotate({
  description:
    'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
})

export type GetServicePointsRequestBody = Schema.Schema.Type<
  typeof GetServicePointsRequestBodySchema
>

export const GetServicePointsRequestSchema = Schema.Union([GetServicePointsRequestBodySchema])

export type GetServicePointsRequest = Schema.Schema.Type<typeof GetServicePointsRequestSchema>

export const GetShipmentByExternalIdResponseBodySchema = ShipmentSchema.annotate({
  description: 'A get shipment by external id response body',
})

export type GetShipmentByExternalIdResponseBody = Schema.Schema.Type<
  typeof GetShipmentByExternalIdResponseBodySchema
>

export const GetShipmentByIdResponseBodySchema = ShipmentSchema.annotate({
  description: 'A get shipment by id response body',
})

export type GetShipmentByIdResponseBody = Schema.Schema.Type<
  typeof GetShipmentByIdResponseBodySchema
>

export const StatusCodeSchema = Schema.Literals([
  'un',
  'ac',
  'it',
  'de',
  'ex',
  'at',
  'ny',
]).annotate({
  description:
    'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
  readOnly: true,
})

export type StatusCode = Schema.Schema.Type<typeof StatusCodeSchema>

export const TrackEventSchema = Schema.StructWithRest(
  Schema.Struct({
    carrier_detail_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Carrier detail code', jsonSchemaExamples: ['OT'], readOnly: true }),
    carrier_occurred_at: Schema.optionalKey(
      DateTimeSchema.annotate({
        description:
          'Carrier timestamp for the event, it is assumed to be the local time of where the event occurred.',
      }),
    ),
    carrier_status_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Carrier status code', jsonSchemaExamples: [1], readOnly: true }),
    carrier_status_description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
    ).annotate({
      description: 'carrier status description',
      jsonSchemaExamples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
      readOnly: true,
    }),
    city_locality: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
    ).annotate({ description: 'City locality', jsonSchemaExamples: ['AUSTIN'], readOnly: true }),
    company_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'Company Name',
        jsonSchemaExamples: ['Stamps.com'],
        readOnly: true,
      }),
    ),
    country_code: Schema.optionalKey(CountryCodeSchema),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'Event description',
        jsonSchemaExamples: ['Delivered, In/At Mailbox'],
        readOnly: true,
      }),
    ),
    event_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Event Code' }),
    ),
    latitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-90),
        Schema.isLessThanOrEqualTo(90),
      ).annotate({ description: 'Latitude coordinate of tracking event.' }),
    ),
    longitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-180),
        Schema.isLessThanOrEqualTo(180),
      ).annotate({ description: 'Longitude coordinate of tracking event.' }),
    ),
    occurred_at: DateTimeSchema.annotate({ description: 'Timestamp for carrier event' }),
    postal_code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
    ).annotate({ description: 'Postal code', jsonSchemaExamples: [78756], readOnly: true }),
    signer: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Signer information', readOnly: true }),
    ),
    state_province: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
    ).annotate({ description: 'State province', jsonSchemaExamples: ['TX'], readOnly: true }),
    status_code: StatusCodeSchema,
    status_description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Event Status Description',
      jsonSchemaExamples: ['In Transit'],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'carrier_detail_code',
          'carrier_occurred_at',
          'carrier_status_code',
          'carrier_status_description',
          'city_locality',
          'company_name',
          'country_code',
          'description',
          'event_code',
          'latitude',
          'longitude',
          'occurred_at',
          'postal_code',
          'signer',
          'state_province',
          'status_code',
          'status_description',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A track event' })

export type TrackEvent = Schema.Schema.Type<typeof TrackEventSchema>

export const TrackingInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    actual_delivery_date: Schema.optionalKey(DateTimeSchema),
    carrier_code: Schema.optionalKey(CarrierCodeSchema),
    carrier_detail_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Carrier detail code',
        jsonSchemaExamples: ['OT'],
        readOnly: true,
      }),
    ),
    carrier_id: Schema.optionalKey(SeIdSchema),
    carrier_status_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Carrier status code', jsonSchemaExamples: [1], readOnly: true }),
    ),
    carrier_status_description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'carrier status description',
        jsonSchemaExamples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
        readOnly: true,
      }),
    ),
    estimated_delivery_date: Schema.optionalKey(DateTimeSchema),
    events: Schema.optionalKey(
      Schema.Array(TrackEventSchema).annotate({
        description: 'The events that have occured during the lifetime of this tracking number.',
        readOnly: true,
      }),
    ),
    exception_description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Exception description', readOnly: true }),
    ),
    ship_date: Schema.optionalKey(DateTimeSchema),
    status_code: Schema.optionalKey(StatusCodeSchema),
    status_description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'Status description',
        jsonSchemaExamples: ['Delivered'],
        readOnly: true,
      }),
    ),
    tracking_number: Schema.optionalKey(TrackingNumberSchema),
    tracking_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Carrier Tracking Url, if available',
        jsonSchemaExamples: ['https://www.fedex.com/fedextrack/?action=track&trackingnumber=1234'],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'actual_delivery_date',
          'carrier_code',
          'carrier_detail_code',
          'carrier_id',
          'carrier_status_code',
          'carrier_status_description',
          'estimated_delivery_date',
          'events',
          'exception_description',
          'ship_date',
          'status_code',
          'status_description',
          'tracking_number',
          'tracking_url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A tracking information resource' })

export type TrackingInformation = Schema.Schema.Type<typeof TrackingInformationSchema>

export const GetTrackingLogFromLabelResponseBodySchema = TrackingInformationSchema.annotate({
  description: 'A get tracking log from label response body',
})

export type GetTrackingLogFromLabelResponseBody = Schema.Schema.Type<
  typeof GetTrackingLogFromLabelResponseBodySchema
>

export const GetTrackingLogResponseBodySchema = TrackingInformationSchema.annotate({
  description: 'A get tracking log response body',
})

export type GetTrackingLogResponseBody = Schema.Schema.Type<typeof GetTrackingLogResponseBodySchema>

export const GetWarehouseByIdResponseBodySchema = WarehouseSchema.annotate({
  description: 'A get warehouse by id response body',
})

export type GetWarehouseByIdResponseBody = Schema.Schema.Type<
  typeof GetWarehouseByIdResponseBodySchema
>

export const GetWebhookByIdResponseBodySchema = WebhookSchema.annotate({
  description: 'A get webhook id response body',
})

export type GetWebhookByIdResponseBody = Schema.Schema.Type<typeof GetWebhookByIdResponseBodySchema>

export const ListBatchErrorsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.Array(BatchResponseErrorSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'The errors currently associated with the batch', readOnly: true }),
    links: PaginationLinkSchema.annotate({ readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'links'].includes(key)),
    ),
  )
  .annotate({ description: 'A batch errors response body' })

export type ListBatchErrorsResponseBody = Schema.Schema.Type<
  typeof ListBatchErrorsResponseBodySchema
>

export const ListBatchesResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    batches: Schema.Array(BatchSchema.annotate({ description: 'Batch' }))
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Batch List', readOnly: true }),
    links: PaginationLinkSchema.annotate({ readOnly: true }),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The page that is currently being read',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
    pages: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The total number of batch pages the API call returned',
      jsonSchemaExamples: [10],
      readOnly: true,
    }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description: 'The total number of batches the API call returned',
        jsonSchemaExamples: [10],
        readOnly: true,
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['batches', 'links', 'page', 'pages', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list batch response body' })

export type ListBatchesResponseBody = Schema.Schema.Type<typeof ListBatchesResponseBodySchema>

export const ListCarrierPackageTypesResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    packages: Schema.optionalKey(
      Schema.Array(
        PackageTypeSchema.annotate({ description: 'Custom Package Type items', readOnly: true }),
      ).annotate({ description: 'An array of custom package types', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['packages'].includes(key))),
  )
  .annotate({ description: 'A list carrier package types response body' })

export type ListCarrierPackageTypesResponseBody = Schema.Schema.Type<
  typeof ListCarrierPackageTypesResponseBodySchema
>

export const ListCarrierServicesResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    services: Schema.optionalKey(
      Schema.Array(
        ServiceSchema.annotate({ description: 'A carrier service', readOnly: true }),
      ).annotate({
        description: 'An array of services associated with the carrier',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['services'].includes(key))),
  )
  .annotate({ description: 'A carrier list services response body' })

export type ListCarrierServicesResponseBody = Schema.Schema.Type<
  typeof ListCarrierServicesResponseBodySchema
>

export const PagedListResponseBodySchema = Schema.Struct({
  links: PaginationLinkSchema,
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
    jsonSchemaExamples: [1],
  }),
  pages: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
    jsonSchemaExamples: [4],
  }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The total number of items across all pages of results',
    jsonSchemaExamples: [2750],
  }),
}).annotate({
  description:
    'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
})

export type PagedListResponseBody = Schema.Schema.Type<typeof PagedListResponseBodySchema>

export const ListLabelsResponseBodySchema = PagedListResponseBodySchema.annotate({
  description: 'A list label response body',
})

export type ListLabelsResponseBody = Schema.Schema.Type<typeof ListLabelsResponseBodySchema>

export const ListManifestsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    links: PaginationLinkSchema.annotate({
      description: 'Helpful links to other pages of results',
      readOnly: true,
    }),
    manifests: Schema.Array(
      ManifestSchema.annotate({ description: 'A single manifest', readOnly: true }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'The list of available manifests', readOnly: true }),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Current page of the list manifests results',
      jsonSchemaExamples: [3],
      readOnly: true,
    }),
    pages: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Total number of pages for list manifests results',
      jsonSchemaExamples: [4],
      readOnly: true,
    }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description: 'The total number of manifests returned',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['links', 'manifests', 'page', 'pages', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list manifests response body' })

export type ListManifestsResponseBody = Schema.Schema.Type<typeof ListManifestsResponseBodySchema>

export const ListPackageTypesResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    packages: Schema.optionalKey(
      Schema.Array(
        PackageTypeSchema.annotate({ description: 'Custom Package Types items', readOnly: true }),
      ).annotate({ description: 'An array of custom package types', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['packages'].includes(key))),
  )
  .annotate({ description: 'A list package types response body' })

export type ListPackageTypesResponseBody = Schema.Schema.Type<
  typeof ListPackageTypesResponseBodySchema
>

export const ListServicePointsResponseBodySchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The errors associated with the failed API call',
      readOnly: true,
    }),
  ),
  lat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [48.842608] })),
  long: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.032875] })),
  service_points: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address_line1: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PLACE DU CANADA'] }),
        ),
        carrier_code: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['chronopost'] }),
        ),
        city_locality: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TRUN'] })),
        company_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['My fancy company name'] }),
        ),
        country_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
        distance_in_meters: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [728.9959308847579] }),
        ),
        features: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
              'drop_off_point',
              'pickup_point',
              'print_services',
              'after_hours_locker',
              'after_hours_dropbox',
            ]),
          ),
        ),
        hours_of_operation: Schema.optionalKey(
          Schema.Struct({
            friday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            monday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            saturday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            sunday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            thursday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            tuesday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
            wednesday: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  close: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['12:00'] }),
                  ),
                  open: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['09:15'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
        lat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [48.842608] })),
        long: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.032875] })),
        phone_number: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['555-555-5555'] }),
        ),
        postal_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['61160'] })),
        service_codes: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['chronoclassic'] })),
        ),
        service_point_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['614940'] }),
        ),
        state_province: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['TRUN'] }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'A list service points response body' })

export type ListServicePointsResponseBody = Schema.Schema.Type<
  typeof ListServicePointsResponseBodySchema
>

export const ListShipmentRatesResponseBodySchema = RatesInformationSchema.annotate({
  description: 'A list shipment rates response body',
})

export type ListShipmentRatesResponseBody = Schema.Schema.Type<
  typeof ListShipmentRatesResponseBodySchema
>

export const ListShipmentsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    links: PaginationLinkSchema.annotate({ readOnly: true }),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      jsonSchemaExamples: ['????'],
      readOnly: true,
    }),
    pages: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      readOnly: true,
    }),
    shipments: Schema.Array(
      ShipmentSchema.annotate({ description: 'A shipment object', readOnly: true }),
    ).annotate({ description: 'The list of shipments returned by the api call', readOnly: true }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description: 'Total number of shipments returned by the api call',
        jsonSchemaExamples: [1990],
        readOnly: true,
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['links', 'page', 'pages', 'shipments', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list shipment response body' })

export type ListShipmentsResponseBody = Schema.Schema.Type<typeof ListShipmentsResponseBodySchema>

export const ListTagsResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    tags: Schema.optionalKey(
      Schema.Array(TagSchema).annotate({
        description: 'The array of tags returned by the API call',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))))
  .annotate({ description: 'Response body from a successful GET /tags API call' })

export type ListTagsResponseBody = Schema.Schema.Type<typeof ListTagsResponseBodySchema>

export const ListWarehousesResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    warehouses: Schema.Array(WarehouseSchema.annotate({ readOnly: true })).annotate({
      description: 'The array of warehouses returned by the API call',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['warehouses'].includes(key))),
  )
  .annotate({ description: 'A warehouse list response body' })

export type ListWarehousesResponseBody = Schema.Schema.Type<typeof ListWarehousesResponseBodySchema>

export const ListWebhooksResponseBodySchema = Schema.Array(
  WebhookSchema.annotate({ description: 'The webhook list response body' }),
).annotate({ description: 'A webhook list response body' })

export type ListWebhooksResponseBody = Schema.Schema.Type<typeof ListWebhooksResponseBodySchema>

export const NormalizedEntitySchema = Schema.Struct({}).annotate({
  description:
    'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
})

export type NormalizedEntity = Schema.Schema.Type<typeof NormalizedEntitySchema>

export const ParseAddressRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      PartialAddressSchema.annotate({
        description:
          "You can optionally provide any already-known address values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
      }),
    ),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The unstructured text that contains address-related entities',
      jsonSchemaExamples: [
        'Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['address', 'text'].includes(key)),
    ),
  )
  .annotate({
    description:
      "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  })

export type ParseAddressRequestBody = Schema.Schema.Type<typeof ParseAddressRequestBodySchema>

export const RecognizedEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    end_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The index of the last character of this entity within the original text',
    }),
    result: Schema.optionalKey(NormalizedEntitySchema),
    score: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
    }),
    start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The index of the first character of this entity within the original text',
    }),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The substring from the original text that was recognized as this entity',
    }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The Entity type (e.g. "weight", "person", "address_line1", etc.)' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['end_index', 'result', 'score', 'start_index', 'text', 'type'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
  })

export type RecognizedEntity = Schema.Schema.Type<typeof RecognizedEntitySchema>

export const ParseAddressResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    address: PartialAddressSchema.annotate({
      description:
        'The parsed address.  This address may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The address-recognition API does not currently perform any validation of the parsed address, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the address is correct.\n',
    }),
    entities: Schema.Array(RecognizedEntitySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
      }),
    score: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['address', 'entities', 'score'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  })

export type ParseAddressResponseBody = Schema.Schema.Type<typeof ParseAddressResponseBodySchema>

export const ParseShipmentRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    shipment: Schema.optionalKey(
      PartialShipmentSchema.annotate({
        description:
          'You can optionally provide a `shipment` object containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
      }),
    ),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The unstructured text that contains shipping-related entities',
      jsonSchemaExamples: [
        "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shipment', 'text'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  })

export type ParseShipmentRequestBody = Schema.Schema.Type<typeof ParseShipmentRequestBodySchema>

export const ParseShipmentResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    entities: Schema.Array(RecognizedEntitySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
      }),
    score: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
    }),
    shipment: PartialShipmentSchema.annotate({
      description:
        'The parsed shipment.  This shipment may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The shipment-recognition API does not currently perform any validation of the parsed addresses, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the addresses are correct.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entities', 'score', 'shipment'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  })

export type ParseShipmentResponseBody = Schema.Schema.Type<typeof ParseShipmentResponseBodySchema>

export const ProcessBatchRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    display_scheme: DisplaySchemeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('label')),
    ).annotate({ description: 'The display format that the label should be shown in.' }),
    label_format: LabelFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pdf'))),
    label_layout: LabelLayoutSchema.pipe(Schema.withDecodingDefault(Effect.succeed('4x6'))),
    ship_date: Schema.optionalKey(
      DateTimeSchema.annotate({ description: 'The Ship date the batch is being processed for' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['display_scheme', 'label_format', 'label_layout', 'ship_date'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A process batch request body' })

export type ProcessBatchRequestBody = Schema.Schema.Type<typeof ProcessBatchRequestBodySchema>

export const RedirectSchema = Schema.Literal('shipengine-dashboard').annotate({
  description: 'The resource to return a redirect URL to.',
})

export type Redirect = Schema.Schema.Type<typeof RedirectSchema>

export const RemoveFromBatchRequestBodySchema = ModifyBatchSchema.annotate({
  description: 'A modify batch request body',
})

export type RemoveFromBatchRequestBody = Schema.Schema.Type<typeof RemoveFromBatchRequestBodySchema>

export const SchedulePickupRequestBodySchema = PickupSchema.annotate({
  description: 'A schedule pickup request body',
})

export type SchedulePickupRequestBody = Schema.Schema.Type<typeof SchedulePickupRequestBodySchema>

export const SchedulePickupResponseBodySchema = (() => {
  const M0 = PickupSchema
  const M1 = ErrorResponseBodySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SchedulePickupResponseBody = Schema.Schema.Type<typeof SchedulePickupResponseBodySchema>

export const ShipmentsSortBySchema = Schema.Literals(['modified_at', 'created_at']).annotate({
  description: 'The possible shipments sort by values',
})

export type ShipmentsSortBy = Schema.Schema.Type<typeof ShipmentsSortBySchema>

export const SortDirSchema = Schema.Literals(['asc', 'desc']).annotate({
  description:
    'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
})

export type SortDir = Schema.Schema.Type<typeof SortDirSchema>

export const TagNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  jsonSchemaExamples: ['Fragile'],
})

export type TagName = Schema.Schema.Type<typeof TagNameSchema>

export const TagShipmentResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    shipment_id: SeIdSchema.annotate({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }),
    tag: TagSchema.annotate({
      description: 'The tag that is now associated with this shipment',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shipment_id', 'tag'].includes(key)),
    ),
  )
  .annotate({ description: 'A shipment add tag response body' })

export type TagShipmentResponseBody = Schema.Schema.Type<typeof TagShipmentResponseBodySchema>

export const TokensGetEphemeralTokenResponseBodyYamlSchema = Schema.Struct({
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The redirect url formatted with the requested token.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested token that expires in 10 seconds.' }),
  ),
})

export type TokensGetEphemeralTokenResponseBodyYaml = Schema.Schema.Type<
  typeof TokensGetEphemeralTokenResponseBodyYamlSchema
>

export const UpdateAmazonBuyShippingRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Email' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  .annotate({ description: 'An amazon buy shipping account settings request body' })

export type UpdateAmazonBuyShippingRequestBody = Schema.Schema.Type<
  typeof UpdateAmazonBuyShippingRequestBodySchema
>

export const UpdateDhlExpressSettingsRequestBodySchema = DhlExpressAccountSettingsSchema.annotate({
  description: 'An update dhl express settings request body',
})

export type UpdateDhlExpressSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateDhlExpressSettingsRequestBodySchema
>

export const UpdateFedexSettingsRequestBodySchema = FedexAccountSettingsSchema.annotate({
  description: 'An update Fedex settings request body',
})

export type UpdateFedexSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateFedexSettingsRequestBodySchema
>

export const UpdateNewgisticsSettingsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    include_barcode_with_order_number: Schema.optionalKey(Schema.Boolean),
    receive_email_on_manifest_processing: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['include_barcode_with_order_number', 'receive_email_on_manifest_processing'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A newgistics account settings request body' })

export type UpdateNewgisticsSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateNewgisticsSettingsRequestBodySchema
>

export const UpdateUpsSettingsRequestBodySchema = UpsAccountSettingsSchema.annotate({
  description: 'An update UPS settings request body',
})

export type UpdateUpsSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateUpsSettingsRequestBodySchema
>

export const UpdateCarrierSettingsRequestBodySchema = Schema.Union([
  UpdateDhlExpressSettingsRequestBodySchema,
  UpdateFedexSettingsRequestBodySchema,
  UpdateNewgisticsSettingsRequestBodySchema,
  UpdateUpsSettingsRequestBodySchema,
  UpdateAmazonBuyShippingRequestBodySchema,
])

export type UpdateCarrierSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateCarrierSettingsRequestBodySchema
>

export const UpdatePackageTypeRequestBodySchema = PackageTypeSchema.annotate({
  description: 'An update package type request body',
})

export type UpdatePackageTypeRequestBody = Schema.Schema.Type<
  typeof UpdatePackageTypeRequestBodySchema
>

export const UpdateShipmentFieldsSchema = Schema.Struct({
  validate_address: ValidateAddressSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('no_validation')),
  ),
})

export type UpdateShipmentFields = Schema.Schema.Type<typeof UpdateShipmentFieldsSchema>

export const UpdateShipmentRequestBodySchema = (() => {
  const M0 = PartialShipmentSchema
  const M1 = UpdateShipmentFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'An update shipment request body' })

export type UpdateShipmentRequestBody = Schema.Schema.Type<typeof UpdateShipmentRequestBodySchema>

export const UpdateShipmentResponseBodySchema = CreateAndValidateShipmentSchema.annotate({
  description: 'An update shipment response body',
})

export type UpdateShipmentResponseBody = Schema.Schema.Type<typeof UpdateShipmentResponseBodySchema>

export const UpdateWarehouseRequestBodySchema = WarehouseSchema.annotate({
  description: 'An update warehouse request body',
})

export type UpdateWarehouseRequestBody = Schema.Schema.Type<typeof UpdateWarehouseRequestBodySchema>

export const UpdateWarehouseSettingsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    is_default: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'The default property on the warehouse.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['is_default'].includes(key))),
  )
  .annotate({ description: 'An update warehouse settings request body' })

export type UpdateWarehouseSettingsRequestBody = Schema.Schema.Type<
  typeof UpdateWarehouseSettingsRequestBodySchema
>

export const UpdateWebhookRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(
      UrlSchema.annotate({
        description: 'The url that the wehbook sends the request',
        jsonSchemaExamples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ description: 'An update webhook request body' })

export type UpdateWebhookRequestBody = Schema.Schema.Type<typeof UpdateWebhookRequestBodySchema>

export const ValidateAddressRequestBodySchema = Schema.Array(
  AddressToValidateSchema.annotate({ description: 'An array of addresses to validate.' }),
).annotate({ description: 'An address validation request body' })

export type ValidateAddressRequestBody = Schema.Schema.Type<typeof ValidateAddressRequestBodySchema>

export const ValidateAddressResponseBodySchema = Schema.Array(
  AddressValidationResultSchema.annotate({
    description: 'The address validation response body',
    readOnly: true,
  }),
).annotate({ description: 'An address validation response body' })

export type ValidateAddressResponseBody = Schema.Schema.Type<
  typeof ValidateAddressResponseBodySchema
>

export const VoidLabelResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    approved: Schema.Boolean.annotate({
      description: 'Indicates whether the attempt to void the label was successful',
      readOnly: true,
    }),
    message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
    ).annotate({
      jsonSchemaExamples: ['Request for refund submitted.  This label has been voided.'],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['approved', 'message'].includes(key)),
    ),
  )
  .annotate({ description: 'A void label response body' })

export type VoidLabelResponseBody = Schema.Schema.Type<typeof VoidLabelResponseBodySchema>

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
  json: Schema.toStandardSchemaV1(ParseAddressRequestBodySchema),
  response: Schema.toStandardSchemaV1(ParseAddressResponseBodySchema),
})

export const postV1AddressesValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidateAddressRequestBodySchema),
  response: Schema.toStandardSchemaV1(ValidateAddressResponseBodySchema),
})

export const getV1BatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(BatchStatusSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
      batch_number: Schema.optionalKey(Schema.String),
      sort_by: Schema.optionalKey(BatchesSortBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBatchesResponseBodySchema),
})

export const postV1BatchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateBatchRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateBatchResponseBodySchema),
})

export const getV1BatchesExternalBatchIdExternalBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_batch_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetBatchByExternalIdResponseBodySchema),
})

export const getV1BatchesBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetBatchByIdResponseBodySchema),
})

export const putV1BatchesBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const deleteV1BatchesBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const postV1BatchesBatchIdAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(AddToBatchRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1BatchesBatchIdErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBatchErrorsResponseBodySchema),
})

export const postV1BatchesBatchIdProcessLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(ProcessBatchRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const postV1BatchesBatchIdRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(RemoveFromBatchRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1CarriersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetCarriersResponseBodySchema),
})

export const getV1CarriersCarrierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetCarrierByIdResponseBodySchema),
})

export const putV1CarriersCarrierIdAddFundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(AddFundsToCarrierRequestBodySchema),
  response: Schema.toStandardSchemaV1(AddFundsToCarrierResponseBodySchema),
})

export const getV1CarriersCarrierIdOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetCarrierOptionsResponseBodySchema),
})

export const getV1CarriersCarrierIdPackagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(ListCarrierPackageTypesResponseBodySchema),
})

export const getV1CarriersCarrierIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(ListCarrierServicesResponseBodySchema),
})

export const postV1ConnectionsCarriersCarrierNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ carrier_name: CarrierNameSchema })),
  json: Schema.toStandardSchemaV1(ConnectCarrierRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectCarrierResponseBodySchema),
})

export const deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(GetCarrierSettingsResponseBodySchema),
})

export const putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCarrierSettingsRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const postV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectInsurerRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectInsurerResponseBodySchema),
})

export const deleteV1ConnectionsInsuranceShipsuranceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DisconnectInsurerResponseBodySchema),
})

export const getV1DownloadsDirSubdirFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subdir: Schema.String, filename: Schema.String, dir: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.optionalKey(Schema.String),
      rotation: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getV1EnvironmentWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListWebhooksResponseBodySchema),
})

export const postV1EnvironmentWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateWebhookResponseBodySchema),
})

export const getV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetWebhookByIdResponseBodySchema),
})

export const putV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const deleteV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const patchV1InsuranceShipsuranceAddFundsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddFundsToInsuranceRequestBodySchema),
  response: Schema.toStandardSchemaV1(AddFundsToInsuranceResponseBodySchema),
})

export const getV1InsuranceShipsuranceBalanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetInsuranceBalanceResponseBodySchema),
})

export const getV1LabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      label_status: Schema.optionalKey(LabelStatusSchema),
      service_code: Schema.optionalKey(ServiceCodeSchema),
      carrier_id: Schema.optionalKey(SeIdSchema),
      tracking_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      batch_id: Schema.optionalKey(SeIdSchema),
      rate_id: Schema.optionalKey(SeIdSchema),
      shipment_id: Schema.optionalKey(SeIdSchema),
      warehouse_id: Schema.optionalKey(SeIdSchema),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
      sort_by: Schema.Literals(['modified_at', 'created_at']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('created_at')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLabelsResponseBodySchema),
})

export const postV1LabelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateLabelRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateLabelResponseBodySchema),
})

export const getV1LabelsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(GetLabelByExternalShipmentIdResponseBodySchema),
})

export const postV1LabelsRatesRateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(CreateLabelFromRateRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateLabelFromRateResponseBodySchema),
})

export const postV1LabelsShipmentShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(CreateLabelFromShipmentRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateLabelFromShipmentResponseBodySchema),
})

export const getV1LabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(GetLabelByIdResponseBodySchema),
})

export const postV1LabelsLabelIdReturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(CreateReturnLabelRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateReturnLabelResponseBodySchema),
})

export const getV1LabelsLabelIdTrackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetTrackingLogFromLabelResponseBodySchema),
})

export const putV1LabelsLabelIdVoidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(VoidLabelResponseBodySchema),
})

export const getV1ManifestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      warehouse_id: Schema.optionalKey(SeIdSchema),
      ship_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ship_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      carrier_id: Schema.optionalKey(SeIdSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      label_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^se(-[a-z0-9]+)+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 25, {
                  expected: 'a string of at most 25 characters',
                }),
              ).annotate({
                description:
                  'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                jsonSchemaExamples: ['se-28529731'],
              }),
            ),
          ),
        ).annotate({ description: 'Array of label ids' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListManifestsResponseBodySchema),
})

export const postV1ManifestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateManifestRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateManifestResponseBodySchema),
})

export const getV1ManifestsRequestsManifestRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ manifest_request_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(CreateManifestResponseBodySchema),
})

export const getV1ManifestsManifestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ manifest_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetManifestByIdResponseBodySchema),
})

export const getV1PackagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListPackageTypesResponseBodySchema),
})

export const postV1PackagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePackageTypeRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreatePackageTypeResponseBodySchema),
})

export const getV1PackagesPackageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetPackageTypeByIdResponseBodySchema),
})

export const putV1PackagesPackageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(UpdatePackageTypeRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const deleteV1PackagesPackageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1PickupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrier_id: Schema.optionalKey(SeIdSchema),
      warehouse_id: Schema.optionalKey(SeIdSchema),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPickupsResponseBodySchema),
})

export const postV1PickupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SchedulePickupRequestBodySchema),
  response: Schema.toStandardSchemaV1(SchedulePickupResponseBodySchema),
})

export const getV1PickupsPickupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
  response: Schema.toStandardSchemaV1(GetPickupByIdResponseBodySchema),
})

export const deleteV1PickupsPickupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
  response: Schema.toStandardSchemaV1(DeletePickupByIdResponseBodySchema),
})

export const postV1RatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CalculateRatesRequestBodySchema),
  response: Schema.toStandardSchemaV1(CalculateRatesResponseBodySchema),
})

export const postV1RatesBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompareBulkRatesRequestBodySchema),
  response: Schema.toStandardSchemaV1(CompareBulkRatesResponseBodySchema),
})

export const postV1RatesEstimateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EstimateRatesRequestBodySchema),
  response: Schema.toStandardSchemaV1(EstimateRatesResponseBodySchema),
})

export const getV1RatesRateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetRateByIdResponseBodySchema),
})

export const postV1ServicePointsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetServicePointsRequestSchema),
  response: Schema.toStandardSchemaV1(ListServicePointsResponseBodySchema),
})

export const getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrier_code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      country_code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ),
      service_point_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetServicePointByIdResponseBodySchema),
})

export const getV1ShipmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      shipment_status: Schema.optionalKey(ShipmentStatusSchema),
      batch_id: Schema.optionalKey(SeIdSchema),
      tag: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      modified_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      modified_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sales_order_id: Schema.optionalKey(Schema.String),
      sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
      sort_by: Schema.optionalKey(ShipmentsSortBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListShipmentsResponseBodySchema),
})

export const postV1ShipmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateShipmentsRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateShipmentsResponseBodySchema),
})

export const getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetShipmentByExternalIdResponseBodySchema),
})

export const putV1ShipmentsRecognizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ParseShipmentRequestBodySchema),
  response: Schema.toStandardSchemaV1(ParseShipmentResponseBodySchema),
})

export const getV1ShipmentsShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetShipmentByIdResponseBodySchema),
})

export const putV1ShipmentsShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(UpdateShipmentRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpdateShipmentResponseBodySchema),
})

export const putV1ShipmentsShipmentIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1ShipmentsShipmentIdRatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListShipmentRatesResponseBodySchema),
})

export const postV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  ),
  response: Schema.toStandardSchemaV1(TagShipmentResponseBodySchema),
})

export const deleteV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1TagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListTagsResponseBodySchema),
})

export const postV1TagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema })),
  response: Schema.toStandardSchemaV1(CreateTagResponseBodySchema),
})

export const deleteV1TagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const putV1TagsTagNameNewTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const postV1TokensEphemeralHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(RedirectSchema) })),
  response: Schema.toStandardSchemaV1(TokensGetEphemeralTokenResponseBodyYamlSchema),
})

export const getV1TrackingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrier_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      tracking_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTrackingLogResponseBodySchema),
})

export const postV1TrackingStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrier_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      tracking_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const postV1TrackingStopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrier_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      tracking_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const getV1WarehousesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListWarehousesResponseBodySchema),
})

export const postV1WarehousesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWarehouseRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateWarehouseResponseBodySchema),
})

export const getV1WarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(GetWarehouseByIdResponseBodySchema),
})

export const putV1WarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(UpdateWarehouseRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const deleteV1WarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})

export const putV1WarehousesWarehouseIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })),
  json: Schema.toStandardSchemaV1(UpdateWarehouseSettingsRequestBodySchema),
  response: Schema.toStandardSchemaV1(EmptyResponseBodySchema),
})
