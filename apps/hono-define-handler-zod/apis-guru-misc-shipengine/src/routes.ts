import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CurrencySchema = z
  .string()
  .meta({
    description:
      'The currencies that are supported by ShipEngine are the ones that specified by ISO 4217: https://www.iso.org/iso-4217-currency-codes.html\n',
  })

export type Currency = z.infer<typeof CurrencySchema>

export const MonetaryValueSchema = z
  .strictObject({
    amount: z
      .number()
      .min(0)
      .meta({ description: 'The monetary amount, in the specified currency.' }),
    currency: CurrencySchema,
  })
  .meta({
    description:
      'A monetary value, such as the price of a shipping label, the insured value of a package, or an account balance.\n',
  })

export type MonetaryValue = z.infer<typeof MonetaryValueSchema>

export const AddFundsToCarrierRequestBodySchema = MonetaryValueSchema.meta({
  description: 'An add funds to carrier request body',
})

export type AddFundsToCarrierRequestBody = z.infer<typeof AddFundsToCarrierRequestBodySchema>

export const AddFundsToCarrierResponseBodySchema = z
  .strictObject({
    balance: MonetaryValueSchema.meta({
      description: 'The current balance of the account',
      readOnly: true,
    }),
  })
  .meta({ description: 'The current balance of the requested carrier account' })

export type AddFundsToCarrierResponseBody = z.infer<typeof AddFundsToCarrierResponseBodySchema>

export const AddFundsToInsuranceRequestBodySchema = MonetaryValueSchema.meta({
  description: 'An add funds to insurance request body',
})

export type AddFundsToInsuranceRequestBody = z.infer<typeof AddFundsToInsuranceRequestBodySchema>

export const AddFundsToInsuranceResponseBodySchema = MonetaryValueSchema.meta({
  description: 'Add funds to insurance response body',
})

export type AddFundsToInsuranceResponseBody = z.infer<typeof AddFundsToInsuranceResponseBodySchema>

export const SeIdSchema = z
  .string()
  .regex(/^se(-[a-z0-9]+)+$/)
  .min(1)
  .max(25)
  .meta({
    description:
      'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    examples: ['se-28529731'],
  })

export type SeId = z.infer<typeof SeIdSchema>

export const ModifyBatchSchema = z
  .strictObject({
    rate_ids: z
      .array(SeIdSchema.meta({ description: 'The Rate ID to be modified on the batch' }))
      .meta({ description: 'Array of Rate IDs to be modifed on the batch' })
      .exactOptional(),
    shipment_ids: z
      .array(SeIdSchema.meta({ description: 'The Shipment ID to be modified on the batch' }))
      .meta({ description: 'The Shipment Ids to be modified on the batch' })
      .exactOptional(),
  })
  .meta({ description: 'A modify batch object' })

export type ModifyBatch = z.infer<typeof ModifyBatchSchema>

export const AddToBatchRequestBodySchema = ModifyBatchSchema.meta({
  description: 'An add to batch request body',
})

export type AddToBatchRequestBody = z.infer<typeof AddToBatchRequestBodySchema>

export const AddressResidentialIndicatorSchema = z
  .enum(['unknown', 'yes', 'no'])
  .meta({ description: 'Indicates whether an address is residential.' })

export type AddressResidentialIndicator = z.infer<typeof AddressResidentialIndicatorSchema>

export const CountryCodeSchema = z
  .string()
  .length(2)
  .meta({
    description:
      'A two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
    examples: ['CA'],
  })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const PostalCodeSchema = z
  .string()
  .min(1)
  .meta({ description: 'postal code', examples: ['78756-3717'] })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const PartialAddressSchema = z
  .strictObject({
    address_line1: z
      .string()
      .min(1)
      .meta({
        description:
          'The first line of the street address.  For some addresses, this may be the only line.  Other addresses may require 2 or 3 lines.\n',
        examples: ['1999 Bishop Grandin Blvd.'],
      })
      .exactOptional(),
    address_line2: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'The second line of the street address.  For some addresses, this line may not be needed.\n',
        examples: ['Unit 408'],
      })
      .exactOptional(),
    address_line3: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'The third line of the street address.  For some addresses, this line may not be needed.\n',
        examples: ['Building #7'],
      })
      .exactOptional(),
    address_residential_indicator: AddressResidentialIndicatorSchema.default('unknown')
      .meta({ description: 'Indicates whether this is a residential address.', examples: ['no'] })
      .exactOptional(),
    city_locality: z
      .string()
      .min(1)
      .meta({ description: 'The name of the city or locality', examples: ['Winnipeg'] })
      .exactOptional(),
    company_name: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'If this is a business address, then the company name should be specified here.\n',
        examples: ['The Home Depot'],
      })
      .exactOptional(),
    country_code: CountryCodeSchema.meta({
      description:
        'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1)\n',
    }).exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'Email for the address owner.\n', examples: ['example@example.com'] })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of a contact person at this address.  This field may be set instead of - or in addition to - the `company_name` field.\n',
        examples: ['John Doe'],
      })
      .exactOptional(),
    phone: z
      .string()
      .min(1)
      .meta({
        description:
          'The phone number of a contact person at this address.  The format of this phone number varies depending on the country.\n',
        examples: ['+1 204-253-9411 ext. 123'],
      })
      .exactOptional(),
    postal_code: PostalCodeSchema.exactOptional(),
    state_province: z
      .string()
      .min(1)
      .meta({
        description:
          'The state or province.  For some countries (including the U.S.) only abbreviations are allowed.  Other countries allow the full name or abbreviation.\n',
        examples: ['Manitoba'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A complete or partial mailing address.' })

export type PartialAddress = z.infer<typeof PartialAddressSchema>

export const AddressSchema = PartialAddressSchema.meta({
  description:
    'Any residential or business mailing address, anywhere in the world.\n\n> **Note:** Either `name` or `company_name` must be set. Both may be specified, if relevant.\n',
})

export type Address = z.infer<typeof AddressSchema>

export const AddressToValidateSchema = PartialAddressSchema.meta({
  description: 'Any residential or business mailing address, anywhere in the world.\n',
})

export type AddressToValidate = z.infer<typeof AddressToValidateSchema>

export const ValidateAddressSchema = z
  .enum(['no_validation', 'validate_only', 'validate_and_clean'])
  .meta({ description: 'The possible validate address values' })

export type ValidateAddress = z.infer<typeof ValidateAddressSchema>

export const ValidateShipmentFieldsSchema = z.object({
  validate_address: ValidateAddressSchema.default('no_validation').exactOptional(),
})

export type ValidateShipmentFields = z.infer<typeof ValidateShipmentFieldsSchema>

export const BillToPartySchema = z
  .enum(['recipient', 'third_party'])
  .meta({ description: 'The possible bill to party values' })

export type BillToParty = z.infer<typeof BillToPartySchema>

export const PaymentAmountSchema = z.object({
  amount: z.number().min(0).exactOptional(),
  currency: CurrencySchema.exactOptional(),
})

export type PaymentAmount = z.infer<typeof PaymentAmountSchema>

export const CollectOnDeliveryPaymentTypeSchema = z
  .enum(['any', 'cash', 'cash_equivalent', 'none'])
  .meta({ description: 'Types of payment that are supported' })

export type CollectOnDeliveryPaymentType = z.infer<typeof CollectOnDeliveryPaymentTypeSchema>

export const CollectOnDeliverySchema = z
  .object({
    payment_amount: PaymentAmountSchema.exactOptional(),
    payment_type: CollectOnDeliveryPaymentTypeSchema.exactOptional(),
  })
  .meta({ description: 'Defer payment until package is delivered, instead of when it is ordered.' })

export type CollectOnDelivery = z.infer<typeof CollectOnDeliverySchema>

export const WeightUnitSchema = z
  .enum(['pound', 'ounce', 'gram', 'kilogram'])
  .meta({ description: 'The possible weight unit values' })

export type WeightUnit = z.infer<typeof WeightUnitSchema>

export const WeightSchema = z
  .strictObject({
    unit: WeightUnitSchema,
    value: z.number().positive().meta({ description: 'The weight, in the specified unit' }),
  })
  .meta({ description: 'The weight of a package' })

export type Weight = z.infer<typeof WeightSchema>

export const OriginTypeSchema = z
  .enum(['pickup', 'drop_off'])
  .meta({ description: 'Indicates if the package will be picked up or dropped off by the carrier' })

export type OriginType = z.infer<typeof OriginTypeSchema>

export const AdvancedShipmentOptionsSchema = z
  .strictObject({
    bill_to_account: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'This field is used to [bill shipping costs to a third party](https://www.shipengine.com/docs/shipping/bill-to-third-party/).  This field must be used in conjunction with the `bill_to_country_code`, `bill_to_party`, and `bill_to_postal_code` fields.\n',
      })
      .exactOptional(),
    bill_to_country_code: CountryCodeSchema.nullable()
      .default(null)
      .meta({
        description:
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the third-party that is responsible for shipping costs.\n',
      })
      .exactOptional(),
    bill_to_party: BillToPartySchema.nullable()
      .default(null)
      .meta({
        description:
          'Indicates whether to bill shipping costs to the recipient or to a third-party.  When billing to a third-party, the `bill_to_account`, `bill_to_country_code`, and `bill_to_postal_code` fields must also be set.\n',
      })
      .exactOptional(),
    bill_to_postal_code: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description: 'The postal code of the third-party that is responsible for shipping costs.\n',
      })
      .exactOptional(),
    collect_on_delivery: CollectOnDeliverySchema.exactOptional(),
    contains_alcohol: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates that the shipment contains alcohol.' })
      .exactOptional(),
    custom_field1: z
      .string()
      .max(100)
      .nullable()
      .default(null)
      .meta({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      })
      .exactOptional(),
    custom_field2: z
      .string()
      .max(100)
      .nullable()
      .default(null)
      .meta({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      })
      .exactOptional(),
    custom_field3: z
      .string()
      .max(100)
      .nullable()
      .default(null)
      .meta({
        description:
          'An arbitrary field that can be used to store information about the shipment.\n',
      })
      .exactOptional(),
    delivered_duty_paid: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the shipper is paying the international delivery duties for this shipment.  This option is supported by UPS, FedEx, and DHL Express.\n',
      })
      .exactOptional(),
    dry_ice: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if the shipment contain dry ice' })
      .exactOptional(),
    dry_ice_weight: WeightSchema.nullable()
      .meta({ description: 'The weight of the dry ice in the shipment' })
      .exactOptional(),
    fedex_freight: z
      .object({
        booking_confirmation: z.string().exactOptional(),
        shipper_load_and_count: z.string().exactOptional(),
      })
      .meta({ description: 'Provide details for the Fedex freight service' })
      .exactOptional(),
    freight_class: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The National Motor Freight Traffic Association [freight class](http://www.nmfta.org/pages/nmfc?AspxAutoDetectCookieSupport=1), such as "77.5", "110", or "250".\n',
        examples: [77.5],
      })
      .exactOptional(),
    non_machinable: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the package cannot be processed automatically because it is too large or irregularly shaped. This is primarily for USPS shipments.  See [Section 1.2 of the USPS parcel standards](https://pe.usps.com/text/dmm300/101.htm#ep1047495) for details.\n',
      })
      .exactOptional(),
    origin_type: OriginTypeSchema.nullable().default(null).exactOptional(),
    saturday_delivery: z
      .boolean()
      .default(false)
      .meta({ description: 'Enables Saturday delivery, if supported by the carrier.' })
      .exactOptional(),
    shipper_release: z.boolean().nullable().default(null).exactOptional(),
    third_party_consignee: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Third Party Consignee option is a value-added service that allows the shipper to supply goods without commercial invoices being attached',
      })
      .exactOptional(),
    use_ups_ground_freight_pricing: z
      .boolean()
      .nullable()
      .default(null)
      .meta({
        description:
          'Whether to use [UPS Ground Freight pricing](https://www.shipengine.com/docs/shipping/ups-ground-freight/).  If enabled, then a `freight_class` must also be specified.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced shipment options' })

export type AdvancedShipmentOptions = z.infer<typeof AdvancedShipmentOptionsSchema>

export const DeliveryConfirmationSchema = z
  .enum([
    'none',
    'delivery',
    'signature',
    'adult_signature',
    'direct_signature',
    'delivery_mailed',
    'verbal_confirmation',
  ])
  .meta({ description: 'The possible delivery confirmation values' })

export type DeliveryConfirmation = z.infer<typeof DeliveryConfirmationSchema>

export const DateTimeSchema = z.iso
  .datetime({ offset: true })
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2})$/)
  .meta({
    description:
      'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n',
    examples: ['2018-09-23T15:00:00.000Z'],
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const PackageContentsSchema = z
  .enum(['merchandise', 'documents', 'gift', 'returned_goods', 'sample'])
  .meta({ description: 'The possible package contents values' })

export type PackageContents = z.infer<typeof PackageContentsSchema>

export const CustomsItemSchema = z
  .strictObject({
    country_of_origin: CountryCodeSchema.nullable()
      .default(null)
      .meta({
        description:
          'The two-letter [ISO 3166-1 country code](https://en.wikipedia.org/wiki/ISO_3166-1) where this item originated\n',
      })
      .exactOptional(),
    customs_item_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the customs item',
      readOnly: true,
    }),
    description: z
      .string()
      .max(100)
      .nullable()
      .default(null)
      .meta({ description: 'A description of the item' })
      .exactOptional(),
    harmonized_tariff_code: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The [Harmonized Tariff Code](https://en.wikipedia.org/wiki/Harmonized_System) of this item.',
        examples: [3926.1],
      })
      .exactOptional(),
    quantity: z
      .int32()
      .min(0)
      .default(0)
      .meta({ description: 'The quantity of this item in the shipment.' })
      .exactOptional(),
    sku: z
      .string()
      .nullable()
      .meta({ description: 'The SKU (Stock Keeping Unit) of the customs item' })
      .exactOptional(),
    sku_description: z
      .string()
      .nullable()
      .meta({ description: "Description of the Custom Item's SKU" })
      .exactOptional(),
    unit_of_measure: z.string().nullable().exactOptional(),
    value: MonetaryValueSchema.meta({
      description: 'The declared customs value of each item',
    }).exactOptional(),
    weight: WeightSchema.meta({ description: 'The item weight' }).exactOptional(),
  })
  .meta({ description: 'The customs declaration for a single item in the shipment.' })

export type CustomsItem = z.infer<typeof CustomsItemSchema>

export const NonDeliverySchema = z
  .enum(['return_to_sender', 'treat_as_abandoned'])
  .meta({ description: 'The possible non delivery values' })

export type NonDelivery = z.infer<typeof NonDeliverySchema>

export const InternationalShipmentOptionsSchema = z
  .strictObject({
    contents: PackageContentsSchema.default('merchandise').meta({
      description:
        'The type of contents in this shipment.  This may impact import duties or customs treatment.',
    }),
    customs_items: z
      .array(CustomsItemSchema)
      .min(0)
      .default([])
      .meta({ description: 'Customs declarations for each item in the shipment.' })
      .exactOptional(),
    non_delivery: NonDeliverySchema.default('return_to_sender').meta({
      description: 'Indicates what to do if a package is unable to be delivered.',
    }),
  })
  .meta({ description: 'Options for international shipments, such as customs declarations.' })

export type InternationalShipmentOptions = z.infer<typeof InternationalShipmentOptionsSchema>

export const InsuranceProviderSchema = z
  .enum(['none', 'shipsurance', 'carrier', 'third_party'])
  .meta({ description: 'The possible insurance provider values' })

export type InsuranceProvider = z.infer<typeof InsuranceProviderSchema>

export const OrderSourceNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'The order sources that are supported by ShipEngine' })

export type OrderSourceName = z.infer<typeof OrderSourceNameSchema>

export const ShipmentItemSchema = z
  .strictObject({
    asin: z
      .string()
      .length(10)
      .nullable()
      .meta({ description: 'Amazon Standard Identification Number', examples: ['B00005N5PF'] })
      .exactOptional(),
    external_order_id: z
      .string()
      .nullable()
      .meta({ description: 'external order id' })
      .exactOptional(),
    external_order_item_id: z
      .string()
      .nullable()
      .meta({ description: 'external order item id' })
      .exactOptional(),
    name: z.string().min(0).meta({ description: 'item name' }).exactOptional(),
    order_source_code: OrderSourceNameSchema.exactOptional(),
    quantity: z
      .int32()
      .min(0)
      .meta({ description: 'The quantity of this item included in the shipment' })
      .exactOptional(),
    sales_order_id: z.string().nullable().meta({ description: 'sales order id' }).exactOptional(),
    sales_order_item_id: z
      .string()
      .nullable()
      .meta({ description: 'sales order item id' })
      .exactOptional(),
    sku: z.string().nullable().meta({ description: 'Item Stock Keeping Unit' }).exactOptional(),
  })
  .meta({ description: 'A shipment item' })

export type ShipmentItem = z.infer<typeof ShipmentItemSchema>

export const DimensionUnitSchema = z
  .enum(['inch', 'centimeter'])
  .meta({ description: 'The dimension units that are supported by ShipEngine.' })

export type DimensionUnit = z.infer<typeof DimensionUnitSchema>

export const DimensionsSchema = z
  .strictObject({
    height: z
      .number()
      .min(0)
      .default(0)
      .meta({ description: 'The length of the package, in the specified unit' }),
    length: z
      .number()
      .min(0)
      .default(0)
      .meta({ description: 'The length of the package, in the specified unit' }),
    unit: DimensionUnitSchema.default('inch'),
    width: z
      .number()
      .min(0)
      .default(0)
      .meta({ description: 'The width of the package, in the specified unit' }),
  })
  .meta({ description: 'The dimensions of a package' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const UrlSchema = z
  .url()
  .min(1)
  .meta({ description: 'A URL', examples: ['http://api.shipengine.com/v1/labels/se-28529731'] })

export type Url = z.infer<typeof UrlSchema>

export const OptionalLinkSchema = z
  .strictObject({
    href: UrlSchema.meta({ description: 'The URL of the linked resource, if any' }).exactOptional(),
    type: z
      .string()
      .min(1)
      .meta({
        description: 'The type of resource, or the type of relationship to the parent resource',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A link to a related resource, or an empty object if there is no resource to link to',
  })

export type OptionalLink = z.infer<typeof OptionalLinkSchema>

export const LabelDownloadSchema = z
  .strictObject({
    href: UrlSchema.meta({ description: 'The URL of the linked resource, if any' }).exactOptional(),
    pdf: UrlSchema.meta({ description: 'The URL for the pdf generated label' }).exactOptional(),
    png: UrlSchema.meta({ description: 'The URL for the png generated label' }).exactOptional(),
    zpl: UrlSchema.meta({ description: 'The URL for the zpl generated label' }).exactOptional(),
  })
  .meta({
    description: 'Reference to the various downloadable file formats for the generated label\n',
  })

export type LabelDownload = z.infer<typeof LabelDownloadSchema>

export const LabelMessagesSchema = z
  .strictObject({
    reference1: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The first line of the custom label message.  Some carriers may prefix this line with something like "REF", "Reference", "Trx Ref No.", etc.\n',
      }),
    reference2: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The second line of the custom label message.  Some carriers may prefix this line with something like "INV", "Reference 2", "Trx Ref No.", etc.\n',
      }),
    reference3: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The third line of the custom label message.  Some carriers may prefix this line with something like "PO", "Reference 3", etc.\n',
      }),
  })
  .meta({
    description:
      'Custom messages to print on the shipping label for the package.  These are typically used to print invoice numbers, product numbers, or other internal reference numbers.  Not all carriers support label messages. The number of lines and the maximum length of each line also varies by carrier.\n\n|Carrier            |Max lines |Max line length\n|-------------------|----------|--------------------\n|USPS (Stamps.com)  |3         |60\n|FedEx              |3         |35 for the first line. 30 for additional lines.\n|UPS                |2         |35\n|OnTrac             |2         |25\n',
  })

export type LabelMessages = z.infer<typeof LabelMessagesSchema>

export const PackageCodeSchema = z
  .string()
  .regex(/^[a-z0-9]+(_[a-z0-9]+)*$/)
  .meta({
    description:
      'A [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  Use the code `package` for custom or unknown package types.\n',
    examples: ['small_flat_rate_box'],
  })

export type PackageCode = z.infer<typeof PackageCodeSchema>

export const TrackingNumberSchema = z
  .string()
  .min(1)
  .meta({
    description: 'A tracking number for a package. The format depends on the carrier.',
    examples: ['1Z932R800392060079'],
  })

export type TrackingNumber = z.infer<typeof TrackingNumberSchema>

export const PackageSchema = z
  .strictObject({
    content_description: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description:
          'A short description of the package content. Required for shipments moving to, from, and through Mexico.\n',
        examples: ['Hand knitted wool socks'],
      })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({ description: 'The package dimensions' }).exactOptional(),
    external_package_id: z
      .string()
      .min(1)
      .meta({ description: 'An external package id.' })
      .exactOptional(),
    form_download: OptionalLinkSchema.meta({
      description: 'The form download for any customs that are needed',
      readOnly: true,
    }).exactOptional(),
    insured_value: MonetaryValueSchema.default([{ amount: 0, currency: 'usd' }])
      .meta({
        description:
          'The insured value of the package.  Requires the `insurance_provider` field of the shipment to be set.\n',
      })
      .exactOptional(),
    label_download: LabelDownloadSchema.meta({
      description: 'The label download for the package',
      readOnly: true,
    }).exactOptional(),
    label_messages: LabelMessagesSchema.exactOptional(),
    package_code: PackageCodeSchema.meta({
      description:
        'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
    }).exactOptional(),
    package_id: SeIdSchema.meta({
      description:
        'A string that uniquely identifies this [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/)',
    }).exactOptional(),
    sequence: z.int32().meta({ description: 'Package sequence', readOnly: true }).exactOptional(),
    tracking_number: TrackingNumberSchema.meta({
      description: 'The tracking number for the package.  The format depends on the carrier.\n',
      readOnly: true,
    }).exactOptional(),
    weight: WeightSchema.meta({ description: 'The package weight' }),
  })
  .meta({
    description:
      'A package associated with a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/)\n',
  })

export type Package = z.infer<typeof PackageSchema>

export const PartialShippingAddressSchema = z
  .strictObject({
    instructions: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Additional text about how to handle the shipment at this address.\n' })
      .exactOptional(),
  })
  .meta({ description: 'A complete or partial mailing address.' })

export type PartialShippingAddress = z.infer<typeof PartialShippingAddressSchema>

export const ShippingAddressSchema = z.intersection(AddressSchema, PartialShippingAddressSchema)

export type ShippingAddress = z.infer<typeof ShippingAddressSchema>

export const ServiceCodeSchema = z
  .string()
  .regex(/^[a-z0-9]+(_[a-z0-9-]+)* ?$/)
  .meta({
    description:
      'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
    examples: ['usps_first_class_mail'],
  })

export type ServiceCode = z.infer<typeof ServiceCodeSchema>

export const DateSchema = z.iso
  .datetime({ offset: true })
  .regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[-+]\d{2}:\d{2}))?$/)
  .meta({
    description:
      'An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date, but not a specific time.  The value _may_ contain a time component, but it will be set to `00:00:00` UTC by ShipEngine.\n',
    examples: ['2018-09-23T00:00:00.000Z'],
  })

export type Date = z.infer<typeof DateSchema>

export const ShipmentStatusSchema = z
  .enum(['pending', 'processing', 'label_purchased', 'cancelled'])
  .meta({ description: 'The possible shipment status values' })

export type ShipmentStatus = z.infer<typeof ShipmentStatusSchema>

export const TagSchema = z
  .strictObject({
    name: z
      .string()
      .min(1)
      .meta({ description: 'The tag name.', examples: ['Fragile'] }),
  })
  .meta({
    description:
      'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
  })

export type Tag = z.infer<typeof TagSchema>

export const IdentifierTypeSchema = z
  .enum(['vat', 'eori', 'ssn', 'ein', 'tin', 'ioss', 'pan', 'voec'])
  .meta({
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type    | Description\n|---------------|-----------------------------------------\n|`vat`          | The tax identifier is a Value Added Tax.\n|`eori`         | The tax identifier is an Economic Operators Registration and Identification Number (EORI).\n|`ssn`          | The tax identifier is a Social Security Number.\n|`ein`          | The tax identifier is an Employer Identification Number (EIN).\n|`tin`          | The tax identifier is a Tax Identification Number (TIN).\n|`ioss`         | The tax identifier is an Import One-Stop Shop (IOSS).\n|`pan`          | The tax identifier is a Permanent Account Number (PAN).\n|`voec`         | The tax identifier is a Norwegian VAT On E-Commerce(VOEC).\n',
  })

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const TaxableEntityTypeSchema = z
  .enum(['shipper', 'recipient'])
  .meta({
    description:
      'The taxable entity type for this tax item. Valid values include the following\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`shipper`   | The shipper is responsible for this tax.\n|`recipient` | The recipient of the shipment is responsible for this tax.\n',
  })

export type TaxableEntityType = z.infer<typeof TaxableEntityTypeSchema>

export const TaxIdentifierSchema = z
  .strictObject({
    identifier_type: IdentifierTypeSchema,
    issuing_authority: z
      .string()
      .meta({
        description:
          'The authority that issued this tax. This must be a valid 2 character ISO 3166 Alpha 2 country code.',
      }),
    taxable_entity_type: TaxableEntityTypeSchema,
    value: z.string().meta({ description: 'The value of the identifier' }),
  })
  .meta({ description: 'A tax identifier object' })

export type TaxIdentifier = z.infer<typeof TaxIdentifierSchema>

export const PartialShipmentSchema = z
  .strictObject({
    advanced_options: AdvancedShipmentOptionsSchema.meta({
      description: 'Advanced shipment options.  These are entirely optional.',
    }).exactOptional(),
    carrier_id: SeIdSchema.meta({
      description: 'The carrier account that is billed for the shipping charges',
    }).exactOptional(),
    confirmation: DeliveryConfirmationSchema.default('none')
      .meta({
        description: 'The type of delivery confirmation that is required for this shipment.',
      })
      .exactOptional(),
    created_at: DateTimeSchema.meta({
      description: 'The date and time that the shipment was created in ShipEngine.',
      readOnly: true,
    }).exactOptional(),
    customs: InternationalShipmentOptionsSchema.nullable()
      .default(null)
      .meta({
        description:
          'Customs information.  This is usually only needed for international shipments.\n',
      })
      .exactOptional(),
    external_order_id: z
      .string()
      .nullable()
      .meta({ description: 'ID that the Order Source assigned' })
      .exactOptional(),
    external_shipment_id: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description:
          'A unique user-defined key to identify a shipment.  This can be used to retrieve the shipment.\n\n> **Warning:** The `external_shipment_id` is limited to 50 characters. Any additional characters will be truncated.\n',
      })
      .exactOptional(),
    insurance_provider: InsuranceProviderSchema.default('none')
      .meta({
        description: 'The insurance provider to use for any insured packages in the shipment.\n',
      })
      .exactOptional(),
    items: z
      .array(ShipmentItemSchema)
      .default([])
      .meta({
        description:
          'Describe the packages included in this shipment as related to potential metadata that was imported from\nexternal order sources\n',
      })
      .exactOptional(),
    modified_at: DateTimeSchema.meta({
      description: 'The date and time that the shipment was created or last modified.',
      readOnly: true,
    }).exactOptional(),
    order_source_code: OrderSourceNameSchema.exactOptional(),
    origin_type: OriginTypeSchema.nullable()
      .meta({
        description: 'Indicates if the package will be picked up or dropped off by the carrier',
      })
      .exactOptional(),
    packages: z
      .array(PackageSchema)
      .min(1)
      .meta({
        description:
          "The packages in the shipment.\n\n> **Note:** Some carriers only allow one package per shipment.  If you attempt to create a multi-package shipment for a carrier that doesn't allow it, an error will be returned.\n",
      })
      .exactOptional(),
    return_to: ShippingAddressSchema.meta({
      description: 'The return address for this shipment.  Defaults to the `ship_from` address.\n',
    }).exactOptional(),
    service_code: ServiceCodeSchema.meta({
      description:
        'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
    }).exactOptional(),
    ship_date: DateSchema.meta({
      description:
        'The date that the shipment was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
    }).exactOptional(),
    ship_from: ShippingAddressSchema.meta({
      description:
        "The shipment's origin address. If you frequently ship from the same location, consider [creating a warehouse](https://www.shipengine.com/docs/reference/create-warehouse/).  Then you can simply specify the `warehouse_id` rather than the complete address each time.\n",
    }).exactOptional(),
    ship_to: ShippingAddressSchema.meta({
      description: "The recipient's mailing address",
    }).exactOptional(),
    shipment_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }).exactOptional(),
    shipment_number: z
      .string()
      .max(50)
      .nullable()
      .meta({
        description:
          'A non-unique user-defined number used to identify a shipment.  If undefined, this will match the external_shipment_id of the shipment.\n\n> **Warning:** The `shipment_number` is limited to 50 characters. Any additional characters will be truncated.\n',
      })
      .exactOptional(),
    shipment_status: ShipmentStatusSchema.default('pending')
      .meta({ description: 'The current status of the shipment', readOnly: true })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(0)
      .default([])
      .meta({
        description:
          'Arbitrary tags associated with this shipment.  Tags can be used to categorize shipments, and shipments can be queried by their tags.\n',
        readOnly: true,
      })
      .exactOptional(),
    tax_identifiers: z.array(TaxIdentifierSchema).nullable().exactOptional(),
    total_weight: WeightSchema.meta({
      description: 'The combined weight of all packages in the shipment',
      readOnly: true,
    }).exactOptional(),
    warehouse_id: SeIdSchema.nullable()
      .default(null)
      .meta({
        description:
          'The [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/) that the shipment is being shipped from.  Either `warehouse_id` or `ship_from` must be specified.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n',
  })

export type PartialShipment = z.infer<typeof PartialShipmentSchema>

export const AddressValidatingShipmentSchema = z
  .intersection(ValidateShipmentFieldsSchema, PartialShipmentSchema)
  .meta({ description: 'An address validating shipment' })

export type AddressValidatingShipment = z.infer<typeof AddressValidatingShipmentSchema>

export const AddressValidationCodeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The error codes that can be returned by the address validation API' })

export type AddressValidationCode = z.infer<typeof AddressValidationCodeSchema>

export const AddressValidationDetailCodeSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The detailed error codes that can be returned by the address validation API',
  })

export type AddressValidationDetailCode = z.infer<typeof AddressValidationDetailCodeSchema>

export const AddressValidationMessageTypeSchema = z
  .enum(['error', 'warning', 'info'])
  .meta({
    description:
      'The different types of messages that can be returned by the address validation API',
  })

export type AddressValidationMessageType = z.infer<typeof AddressValidationMessageTypeSchema>

export const ResponseMessageSchema = z
  .strictObject({
    code: AddressValidationCodeSchema.meta({ readOnly: true }),
    detail_code: AddressValidationDetailCodeSchema.nullable(),
    message: z
      .string()
      .min(1)
      .meta({
        description: 'Message explaining the address validation error',
        examples: ['Invalid Postal Code'],
        readOnly: true,
      }),
    type: AddressValidationMessageTypeSchema.meta({ readOnly: true }),
  })
  .meta({
    description:
      'A response message that displays when additional info is needed for an address validation request.',
  })

export type ResponseMessage = z.infer<typeof ResponseMessageSchema>

export const AddressValidationStatusSchema = z
  .enum(['unverified', 'verified', 'warning', 'error'])
  .meta({ description: 'The possible address validation status values' })

export type AddressValidationStatus = z.infer<typeof AddressValidationStatusSchema>

export const AddressValidationResultSchema = z
  .strictObject({
    matched_address: AddressSchema.nullable().meta({
      description: 'The matched address found by the Shipengine API',
      readOnly: true,
    }),
    messages: z
      .array(ResponseMessageSchema)
      .default([])
      .meta({
        description:
          'The list of messages that were generated during the address validation request.',
        readOnly: true,
      }),
    original_address: AddressSchema.meta({
      description: 'The original address that was sent for validation',
    }),
    status: AddressValidationStatusSchema,
  })
  .meta({ description: 'An address validation result' })

export type AddressValidationResult = z.infer<typeof AddressValidationResultSchema>

export const AlternativeIdentifierSchema = z
  .strictObject({
    type: z
      .string()
      .min(1)
      .meta({
        description: 'The type of alternative_identifier that corresponds to the value.\n',
        examples: ['last_mile_tracking_number'],
      })
      .exactOptional(),
    value: z
      .string()
      .min(1)
      .meta({
        description: 'The value of the alternative_identifier.\n',
        examples: ['12345678912345678912'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional information some carriers may provide by which to identify a given label in their system. \n',
  })

export type AlternativeIdentifier = z.infer<typeof AlternativeIdentifierSchema>

export const AncillaryServiceEndorsementSchema = z
  .enum([
    'none',
    'return_service_requested',
    'forwarding_service_requested',
    'address_service_requested',
    'change_service_requested',
    'leave_if_no_response',
  ])
  .meta({
    description:
      "[Ancillary service endorsements](https://pe.usps.com/text/qsg300/Q507.htm) are used by mailers to request an addressee's new address and to provide the carrier with instructions on how to handle packages that are undeliverable as addressed.\n\n| Ancillary Service Endorsement  | Description\n|--------------------------------|-----------------------------------------------------\n| `none`                         | No ancillary service is requested. Depending on the carrier servive, the package may be forwarded, returned, or discarded.\n| `return_service_requested`     | The package is returned to the sender. If possible, notification of the new address is is included with the returned package.\n| `forwarding_service_requested` | Forward the package to the new address, if possible; otherwise, return it to the sender.\n| `address_service_requested`    | Forward the package to the new address, if possible; otherwise, return it to the sender. This is similar to `forwarding_service_requested`, but different restrictions and charges may apply.\n| `change_service_requested`     | The package is discarded. If possible, notification of the new address is sent to the sender.\n| `leave_if_no_response`         |\n",
  })

export type AncillaryServiceEndorsement = z.infer<typeof AncillaryServiceEndorsementSchema>

export const LabelFormatSchema = z
  .enum(['pdf', 'png', 'zpl'])
  .meta({
    description:
      'The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n',
  })

export type LabelFormat = z.infer<typeof LabelFormatSchema>

export const LabelLayoutSchema = z
  .enum(['4x6', 'letter'])
  .meta({
    description:
      'The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
  })

export type LabelLayout = z.infer<typeof LabelLayoutSchema>

export const BatchStatusSchema = z
  .enum([
    'open',
    'queued',
    'processing',
    'completed',
    'completed_with_errors',
    'archived',
    'notifying',
    'invalid',
  ])
  .meta({ description: 'The possible batch status values' })

export type BatchStatus = z.infer<typeof BatchStatusSchema>

export const BatchSchema = z
  .strictObject({
    batch_errors_url: OptionalLinkSchema.meta({
      description: 'Link to batch errors endpoint',
      readOnly: true,
    }),
    batch_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the batch',
      readOnly: true,
    }),
    batch_labels_url: OptionalLinkSchema.meta({ description: 'Link to batch labels query' }),
    batch_notes: z
      .string()
      .nullable()
      .default('')
      .meta({
        description: 'Custom notes you can add for each created batch',
        examples: ['Batch for morning shipment'],
        readOnly: true,
      }),
    batch_number: z.string().min(0).meta({ description: 'The batch number.', readOnly: true }),
    batch_shipments_url: OptionalLinkSchema.meta({ description: 'The batch shipments endpoint' }),
    completed: z
      .int32()
      .min(0)
      .meta({
        description: 'The number of labels generated in the batch',
        examples: [1],
        readOnly: true,
      }),
    count: z
      .int32()
      .min(0)
      .meta({
        description: 'The total of errors, warnings, and completed properties',
        examples: [2],
        readOnly: true,
      }),
    created_at: DateTimeSchema.meta({
      description: 'The date and time the batch was created in ShipEngine',
      readOnly: true,
    }),
    errors: z
      .int32()
      .min(0)
      .meta({
        description: 'The number of errors that occurred while generating the batch',
        examples: [2],
        readOnly: true,
      }),
    external_batch_id: z
      .string()
      .min(0)
      .nullable()
      .meta({
        description: 'A string that uniquely identifies the external batch',
        readOnly: true,
      }),
    form_download: OptionalLinkSchema.meta({
      description: 'The form download for any customs that are needed',
      readOnly: true,
    }),
    forms: z
      .int32()
      .min(0)
      .meta({
        description: 'The number of forms for customs that are available for download',
        examples: [3],
        readOnly: true,
      }),
    label_download: LabelDownloadSchema.meta({
      description: 'The label download for the batch',
      readOnly: true,
    }),
    label_format: LabelFormatSchema.default('pdf').meta({ readOnly: true }),
    label_layout: LabelLayoutSchema.default('4x6').meta({
      description: 'label layout',
      readOnly: true,
    }),
    processed_at: DateTimeSchema.nullable().meta({
      description: 'The date and time the batch was processed in ShipEngine',
      readOnly: true,
    }),
    status: BatchStatusSchema.meta({ readOnly: true }),
    warnings: z
      .int32()
      .min(0)
      .meta({
        description: 'The number of warnings that occurred while generating the batch',
        examples: [1],
        readOnly: true,
      }),
  })
  .meta({
    description:
      'Batches are an advanced feature of ShipEngine designed for users who need to generate hundreds or\nthousands of labels at a time.\n',
  })

export type Batch = z.infer<typeof BatchSchema>

export const BatchResponseErrorSchema = z
  .strictObject({
    error: z
      .string()
      .min(1)
      .meta({
        description: 'Error message associated with the shipment.',
        examples: ['Recipient address has not been verified.'],
        readOnly: true,
      })
      .exactOptional(),
    external_shipment_id: z
      .string()
      .meta({ description: 'An external shipment id associated with the shipment', readOnly: true })
      .exactOptional(),
    shipment_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A batch response error' })

export type BatchResponseError = z.infer<typeof BatchResponseErrorSchema>

export const BatchesSortBySchema = z
  .enum(['ship_date', 'processed_at', 'created_at'])
  .meta({ description: 'The possible batches sort by values' })

export type BatchesSortBy = z.infer<typeof BatchesSortBySchema>

export const ErrorCodeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The error code specified for the failed API Call' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorSourceSchema = z
  .enum(['carrier', 'order_source', 'shipengine'])
  .meta({
    description:
      'The source of the error, as indicated by the name this informs us if the API call failed because of the\ncarrier, the order source, or the ShipEngine API itself.\n',
  })

export type ErrorSource = z.infer<typeof ErrorSourceSchema>

export const ErrorTypeSchema = z
  .enum(['account_status', 'business_rules', 'validation', 'security', 'system', 'integrations'])
  .meta({ description: 'The type of error\n' })

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const ErrorSchema = z
  .strictObject({
    error_code: ErrorCodeSchema,
    error_source: ErrorSourceSchema,
    error_type: ErrorTypeSchema,
    message: z
      .string()
      .min(1)
      .meta({
        description: 'An error message associated with the failed API call',
        examples: ['Body of request cannot be null.'],
        readOnly: true,
      }),
  })
  .meta({
    description: 'The error structure that gets returned with almost all failed API calls\n',
  })

export type Error = z.infer<typeof ErrorSchema>

export const RateResponseStatusSchema = z
  .enum(['working', 'completed', 'partial', 'error'])
  .meta({ description: 'The possible rate response status values' })

export type RateResponseStatus = z.infer<typeof RateResponseStatusSchema>

export const BulkRateSchema = z
  .strictObject({
    created_at: DateTimeSchema.meta({ readOnly: true }),
    errors: z
      .array(
        ErrorSchema.meta({
          description: 'An error that occurred while retrieving the bulk rate',
          readOnly: true,
        }),
      )
      .meta({
        description: 'An array of errors that were returned while retrieving the bulk rate',
        readOnly: true,
      }),
    rate_request_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the rate request',
      readOnly: true,
    }),
    shipment_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }),
    status: RateResponseStatusSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'A bulk rate' })

export type BulkRate = z.infer<typeof BulkRateSchema>

export const RateRequestBodySchema = z
  .strictObject({
    calculate_tax_amount: z
      .boolean()
      .meta({ description: 'Calculate the duties and tariffs for cross border shipments.' })
      .exactOptional(),
    carrier_ids: z
      .array(SeIdSchema.meta({ description: 'carrier ids' }))
      .min(1)
      .meta({ description: 'Array of carrier ids to get rates for' }),
    is_return: z
      .boolean()
      .meta({ description: "Indicate if it's a return shipment" })
      .exactOptional(),
    package_types: z.array(z.string().min(1)).exactOptional(),
    preferred_currency: CurrencySchema.exactOptional(),
    service_codes: z
      .array(z.string().min(1).meta({ description: 'Item Service Codes' }))
      .exactOptional(),
  })
  .meta({ description: 'A rate request body' })

export type RateRequestBody = z.infer<typeof RateRequestBodySchema>

export const RateRequestOptionsSchema = z.object({
  rate_options: RateRequestBodySchema.meta({ description: 'The rate options' }).exactOptional(),
})

export type RateRequestOptions = z.infer<typeof RateRequestOptionsSchema>

export const ShipmentIdRequestSchema = z.object({
  shipment_id: SeIdSchema.meta({
    description: 'A string that uniquely identifies the shipment',
  }).exactOptional(),
})

export type ShipmentIdRequest = z.infer<typeof ShipmentIdRequestSchema>

export const ShipmentRequestSchema = z.object({
  shipment: AddressValidatingShipmentSchema.meta({
    description: 'The shipment object',
  }).exactOptional(),
})

export type ShipmentRequest = z.infer<typeof ShipmentRequestSchema>

export const CalculateRatesRequestBodySchema = z
  .xor([ShipmentIdRequestSchema, ShipmentRequestSchema])
  .meta({ description: 'A rate shipment request body' })

export type CalculateRatesRequestBody = z.infer<typeof CalculateRatesRequestBodySchema>

export const RateTypeSchema = z
  .enum(['check', 'shipment'])
  .meta({ description: 'The possible rate type values' })

export type RateType = z.infer<typeof RateTypeSchema>

export const ValidationStatusSchema = z
  .enum(['valid', 'invalid', 'has_warnings', 'unknown'])
  .meta({ description: 'The possible validation status values' })

export type ValidationStatus = z.infer<typeof ValidationStatusSchema>

export const RateSchema = z
  .strictObject({
    carrier_code: z.string().min(1).meta({ description: 'carrier code', readOnly: true }),
    carrier_delivery_days: z
      .string()
      .min(1)
      .meta({ description: 'The carrier delivery days', readOnly: true })
      .exactOptional(),
    carrier_friendly_name: z
      .string()
      .min(1)
      .meta({ description: 'carrier friendly name', readOnly: true }),
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }),
    carrier_nickname: z.string().min(1).meta({ description: 'carrier nickname', readOnly: true }),
    confirmation_amount: MonetaryValueSchema.meta({
      description: 'The confirmation amount',
      readOnly: true,
    }),
    delivery_days: z
      .int32()
      .min(1)
      .meta({
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        examples: [5],
        readOnly: true,
      })
      .exactOptional(),
    error_messages: z
      .array(z.string().min(0).meta({ description: 'error message', readOnly: true }))
      .min(0)
      .meta({ description: 'The error messages', readOnly: true }),
    estimated_delivery_date: DateSchema.meta({ readOnly: true }).exactOptional(),
    guaranteed_service: z
      .boolean()
      .meta({ description: 'Indicates if the rate is guaranteed.', readOnly: true }),
    insurance_amount: MonetaryValueSchema.meta({
      description: 'The insurance amount',
      readOnly: true,
    }),
    negotiated_rate: z
      .boolean()
      .meta({ description: 'Indicates if the rates been negotiated', readOnly: true }),
    other_amount: MonetaryValueSchema.meta({
      description: 'Any other charges associated with this rate',
      readOnly: true,
    }),
    package_type: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description: 'package type that this rate was estimated for',
        examples: ['package'],
        readOnly: true,
      }),
    rate_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the rate',
      readOnly: true,
    }),
    rate_type: RateTypeSchema.meta({ readOnly: true }),
    service_code: z
      .string()
      .min(1)
      .meta({ description: 'service code for the rate', readOnly: true }),
    service_type: z.string().min(1).meta({ description: 'service type', readOnly: true }),
    ship_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'ship date', readOnly: true })
      .exactOptional(),
    shipping_amount: MonetaryValueSchema.meta({
      description: 'The shipping amount',
      readOnly: true,
    }),
    tax_amount: MonetaryValueSchema.meta({
      description: 'Tariff and additional taxes associated with an international shipment.',
      readOnly: true,
    }).exactOptional(),
    trackable: z.boolean().meta({ description: 'Indicates if rate is trackable', readOnly: true }),
    validation_status: ValidationStatusSchema.meta({ readOnly: true }),
    warning_messages: z
      .array(z.string().min(0).meta({ description: 'warning message', readOnly: true }))
      .min(0)
      .meta({ description: 'The warning messages', readOnly: true }),
    zone: z
      .int32()
      .min(0)
      .nullable()
      .meta({
        description:
          'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
        examples: [6],
        readOnly: true,
      }),
  })
  .meta({ description: 'A rate' })

export type Rate = z.infer<typeof RateSchema>

export const RatesInformationSchema = z
  .strictObject({
    created_at: SeIdSchema.meta({ description: 'When the rate was created' }).exactOptional(),
    errors: z.array(ErrorSchema).exactOptional(),
    invalid_rates: z
      .array(RateSchema.meta({ description: 'Invalid Shipment Rate', readOnly: true }))
      .default([])
      .meta({ description: 'An array of invalid shipment rates', readOnly: true })
      .exactOptional(),
    rate_request_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the rate request',
      readOnly: true,
    }).exactOptional(),
    rates: z
      .array(RateSchema.meta({ description: 'Shipment Rates', readOnly: true }))
      .meta({ description: 'An array of shipment rates', readOnly: true })
      .exactOptional(),
    shipment_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }).exactOptional(),
    status: RateResponseStatusSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A rates information resource' })

export type RatesInformation = z.infer<typeof RatesInformationSchema>

export const RateResponseSchema = z.strictObject({
  rate_response: RatesInformationSchema.meta({ description: 'The rates response' }).exactOptional(),
})

export type RateResponse = z.infer<typeof RateResponseSchema>

export const CalculateRatesResponseBodySchema = z
  .intersection(PartialShipmentSchema, RateResponseSchema)
  .meta({ description: 'A rate shipment response body' })

export type CalculateRatesResponseBody = z.infer<typeof CalculateRatesResponseBodySchema>

export const CarrierAdvancedOptionSchema = z
  .strictObject({
    default_value: z
      .string()
      .min(1)
      .meta({ description: 'Default value of option', examples: [false], readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .min(0)
      .meta({ description: 'Description of option', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({
        description: 'Name of advanced option',
        examples: ['contains_alcohol'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced options that are specific to the carrier' })

export type CarrierAdvancedOption = z.infer<typeof CarrierAdvancedOptionSchema>

export const PackageTypeSchema = z
  .strictObject({
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Provides a helpful description for the custom package.',
        examples: ['Packaging for laptops'],
      })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({
      description: 'The custom dimensions for the package.',
    }).exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({ examples: ['laptop_box'] }),
    package_code: PackageCodeSchema,
    package_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the package.',
    }).exactOptional(),
  })
  .meta({ description: 'A package type that a carrier supports for shipment.' })

export type PackageType = z.infer<typeof PackageTypeSchema>

export const ServiceSchema = z
  .strictObject({
    carrier_code: SeIdSchema.exactOptional(),
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }).exactOptional(),
    domestic: z
      .boolean()
      .meta({ description: 'Supports domestic shipping', readOnly: true })
      .exactOptional(),
    international: z
      .boolean()
      .meta({ description: 'Supports international shipping.', readOnly: true })
      .exactOptional(),
    is_multi_package_supported: z
      .boolean()
      .meta({ description: 'Carrier supports multiple packages per shipment', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({
        description: 'User friendly service name',
        examples: ['USPS First Class Mail'],
        readOnly: true,
      })
      .exactOptional(),
    service_code: z
      .string()
      .min(1)
      .meta({ description: 'service code', examples: ['usps_media_mail'], readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A service offered by the carrier' })

export type Service = z.infer<typeof ServiceSchema>

export const CarrierSchema = z
  .strictObject({
    account_number: z
      .string()
      .min(1)
      .meta({
        description: 'The account number that the carrier is connected to.',
        examples: ['account_570827'],
        readOnly: true,
      })
      .exactOptional(),
    balance: z
      .number()
      .min(0)
      .meta({ description: 'Current available balance', examples: [3799.52], readOnly: true })
      .exactOptional(),
    carrier_code: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier.',
    }).exactOptional(),
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier.',
      readOnly: true,
    }).exactOptional(),
    friendly_name: z
      .string()
      .min(1)
      .meta({ description: 'Screen readable name', examples: ['Stamps.com'], readOnly: true })
      .exactOptional(),
    has_multi_package_supporting_services: z
      .boolean()
      .meta({ description: 'Carrier supports multiple packages per shipment', readOnly: true })
      .exactOptional(),
    nickname: z
      .string()
      .min(1)
      .meta({
        description: 'Nickname given to the account when initially setting up the carrier.',
        examples: ['ShipEngine Account - Stamps.com'],
        readOnly: true,
      })
      .exactOptional(),
    options: z
      .array(CarrierAdvancedOptionSchema.meta({ readOnly: true }))
      .meta({ description: 'A list of options that are available to that carrier', readOnly: true })
      .exactOptional(),
    packages: z
      .array(PackageTypeSchema.meta({ readOnly: true }))
      .meta({
        description: 'A list of package types that are supported by the carrier',
        readOnly: true,
      })
      .exactOptional(),
    primary: z
      .boolean()
      .meta({
        description:
          'Is this the primary carrier that is used by default when no carrier is specified in label/shipment creation',
        readOnly: true,
      })
      .exactOptional(),
    requires_funded_amount: z
      .boolean()
      .meta({
        description: 'Indicates whether the carrier requires funding to use its services',
        readOnly: true,
      })
      .exactOptional(),
    services: z
      .array(ServiceSchema.meta({ readOnly: true }))
      .meta({ description: 'A list of services that are offered by the carrier', readOnly: true })
      .exactOptional(),
    supports_label_messages: z
      .boolean()
      .meta({
        description: 'The carrier supports adding custom label messages to an order.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A carrier object that represents a provider such as UPS, USPS, DHL, etc\nthat has been tied to the current account.\n',
  })

export type Carrier = z.infer<typeof CarrierSchema>

export const CarrierCodeSchema = z
  .string()
  .regex(/^[a-z0-9]+(_[a-z0-9]+)*$/)
  .meta({
    description:
      'A [shipping carrier](https://www.shipengine.com/docs/carriers/setup/), such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
    examples: ['dhl_express'],
  })

export type CarrierCode = z.infer<typeof CarrierCodeSchema>

export const CarrierNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'The shipping carriers that are supported by ShipEngine' })

export type CarrierName = z.infer<typeof CarrierNameSchema>

export const CarrierNameWithSettingsSchema = z
  .enum(['dhl_express', 'fedex', 'newgistics', 'ups'])
  .meta({ description: 'The shipping carriers for which ShipEngine supports carrier settings' })

export type CarrierNameWithSettings = z.infer<typeof CarrierNameWithSettingsSchema>

export const RateRequestRateOptionsSchema = z.object({
  rate_options: RateRequestBodySchema.meta({ description: 'The rate options' }).exactOptional(),
})

export type RateRequestRateOptions = z.infer<typeof RateRequestRateOptionsSchema>

export const RateRequestByShipmentIdsSchema = z.object({
  shipment_ids: z
    .array(SeIdSchema.meta({ description: 'shipment ids' }))
    .meta({ description: 'The array of shipment IDs' }),
})

export type RateRequestByShipmentIds = z.infer<typeof RateRequestByShipmentIdsSchema>

export const RateRequestByShipmentsSchema = z.object({
  shipments: z
    .array(
      AddressValidatingShipmentSchema.meta({
        description: 'The shipment to get a bulk rate estimate for',
      }),
    )
    .min(1)
    .meta({ description: 'The array of shipments to get bulk rate estimates for' }),
})

export type RateRequestByShipments = z.infer<typeof RateRequestByShipmentsSchema>

export const CompareBulkRatesRequestBodySchema = z
  .xor([RateRequestByShipmentIdsSchema, RateRequestByShipmentsSchema])
  .meta({ description: 'A rate shipments request body' })

export type CompareBulkRatesRequestBody = z.infer<typeof CompareBulkRatesRequestBodySchema>

export const CompareBulkRatesResponseBodySchema = z
  .array(BulkRateSchema)
  .meta({ description: 'A bulk rate response body' })

export type CompareBulkRatesResponseBody = z.infer<typeof CompareBulkRatesResponseBodySchema>

export const ConnectAccessWorldwideRequestBodySchema = z
  .strictObject({
    nickname: z
      .string()
      .min(1)
      .meta({
        description: 'The nickname associated with the carrier connection',
        examples: ['Stamps.com'],
      }),
    password: z.string().min(1).meta({ description: 'Access Worldwide Password' }),
    username: z.string().min(1).meta({ description: 'Access Worldwide Username' }),
  })
  .meta({ description: 'An Access Worldwide account information request body' })

export type ConnectAccessWorldwideRequestBody = z.infer<
  typeof ConnectAccessWorldwideRequestBodySchema
>

export const EmailSchema = z
  .email()
  .min(1)
  .meta({ description: 'An email address.', examples: ['john.doe@example.com'] })

export type Email = z.infer<typeof EmailSchema>

export const ConnectAmazonBuyShippingRequestBodySchema = z
  .strictObject({
    email: EmailSchema,
    merchant_seller_id: z.string().min(1),
    mws_auth_token: z.string().min(1),
    nickname: z
      .string()
      .min(1)
      .meta({
        description: 'Nickname to be associated with the account connection',
        examples: ['Test Amazon Buy Shipping'],
      }),
  })
  .meta({ description: 'An Amazon account information request body' })

export type ConnectAmazonBuyShippingRequestBody = z.infer<
  typeof ConnectAmazonBuyShippingRequestBodySchema
>

export const ConnectAmazonShippingUkSchema = z
  .strictObject({
    auth_code: z.string().min(1).meta({ description: 'Amazon UK Shipping auth code.' }),
    nickname: z
      .string()
      .min(1)
      .meta({
        description: 'The nickname associated with the carrier connection',
        examples: ['Stamps.com'],
      }),
  })
  .meta({ description: 'An Amazon Shipping UK account information request body' })

export type ConnectAmazonShippingUk = z.infer<typeof ConnectAmazonShippingUkSchema>

export const ConnectApcRequestBodySchema = z
  .strictObject({
    nickname: z
      .string()
      .min(1)
      .meta({ description: 'The nickname for the APC account', examples: ['APC carrier account'] }),
    password: z
      .string()
      .min(1)
      .meta({ description: 'The password for the APC account', examples: [12345] }),
    username: z
      .string()
      .min(1)
      .meta({ description: 'The username for the APC account', examples: ['john_doe'] }),
  })
  .meta({ description: 'An APC account information request body' })

export type ConnectApcRequestBody = z.infer<typeof ConnectApcRequestBodySchema>

export const ConnectAsendiaRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Asendia account number' }),
    ftp_password: z.string().min(1).meta({ description: 'FTP password' }),
    ftp_username: z.string().min(1).meta({ description: 'FTP username' }),
    nickname: z
      .string()
      .min(1)
      .meta({ description: 'The nickname of the Asendia account', examples: ['Asendia account'] }),
  })
  .meta({ description: 'An Asendia account information request body' })

export type ConnectAsendiaRequestBody = z.infer<typeof ConnectAsendiaRequestBodySchema>

export const ConnectAustraliaPostRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    api_key: z.string().min(1).meta({ description: 'API key' }),
    api_secret: z.string().min(1).meta({ description: 'API secret' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'An Australia Post account information request body' })

export type ConnectAustraliaPostRequestBody = z.infer<typeof ConnectAustraliaPostRequestBodySchema>

export const ConnectCanadaPostRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Canada Post Account Number' }),
    api_key: z.string().min(1).meta({ description: 'Canada Post Account API Key' }),
    api_secret: z.string().min(1).meta({ description: 'Canada Post Account API Secret' }),
    contract_id: z.string().min(1).meta({ description: 'Canada Post Account Contract ID' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A Canada Post account information request body' })

export type ConnectCanadaPostRequestBody = z.infer<typeof ConnectCanadaPostRequestBodySchema>

export const ConnectDhlEcommerceRequestBodySchema = z
  .strictObject({
    account_number: z
      .string()
      .min(1)
      .meta({ description: 'Account number', deprecated: true })
      .exactOptional(),
    ancillary_endorsement: AncillaryServiceEndorsementSchema.exactOptional(),
    api_key: z
      .string()
      .min(1)
      .meta({
        description:
          'The DHL E-Commerce API key. This field is optional, but if not set you will not be able to get rates for this account.\n',
      })
      .exactOptional(),
    api_secret: z
      .string()
      .min(1)
      .meta({
        description:
          'The DHL E-Commerce API secret. This field is optional, but if not set you will not be able to get rates for this account.\n',
      })
      .exactOptional(),
    client_id: z.string().min(1).meta({ description: 'The client id' }),
    distribution_center: z.string().min(1).meta({ description: 'The distribution center' }),
    ftp_password: z
      .string()
      .min(1)
      .meta({ description: 'FTP password', deprecated: true })
      .exactOptional(),
    ftp_username: z
      .string()
      .min(1)
      .meta({ description: 'FTP username', deprecated: true })
      .exactOptional(),
    nickname: z
      .string()
      .min(1)
      .meta({ description: 'A nickname to help you identify this account' }),
    password: z.string().min(1).meta({ description: 'The account password' }),
    pickup_number: z.string().min(1).meta({ description: 'The pickup number' }),
    registration_id: z.string().exactOptional(),
    software_name: z.string().exactOptional(),
    sold_to: z.string().meta({ description: 'Sold To field' }).exactOptional(),
    username: z.string().min(1).meta({ description: 'The account username' }),
  })
  .meta({ description: 'A DHL Ecommerce account information request body' })

export type ConnectDhlEcommerceRequestBody = z.infer<typeof ConnectDhlEcommerceRequestBodySchema>

export const ConnectDhlExpressRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    country_code: CountryCodeSchema.exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z
      .string()
      .min(1)
      .meta({ description: 'Required if site id is provided' })
      .exactOptional(),
    site_id: z
      .string()
      .min(1)
      .meta({ description: 'Required if password is provided' })
      .exactOptional(),
  })
  .meta({ description: 'A DHL express account information request body' })

export type ConnectDhlExpressRequestBody = z.infer<typeof ConnectDhlExpressRequestBodySchema>

export const ConnectDhlExpressAuRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A DHL Express AU account information request body' })

export type ConnectDhlExpressAuRequestBody = z.infer<typeof ConnectDhlExpressAuRequestBodySchema>

export const ConnectDhlExpressCaRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A DHL Express CA account information request body' })

export type ConnectDhlExpressCaRequestBody = z.infer<typeof ConnectDhlExpressCaRequestBodySchema>

export const ConnectDhlExpressUkRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
    site_id: SeIdSchema.meta({ description: 'A string that uniquely identifies the site' }),
  })
  .meta({ description: 'A DHL Express UK account information request body' })

export type ConnectDhlExpressUkRequestBody = z.infer<typeof ConnectDhlExpressUkRequestBodySchema>

export const ConnectDpdRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
  })
  .meta({ description: 'A DPD account information request body' })

export type ConnectDpdRequestBody = z.infer<typeof ConnectDpdRequestBodySchema>

export const ConnectEndiciaRequestBodySchema = z
  .strictObject({
    account: z.string().min(1).meta({ description: 'Account' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    passphrase: z.string().min(1).meta({ description: 'Passphrase' }),
  })
  .meta({ description: 'An Endicia account information request body' })

export type ConnectEndiciaRequestBody = z.infer<typeof ConnectEndiciaRequestBodySchema>

export const ConnectFedexRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    address1: z.string().min(1).meta({ description: 'Address' }),
    address2: z.string().min(1).meta({ description: 'Address' }).exactOptional(),
    agree_to_eula: z
      .boolean()
      .meta({ description: 'Boolean signaling agreement to the Fedex End User License Agreement' }),
    city: z.string().min(1).meta({ description: 'The city' }),
    company: z.string().min(1).meta({ description: 'The company' }).exactOptional(),
    country_code: z.string().min(1).meta({ description: 'Country code' }),
    email: EmailSchema.meta({ description: 'The email address' }),
    first_name: z.string().min(1).meta({ description: 'First name' }),
    last_name: z.string().min(1).meta({ description: 'Last name' }),
    meter_number: z.string().min(1).meta({ description: 'Meter number' }).exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    phone: z.string().min(1).meta({ description: 'Phone number' }),
    postal_code: z.string().min(1).meta({ description: 'Postal Code' }),
    state: z.string().min(1).meta({ description: 'State' }),
  })
  .meta({ description: 'A Fedex account information request body' })

export type ConnectFedexRequestBody = z.infer<typeof ConnectFedexRequestBodySchema>

export const ConnectFedexUkRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    address1: z.string().min(1).meta({ description: 'Address' }),
    address2: z.string().min(1).meta({ description: 'Address' }).exactOptional(),
    agree_to_eula: z
      .boolean()
      .meta({ description: 'Boolean signaling agreement to the Fedex End User License Agreement' }),
    city: z.string().min(1).meta({ description: 'The city' }),
    company: z.string().min(1).meta({ description: 'The company' }).exactOptional(),
    country_code: z.string().min(1).meta({ description: 'Country code' }),
    email: EmailSchema.meta({ description: 'The email address' }),
    first_name: z.string().min(1).meta({ description: 'First name' }),
    last_name: z.string().min(1).meta({ description: 'Last name' }),
    meter_number: z.string().min(1).meta({ description: 'Meter number' }).exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    phone: z.string().min(1).meta({ description: 'Phone number' }),
    postal_code: z.string().min(1).meta({ description: 'Postal Code' }),
    state: z.string().min(1).meta({ description: 'State' }),
  })
  .meta({ description: 'A Fedex UK account information request body' })

export type ConnectFedexUkRequestBody = z.infer<typeof ConnectFedexUkRequestBodySchema>

export const ConnectFirstmileRequestBodySchema = z
  .strictObject({
    mailer_id: SeIdSchema.meta({ description: 'A string that uniquely identifies the mailer' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
    profile_name: z.string().min(1).meta({ description: 'Profile name' }).exactOptional(),
  })
  .meta({ description: 'A First Mile account information request body' })

export type ConnectFirstmileRequestBody = z.infer<typeof ConnectFirstmileRequestBodySchema>

export const ConnectImexRequestBodySchema = z
  .strictObject({
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
    username: z.string().min(1).meta({ description: 'Username' }),
  })
  .meta({ description: 'An Imex account information request body' })

export type ConnectImexRequestBody = z.infer<typeof ConnectImexRequestBodySchema>

export const ConnectNewgisticsRequestBodySchema = z
  .strictObject({
    induction_site: z.string().min(1).meta({ description: 'Induction site' }),
    mailer_id: z.int32().min(0).meta({ description: 'Mailer id' }).exactOptional(),
    merchant_id: z.int32().min(0).meta({ description: 'Merchant id' }).exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A Newgistics account information request body' })

export type ConnectNewgisticsRequestBody = z.infer<typeof ConnectNewgisticsRequestBodySchema>

export const ConnectOntracRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
  })
  .meta({ description: 'An Ontrac account information request body' })

export type ConnectOntracRequestBody = z.infer<typeof ConnectOntracRequestBodySchema>

export const ConnectPurolatorRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    activation_key: z.string().min(1).meta({ description: 'Activation key' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A Purolator account information request body' })

export type ConnectPurolatorRequestBody = z.infer<typeof ConnectPurolatorRequestBodySchema>

export const ConnectRoyalMailRequestBodySchema = z
  .strictObject({
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    city: z.string().min(1).meta({ description: 'City' }),
    company_name: z.string().min(1).meta({ description: 'Company name' }).exactOptional(),
    contact_name: z.string().min(1).meta({ description: 'Contact name' }),
    email: EmailSchema.meta({ description: 'The email address' }).exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    oba_email: EmailSchema.meta({ description: 'The oba email address' }).exactOptional(),
    phone: z.string().min(1).meta({ description: 'Phone' }).exactOptional(),
    postal_code: z.string().min(1).meta({ description: 'Postal code' }),
    street_line1: z.string().min(1).meta({ description: 'Street line1' }).exactOptional(),
    street_line2: z.string().min(1).meta({ description: 'Street line2' }).exactOptional(),
    street_line3: z.string().min(1).meta({ description: 'Street line3' }).exactOptional(),
  })
  .meta({ description: 'A Royal Mail account information request body' })

export type ConnectRoyalMailRequestBody = z.infer<typeof ConnectRoyalMailRequestBodySchema>

export const ConnectRrDonnelleyRequestBodySchema = z
  .strictObject({
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
    username: z.string().min(1).meta({ description: 'Username' }),
  })
  .meta({ description: 'A RR Donnelley account information request body' })

export type ConnectRrDonnelleyRequestBody = z.infer<typeof ConnectRrDonnelleyRequestBodySchema>

export const ConnectSekoRequestBodySchema = z
  .strictObject({
    access_key: z.string().min(1).meta({ description: 'Seko Account Access Key' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
  })
  .meta({ description: 'A SEKO account information request body' })

export type ConnectSekoRequestBody = z.infer<typeof ConnectSekoRequestBodySchema>

export const ConnectSendleRequestBodySchema = z
  .strictObject({
    api_key: z.string().min(1).meta({ description: 'API key' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    sendle_id: SeIdSchema.meta({ description: 'A string that uniquely identifies the sendle' }),
  })
  .meta({ description: 'A Sendle account information request body' })

export type ConnectSendleRequestBody = z.infer<typeof ConnectSendleRequestBodySchema>

export const ConnectStampsRequestBodySchema = z
  .strictObject({
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    password: z.string().min(1).meta({ description: 'Password' }),
    username: z.string().min(1).meta({ description: 'Username' }),
  })
  .meta({ description: 'A Stamps account information request body' })

export type ConnectStampsRequestBody = z.infer<typeof ConnectStampsRequestBodySchema>

export const UpsInvoiceSchema = z
  .strictObject({
    control_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the control',
    }).exactOptional(),
    invoice_amount: z.number().min(0).exactOptional(),
    invoice_currency_code: z.string().exactOptional(),
    invoice_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'invoice date' })
      .exactOptional(),
    invoice_number: z.string().min(1).meta({ description: 'invoice number' }).exactOptional(),
  })
  .meta({ description: 'UPS invoice' })

export type UpsInvoice = z.infer<typeof UpsInvoiceSchema>

export const ConnectUpsRequestBodySchema = z
  .strictObject({
    account_country_code: z.string().min(1).meta({ description: 'Account country code' }),
    account_number: z.string().min(1).meta({ description: 'Account number' }),
    account_postal_code: z.string().min(1).meta({ description: 'Account postal code' }),
    address1: z.string().min(1).meta({ description: 'Address Line 1' }),
    address2: z.string().min(1).meta({ description: 'Address Line 2' }).exactOptional(),
    agree_to_technology_agreement: z
      .boolean()
      .meta({
        description:
          'The Agreement to the [UPS Technology Agreement](https://www.ups.com/assets/resources/media/UTA_with_EUR.pdf)',
      }),
    city: z.string().min(1).meta({ description: 'City' }),
    company: z.string().min(1).meta({ description: 'Company' }),
    country_code: z.string().min(1).meta({ description: 'Country code' }),
    email: EmailSchema.meta({ description: 'The email address' }),
    first_name: z.string().min(1).meta({ description: 'First name' }),
    invoice: UpsInvoiceSchema.meta({ description: 'The UPS invoice' }).exactOptional(),
    invoice_amount: z.number().meta({ description: 'The invoice amount' }).exactOptional(),
    invoice_currency_code: z
      .string()
      .meta({ description: 'The invoice currency code' })
      .exactOptional(),
    last_name: z.string().min(1).meta({ description: 'Last name' }),
    nickname: z.string().min(1).meta({ description: 'Nickname' }),
    phone: z.string().min(1).meta({ description: 'Phone' }),
    postal_code: z.string().min(1).meta({ description: 'Postal code' }),
    state: z.string().min(1).meta({ description: 'State' }),
    title: z.string().min(1).meta({ description: 'Title' }).exactOptional(),
  })
  .meta({ description: 'A UPS account information request body' })

export type ConnectUpsRequestBody = z.infer<typeof ConnectUpsRequestBodySchema>

export const ConnectCarrierRequestBodySchema = z.xor([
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

export type ConnectCarrierRequestBody = z.infer<typeof ConnectCarrierRequestBodySchema>

export const ConnectCarrierResponseBodySchema = z
  .strictObject({
    carrier_id: SeIdSchema.meta({ description: 'A string that uniquely identifies the carrier' }),
  })
  .meta({ description: 'A connect account response body' })

export type ConnectCarrierResponseBody = z.infer<typeof ConnectCarrierResponseBodySchema>

export const ConnectInsurerRequestBodySchema = z
  .strictObject({ email: EmailSchema, policy_id: z.string().min(1) })
  .meta({ description: 'A create shipsurance connection request body' })

export type ConnectInsurerRequestBody = z.infer<typeof ConnectInsurerRequestBodySchema>

export const ConnectInsurerResponseBodySchema = z.object({})

export type ConnectInsurerResponseBody = z.infer<typeof ConnectInsurerResponseBodySchema>

export const ContactDetailsSchema = z.object({
  email: EmailSchema,
  name: z.string().min(1),
  phone: z.string().min(7).meta({ description: 'Phone number associated' }),
})

export type ContactDetails = z.infer<typeof ContactDetailsSchema>

export const CreateShipmentResponseBodyFieldsSchema = z.object({
  address_validation: AddressValidationResultSchema.meta({
    description: 'The address validation',
  }).exactOptional(),
  errors: z
    .array(
      z
        .string()
        .min(1)
        .meta({
          description: 'An error that occurred while creating a shipment.',
          examples: ["Parameter value '100000000.00' is out of range."],
        }),
    )
    .meta({
      description: 'An array of errors that occurred while creating shipment.',
      deprecated: true,
      readOnly: true,
    })
    .exactOptional(),
})

export type CreateShipmentResponseBodyFields = z.infer<
  typeof CreateShipmentResponseBodyFieldsSchema
>

export const CreateAndValidateShipmentSchema = z
  .intersection(PartialShipmentSchema, CreateShipmentResponseBodyFieldsSchema)
  .meta({ description: 'A create and validate shipment resource' })

export type CreateAndValidateShipment = z.infer<typeof CreateAndValidateShipmentSchema>

export const CreateBatchRequestBodySchema = z
  .strictObject({
    batch_notes: z
      .string()
      .min(1)
      .meta({
        description: 'Add custom messages for a particular batch',
        examples: ['This is my batch'],
      })
      .exactOptional(),
    external_batch_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the external batch',
    }).exactOptional(),
    rate_ids: z
      .array(SeIdSchema)
      .meta({ description: 'Array of rate IDs used in the batch' })
      .exactOptional(),
    shipment_ids: z
      .array(SeIdSchema)
      .meta({ description: 'Array of shipment IDs used in the batch' })
      .exactOptional(),
  })
  .meta({ description: 'A create batch request body' })

export type CreateBatchRequestBody = z.infer<typeof CreateBatchRequestBodySchema>

export const CreateBatchResponseBodySchema = BatchSchema.meta({
  description: 'A create batch response body',
})

export type CreateBatchResponseBody = z.infer<typeof CreateBatchResponseBodySchema>

export const DisplaySchemeSchema = z
  .enum(['label', 'qr_code', 'label_and_qr_code'])
  .meta({ description: 'The display format that the label should be shown in.' })

export type DisplayScheme = z.infer<typeof DisplaySchemeSchema>

export const LabelDownloadTypeSchema = z
  .enum(['url', 'inline'])
  .meta({
    description:
      'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
  })

export type LabelDownloadType = z.infer<typeof LabelDownloadTypeSchema>

export const PurchaseLabelWithoutShipmentSchema = z
  .strictObject({
    display_scheme: DisplaySchemeSchema.default('label')
      .meta({ description: 'The display format that the label should be shown in.' })
      .exactOptional(),
    label_download_type: LabelDownloadTypeSchema.exactOptional(),
    label_format: LabelFormatSchema.default('pdf').exactOptional(),
    label_layout: LabelLayoutSchema.default('4x6').exactOptional(),
    validate_address: ValidateAddressSchema.exactOptional(),
  })
  .meta({ description: 'A purchase label without shipment resource' })

export type PurchaseLabelWithoutShipment = z.infer<typeof PurchaseLabelWithoutShipmentSchema>

export const CreateLabelFromRateRequestBodySchema = PurchaseLabelWithoutShipmentSchema.meta({
  description: 'A purchase label without shipment request body',
})

export type CreateLabelFromRateRequestBody = z.infer<typeof CreateLabelFromRateRequestBodySchema>

export const LabelChargeEventSchema = z
  .enum(['carrier_default', 'on_creation', 'on_carrier_acceptance'])
  .meta({ description: "Determines when the user's account will be charged for the label." })

export type LabelChargeEvent = z.infer<typeof LabelChargeEventSchema>

export const LinkSchema = OptionalLinkSchema.meta({ description: 'A link to a related resource' })

export type Link = z.infer<typeof LinkSchema>

export const ImageIdSchema = z
  .string()
  .min(4)
  .meta({
    description: 'Used to identify an image resource.',
    examples: ['img_DtBXupDBxREpHnwEXhTfgK'],
  })

export type ImageId = z.infer<typeof ImageIdSchema>

export const ShipmentSchema = PartialShipmentSchema.meta({
  description:
    'The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n\n> **Note:** Either `ship_from` or `warehouse_id` must be set.\n',
})

export type Shipment = z.infer<typeof ShipmentSchema>

export const LabelStatusSchema = z
  .enum(['processing', 'completed', 'error', 'voided'])
  .meta({
    description:
      'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
  })

export type LabelStatus = z.infer<typeof LabelStatusSchema>

export const TrackingStatusSchema = z
  .enum(['unknown', 'in_transit', 'error', 'delivered'])
  .meta({ description: 'The different statuses that can apply to a shipment.' })

export type TrackingStatus = z.infer<typeof TrackingStatusSchema>

export const LabelSchema = z
  .strictObject({
    alternative_identifiers: z
      .array(AlternativeIdentifierSchema)
      .nullable()
      .meta({
        description:
          'Additional information some carriers may provide by which to identify a given label in their system. \n',
        readOnly: true,
      })
      .exactOptional(),
    batch_id: SeIdSchema.meta({
      description:
        'If this label was created as part of a [batch](https://www.shipengine.com/docs/labels/bulk/), then this is the unique ID of that batch.\n',
      readOnly: true,
    }).exactOptional(),
    carrier_code: CarrierCodeSchema.meta({
      description:
        'The [shipping carrier](https://www.shipengine.com/docs/carriers/setup/) who will ship the package, such as `fedex`, `dhl_express`, `stamps_com`, etc.\n',
      readOnly: true,
    }).exactOptional(),
    carrier_id: SeIdSchema.meta({
      description:
        'The unique ID of the [carrier account](https://www.shipengine.com/docs/carriers/setup/) that was used to create this label\n',
      readOnly: true,
    }).exactOptional(),
    charge_event: LabelChargeEventSchema.meta({
      description: 'The label charge event.\n',
    }).exactOptional(),
    created_at: DateTimeSchema.meta({
      description: 'The date and time that the label was created in ShipEngine.',
      readOnly: true,
    }).exactOptional(),
    display_scheme: DisplaySchemeSchema.default('label')
      .meta({ description: 'The display format that the label should be shown in.' })
      .exactOptional(),
    form_download: LinkSchema.nullable()
      .meta({
        description:
          'The link to download the customs form (a.k.a. commercial invoice) for this shipment, if any.  Forms are in PDF format. This field is null if the shipment does not require a customs form, or if the carrier does not support it.\n',
        readOnly: true,
      })
      .exactOptional(),
    insurance_claim: LinkSchema.nullable()
      .meta({
        description:
          'The link to submit an insurance claim for the shipment.  This field is null if the shipment is not insured or if the insurance provider does not support online claim submission.\n',
        readOnly: true,
      })
      .exactOptional(),
    insurance_cost: MonetaryValueSchema.meta({
      description:
        'The insurance cost for this package.  Add this to the `shipment_cost` field to get the total cost.\n',
      readOnly: true,
    }).exactOptional(),
    is_international: z
      .boolean()
      .meta({
        description:
          'Indicates whether this is an international shipment.  That is, the originating country and destination country are different.\n',
        readOnly: true,
      })
      .exactOptional(),
    is_return_label: z
      .boolean()
      .meta({
        description:
          'Indicates whether this is a return label.  You may also want to set the `rma_number` so you know what is being returned.\n',
      })
      .exactOptional(),
    label_download: LabelDownloadSchema.meta({ readOnly: true }).exactOptional(),
    label_download_type: LabelDownloadTypeSchema.default('url')
      .meta({ writeOnly: true })
      .exactOptional(),
    label_format: LabelFormatSchema.default('pdf')
      .meta({
        description:
          'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      })
      .exactOptional(),
    label_id: SeIdSchema.meta({
      description:
        'A string that uniquely identifies the label. This ID is generated by ShipEngine when the label is created.\n',
      readOnly: true,
    }).exactOptional(),
    label_image_id: ImageIdSchema.nullable()
      .meta({
        description: 'The label image resource that was used to create a custom label image.',
      })
      .exactOptional(),
    label_layout: LabelLayoutSchema.default('4x6')
      .meta({
        description:
          'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      })
      .exactOptional(),
    outbound_label_id: SeIdSchema.meta({
      description:
        'The `label_id` of the original (outgoing) label that the return label is for. This associates the two labels together, which is\nrequired by some carriers.\n',
      writeOnly: true,
    }).exactOptional(),
    package_code: PackageCodeSchema.meta({
      description:
        'The [package type](https://www.shipengine.com/docs/reference/list-carrier-packages/), such as `thick_envelope`, `small_flat_rate_box`, `large_package`, etc.  The code `package` indicates a custom or unknown package type.\n',
      readOnly: true,
    }).exactOptional(),
    packages: z
      .array(PackageSchema)
      .meta({
        description:
          "The label's package(s).\n\n> **Note:** Some carriers only allow one package per label.  If you attempt to create a multi-package label for a carrier that doesn't allow it, an error will be returned.\n",
        readOnly: true,
      })
      .exactOptional(),
    rma_number: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Return Merchandise Authorization number.  This field is useful for return labels.  You can set it to any string value.\n',
      })
      .exactOptional(),
    service_code: ServiceCodeSchema.meta({
      description:
        'The [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/) used to ship the package, such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
      readOnly: true,
    }).exactOptional(),
    ship_date: DateSchema.meta({
      description:
        'The date that the package was (or will be) shippped.  ShipEngine will take the day of week into consideration. For example, if the carrier does not operate on Sundays, then a package that would have shipped on Sunday will ship on Monday instead.\n',
      readOnly: true,
    }).exactOptional(),
    shipment: ShipmentSchema.meta({
      description: 'The shipment information used to generate the label',
      writeOnly: true,
    }).exactOptional(),
    shipment_cost: MonetaryValueSchema.meta({
      description:
        'The cost of shipping, delivery confirmation, and other carrier charges.  This amount **does not** include insurance costs.\n',
      readOnly: true,
    }).exactOptional(),
    shipment_id: SeIdSchema.meta({
      description:
        'The shipment that this label is for.  ShipEngine can create a shipment for you automatically when you [create a label](https://www.shipengine.com/docs/labels/create-a-label/), or you can [create your own shipment](https://www.shipengine.com/docs/shipping/create-a-shipment/) and then [use it to print a label](https://www.shipengine.com/docs/labels/create-from-shipment/)\n',
      readOnly: true,
    }).exactOptional(),
    status: LabelStatusSchema.meta({ readOnly: true }).exactOptional(),
    test_label: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicate if this label is being used only for testing purposes. If true, then no charge will be added to your account.',
        deprecated: true,
        writeOnly: true,
      })
      .exactOptional(),
    trackable: z
      .boolean()
      .meta({
        description:
          'Indicates whether the shipment is trackable, in which case the `tracking_status` field will reflect the current status and each package will have a `tracking_number`.\n',
        readOnly: true,
      })
      .exactOptional(),
    tracking_number: z
      .string()
      .min(1)
      .meta({
        description:
          'The tracking number for the package. Tracking number formats vary across carriers.',
        examples: ['782758401696'],
        readOnly: true,
      })
      .exactOptional(),
    tracking_status: TrackingStatusSchema.meta({
      description: 'The current status of the package, such as `in_transit` or `delivered`',
      readOnly: true,
    }).exactOptional(),
    validate_address: ValidateAddressSchema.default('validate_and_clean')
      .meta({ writeOnly: true })
      .exactOptional(),
    voided: z
      .boolean()
      .meta({
        description:
          'Indicates whether the label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        readOnly: true,
      })
      .exactOptional(),
    voided_at: DateTimeSchema.nullable()
      .meta({
        description:
          'The date and time that the label was [voided](https://www.shipengine.com/docs/labels/voiding/), or `null` if the label has not been voided\n',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A label represents the physical sticker that you affix to a package to ship it.  ShipEngine makes it easy for you to [create labels](https://www.shipengine.com/docs/labels/create-a-label/) and then download them in PDF, PNG, or ZPL format so you can print them.\n',
  })

export type Label = z.infer<typeof LabelSchema>

export const CreateLabelFromRateResponseBodySchema = LabelSchema.meta({
  description: 'A create label from rate response body',
})

export type CreateLabelFromRateResponseBody = z.infer<typeof CreateLabelFromRateResponseBodySchema>

export const CreateLabelFromShipmentRequestBodySchema = z
  .strictObject({
    display_scheme: DisplaySchemeSchema.default('label')
      .meta({ description: 'The display format that the label should be shown in.' })
      .exactOptional(),
    label_download_type: LabelDownloadTypeSchema.exactOptional(),
    label_format: LabelFormatSchema.default('pdf').exactOptional(),
    label_layout: LabelLayoutSchema.default('4x6').exactOptional(),
    validate_address: ValidateAddressSchema.exactOptional(),
  })
  .meta({ description: 'A purchase label without shipment request body' })

export type CreateLabelFromShipmentRequestBody = z.infer<
  typeof CreateLabelFromShipmentRequestBodySchema
>

export const CreateLabelFromShipmentResponseBodySchema = LabelSchema.meta({
  description: 'A create label from shipment response body',
})

export type CreateLabelFromShipmentResponseBody = z.infer<
  typeof CreateLabelFromShipmentResponseBodySchema
>

export const CreateLabelRequestBodySchema = LabelSchema.meta({
  description: 'A purchase label request body',
})

export type CreateLabelRequestBody = z.infer<typeof CreateLabelRequestBodySchema>

export const CreateLabelResponseBodySchema = LabelSchema.meta({
  description: 'A create label response body',
})

export type CreateLabelResponseBody = z.infer<typeof CreateLabelResponseBodySchema>

export const CreateManifestByObjectRequestBodySchema = z
  .strictObject({
    carrier_id: SeIdSchema.meta({ description: 'A string that uniquely identifies the carrier' }),
    excluded_label_ids: z
      .array(SeIdSchema.meta({ description: 'Label Id that will be excluded from the manifest' }))
      .meta({ description: 'The list of label ids to exclude from the manifest' })
      .exactOptional(),
    label_ids: z
      .array(SeIdSchema.meta({ description: 'Label Id that will be included for the manifest' }))
      .meta({ description: 'The list of label ids to include for the manifest' })
      .exactOptional(),
    ship_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'The ship date that the shipment will be sent out on',
        examples: ['2018-09-23T15:00:00.000Z'],
      }),
    warehouse_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the warehouse',
    }),
  })
  .meta({ description: 'A create manifest request body' })

export type CreateManifestByObjectRequestBody = z.infer<
  typeof CreateManifestByObjectRequestBodySchema
>

export const CreateManifestLabelIdsRequestBodySchema = z
  .strictObject({
    label_ids: z
      .array(SeIdSchema.meta({ description: 'Label Id that will be included in the manifest' }))
      .meta({ description: 'The list of label ids to include in the manifest' }),
  })
  .meta({ description: 'A create manifest request body' })

export type CreateManifestLabelIdsRequestBody = z.infer<
  typeof CreateManifestLabelIdsRequestBodySchema
>

export const CreateManifestRequestBodySchema = z.xor([
  CreateManifestByObjectRequestBodySchema,
  CreateManifestLabelIdsRequestBodySchema,
])

export type CreateManifestRequestBody = z.infer<typeof CreateManifestRequestBodySchema>

export const ManifestDownloadSchema = z
  .strictObject({
    href: UrlSchema.meta({ description: 'The URL of the linked resource, if any' }).exactOptional(),
  })
  .meta({ description: 'Object containing the href link to download the manifest file' })

export type ManifestDownload = z.infer<typeof ManifestDownloadSchema>

export const ManifestSchema = z
  .strictObject({
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'The date-time that the manifest was created',
        examples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      })
      .exactOptional(),
    form_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the form',
      readOnly: true,
    }).exactOptional(),
    label_ids: z
      .array(SeIdSchema)
      .meta({ description: 'An array of the label ids used in this manifest.', readOnly: true })
      .exactOptional(),
    manifest_download: ManifestDownloadSchema.meta({ readOnly: true }).exactOptional(),
    manifest_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the manifest',
      readOnly: true,
    }).exactOptional(),
    ship_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'The date-time that the manifests shipments will be picked up',
        examples: ['2019-07-12T13:37:39.050Z'],
        readOnly: true,
      })
      .exactOptional(),
    shipments: z
      .int32()
      .min(1)
      .meta({
        description: 'The number of shipments that are included in this manifest',
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    submission_id: z
      .string()
      .min(1)
      .meta({
        description: 'A string that uniquely identifies the submission',
        examples: ['9475711899564878915476'],
        readOnly: true,
      })
      .exactOptional(),
    warehouse_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the warehouse',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Used for combining packages into one scannable form that a carrier can use when picking up a large \nnumber of shipments\n',
  })

export type Manifest = z.infer<typeof ManifestSchema>

export const ManifestsSchema = z
  .strictObject({
    manifests: z.array(ManifestSchema).meta({ description: 'Resulting Manifests' }).exactOptional(),
  })
  .meta({ description: 'An array of manifest resources' })

export type Manifests = z.infer<typeof ManifestsSchema>

export const ManifestRequestStatusSchema = z
  .enum(['in_progress', 'completed'])
  .meta({ description: 'The possible statuses of a manifest request' })

export type ManifestRequestStatus = z.infer<typeof ManifestRequestStatusSchema>

export const ManifestRequestSchema = z
  .strictObject({
    manifest_request_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies a manifest request',
      readOnly: true,
    }).exactOptional(),
    status: ManifestRequestStatusSchema.exactOptional(),
  })
  .meta({ description: 'A reference to the manifest request' })

export type ManifestRequest = z.infer<typeof ManifestRequestSchema>

export const ManifestsRequestsSchema = z
  .strictObject({
    manifest_requests: z
      .array(ManifestRequestSchema)
      .meta({ description: 'Resulting manifest requests with statuses' })
      .exactOptional(),
  })
  .meta({ description: 'An array of manifest requests' })

export type ManifestsRequests = z.infer<typeof ManifestsRequestsSchema>

export const DeprecatedManifestSchema = z
  .strictObject({
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier',
      deprecated: true,
    }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'The date-time that the manifest was created',
        examples: ['2019-07-12T13:37:39.050Z'],
        deprecated: true,
      })
      .exactOptional(),
    form_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the form',
      deprecated: true,
    }).exactOptional(),
    label_ids: z
      .array(SeIdSchema)
      .meta({
        description: 'An array of the label ids used in this manifest.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    manifest_download: ManifestDownloadSchema.meta({ deprecated: true }).exactOptional(),
    manifest_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the manifest',
      deprecated: true,
    }).exactOptional(),
    ship_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'The date-time that the manifests shipments will be picked up',
        examples: ['2019-07-12T13:37:39.050Z'],
        deprecated: true,
      })
      .exactOptional(),
    shipments: z
      .int32()
      .min(1)
      .meta({
        description: 'The number of shipments that are included in this manifest',
        examples: [100],
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    submission_id: z
      .string()
      .min(1)
      .meta({
        description: 'A string that uniquely identifies the submission',
        examples: ['9475711899564878915476'],
        deprecated: true,
      })
      .exactOptional(),
    warehouse_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the warehouse',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ description: 'Deprecated manifest resource' })

export type DeprecatedManifest = z.infer<typeof DeprecatedManifestSchema>

export const UuidSchema = z
  .uuid()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .length(36)
  .meta({
    description: 'A UUID (a.k.a. GUID) that uniquely identifies a resource',
    examples: ['aa3d8e8e-462b-4476-9618-72db7f7b7009'],
  })

export type Uuid = z.infer<typeof UuidSchema>

export const ErrorWithLabelIdResponseBodySchema = z
  .strictObject({
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'The errors associated with the failed API call', readOnly: true }),
    request_id: UuidSchema.meta({
      description:
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
    }),
  })
  .meta({ description: 'An error response body' })

export type ErrorWithLabelIdResponseBody = z.infer<typeof ErrorWithLabelIdResponseBodySchema>

export const CreateManifestResponseBodySchema = z
  .intersection(
    z.intersection(
      z.intersection(ManifestsSchema, ManifestsRequestsSchema),
      DeprecatedManifestSchema,
    ),
    ErrorWithLabelIdResponseBodySchema,
  )
  .meta({ description: 'A create manifest response body' })

export type CreateManifestResponseBody = z.infer<typeof CreateManifestResponseBodySchema>

export const CreatePackageTypeRequestBodySchema = PackageTypeSchema.meta({
  description: 'A create package type request body',
})

export type CreatePackageTypeRequestBody = z.infer<typeof CreatePackageTypeRequestBodySchema>

export const CreatePackageTypeResponseBodySchema = PackageTypeSchema.meta({
  description: 'A create package type response body',
})

export type CreatePackageTypeResponseBody = z.infer<typeof CreatePackageTypeResponseBodySchema>

export const CreateReturnLabelRequestBodySchema = z
  .strictObject({
    charge_event: LabelChargeEventSchema.meta({
      description: 'The label charge event.\n',
    }).exactOptional(),
    display_scheme: DisplaySchemeSchema.default('label')
      .meta({ description: 'The display format that the label should be shown in.' })
      .exactOptional(),
    label_download_type: LabelDownloadTypeSchema.default('url')
      .meta({ writeOnly: true })
      .exactOptional(),
    label_format: LabelFormatSchema.default('pdf')
      .meta({
        description:
          'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
      })
      .exactOptional(),
    label_image_id: ImageIdSchema.nullable()
      .meta({
        description: 'The label image resource that was used to create a custom label image.',
      })
      .exactOptional(),
    label_layout: LabelLayoutSchema.default('4x6')
      .meta({
        description:
          'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'A create return label request body' })

export type CreateReturnLabelRequestBody = z.infer<typeof CreateReturnLabelRequestBodySchema>

export const CreateReturnLabelResponseBodySchema = LabelSchema.meta({
  description: 'A create return label response body',
})

export type CreateReturnLabelResponseBody = z.infer<typeof CreateReturnLabelResponseBodySchema>

export const CreateShipmentsRequestBodySchema = z
  .strictObject({
    shipments: z
      .array(AddressValidatingShipmentSchema)
      .min(1)
      .meta({ description: 'An array of shipments to be created.' }),
  })
  .meta({ description: 'A create shipments request body' })

export type CreateShipmentsRequestBody = z.infer<typeof CreateShipmentsRequestBodySchema>

export const CreateShipmentsResponseBodySchema = z
  .strictObject({
    has_errors: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if errors occured while creating the shipments' }),
    shipments: z
      .array(
        CreateAndValidateShipmentSchema.meta({ description: 'The shipment that was created.' }),
      )
      .meta({ description: 'An array of shipments that were created.' }),
  })
  .meta({ description: 'A create shipments response body' })

export type CreateShipmentsResponseBody = z.infer<typeof CreateShipmentsResponseBodySchema>

export const CreateTagResponseBodySchema = TagSchema.meta({
  description: 'Response body for creating tags',
})

export type CreateTagResponseBody = z.infer<typeof CreateTagResponseBodySchema>

export const WarehouseSchema = z
  .strictObject({
    created_at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'Timestamp that indicates when the warehouse was created',
        examples: ['2019-06-25T18:12:35.583Z'],
        readOnly: true,
      })
      .exactOptional(),
    is_default: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ description: 'Designates which single warehouse is the default on the account' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({ description: 'Name of the warehouse', examples: ['Zero Cool HQ'] })
      .exactOptional(),
    origin_address: AddressSchema.meta({
      description: 'The origin address of the warehouse',
    }).exactOptional(),
    return_address: AddressSchema.meta({
      description: 'The return address associated with the warehouse',
    }).exactOptional(),
    warehouse_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the warehouse',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A warehouse' })

export type Warehouse = z.infer<typeof WarehouseSchema>

export const CreateWarehouseRequestBodySchema = WarehouseSchema.meta({
  description: 'A create warehouse request body',
})

export type CreateWarehouseRequestBody = z.infer<typeof CreateWarehouseRequestBodySchema>

export const CreateWarehouseResponseBodySchema = WarehouseSchema.meta({
  description: 'A create warehouse response body',
})

export type CreateWarehouseResponseBody = z.infer<typeof CreateWarehouseResponseBodySchema>

export const WebhookEventSchema = z
  .enum([
    'batch',
    'carrier_connected',
    'order_source_refresh_complete',
    'rate',
    'report_complete',
    'sales_orders_imported',
    'track',
  ])
  .meta({ description: 'The possible webook event values' })

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const CreateWebhookRequestBodySchema = z
  .strictObject({
    event: WebhookEventSchema,
    url: UrlSchema.meta({
      description: 'The url that the webhook sends the request to',
      examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
    }),
  })
  .meta({ description: 'A create webhook request body' })

export type CreateWebhookRequestBody = z.infer<typeof CreateWebhookRequestBodySchema>

export const WebhookSchema = z
  .strictObject({
    event: WebhookEventSchema.exactOptional(),
    url: UrlSchema.meta({
      description: 'The url that the webhook sends the request to',
      examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
    }).exactOptional(),
    webhook_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the webhook',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const CreateWebhookResponseBodySchema = WebhookSchema.meta({
  description: 'A webhook response body',
})

export type CreateWebhookResponseBody = z.infer<typeof CreateWebhookResponseBodySchema>

export const ErrorResponseBodySchema = z
  .strictObject({
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'The errors associated with the failed API call', readOnly: true }),
    request_id: UuidSchema.meta({
      description:
        'A UUID that uniquely identifies the request id.\nThis can be given to the support team to help debug non-trivial issues that may occur\n',
    }),
  })
  .meta({ description: 'An error response body' })

export type ErrorResponseBody = z.infer<typeof ErrorResponseBodySchema>

export const PickupResourceIdSchema = z
  .string()
  .min(4)
  .meta({ description: 'Pickup Resource ID', examples: ['pik_3YcKU5zdtJuCqoeNwyqqbW'] })

export type PickupResourceId = z.infer<typeof PickupResourceIdSchema>

export const DeleteScheduledPickupResponseBodySchema = z
  .strictObject({ pickup_id: PickupResourceIdSchema })
  .meta({ description: 'A delete scheduled pickup response body' })

export type DeleteScheduledPickupResponseBody = z.infer<
  typeof DeleteScheduledPickupResponseBodySchema
>

export const DeletePickupByIdResponseBodySchema = z.intersection(
  ErrorResponseBodySchema,
  DeleteScheduledPickupResponseBodySchema,
)

export type DeletePickupByIdResponseBody = z.infer<typeof DeletePickupByIdResponseBodySchema>

export const DhlExpressAccountSettingsSchema = z
  .strictObject({
    is_primary_account: z
      .boolean()
      .meta({ description: 'Indicates if this is primary account' })
      .exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Account nickname' }).exactOptional(),
    should_hide_account_number_on_archive_doc: z
      .boolean()
      .meta({
        description:
          'Indicates if the account number should be hidden on the archive documentation',
      })
      .exactOptional(),
  })
  .meta({ description: 'A DHL Express account settings' })

export type DhlExpressAccountSettings = z.infer<typeof DhlExpressAccountSettingsSchema>

export const DhlExpressSettingsResponseBodySchema = DhlExpressAccountSettingsSchema.meta({
  description: 'A DHL Express response body',
})

export type DhlExpressSettingsResponseBody = z.infer<typeof DhlExpressSettingsResponseBodySchema>

export const DisconnectInsurerResponseBodySchema = z.object({})

export type DisconnectInsurerResponseBody = z.infer<typeof DisconnectInsurerResponseBodySchema>

export const DownloadFilePdfResponseBodySchema = z.file()

export type DownloadFilePdfResponseBody = z.infer<typeof DownloadFilePdfResponseBodySchema>

export const DownloadFilePngResponseBodySchema = z.file()

export type DownloadFilePngResponseBody = z.infer<typeof DownloadFilePngResponseBodySchema>

export const DownloadFileZplResponseBodySchema = z.file()

export type DownloadFileZplResponseBody = z.infer<typeof DownloadFileZplResponseBodySchema>

export const EmptyResponseBodySchema = z.string().max(0)

export type EmptyResponseBody = z.infer<typeof EmptyResponseBodySchema>

export const RateEstimateOptionsSchema = z.object({
  address_residential_indicator: AddressResidentialIndicatorSchema.exactOptional(),
  confirmation: DeliveryConfirmationSchema.exactOptional(),
  dimensions: DimensionsSchema.meta({
    description: 'The dimensions of the package',
  }).exactOptional(),
  from_city_locality: z
    .string()
    .min(1)
    .meta({ description: 'from postal code', examples: ['Austin'] })
    .exactOptional(),
  from_country_code: CountryCodeSchema.exactOptional(),
  from_postal_code: PostalCodeSchema.exactOptional(),
  from_state_province: z
    .string()
    .min(1)
    .meta({ description: 'From state province', examples: ['Austin'] })
    .exactOptional(),
  ship_date: DateTimeSchema.meta({ description: 'ship date' }).exactOptional(),
  to_city_locality: z
    .string()
    .min(1)
    .meta({
      description: 'The city locality the package is being shipped to',
      examples: ['Austin'],
    })
    .exactOptional(),
  to_country_code: CountryCodeSchema.exactOptional(),
  to_postal_code: PostalCodeSchema.exactOptional(),
  to_state_province: z
    .string()
    .min(1)
    .meta({ description: 'To state province', examples: ['Houston'] })
    .exactOptional(),
  weight: WeightSchema.meta({ description: 'The weight of the package' }).exactOptional(),
})

export type RateEstimateOptions = z.infer<typeof RateEstimateOptionsSchema>

export const RateEstimateByCarrierIdSchema = z.object({
  carrier_id: SeIdSchema.meta({
    description: 'A string that uniquely identifies the carrier',
    deprecated: true,
  }).exactOptional(),
})

export type RateEstimateByCarrierId = z.infer<typeof RateEstimateByCarrierIdSchema>

export const RateEstimateByCarrierIdsSchema = z.object({
  carrier_ids: z
    .array(SeIdSchema.meta({ description: 'carrier id' }))
    .min(1)
    .meta({ description: 'Array of Carrier Ids' })
    .exactOptional(),
})

export type RateEstimateByCarrierIds = z.infer<typeof RateEstimateByCarrierIdsSchema>

export const EstimateRatesRequestBodySchema = z
  .xor([RateEstimateByCarrierIdSchema, RateEstimateByCarrierIdsSchema])
  .meta({ description: 'A rate estimate request body' })

export type EstimateRatesRequestBody = z.infer<typeof EstimateRatesRequestBodySchema>

export const RateEstimateSchema = z
  .strictObject({
    carrier_code: z.string().min(1).meta({ description: 'carrier code', readOnly: true }),
    carrier_delivery_days: z
      .string()
      .min(1)
      .meta({ description: 'The carrier delivery days', readOnly: true })
      .exactOptional(),
    carrier_friendly_name: z
      .string()
      .min(1)
      .meta({ description: 'carrier friendly name', readOnly: true }),
    carrier_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the carrier',
      readOnly: true,
    }),
    carrier_nickname: z.string().min(1).meta({ description: 'carrier nickname', readOnly: true }),
    confirmation_amount: MonetaryValueSchema.meta({
      description: 'The confirmation amount',
      readOnly: true,
    }),
    delivery_days: z
      .int32()
      .min(1)
      .meta({
        description:
          'The number of days estimated for delivery, this will show the _actual_ delivery\ntime if for example, the package gets shipped on a Friday\n',
        examples: [5],
        readOnly: true,
      })
      .exactOptional(),
    error_messages: z
      .array(z.string().min(0).meta({ description: 'error message', readOnly: true }))
      .min(0)
      .meta({ description: 'The error messages', readOnly: true }),
    estimated_delivery_date: DateSchema.meta({ readOnly: true }).exactOptional(),
    guaranteed_service: z
      .boolean()
      .meta({ description: 'Indicates if the rate is guaranteed.', readOnly: true }),
    insurance_amount: MonetaryValueSchema.meta({
      description: 'The insurance amount',
      readOnly: true,
    }),
    negotiated_rate: z
      .boolean()
      .meta({ description: 'Indicates if the rates been negotiated', readOnly: true }),
    other_amount: MonetaryValueSchema.meta({
      description: 'Any other charges associated with this rate',
      readOnly: true,
    }),
    package_type: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description: 'package type that this rate was estimated for',
        examples: ['package'],
        readOnly: true,
      }),
    rate_type: RateTypeSchema.meta({ readOnly: true }),
    service_code: z
      .string()
      .min(1)
      .meta({ description: 'service code for the rate', readOnly: true }),
    service_type: z.string().min(1).meta({ description: 'service type', readOnly: true }),
    ship_date: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'ship date', readOnly: true })
      .exactOptional(),
    shipping_amount: MonetaryValueSchema.meta({
      description: 'The shipping amount',
      readOnly: true,
    }),
    tax_amount: MonetaryValueSchema.meta({
      description: 'Tariff and additional taxes associated with an international shipment.',
      readOnly: true,
    }).exactOptional(),
    trackable: z.boolean().meta({ description: 'Indicates if rate is trackable', readOnly: true }),
    validation_status: ValidationStatusSchema.meta({ readOnly: true }),
    warning_messages: z
      .array(z.string().min(0).meta({ description: 'warning message', readOnly: true }))
      .min(0)
      .meta({ description: 'The warning messages', readOnly: true }),
    zone: z
      .int32()
      .min(0)
      .nullable()
      .meta({
        description:
          'Certain carriers base [their rates](https://blog.stamps.com/2017/09/08/usps-postal-zones/) off of\ncustom zones that vary depending upon the ship_to and ship_from location\n',
        examples: [6],
        readOnly: true,
      }),
  })
  .meta({ description: 'A rate estimate' })

export type RateEstimate = z.infer<typeof RateEstimateSchema>

export const EstimateRatesResponseBodySchema = z
  .array(RateEstimateSchema)
  .meta({ description: 'A rate estimate response body' })

export type EstimateRatesResponseBody = z.infer<typeof EstimateRatesResponseBodySchema>

export const FedexPickupTypeSchema = z
  .enum([
    'none',
    'regular_pickup',
    'request_courier',
    'drop_box',
    'business_service_center',
    'station',
  ])
  .meta({
    description:
      'Determines how FedEx will pickup your packages\n\n|Pickup Type               |Description\n|--------------------------|-----------------------------------------\n|`none`                    | Not specified\n|`regular_pickup`          | You already have a daily pickup scheduled with FedEx\n|`request_courier`         | You will call FedEx to request a courier\n|`drop_box`                | You will drop-off packages in a FedEx drop box\n|`business_service_center` | You will drop-off packages at an authorized FedEx business service center\n|`station`                 | You will drop-off the package at a FedEx Station\n',
  })

export type FedexPickupType = z.infer<typeof FedexPickupTypeSchema>

export const SmartPostHubSchema = z
  .enum([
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
  ])
  .meta({ description: 'The possible smart post hub values' })

export type SmartPostHub = z.infer<typeof SmartPostHubSchema>

export const FedexAccountSettingsSchema = z
  .strictObject({
    is_primary_account: z.boolean().exactOptional(),
    letterhead_image: z.string().exactOptional(),
    nickname: z.string().min(1).meta({ description: 'Account nickname' }).exactOptional(),
    pickup_type: FedexPickupTypeSchema.exactOptional(),
    signature_image: z.string().exactOptional(),
    smart_post_endorsement: AncillaryServiceEndorsementSchema.exactOptional(),
    smart_post_hub: SmartPostHubSchema.exactOptional(),
  })
  .meta({ description: 'A Fedex account settings request body' })

export type FedexAccountSettings = z.infer<typeof FedexAccountSettingsSchema>

export const FedexAccountSettingsRequestBodySchema = FedexAccountSettingsSchema.meta({
  description: 'A Fedex account settings request body',
})

export type FedexAccountSettingsRequestBody = z.infer<typeof FedexAccountSettingsRequestBodySchema>

export const FedexSettingsResponseBodySchema = FedexAccountSettingsRequestBodySchema.meta({
  description: 'A Fedex settings response body',
})

export type FedexSettingsResponseBody = z.infer<typeof FedexSettingsResponseBodySchema>

export const GetBatchByExternalIdResponseBodySchema = BatchSchema.meta({
  description: 'A get batch by external id response body',
})

export type GetBatchByExternalIdResponseBody = z.infer<
  typeof GetBatchByExternalIdResponseBodySchema
>

export const GetBatchByIdResponseBodySchema = BatchSchema.meta({
  description: 'A get batch by id response body',
})

export type GetBatchByIdResponseBody = z.infer<typeof GetBatchByIdResponseBodySchema>

export const GetCarrierByIdResponseBodySchema = CarrierSchema.meta({
  description: 'A get carrier by id response body',
})

export type GetCarrierByIdResponseBody = z.infer<typeof GetCarrierByIdResponseBodySchema>

export const GetCarrierOptionsResponseBodySchema = z
  .strictObject({
    options: z
      .array(CarrierAdvancedOptionSchema.meta({ description: 'Carrer options', readOnly: true }))
      .meta({ description: 'AN array of carrier options', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A carrier list options response body' })

export type GetCarrierOptionsResponseBody = z.infer<typeof GetCarrierOptionsResponseBodySchema>

export const UpsPickupTypeSchema = z
  .enum(['daily_pickup', 'occasional_pickup', 'customer_counter'])
  .meta({ description: 'The possible ups pickup type values' })

export type UpsPickupType = z.infer<typeof UpsPickupTypeSchema>

export const UpsAccountSettingsSchema = z
  .strictObject({
    account_postal_code: z
      .string()
      .min(5)
      .meta({ description: 'account postal code' })
      .exactOptional(),
    invoice: UpsInvoiceSchema.meta({ description: 'The invoice' }).exactOptional(),
    is_primary_account: z
      .boolean()
      .meta({ description: 'Indicates if this is the primary UPS account' })
      .exactOptional(),
    mail_innovations_cost_center: z
      .string()
      .min(0)
      .meta({ description: 'mail innovations cost center' })
      .exactOptional(),
    mail_innovations_endorsement: AncillaryServiceEndorsementSchema.exactOptional(),
    nickname: z.string().min(1).meta({ description: 'nickname' }).exactOptional(),
    pickup_type: UpsPickupTypeSchema.exactOptional(),
    use_carbon_neutral_shipping_program: z
      .boolean()
      .meta({ description: 'The use carbon neutral shipping program' })
      .exactOptional(),
    use_consolidation_services: z
      .boolean()
      .meta({ description: 'The use consolidation services' })
      .exactOptional(),
    use_ground_freight_pricing: z
      .boolean()
      .meta({ description: 'The use ground freight pricing' })
      .exactOptional(),
    use_negotiated_rates: z
      .boolean()
      .meta({ description: 'The use negotiated rates' })
      .exactOptional(),
    use_order_number_on_mail_innovations_labels: z
      .boolean()
      .meta({ description: 'The use order number on mail innovations labels' })
      .exactOptional(),
  })
  .meta({ description: 'UPS account settings' })

export type UpsAccountSettings = z.infer<typeof UpsAccountSettingsSchema>

export const UpsSettingsResponseBodySchema = UpsAccountSettingsSchema.meta({
  description: 'A UPS settings response body',
})

export type UpsSettingsResponseBody = z.infer<typeof UpsSettingsResponseBodySchema>

export const GetCarrierSettingsResponseBodySchema = z.xor([
  DhlExpressSettingsResponseBodySchema,
  FedexSettingsResponseBodySchema,
  UpsSettingsResponseBodySchema,
])

export type GetCarrierSettingsResponseBody = z.infer<typeof GetCarrierSettingsResponseBodySchema>

export const ListCarriersResponseBodySchema = z
  .strictObject({
    carriers: z
      .array(CarrierSchema.meta({ readOnly: true }))
      .meta({ description: 'The carrier response body', readOnly: true }),
  })
  .meta({ description: 'A carrier list response body' })

export type ListCarriersResponseBody = z.infer<typeof ListCarriersResponseBodySchema>

export const GetCarriersResponseBodySchema = z.intersection(
  ListCarriersResponseBodySchema,
  ErrorResponseBodySchema,
)

export type GetCarriersResponseBody = z.infer<typeof GetCarriersResponseBodySchema>

export const GetInsuranceBalanceResponseBodySchema = MonetaryValueSchema.meta({
  description: 'A get insurance balance response body',
})

export type GetInsuranceBalanceResponseBody = z.infer<typeof GetInsuranceBalanceResponseBodySchema>

export const GetLabelByExternalShipmentIdResponseBodySchema = LabelSchema.meta({
  description: 'A get label by external shipment id response body',
})

export type GetLabelByExternalShipmentIdResponseBody = z.infer<
  typeof GetLabelByExternalShipmentIdResponseBodySchema
>

export const GetLabelByIdResponseBodySchema = LabelSchema.meta({
  description: 'A get label by id response body',
})

export type GetLabelByIdResponseBody = z.infer<typeof GetLabelByIdResponseBodySchema>

export const GetManifestByIdResponseBodySchema = ManifestSchema.meta({
  description: 'A get manifest by id response body',
})

export type GetManifestByIdResponseBody = z.infer<typeof GetManifestByIdResponseBodySchema>

export const GetPackageTypeByIdResponseBodySchema = PackageTypeSchema.meta({
  description: 'A get package type by id response body',
})

export type GetPackageTypeByIdResponseBody = z.infer<typeof GetPackageTypeByIdResponseBodySchema>

export const PickupWindowSchema = z
  .object({ end_at: DateTimeSchema, start_at: DateTimeSchema })
  .meta({ description: 'The desired time range for the package pickup.', writeOnly: true })

export type PickupWindow = z.infer<typeof PickupWindowSchema>

export const PickupWindowsSchema = z.object({
  end_at: DateTimeSchema.exactOptional(),
  start_at: DateTimeSchema.exactOptional(),
})

export type PickupWindows = z.infer<typeof PickupWindowsSchema>

export const PickupSchema = z
  .strictObject({
    cancelled_at: DateTimeSchema.meta({
      description: 'The date and time that the pickup was cancelled in ShipEngine.',
      readOnly: true,
    }).exactOptional(),
    carrier_id: SeIdSchema.meta({
      description: 'The carrier_id associated with the pickup',
      readOnly: true,
    }).exactOptional(),
    confirmation_number: z
      .string()
      .nullable()
      .meta({
        description: 'The carrier confirmation number for the scheduled pickup.',
        examples: ['292513CL4A3'],
        readOnly: true,
      })
      .exactOptional(),
    contact_details: ContactDetailsSchema.exactOptional(),
    created_at: DateTimeSchema.meta({
      description: 'The date and time that the pickup was created in ShipEngine.',
      readOnly: true,
    }).exactOptional(),
    label_ids: z
      .array(
        SeIdSchema.meta({ description: 'Label ID that will be included in the pickup request' }),
      )
      .meta({ description: 'Label IDs that will be included in the pickup request' })
      .exactOptional(),
    pickup_address: AddressSchema.meta({ readOnly: true }).exactOptional(),
    pickup_id: PickupResourceIdSchema.meta({ readOnly: true }).exactOptional(),
    pickup_notes: z
      .string()
      .min(0)
      .meta({
        description: 'Used by some carriers to give special instructions for a package pickup',
      })
      .exactOptional(),
    pickup_window: PickupWindowSchema.exactOptional(),
    pickup_windows: z
      .array(PickupWindowsSchema)
      .meta({
        description:
          'An array of available pickup windows. Carriers can return multiple times that they will pickup packages.\n',
        readOnly: true,
      })
      .exactOptional(),
    warehouse_id: SeIdSchema.meta({
      description: 'The warehouse_id associated with the pickup',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The information necessary to schedule a package pickup\n' })

export type Pickup = z.infer<typeof PickupSchema>

export const PickupResponseBodySchema = PickupSchema.meta({ description: 'A pickup response body' })

export type PickupResponseBody = z.infer<typeof PickupResponseBodySchema>

export const GetPickupByIdResponseBodySchema = z.intersection(
  PickupResponseBodySchema,
  ErrorResponseBodySchema,
)

export type GetPickupByIdResponseBody = z.infer<typeof GetPickupByIdResponseBodySchema>

export const PaginationLinkSchema = z
  .strictObject({
    first: LinkSchema.meta({
      description:
        'The link to the first page of results.  This object will _always_ have an `href` field. If there are no results, then the first page will contain an empty array of items.\n',
    }),
    last: LinkSchema.meta({
      description:
        'The link to the final page of results.  This object will _always_ have an `href` field. If there are no results, then the final page will contain an empty array of items.\n',
    }),
    next: OptionalLinkSchema.meta({
      description:
        'The link to the next page of results.  The `href` field will only be set when the `page` is less than `pages`.\n',
    }),
    prev: OptionalLinkSchema.meta({
      description:
        'The link to the previous page of results.  The `href` field will only be set when the `page` is 2 or greater.\n',
    }),
  })
  .meta({ description: 'Helpful links to other pages of results' })

export type PaginationLink = z.infer<typeof PaginationLinkSchema>

export const ListPickupResponseBodySchema = z
  .strictObject({
    links: PaginationLinkSchema.meta({
      description: 'Helpful links to other pages of results',
      readOnly: true,
    }),
    page: z
      .int32()
      .min(1)
      .meta({
        description: 'Current page of the list pickups results',
        examples: [3],
        readOnly: true,
      }),
    pages: z
      .int32()
      .min(1)
      .meta({
        description: 'Total number of pages for list pickups results',
        examples: [4],
        readOnly: true,
      }),
    pickups: z
      .array(PickupSchema)
      .meta({ description: "An array of pickups associated with the user's account." }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The total number of pickups returned', examples: [3], readOnly: true }),
  })
  .meta({ description: 'A list pickup response body' })

export type ListPickupResponseBody = z.infer<typeof ListPickupResponseBodySchema>

export const GetPickupsResponseBodySchema = z.intersection(
  ListPickupResponseBodySchema,
  ErrorResponseBodySchema,
)

export type GetPickupsResponseBody = z.infer<typeof GetPickupsResponseBodySchema>

export const GetRateByIdResponseBodySchema = RateSchema.meta({
  description: 'A rate response body',
})

export type GetRateByIdResponseBody = z.infer<typeof GetRateByIdResponseBodySchema>

export const GetServicePointByIdResponseBodySchema = z
  .object({
    service_point: z
      .object({
        address_line1: z
          .string()
          .meta({ examples: ['PLACE DU CANADA'] })
          .exactOptional(),
        carrier_code: z
          .string()
          .meta({ examples: ['chronopost'] })
          .exactOptional(),
        city_locality: z
          .string()
          .meta({ examples: ['TRUN'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ examples: ['My fancy company name'] })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ examples: ['FR'] })
          .exactOptional(),
        features: z
          .array(
            z.enum([
              'drop_off_point',
              'pickup_point',
              'print_services',
              'after_hours_locker',
              'after_hours_dropbox',
            ]),
          )
          .exactOptional(),
        hours_of_operation: z
          .object({
            friday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            saturday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            sunday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            thursday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            tuesday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            wednesday: z
              .array(
                z.object({
                  close: z
                    .string()
                    .meta({ examples: ['12:00'] })
                    .exactOptional(),
                  open: z
                    .string()
                    .meta({ examples: ['09:15'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        lat: z
          .number()
          .meta({ examples: [48.842608] })
          .exactOptional(),
        long: z
          .number()
          .meta({ examples: [0.032875] })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ examples: ['555-555-5555'] })
          .exactOptional(),
        postal_code: z
          .string()
          .meta({ examples: ['61160'] })
          .exactOptional(),
        service_codes: z.array(z.string()).exactOptional(),
        service_point_id: z
          .string()
          .meta({ examples: ['614940'] })
          .exactOptional(),
        state_province: z
          .string()
          .meta({ examples: ['TRUN'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'A get service point by ID response body' })

export type GetServicePointByIdResponseBody = z.infer<typeof GetServicePointByIdResponseBodySchema>

export const GetServicePointsRequestBodySchema = z
  .object({
    address: z
      .object({
        address_line1: z.string().exactOptional(),
        address_line2: z.string().exactOptional(),
        address_line3: z.string().exactOptional(),
        city_locality: z.string().exactOptional(),
        country_code: z.string(),
        postal_code: z.string().exactOptional(),
        state_province: z.string().exactOptional(),
      })
      .meta({ description: 'Structured address to search by.' })
      .exactOptional(),
    address_query: z
      .string()
      .meta({
        description: 'Unstructured text to search for service points by.',
        examples: ['177A Bleecker Street New York'],
      })
      .exactOptional(),
    lat: z
      .number()
      .meta({
        description:
          'The latitude of the point. Represented as signed degrees. Required if long is provided. http://www.geomidpoint.com/latlon.html',
        examples: [48.874518928233094],
      })
      .exactOptional(),
    long: z
      .number()
      .meta({
        description:
          'The longitude of the point. Represented as signed degrees. Required if lat is provided. http://www.geomidpoint.com/latlon.html',
        examples: [2.3591775711639404],
      })
      .exactOptional(),
    max_results: z
      .int32()
      .meta({ description: 'The maximum number of service points to return', examples: [25] })
      .exactOptional(),
    providers: z
      .array(
        z.object({
          carrier_id: z
            .string()
            .meta({
              description: 'Uniquely identifies a carrier connection',
              examples: ['se-123456'],
            })
            .exactOptional(),
          service_code: z
            .array(
              z
                .string()
                .meta({
                  description: 'Uniquely identifies a shipping service',
                  examples: ['chronoclassic'],
                }),
            )
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of shipping service providers and service codes' }),
    radius: z
      .int32()
      .meta({ description: 'Search radius in kilometers', examples: [500] })
      .exactOptional(),
  })
  .meta({
    description:
      'A get service points request body. Caller must provide exactly one of address_query, address, or lat / long pair.',
  })

export type GetServicePointsRequestBody = z.infer<typeof GetServicePointsRequestBodySchema>

export const GetServicePointsRequestSchema = z.xor([GetServicePointsRequestBodySchema])

export type GetServicePointsRequest = z.infer<typeof GetServicePointsRequestSchema>

export const GetShipmentByExternalIdResponseBodySchema = ShipmentSchema.meta({
  description: 'A get shipment by external id response body',
})

export type GetShipmentByExternalIdResponseBody = z.infer<
  typeof GetShipmentByExternalIdResponseBodySchema
>

export const GetShipmentByIdResponseBodySchema = ShipmentSchema.meta({
  description: 'A get shipment by id response body',
})

export type GetShipmentByIdResponseBody = z.infer<typeof GetShipmentByIdResponseBodySchema>

export const StatusCodeSchema = z
  .enum(['un', 'ac', 'it', 'de', 'ex', 'at', 'ny'])
  .meta({
    description:
      'The tracking status codes\n\n|Value       |Description\n|:---------  |:-----------------------------------------------------\n|`un` | Unknown\n|`ac` | Accepted\n|`it` | In Transit\n|`de` | Delivered\n|`ex` | Exception\n|`at` | Delivery Attempt\n|`ny` | Not Yet In System\n',
    readOnly: true,
  })

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const TrackEventSchema = z
  .strictObject({
    carrier_detail_code: z
      .string()
      .min(1)
      .meta({ description: 'Carrier detail code', examples: ['OT'], readOnly: true }),
    carrier_occurred_at: DateTimeSchema.meta({
      description:
        'Carrier timestamp for the event, it is assumed to be the local time of where the event occurred.',
    }).exactOptional(),
    carrier_status_code: z
      .string()
      .min(1)
      .meta({ description: 'Carrier status code', examples: [1], readOnly: true }),
    carrier_status_description: z
      .string()
      .min(0)
      .meta({
        description: 'carrier status description',
        examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
        readOnly: true,
      }),
    city_locality: z
      .string()
      .min(0)
      .meta({ description: 'City locality', examples: ['AUSTIN'], readOnly: true }),
    company_name: z
      .string()
      .min(0)
      .meta({ description: 'Company Name', examples: ['Stamps.com'], readOnly: true })
      .exactOptional(),
    country_code: CountryCodeSchema.exactOptional(),
    description: z
      .string()
      .min(0)
      .meta({
        description: 'Event description',
        examples: ['Delivered, In/At Mailbox'],
        readOnly: true,
      })
      .exactOptional(),
    event_code: z.string().min(0).meta({ description: 'Event Code' }).exactOptional(),
    latitude: z
      .number()
      .min(-90)
      .max(90)
      .meta({ description: 'Latitude coordinate of tracking event.' })
      .exactOptional(),
    longitude: z
      .number()
      .min(-180)
      .max(180)
      .meta({ description: 'Longitude coordinate of tracking event.' })
      .exactOptional(),
    occurred_at: DateTimeSchema.meta({ description: 'Timestamp for carrier event' }),
    postal_code: z
      .string()
      .min(0)
      .meta({ description: 'Postal code', examples: [78756], readOnly: true }),
    signer: z
      .string()
      .min(0)
      .meta({ description: 'Signer information', readOnly: true })
      .exactOptional(),
    state_province: z
      .string()
      .min(2)
      .meta({ description: 'State province', examples: ['TX'], readOnly: true }),
    status_code: StatusCodeSchema,
    status_description: z
      .string()
      .min(1)
      .meta({ description: 'Event Status Description', examples: ['In Transit'], readOnly: true }),
  })
  .meta({ description: 'A track event' })

export type TrackEvent = z.infer<typeof TrackEventSchema>

export const TrackingInformationSchema = z
  .strictObject({
    actual_delivery_date: DateTimeSchema.exactOptional(),
    carrier_code: CarrierCodeSchema.exactOptional(),
    carrier_detail_code: z
      .string()
      .min(1)
      .meta({ description: 'Carrier detail code', examples: ['OT'], readOnly: true })
      .exactOptional(),
    carrier_id: SeIdSchema.exactOptional(),
    carrier_status_code: z
      .string()
      .min(1)
      .meta({ description: 'Carrier status code', examples: [1], readOnly: true })
      .exactOptional(),
    carrier_status_description: z
      .string()
      .min(0)
      .meta({
        description: 'carrier status description',
        examples: ['Your item was delivered in or at the mailbox at 9:10 am on March'],
        readOnly: true,
      })
      .exactOptional(),
    estimated_delivery_date: DateTimeSchema.exactOptional(),
    events: z
      .array(TrackEventSchema)
      .meta({
        description: 'The events that have occured during the lifetime of this tracking number.',
        readOnly: true,
      })
      .exactOptional(),
    exception_description: z
      .string()
      .min(0)
      .meta({ description: 'Exception description', readOnly: true })
      .exactOptional(),
    ship_date: DateTimeSchema.exactOptional(),
    status_code: StatusCodeSchema.exactOptional(),
    status_description: z
      .string()
      .min(0)
      .meta({ description: 'Status description', examples: ['Delivered'], readOnly: true })
      .exactOptional(),
    tracking_number: TrackingNumberSchema.exactOptional(),
    tracking_url: z
      .string()
      .meta({
        description: 'Carrier Tracking Url, if available',
        examples: ['https://www.fedex.com/fedextrack/?action=track&trackingnumber=1234'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A tracking information resource' })

export type TrackingInformation = z.infer<typeof TrackingInformationSchema>

export const GetTrackingLogFromLabelResponseBodySchema = TrackingInformationSchema.meta({
  description: 'A get tracking log from label response body',
})

export type GetTrackingLogFromLabelResponseBody = z.infer<
  typeof GetTrackingLogFromLabelResponseBodySchema
>

export const GetTrackingLogResponseBodySchema = TrackingInformationSchema.meta({
  description: 'A get tracking log response body',
})

export type GetTrackingLogResponseBody = z.infer<typeof GetTrackingLogResponseBodySchema>

export const GetWarehouseByIdResponseBodySchema = WarehouseSchema.meta({
  description: 'A get warehouse by id response body',
})

export type GetWarehouseByIdResponseBody = z.infer<typeof GetWarehouseByIdResponseBodySchema>

export const GetWebhookByIdResponseBodySchema = WebhookSchema.meta({
  description: 'A get webhook id response body',
})

export type GetWebhookByIdResponseBody = z.infer<typeof GetWebhookByIdResponseBodySchema>

export const ListBatchErrorsResponseBodySchema = z
  .strictObject({
    errors: z
      .array(BatchResponseErrorSchema)
      .default([])
      .meta({ description: 'The errors currently associated with the batch', readOnly: true }),
    links: PaginationLinkSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'A batch errors response body' })

export type ListBatchErrorsResponseBody = z.infer<typeof ListBatchErrorsResponseBodySchema>

export const ListBatchesResponseBodySchema = z
  .strictObject({
    batches: z
      .array(BatchSchema.meta({ description: 'Batch' }))
      .min(0)
      .meta({ description: 'Batch List', readOnly: true }),
    links: PaginationLinkSchema.meta({ readOnly: true }),
    page: z
      .int32()
      .min(1)
      .meta({
        description: 'The page that is currently being read',
        examples: [1],
        readOnly: true,
      }),
    pages: z
      .int32()
      .min(1)
      .meta({
        description: 'The total number of batch pages the API call returned',
        examples: [10],
        readOnly: true,
      }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'The total number of batches the API call returned',
        examples: [10],
        readOnly: true,
      }),
  })
  .meta({ description: 'A list batch response body' })

export type ListBatchesResponseBody = z.infer<typeof ListBatchesResponseBodySchema>

export const ListCarrierPackageTypesResponseBodySchema = z
  .strictObject({
    packages: z
      .array(PackageTypeSchema.meta({ description: 'Custom Package Type items', readOnly: true }))
      .meta({ description: 'An array of custom package types', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list carrier package types response body' })

export type ListCarrierPackageTypesResponseBody = z.infer<
  typeof ListCarrierPackageTypesResponseBodySchema
>

export const ListCarrierServicesResponseBodySchema = z
  .strictObject({
    services: z
      .array(ServiceSchema.meta({ description: 'A carrier service', readOnly: true }))
      .meta({ description: 'An array of services associated with the carrier', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A carrier list services response body' })

export type ListCarrierServicesResponseBody = z.infer<typeof ListCarrierServicesResponseBodySchema>

export const PagedListResponseBodySchema = z
  .looseObject({
    links: PaginationLinkSchema,
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'The current page number of results.  For example, if there are 80 results, and the page size is 25, then `page` could be 1, 2, 3, or 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.',
        examples: [1],
      }),
    pages: z
      .int()
      .min(0)
      .meta({
        description:
          'The total number of pages of results.  For example, if there are 80 results, and the page size is 25, then `pages` would be 4.  The first three pages would contain 25 items each, and the fourth page would contain the five remaining items.  If there are no results, then `pages` will be zero.',
        examples: [4],
      }),
    total: z
      .int()
      .min(0)
      .meta({
        description: 'The total number of items across all pages of results',
        examples: [2750],
      }),
  })
  .meta({
    description:
      'Many ShipEngine endpoints return a paged list of items.  In addition to the returned items, these responses also include information about the total number of items, the number of pages of results, and URLs of other pages of results.\n',
  })

export type PagedListResponseBody = z.infer<typeof PagedListResponseBodySchema>

export const ListLabelsResponseBodySchema = PagedListResponseBodySchema.meta({
  description: 'A list label response body',
})

export type ListLabelsResponseBody = z.infer<typeof ListLabelsResponseBodySchema>

export const ListManifestsResponseBodySchema = z
  .strictObject({
    links: PaginationLinkSchema.meta({
      description: 'Helpful links to other pages of results',
      readOnly: true,
    }),
    manifests: z
      .array(ManifestSchema.meta({ description: 'A single manifest', readOnly: true }))
      .default([])
      .meta({ description: 'The list of available manifests', readOnly: true }),
    page: z
      .int32()
      .min(1)
      .meta({
        description: 'Current page of the list manifests results',
        examples: [3],
        readOnly: true,
      }),
    pages: z
      .int32()
      .min(1)
      .meta({
        description: 'Total number of pages for list manifests results',
        examples: [4],
        readOnly: true,
      }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'The total number of manifests returned',
        examples: [3],
        readOnly: true,
      }),
  })
  .meta({ description: 'A list manifests response body' })

export type ListManifestsResponseBody = z.infer<typeof ListManifestsResponseBodySchema>

export const ListPackageTypesResponseBodySchema = z
  .strictObject({
    packages: z
      .array(PackageTypeSchema.meta({ description: 'Custom Package Types items', readOnly: true }))
      .meta({ description: 'An array of custom package types', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list package types response body' })

export type ListPackageTypesResponseBody = z.infer<typeof ListPackageTypesResponseBodySchema>

export const ListServicePointsResponseBodySchema = z
  .object({
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'The errors associated with the failed API call', readOnly: true })
      .exactOptional(),
    lat: z
      .number()
      .meta({ examples: [48.842608] })
      .exactOptional(),
    long: z
      .number()
      .meta({ examples: [0.032875] })
      .exactOptional(),
    service_points: z
      .array(
        z.object({
          address_line1: z
            .string()
            .meta({ examples: ['PLACE DU CANADA'] })
            .exactOptional(),
          carrier_code: z
            .string()
            .meta({ examples: ['chronopost'] })
            .exactOptional(),
          city_locality: z
            .string()
            .meta({ examples: ['TRUN'] })
            .exactOptional(),
          company_name: z
            .string()
            .meta({ examples: ['My fancy company name'] })
            .exactOptional(),
          country_code: z
            .string()
            .meta({ examples: ['FR'] })
            .exactOptional(),
          distance_in_meters: z
            .number()
            .meta({ examples: [728.9959308847579] })
            .exactOptional(),
          features: z
            .array(
              z.enum([
                'drop_off_point',
                'pickup_point',
                'print_services',
                'after_hours_locker',
                'after_hours_dropbox',
              ]),
            )
            .exactOptional(),
          hours_of_operation: z
            .object({
              friday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              monday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              saturday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              sunday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              thursday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              tuesday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              wednesday: z
                .array(
                  z.object({
                    close: z
                      .string()
                      .meta({ examples: ['12:00'] })
                      .exactOptional(),
                    open: z
                      .string()
                      .meta({ examples: ['09:15'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          lat: z
            .number()
            .meta({ examples: [48.842608] })
            .exactOptional(),
          long: z
            .number()
            .meta({ examples: [0.032875] })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ examples: ['555-555-5555'] })
            .exactOptional(),
          postal_code: z
            .string()
            .meta({ examples: ['61160'] })
            .exactOptional(),
          service_codes: z.array(z.string().meta({ examples: ['chronoclassic'] })).exactOptional(),
          service_point_id: z
            .string()
            .meta({ examples: ['614940'] })
            .exactOptional(),
          state_province: z
            .string()
            .meta({ examples: ['TRUN'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list service points response body' })

export type ListServicePointsResponseBody = z.infer<typeof ListServicePointsResponseBodySchema>

export const ListShipmentRatesResponseBodySchema = RatesInformationSchema.meta({
  description: 'A list shipment rates response body',
})

export type ListShipmentRatesResponseBody = z.infer<typeof ListShipmentRatesResponseBodySchema>

export const ListShipmentsResponseBodySchema = z
  .strictObject({
    links: PaginationLinkSchema.meta({ readOnly: true }),
    page: z
      .int32()
      .min(1)
      .meta({ examples: ['????'], readOnly: true }),
    pages: z.int32().min(1).meta({ readOnly: true }),
    shipments: z
      .array(ShipmentSchema.meta({ description: 'A shipment object', readOnly: true }))
      .meta({ description: 'The list of shipments returned by the api call', readOnly: true }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'Total number of shipments returned by the api call',
        examples: [1990],
        readOnly: true,
      }),
  })
  .meta({ description: 'A list shipment response body' })

export type ListShipmentsResponseBody = z.infer<typeof ListShipmentsResponseBodySchema>

export const ListTagsResponseBodySchema = z
  .strictObject({
    tags: z
      .array(TagSchema)
      .meta({ description: 'The array of tags returned by the API call' })
      .exactOptional(),
  })
  .meta({ description: 'Response body from a successful GET /tags API call' })

export type ListTagsResponseBody = z.infer<typeof ListTagsResponseBodySchema>

export const ListWarehousesResponseBodySchema = z
  .strictObject({
    warehouses: z
      .array(WarehouseSchema.meta({ readOnly: true }))
      .meta({ description: 'The array of warehouses returned by the API call', readOnly: true }),
  })
  .meta({ description: 'A warehouse list response body' })

export type ListWarehousesResponseBody = z.infer<typeof ListWarehousesResponseBodySchema>

export const ListWebhooksResponseBodySchema = z
  .array(WebhookSchema.meta({ description: 'The webhook list response body' }))
  .meta({ description: 'A webhook list response body' })

export type ListWebhooksResponseBody = z.infer<typeof ListWebhooksResponseBodySchema>

export const NormalizedEntitySchema = z
  .looseObject({})
  .meta({
    description:
      'The normalized value of the entity.\n\nMost entity results have a `value` field, which is the normalized value of the entity.  For example, if the substring "john doe" was recognized as a "person" entity, then the value might be normalized to have proper capitalization (e.g. "John Doe").  Or if the substring "ft worth" was recognized as a "city" entity, then the value might be normalized to "Fort Worth".\n\nSome entities have other information in addition to, or instead of a `value`.  For example, a "dimensions" entity will have separate fields for `length`, `width`, `height`, and `unit`.\n',
  })

export type NormalizedEntity = z.infer<typeof NormalizedEntitySchema>

export const ParseAddressRequestBodySchema = z
  .strictObject({
    address: PartialAddressSchema.meta({
      description:
        "You can optionally provide any already-known address values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
    }).exactOptional(),
    text: z
      .string()
      .min(1)
      .meta({
        description: 'The unstructured text that contains address-related entities',
        examples: [
          'Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.',
        ],
      }),
  })
  .meta({
    description:
      "The only required field is `text`, which is the text to be parsed. You can optionally also provide an `address` containing already-known values. For example, you may already know the recipient's name, city, and country, and only want to parse the street address into separate lines.\n",
  })

export type ParseAddressRequestBody = z.infer<typeof ParseAddressRequestBodySchema>

export const RecognizedEntitySchema = z
  .strictObject({
    end_index: z
      .int()
      .min(0)
      .meta({
        description: 'The index of the last character of this entity within the original text',
      }),
    result: NormalizedEntitySchema.exactOptional(),
    score: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'A confidence score between zero and one that indicates how certain the API is that it correctly recognized this entity\n',
      }),
    start_index: z
      .int()
      .min(0)
      .meta({
        description: 'The index of the first character of this entity within the original text',
      }),
    text: z
      .string()
      .min(1)
      .meta({
        description: 'The substring from the original text that was recognized as this entity',
      }),
    type: z
      .string()
      .min(1)
      .meta({ description: 'The Entity type (e.g. "weight", "person", "address_line1", etc.)' }),
  })
  .meta({
    description:
      'An entity is a single piece of data that was recognized in unstructured text.  For example, a city, a postal code, package dimensions, insured value, etc.  Each entity includes the original text and the parsed value.\n',
  })

export type RecognizedEntity = z.infer<typeof RecognizedEntitySchema>

export const ParseAddressResponseBodySchema = z
  .strictObject({
    address: PartialAddressSchema.meta({
      description:
        'The parsed address.  This address may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The address-recognition API does not currently perform any validation of the parsed address, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the address is correct.\n',
    }),
    entities: z
      .array(RecognizedEntitySchema)
      .min(0)
      .meta({
        description:
          'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, or an address line.  Each entity includes the original text and the parsed value.\n',
      }),
    score: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
      }),
  })
  .meta({
    description:
      'The parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  })

export type ParseAddressResponseBody = z.infer<typeof ParseAddressResponseBodySchema>

export const ParseShipmentRequestBodySchema = z
  .strictObject({
    shipment: PartialShipmentSchema.meta({
      description:
        'You can optionally provide a `shipment` object containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
    }).exactOptional(),
    text: z
      .string()
      .min(1)
      .meta({
        description: 'The unstructured text that contains shipping-related entities',
        examples: [
          "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
        ],
      }),
  })
  .meta({
    description:
      'The only required field is `text`, which is the text to be parsed. You can optionally also provide a `shipment` containing any already-known values. For example, you probably already know the `ship_from` address, and you may also already know what carrier and service you want to use.\n',
  })

export type ParseShipmentRequestBody = z.infer<typeof ParseShipmentRequestBodySchema>

export const ParseShipmentResponseBodySchema = z
  .strictObject({
    entities: z
      .array(RecognizedEntitySchema)
      .min(0)
      .meta({
        description:
          'All of the entities that were recognized in the text. An "entity" is a single piece of data, such as a city, a postal code, a carrier name, or a package weight.  Each entity includes the original text and the parsed value.\n',
      }),
    score: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'A confidence score between zero and one that indicates how certain the API is that it understood the text.\n',
      }),
    shipment: PartialShipmentSchema.meta({
      description:
        'The parsed shipment.  This shipment may not be complete, depending on how much information was included in the text and how confident the API is about each recognized entity.\n\n> **Note:** The shipment-recognition API does not currently perform any validation of the parsed addresses, so we recommend that you use the [address-validation API](https://www.shipengine.com/docs/addresses/validation/) to ensure that the addresses are correct.\n',
    }),
  })
  .meta({
    description:
      'The parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  })

export type ParseShipmentResponseBody = z.infer<typeof ParseShipmentResponseBodySchema>

export const ProcessBatchRequestBodySchema = z
  .strictObject({
    display_scheme: DisplaySchemeSchema.default('label')
      .meta({ description: 'The display format that the label should be shown in.' })
      .exactOptional(),
    label_format: LabelFormatSchema.default('pdf').exactOptional(),
    label_layout: LabelLayoutSchema.default('4x6').exactOptional(),
    ship_date: DateTimeSchema.meta({
      description: 'The Ship date the batch is being processed for',
    }).exactOptional(),
  })
  .meta({ description: 'A process batch request body' })

export type ProcessBatchRequestBody = z.infer<typeof ProcessBatchRequestBodySchema>

export const RedirectSchema = z
  .literal('shipengine-dashboard')
  .meta({ description: 'The resource to return a redirect URL to.' })

export type Redirect = z.infer<typeof RedirectSchema>

export const RemoveFromBatchRequestBodySchema = ModifyBatchSchema.meta({
  description: 'A modify batch request body',
})

export type RemoveFromBatchRequestBody = z.infer<typeof RemoveFromBatchRequestBodySchema>

export const SchedulePickupRequestBodySchema = PickupSchema.meta({
  description: 'A schedule pickup request body',
})

export type SchedulePickupRequestBody = z.infer<typeof SchedulePickupRequestBodySchema>

export const SchedulePickupResponseBodySchema = z.intersection(
  PickupSchema,
  ErrorResponseBodySchema,
)

export type SchedulePickupResponseBody = z.infer<typeof SchedulePickupResponseBodySchema>

export const ShipmentsSortBySchema = z
  .enum(['modified_at', 'created_at'])
  .meta({ description: 'The possible shipments sort by values' })

export type ShipmentsSortBy = z.infer<typeof ShipmentsSortBySchema>

export const SortDirSchema = z
  .enum(['asc', 'desc'])
  .meta({
    description:
      'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
  })

export type SortDir = z.infer<typeof SortDirSchema>

export const TagNameSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    examples: ['Fragile'],
  })

export type TagName = z.infer<typeof TagNameSchema>

export const TagShipmentResponseBodySchema = z
  .strictObject({
    shipment_id: SeIdSchema.meta({
      description: 'A string that uniquely identifies the shipment',
      readOnly: true,
    }),
    tag: TagSchema.meta({
      description: 'The tag that is now associated with this shipment',
      readOnly: true,
    }),
  })
  .meta({ description: 'A shipment add tag response body' })

export type TagShipmentResponseBody = z.infer<typeof TagShipmentResponseBodySchema>

export const TokensGetEphemeralTokenResponseBodyYamlSchema = z.object({
  redirect_url: z
    .string()
    .meta({ description: 'The redirect url formatted with the requested token.' })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'The requested token that expires in 10 seconds.' })
    .exactOptional(),
})

export type TokensGetEphemeralTokenResponseBodyYaml = z.infer<
  typeof TokensGetEphemeralTokenResponseBodyYamlSchema
>

export const UpdateAmazonBuyShippingRequestBodySchema = z
  .strictObject({ email: z.string().min(1).meta({ description: 'Email' }).exactOptional() })
  .meta({ description: 'An amazon buy shipping account settings request body' })

export type UpdateAmazonBuyShippingRequestBody = z.infer<
  typeof UpdateAmazonBuyShippingRequestBodySchema
>

export const UpdateDhlExpressSettingsRequestBodySchema = DhlExpressAccountSettingsSchema.meta({
  description: 'An update dhl express settings request body',
})

export type UpdateDhlExpressSettingsRequestBody = z.infer<
  typeof UpdateDhlExpressSettingsRequestBodySchema
>

export const UpdateFedexSettingsRequestBodySchema = FedexAccountSettingsSchema.meta({
  description: 'An update Fedex settings request body',
})

export type UpdateFedexSettingsRequestBody = z.infer<typeof UpdateFedexSettingsRequestBodySchema>

export const UpdateNewgisticsSettingsRequestBodySchema = z
  .strictObject({
    include_barcode_with_order_number: z.boolean().exactOptional(),
    receive_email_on_manifest_processing: z.boolean().exactOptional(),
  })
  .meta({ description: 'A newgistics account settings request body' })

export type UpdateNewgisticsSettingsRequestBody = z.infer<
  typeof UpdateNewgisticsSettingsRequestBodySchema
>

export const UpdateUpsSettingsRequestBodySchema = UpsAccountSettingsSchema.meta({
  description: 'An update UPS settings request body',
})

export type UpdateUpsSettingsRequestBody = z.infer<typeof UpdateUpsSettingsRequestBodySchema>

export const UpdateCarrierSettingsRequestBodySchema = z.xor([
  UpdateDhlExpressSettingsRequestBodySchema,
  UpdateFedexSettingsRequestBodySchema,
  UpdateNewgisticsSettingsRequestBodySchema,
  UpdateUpsSettingsRequestBodySchema,
  UpdateAmazonBuyShippingRequestBodySchema,
])

export type UpdateCarrierSettingsRequestBody = z.infer<
  typeof UpdateCarrierSettingsRequestBodySchema
>

export const UpdatePackageTypeRequestBodySchema = PackageTypeSchema.meta({
  description: 'An update package type request body',
})

export type UpdatePackageTypeRequestBody = z.infer<typeof UpdatePackageTypeRequestBodySchema>

export const UpdateShipmentFieldsSchema = z.object({
  validate_address: ValidateAddressSchema.default('no_validation').exactOptional(),
})

export type UpdateShipmentFields = z.infer<typeof UpdateShipmentFieldsSchema>

export const UpdateShipmentRequestBodySchema = z
  .intersection(PartialShipmentSchema, UpdateShipmentFieldsSchema)
  .meta({ description: 'An update shipment request body' })

export type UpdateShipmentRequestBody = z.infer<typeof UpdateShipmentRequestBodySchema>

export const UpdateShipmentResponseBodySchema = CreateAndValidateShipmentSchema.meta({
  description: 'An update shipment response body',
})

export type UpdateShipmentResponseBody = z.infer<typeof UpdateShipmentResponseBodySchema>

export const UpdateWarehouseRequestBodySchema = WarehouseSchema.meta({
  description: 'An update warehouse request body',
})

export type UpdateWarehouseRequestBody = z.infer<typeof UpdateWarehouseRequestBodySchema>

export const UpdateWarehouseSettingsRequestBodySchema = z
  .strictObject({
    is_default: z
      .boolean()
      .nullable()
      .meta({ description: 'The default property on the warehouse.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'An update warehouse settings request body' })

export type UpdateWarehouseSettingsRequestBody = z.infer<
  typeof UpdateWarehouseSettingsRequestBodySchema
>

export const UpdateWebhookRequestBodySchema = z
  .strictObject({
    url: UrlSchema.meta({
      description: 'The url that the wehbook sends the request',
      examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
    }).exactOptional(),
  })
  .meta({ description: 'An update webhook request body' })

export type UpdateWebhookRequestBody = z.infer<typeof UpdateWebhookRequestBodySchema>

export const ValidateAddressRequestBodySchema = z
  .array(AddressToValidateSchema.meta({ description: 'An array of addresses to validate.' }))
  .meta({ description: 'An address validation request body' })

export type ValidateAddressRequestBody = z.infer<typeof ValidateAddressRequestBodySchema>

export const ValidateAddressResponseBodySchema = z
  .array(
    AddressValidationResultSchema.meta({
      description: 'The address validation response body',
      readOnly: true,
    }),
  )
  .meta({ description: 'An address validation response body' })

export type ValidateAddressResponseBody = z.infer<typeof ValidateAddressResponseBodySchema>

export const VoidLabelResponseBodySchema = z
  .strictObject({
    approved: z
      .boolean()
      .meta({
        description: 'Indicates whether the attempt to void the label was successful',
        readOnly: true,
      }),
    message: z
      .string()
      .min(0)
      .meta({
        examples: ['Request for refund submitted.  This label has been voided.'],
        readOnly: true,
      }),
  })
  .meta({ description: 'A void label response body' })

export type VoidLabelResponseBody = z.infer<typeof VoidLabelResponseBodySchema>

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
  query: z.object({
    status: BatchStatusSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(25)
      .exactOptional(),
    sort_dir: SortDirSchema.default('desc').exactOptional(),
    batch_number: z.string().exactOptional(),
    sort_by: BatchesSortBySchema.exactOptional(),
  }),
  response: ListBatchesResponseBodySchema,
})

export const postV1BatchesHandler = defineHandler({
  json: CreateBatchRequestBodySchema,
  response: CreateBatchResponseBodySchema,
})

export const getV1BatchesExternalBatchIdExternalBatchIdHandler = defineHandler({
  param: z.object({ external_batch_id: z.string() }),
  response: GetBatchByExternalIdResponseBodySchema,
})

export const getV1BatchesBatchIdHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  response: GetBatchByIdResponseBodySchema,
})

export const putV1BatchesBatchIdHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const deleteV1BatchesBatchIdHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const postV1BatchesBatchIdAddHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  json: AddToBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const getV1BatchesBatchIdErrorsHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .exactOptional(),
  }),
  response: ListBatchErrorsResponseBodySchema,
})

export const postV1BatchesBatchIdProcessLabelsHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  json: ProcessBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const postV1BatchesBatchIdRemoveHandler = defineHandler({
  param: z.object({ batch_id: SeIdSchema }),
  json: RemoveFromBatchRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const getV1CarriersHandler = defineHandler({ response: GetCarriersResponseBodySchema })

export const getV1CarriersCarrierIdHandler = defineHandler({
  param: z.object({ carrier_id: SeIdSchema }),
  response: GetCarrierByIdResponseBodySchema,
})

export const putV1CarriersCarrierIdAddFundsHandler = defineHandler({
  param: z.object({ carrier_id: SeIdSchema }),
  json: AddFundsToCarrierRequestBodySchema,
  response: AddFundsToCarrierResponseBodySchema,
})

export const getV1CarriersCarrierIdOptionsHandler = defineHandler({
  param: z.object({ carrier_id: SeIdSchema }),
  response: GetCarrierOptionsResponseBodySchema,
})

export const getV1CarriersCarrierIdPackagesHandler = defineHandler({
  param: z.object({ carrier_id: SeIdSchema }),
  response: ListCarrierPackageTypesResponseBodySchema,
})

export const getV1CarriersCarrierIdServicesHandler = defineHandler({
  param: z.object({ carrier_id: SeIdSchema }),
  response: ListCarrierServicesResponseBodySchema,
})

export const postV1ConnectionsCarriersCarrierNameHandler = defineHandler({
  param: z.object({ carrier_name: CarrierNameSchema }),
  json: ConnectCarrierRequestBodySchema,
  response: ConnectCarrierResponseBodySchema,
})

export const deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler = defineHandler({
  param: z.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: z.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
  response: GetCarrierSettingsResponseBodySchema,
})

export const putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler = defineHandler({
  param: z.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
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
  param: z.object({ subdir: z.string(), filename: z.string(), dir: z.string() }),
  query: z.object({
    download: z.string().exactOptional(),
    rotation: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getV1EnvironmentWebhooksHandler = defineHandler({
  response: ListWebhooksResponseBodySchema,
})

export const postV1EnvironmentWebhooksHandler = defineHandler({
  json: CreateWebhookRequestBodySchema,
  response: CreateWebhookResponseBodySchema,
})

export const getV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: SeIdSchema }),
  response: GetWebhookByIdResponseBodySchema,
})

export const putV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: SeIdSchema }),
  json: UpdateWebhookRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1EnvironmentWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: SeIdSchema }),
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
  query: z.object({
    label_status: LabelStatusSchema.exactOptional(),
    service_code: ServiceCodeSchema.exactOptional(),
    carrier_id: SeIdSchema.exactOptional(),
    tracking_number: z.string().min(1).exactOptional(),
    batch_id: SeIdSchema.exactOptional(),
    rate_id: SeIdSchema.exactOptional(),
    shipment_id: SeIdSchema.exactOptional(),
    warehouse_id: SeIdSchema.exactOptional(),
    created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(25)
      .exactOptional(),
    sort_dir: SortDirSchema.default('desc').exactOptional(),
    sort_by: z.enum(['modified_at', 'created_at']).default('created_at').exactOptional(),
  }),
  response: ListLabelsResponseBodySchema,
})

export const postV1LabelsHandler = defineHandler({
  json: CreateLabelRequestBodySchema,
  response: CreateLabelResponseBodySchema,
})

export const getV1LabelsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: z.object({ external_shipment_id: z.string() }),
  query: z.object({ label_download_type: LabelDownloadTypeSchema.exactOptional() }),
  response: GetLabelByExternalShipmentIdResponseBodySchema,
})

export const postV1LabelsRatesRateIdHandler = defineHandler({
  param: z.object({ rate_id: SeIdSchema }),
  json: CreateLabelFromRateRequestBodySchema,
  response: CreateLabelFromRateResponseBodySchema,
})

export const postV1LabelsShipmentShipmentIdHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema }),
  json: CreateLabelFromShipmentRequestBodySchema,
  response: CreateLabelFromShipmentResponseBodySchema,
})

export const getV1LabelsLabelIdHandler = defineHandler({
  param: z.object({ label_id: SeIdSchema }),
  query: z.object({ label_download_type: LabelDownloadTypeSchema.exactOptional() }),
  response: GetLabelByIdResponseBodySchema,
})

export const postV1LabelsLabelIdReturnHandler = defineHandler({
  param: z.object({ label_id: SeIdSchema }),
  json: CreateReturnLabelRequestBodySchema,
  response: CreateReturnLabelResponseBodySchema,
})

export const getV1LabelsLabelIdTrackHandler = defineHandler({
  param: z.object({ label_id: SeIdSchema }),
  response: GetTrackingLogFromLabelResponseBodySchema,
})

export const putV1LabelsLabelIdVoidHandler = defineHandler({
  param: z.object({ label_id: SeIdSchema }),
  response: VoidLabelResponseBodySchema,
})

export const getV1ManifestsHandler = defineHandler({
  query: z.object({
    warehouse_id: SeIdSchema.exactOptional(),
    ship_date_start: z.iso.datetime({ offset: true }).exactOptional(),
    ship_date_end: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    carrier_id: SeIdSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(25)
      .exactOptional(),
    label_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^se(-[a-z0-9]+)+$/)
            .min(1)
            .max(25)
            .meta({
              description:
                'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
              examples: ['se-28529731'],
            }),
        ),
      )
      .meta({ description: 'Array of label ids' })
      .exactOptional(),
  }),
  response: ListManifestsResponseBodySchema,
})

export const postV1ManifestsHandler = defineHandler({
  json: CreateManifestRequestBodySchema,
  response: CreateManifestResponseBodySchema,
})

export const getV1ManifestsRequestsManifestRequestIdHandler = defineHandler({
  param: z.object({ manifest_request_id: SeIdSchema }),
  response: CreateManifestResponseBodySchema,
})

export const getV1ManifestsManifestIdHandler = defineHandler({
  param: z.object({ manifest_id: SeIdSchema }),
  response: GetManifestByIdResponseBodySchema,
})

export const getV1PackagesHandler = defineHandler({ response: ListPackageTypesResponseBodySchema })

export const postV1PackagesHandler = defineHandler({
  json: CreatePackageTypeRequestBodySchema,
  response: CreatePackageTypeResponseBodySchema,
})

export const getV1PackagesPackageIdHandler = defineHandler({
  param: z.object({ package_id: SeIdSchema }),
  response: GetPackageTypeByIdResponseBodySchema,
})

export const putV1PackagesPackageIdHandler = defineHandler({
  param: z.object({ package_id: SeIdSchema }),
  json: UpdatePackageTypeRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1PackagesPackageIdHandler = defineHandler({
  param: z.object({ package_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1PickupsHandler = defineHandler({
  query: z.object({
    carrier_id: SeIdSchema.exactOptional(),
    warehouse_id: SeIdSchema.exactOptional(),
    created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(25)
      .exactOptional(),
  }),
  response: GetPickupsResponseBodySchema,
})

export const postV1PickupsHandler = defineHandler({
  json: SchedulePickupRequestBodySchema,
  response: SchedulePickupResponseBodySchema,
})

export const getV1PickupsPickupIdHandler = defineHandler({
  param: z.object({ pickup_id: PickupResourceIdSchema }),
  response: GetPickupByIdResponseBodySchema,
})

export const deleteV1PickupsPickupIdHandler = defineHandler({
  param: z.object({ pickup_id: PickupResourceIdSchema }),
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
  param: z.object({ rate_id: SeIdSchema }),
  response: GetRateByIdResponseBodySchema,
})

export const postV1ServicePointsListHandler = defineHandler({
  json: GetServicePointsRequestSchema,
  response: ListServicePointsResponseBodySchema,
})

export const getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler = defineHandler({
  param: z.object({
    carrier_code: z.string().min(1),
    country_code: z.string().length(2),
    service_point_id: z.string(),
  }),
  response: GetServicePointByIdResponseBodySchema,
})

export const getV1ShipmentsHandler = defineHandler({
  query: z.object({
    shipment_status: ShipmentStatusSchema.exactOptional(),
    batch_id: SeIdSchema.exactOptional(),
    tag: z.string().min(1).exactOptional(),
    created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    modified_at_start: z.iso.datetime({ offset: true }).exactOptional(),
    modified_at_end: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(25)
      .exactOptional(),
    sales_order_id: z.string().exactOptional(),
    sort_dir: SortDirSchema.default('desc').exactOptional(),
    sort_by: ShipmentsSortBySchema.exactOptional(),
  }),
  response: ListShipmentsResponseBodySchema,
})

export const postV1ShipmentsHandler = defineHandler({
  json: CreateShipmentsRequestBodySchema,
  response: CreateShipmentsResponseBodySchema,
})

export const getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler = defineHandler({
  param: z.object({ external_shipment_id: z.string() }),
  response: GetShipmentByExternalIdResponseBodySchema,
})

export const putV1ShipmentsRecognizeHandler = defineHandler({
  json: ParseShipmentRequestBodySchema,
  response: ParseShipmentResponseBodySchema,
})

export const getV1ShipmentsShipmentIdHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema }),
  response: GetShipmentByIdResponseBodySchema,
})

export const putV1ShipmentsShipmentIdHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema }),
  json: UpdateShipmentRequestBodySchema,
  response: UpdateShipmentResponseBodySchema,
})

export const putV1ShipmentsShipmentIdCancelHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1ShipmentsShipmentIdRatesHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema }),
  query: z.object({ created_at_start: z.iso.datetime({ offset: true }).exactOptional() }),
  response: ListShipmentRatesResponseBodySchema,
})

export const postV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  response: TagShipmentResponseBodySchema,
})

export const deleteV1ShipmentsShipmentIdTagsTagNameHandler = defineHandler({
  param: z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const getV1TagsHandler = defineHandler({ response: ListTagsResponseBodySchema })

export const postV1TagsTagNameHandler = defineHandler({
  param: z.object({ tag_name: TagNameSchema }),
  response: CreateTagResponseBodySchema,
})

export const deleteV1TagsTagNameHandler = defineHandler({
  param: z.object({ tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const putV1TagsTagNameNewTagNameHandler = defineHandler({
  param: z.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
  response: EmptyResponseBodySchema,
})

export const postV1TokensEphemeralHandler = defineHandler({
  query: z.object({ redirect: RedirectSchema.exactOptional() }),
  response: TokensGetEphemeralTokenResponseBodyYamlSchema,
})

export const getV1TrackingHandler = defineHandler({
  query: z.object({
    carrier_code: z.string().min(1).exactOptional(),
    tracking_number: z.string().min(1).exactOptional(),
  }),
  response: GetTrackingLogResponseBodySchema,
})

export const postV1TrackingStartHandler = defineHandler({
  query: z.object({
    carrier_code: z.string().min(1).exactOptional(),
    tracking_number: z.string().min(1).exactOptional(),
  }),
  response: EmptyResponseBodySchema,
})

export const postV1TrackingStopHandler = defineHandler({
  query: z.object({
    carrier_code: z.string().min(1).exactOptional(),
    tracking_number: z.string().min(1).exactOptional(),
  }),
  response: EmptyResponseBodySchema,
})

export const getV1WarehousesHandler = defineHandler({ response: ListWarehousesResponseBodySchema })

export const postV1WarehousesHandler = defineHandler({
  json: CreateWarehouseRequestBodySchema,
  response: CreateWarehouseResponseBodySchema,
})

export const getV1WarehousesWarehouseIdHandler = defineHandler({
  param: z.object({ warehouse_id: SeIdSchema }),
  response: GetWarehouseByIdResponseBodySchema,
})

export const putV1WarehousesWarehouseIdHandler = defineHandler({
  param: z.object({ warehouse_id: SeIdSchema }),
  json: UpdateWarehouseRequestBodySchema,
  response: EmptyResponseBodySchema,
})

export const deleteV1WarehousesWarehouseIdHandler = defineHandler({
  param: z.object({ warehouse_id: SeIdSchema }),
  response: EmptyResponseBodySchema,
})

export const putV1WarehousesWarehouseIdSettingsHandler = defineHandler({
  param: z.object({ warehouse_id: SeIdSchema }),
  json: UpdateWarehouseSettingsRequestBodySchema,
  response: EmptyResponseBodySchema,
})
