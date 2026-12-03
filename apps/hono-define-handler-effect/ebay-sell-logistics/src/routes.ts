import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html" title="https://www.iso.org" target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CurrencyCodeEnum\'>eBay API documentation</a>',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The monetary amount in the specified <b>currency</b>.',
    }),
  ),
}).annotate({
  description:
    'A complex type that describes the value of a monetary amount as represented by a global currency.',
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AdditionalOptionSchema = Schema.Struct({
  additionalCost: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The monetary cost of the additional shipping option identified by the <b>optionType</b> field.',
    }),
  ),
  optionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a shipping option that can be purchased in addition to the base shipping cost of this rate. The value supplied in this field must match exactly the option name as supplied by the selected rate.',
    }),
  ),
}).annotate({
  description:
    'This complex type contains information about a shipping option that can be purchased in addition to the base shipping cost of a recommended rate. Additional options for each rate are defined, named, and offered by the selected shipping carrier. Examples include shipping insurance or the requirement for a recipient signature.',
})

export type AdditionalOption = Schema.Schema.Type<typeof AdditionalOptionSchema>

export const ContactAddressSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first line of the street address.' }),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The second line of the street address. Use this field for additional address information, such as a suite or apartment number.',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city in which the address is located.' }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country of the address, represented as two-letter <a href="https://www.iso.org/iso-3166-country-codes.html" title="https://www.iso.org" target="_blank">ISO 3166</a> country code. For example, <code>US</code> represents the United States and <code>DE</code> represents Germany. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
    }),
  ),
  county: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The county (not country) in which the address is located. Counties typically contain multiple cities or towns.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code of the address.' }),
  ),
  stateOrProvince: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state or province in which the address is located. States and provinces often contain multiple counties.',
    }),
  ),
}).annotate({ description: 'This complex type specifies the details of a geographical address.' })

export type ContactAddress = Schema.Schema.Type<typeof ContactAddressSchema>

export const PhoneNumberSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'A telephone number.' })),
}).annotate({
  description: 'This complex type contains a string field representing a telephone number.',
})

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ContactSchema = Schema.Struct({
  companyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company name with which the contact is associated.',
    }),
  ),
  contactAddress: Schema.optionalKey(
    ContactAddressSchema.annotate({
      description: "The details of the contact's geographical address.",
    }),
  ),
  fullName: Schema.optionalKey(Schema.String.annotate({ description: "The contact's full name." })),
  primaryPhone: Schema.optionalKey(
    PhoneNumberSchema.annotate({ description: "The contact's primary telephone number." }),
  ),
}).annotate({
  description: 'This complex type contains contact information for an individual buyer or seller.',
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CreateShipmentFromQuoteRequestSchema = Schema.Struct({
  additionalOptions: Schema.optionalKey(
    Schema.Array(AdditionalOptionSchema).annotate({
      description:
        "Supply a list of one or more shipping options that the seller wants to purchase for this shipment.  <br><br>The <b>baseShippingCost</b> field that's associated with the selected shipping rate is the cost of the base service offered in the rate. In addition to the base service, sellers can add additional shipping services to the base service. Shipping options include things such as shipping insurance or a recipient's signature upon delivery. The cost of any added services is summed with the base shipping cost to determine the final cost for the shipment. All options added to the shipment must be chosen from the set of shipping options offered with the selected rate.",
    }),
  ),
  labelCustomMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional text to be printed on the shipping label if the selected shipping carrier supports custom messages on their labels.',
    }),
  ),
  labelSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller\'s desired label size. Any supplied value is applied only if the shipping carrier supports multiple label sizes, otherwise the carrier\'s default label size is used.  <br><brCurrently, the only valid value is: <code>4"x6"</code>',
    }),
  ),
  rateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eBay-assigned ID of the shipping rate that the seller selected for the shipment. This value is generated by a call to <b>createShippingQuote</b> and is returned in the <b>rates.rateId</b> field.',
    }),
  ),
  returnTo: Schema.optionalKey(
    ContactSchema.annotate({
      description:
        'The optional return address and contact details for the shipment. The return address is printed on the shipping label. If not specified, the return address defaults to the <b>shipFrom</b> address returned in shipping quote. ',
    }),
  ),
  shippingQuoteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-assigned ID of the shipping quote that was generated by a call to <b>createShippingQuote</b>.',
    }),
  ),
}).annotate({
  description:
    'This complex type contains the request payload for the <b>createFromShippingQuote</b> method.',
})

export type CreateShipmentFromQuoteRequest = Schema.Schema.Type<
  typeof CreateShipmentFromQuoteRequestSchema
>

export const DimensionsSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numeric value of the height of the package.' }),
  ),
  length: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numeric value of the length of the package.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of measure used to express the height, length, and width of the package. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:LengthUnitOfMeasureEnum'>eBay API documentation</a>",
    }),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numeric value of the width of the package.' }),
  ),
}).annotate({ description: 'This complex type defines the dimensions of a package to be shipped.' })

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the entity that threw the error.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A description of the error.' })),
}).annotate({ description: 'Container for an error parameter.' })

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The category type for this error or warning. It takes a string that can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the domain containing the service or application.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An end user and app-developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
    }),
  ),
}).annotate({ description: 'A container that defines the elements of error and warning message.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const OrderSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The e-commerce platform or environment where the order was created. Use the value <code>EBAY</code> to get the rates available for eBay orders.',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of the order supplied by the channel of origin. For eBay orders, this would be the <b>orderId</b>.',
    }),
  ),
}).annotate({
  description:
    'This complex type defines an order from which a seller is including one or more line items in a single package to be shipped.',
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const WeightSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of measurement used to specify the weight of a shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If the English system of measurement is being used, the applicable values for weight units are <code>POUND</code> and <code>OUNCE</CODE>. If the metric system of measurement is being used, the applicable values for weight units are <code>KILOGRAM</code> and <code>GRAM</code>. The metric system is used by most countries outside of the US. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:WeightUnitOfMeasureEnum'>eBay API documentation</a>",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The numeric value of the weight of the package, as measured by the value of <b>unit</b>.',
    }),
  ),
}).annotate({
  description:
    'This complex type contains information about the weight of an object such as a shipping package.',
})

export type Weight = Schema.Schema.Type<typeof WeightSchema>

export const PackageSpecificationSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({
      description:
        'Declares the height, length, width, and unit of measure for the package to be shipped.',
    }),
  ),
  weight: Schema.optionalKey(
    WeightSchema.annotate({ description: 'Declares the weight of the package.' }),
  ),
}).annotate({ description: 'This complex type specifies the dimensions and weight of a package.' })

export type PackageSpecification = Schema.Schema.Type<typeof PackageSpecificationSchema>

export const PickupSlotSchema = Schema.Struct({
  pickupSlotEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the pickup slot ends, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
    }),
  ),
  pickupSlotId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Seller-defined name for the pickup slot. <!-- Max characters? -->',
    }),
  ),
  pickupSlotStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the pickup slot begins, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
    }),
  ),
  pickupSlotTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone of the pickup location, returned as <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a> ID (also know as an Olson time zone ID).',
    }),
  ),
}).annotate({ description: 'This complex type defines a time window for the pickup of a package.' })

export type PickupSlot = Schema.Schema.Type<typeof PickupSlotSchema>

export const PurchasedRateSchema = Schema.Struct({
  additionalOptions: Schema.optionalKey(
    Schema.Array(AdditionalOptionSchema).annotate({
      description:
        'An list of additional, optional features that have been purchased for the shipment.',
    }),
  ),
  baseShippingCost: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the "base cost" for the shipment as set by the given carrier for the specified service. This cost excludes any addition costs accrued from the addition of any optional shipping options.',
    }),
  ),
  destinationTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone of the destination according to <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a>. For example, "America/Los_Angeles".',
    }),
  ),
  maxEstimatedDeliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string value representing maximum (latest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
    }),
  ),
  minEstimatedDeliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string value representing minimum (earliest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a>ISO 8601</a> UTC string.',
    }),
  ),
  pickupNetworks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of pickup networks compatible with the shipping service.',
    }),
  ),
  pickupSlotId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This unique eBay-assigned ID value is returned only if the shipment has been configured for a scheduled pickup.',
    }),
  ),
  pickupType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of pickup or drop off configured for the shipment. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
    }),
  ),
  rateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eBay-generated ID of the shipping rate that the seller has chosen to purchase for the shipment.',
    }),
  ),
  shippingCarrierCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID code for the carrier that was selected for the package shipment.',
    }),
  ),
  shippingCarrierName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the shipping carrier.' }),
  ),
  shippingQuoteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-generated ID of the <i>shipping quote</i> from which the seller selected a shipping rate (<b>rateId</b>).',
    }),
  ),
  shippingServiceCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String ID code for the shipping service selected for the package shipment. This is a service that the shipping carrier supplies.',
    }),
  ),
  shippingServiceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the shipping service.' }),
  ),
  totalShippingCost: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The total shipping cost, which is the sum cost of the base shipping cost and the cost of all the selected shipping options.',
    }),
  ),
}).annotate({
  description:
    'The "rate" that has been selected and purchased for the shipment, as referenced by the <b>rateId</b> value.',
})

export type PurchasedRate = Schema.Schema.Type<typeof PurchasedRateSchema>

export const RateSchema = Schema.Struct({
  additionalOptions: Schema.optionalKey(
    Schema.Array(AdditionalOptionSchema).annotate({
      description:
        'Contains service and pricing information for one or more shipping options that are offered by the carrier and can be purchased in addition to the base shipping service provided by this rate. Shipping options can include items such as <code>INSURANCE</code> and <code>SIGNATURE</code>.',
    }),
  ),
  baseShippingCost: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'A live quote for the cost that the carrier (identified by <b>shippingCarrierCode</b>) is charging for the shipping service being offered (identified by <b>shippingServiceCode</b>), excluding any additional shipping options.',
    }),
  ),
  destinationTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the time zone region, as defined in the <a href="http://www.iana.org/time-zones"  target="_blank">IANA Time Zone Database</a>, to which the package is being shipped.  <br><br>Delivery dates are calculated relative to this time zone.  <br><br><span class="tablenote"><strong>Note:</strong> This is different from a Coordinated Universal Time (UTC) offset. For example, the <i>America/Los_Angeles</i> time zone identifies a region with the UTC standard time offset of <code>-08:00</code>, but so do several other time zones, including <i>America/Tijuana</i>,<i>America/Dawson</i>, and <i>Pacific/Pitcairn</i>.</span>',
    }),
  ),
  maxEstimatedDeliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest stated date and time the shipment will be delivered at this rate.  <br><br>The time stamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
    }),
  ),
  minEstimatedDeliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The estimated earliest date and time the shipment will be delivered at this rate. The time stamp is formatted as an ISO 8601 UTC string.',
    }),
  ),
  pickupNetworks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of pickup networks compatible with the shipping service.',
    }),
  ),
  pickupSlots: Schema.optionalKey(
    Schema.Array(PickupSlotSchema).annotate({
      description: 'A list of available pickup slots for the package.',
    }),
  ),
  pickupType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of pickup or drop-off service associated with the <b>pickupSlots</b> time frames. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
    }),
  ),
  rateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique eBay-assigned ID for this shipping rate.' }),
  ),
  rateRecommendation: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:RateRecommendationEnum'>eBay API documentation</a>",
      }),
    ).annotate({
      description:
        "A list of reasons this rate is recommended. Available values are: <ul> <li><code>BUYER_CHOSEN</code> &mdash; The rate meets or exceeds the requirements of the buyer's preferred shipping option.</li> <li><code>CHEAPEST_ON_TIME</code> &mdash; The rate is the cheapest rate available that will provide delivery within the seller's time frame commitment.</li>  <li><code>EBAY_PLUS_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Plus program.</li> <li><code>FASTEST_ON_TIME</code> &mdash; The rate has the fastest shipping time, and will provide delivery within the seller's time frame commitment.</li> <li><code>GUARANTEED_DELIVERY_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Guaranteed Delivery program.</li></ul>",
    }),
  ),
  shippingCarrierCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code name of the shipping carrier who will provide the service identified by <b>shippingServiceCode</b>.',
    }),
  ),
  shippingCarrierName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The common name of the shipping carrier.' }),
  ),
  shippingServiceCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code name of the shipping service to be provided by the carrier identified by <b>shippingCarrierCode</b>.',
    }),
  ),
  shippingServiceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The common name of the shipping service.' }),
  ),
}).annotate({
  description:
    "This complex type contains live quote information about a shipping service that's available for a given shipping quote request, including the shipping carrier and service, delivery window, shipping cost, and additional shipping options.",
})

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const ShipmentCancellationSchema = Schema.Struct({
  cancellationRequestedDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time and date the request was made to cancel the shipment, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
    }),
  ),
  cancellationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This enum specifies the current cancellation status of a shipment, if a cancellation request has been made. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:ShipmentCancellationStatusEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({
  description:
    'This type defines a shipment cancellation by the date and time the cancellation request was made and the current status of the request.',
})

export type ShipmentCancellation = Schema.Schema.Type<typeof ShipmentCancellationSchema>

export const ShipmentSchema = Schema.Struct({
  cancellation: Schema.optionalKey(
    ShipmentCancellationSchema.annotate({
      description: 'Cancellation status for the package, if one exists.',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the shipment was created, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
    }),
  ),
  labelCustomMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If supported by the selected shipping carrier, this field can contain optional seller text to be printed on the shipping label.',
    }),
  ),
  labelDownloadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The direct URL the seller can use to download an image of the shipping label. By default, the file format is PDF. See <a href="/api-docs/sell/logistics/resources/shipment/methods/downloadLabelFile">downloadLabelFile</a> for requesting different response file formats.',
    }),
  ),
  labelSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seller\'s desired label size. The support for multi-sized labels is shipping-carrier specific and if the size requested in the <b>creaateFromShippingQuote</b> call matches a size the carrier supports, the value will be represented here in the shipment. <br><br>Currently, the only valid value is: <code>4"x6"</code>',
    }),
  ),
  orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({
      description:
        'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
    }),
  ),
  packageSpecification: Schema.optionalKey(
    PackageSpecificationSchema.annotate({
      description: 'The weight and dimensions of the package.',
    }),
  ),
  rate: Schema.optionalKey(
    PurchasedRateSchema.annotate({
      description:
        'The shipping rate that the seller has chosen to purchase for this shipment. Each rate, identified by a <b>rateId</b>, contains the offered base service, options, and shipping parameters that were selected for the package shipment.',
    }),
  ),
  returnTo: Schema.optionalKey(
    ContactSchema.annotate({
      description:
        'The address and contact details that should be used for item returns. Sellers have the option to define a return address that is different from their <b>shipFrom</b> address. If not specified, the return address defaults to the <b>shipFrom</b> address in the shipping quote.',
    }),
  ),
  shipFrom: Schema.optionalKey(
    ContactSchema.annotate({
      description: 'The address and contact details for the origin of the package shipment.',
    }),
  ),
  shipTo: Schema.optionalKey(
    ContactSchema.annotate({
      description: 'The address and contact details for the destination of the shipment.',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-assigned ID for the shipment. The ID is generated when the shipment is created by a call to <b>createFromShippingQuote</b>.',
    }),
  ),
  shipmentTrackingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique carrier-assigned ID string that can be used to track the shipment.',
    }),
  ),
}).annotate({
  description:
    'This complex type defines a shipment for a specific package (for example, a box or letter). Shipments are always linked to a purchased shipping label. ',
})

export type Shipment = Schema.Schema.Type<typeof ShipmentSchema>

export const ShippingQuoteSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time this quote was created, expressed as an ISO 8601 UTC string.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last date and time that this quote will be honored, expressed as an ISO 8601 UTC string. After this time the quote expires and the expressed rates can no longer be purchased.',
    }),
  ),
  orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({
      description:
        'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
    }),
  ),
  packageSpecification: Schema.optionalKey(
    PackageSpecificationSchema.annotate({
      description: 'The weight and dimensions of the package covered by this shipping quote.',
    }),
  ),
  rates: Schema.optionalKey(
    Schema.Array(RateSchema).annotate({
      description:
        "A list of <i>rates</i> where each rate, as identified by a <b>rateId</b>, contains information about a specific shipping service offered by a carrier.  Rates include shipping carrier and service, the to and from locations, the pickup and delivery windows, the seller's shipping parameters, the service constraints, and the cost for the base service and a list of additional shipping options.  <br><br>Each rate offered is supported by a label service where you can purchase the rate, and associated shipping label, via a call to <b>createFromShippingQuote</b>.",
    }),
  ),
  shipFrom: Schema.optionalKey(
    ContactSchema.annotate({
      description: 'The address and contact details for the origin of the shipment.',
    }),
  ),
  shipTo: Schema.optionalKey(
    ContactSchema.annotate({
      description:
        'The address and contact details for the origin of the shipment.  <!-- which address should this be for a GSP shipment?-->',
    }),
  ),
  shippingQuoteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique eBay-assigned ID for this shipping quote. The value of this field is associated with a specific package, based on its origin, destination, and size.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'A list of any warnings triggered by the request.',
    }),
  ),
}).annotate({
  description:
    'This complex type describes a "shipping quote," which contains the parameters for a package shipment. The shipping quote contains a list of "live quotes" or <i>rates</i> for the shipment. Rates are offerd by a carrier for a particular service, of set of services, for shipping the package. Included in the shipping quote are the package specifications, the shipment\'s origin and destination addresses, and the shipping parameters specified by the seller.  <br><br>Use the <b>rateId</b> value to select the specific service you want when you create a shipment by calling <b>createFromShippingQuote</b>.',
})

export type ShippingQuote = Schema.Schema.Type<typeof ShippingQuoteSchema>

export const ShippingQuoteRequestSchema = Schema.Struct({
  orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({
      description:
        'A seller-defined list that contains information about the orders in the package. This allows sellers to include information about the line items in the package with the shipment information.  <br><br>A package can contain any number of line items from one or more orders, providing they all ship in the same package.  <br><br><b>Maximum list size:</b> 10',
    }),
  ),
  packageSpecification: Schema.optionalKey(
    PackageSpecificationSchema.annotate({
      description: 'Declares the weight and dimensions of the package.',
    }),
  ),
  shipFrom: Schema.optionalKey(
    ContactSchema.annotate({
      description: 'The address and contact details pertaining to the origin of the shipment.',
    }),
  ),
  shipTo: Schema.optionalKey(
    ContactSchema.annotate({
      description:
        "The address and contact details pertaining to the shipment's destination.  <!--<br><br>If you are using eBay's Global Shipping Program (GSP) to ship internationally, supply the address to -->",
    }),
  ),
}).annotate({
  description:
    'This complex type defines the request body for <b>createShippingQuote</b>. Sellers <i>request a quote</i> for a shipment by defining the "To" and "From" addresses for the package, plus the package\'s size.  <br><br>Carriers respond by offering up a "rate" for the service of theirs that best fits seller\'s needs.',
})

export type ShippingQuoteRequest = Schema.Schema.Type<typeof ShippingQuoteRequestSchema>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.logistics':
          ' This scope would allow signed in user to access Logistics information.',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postShipmentCreateFromShippingQuoteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    CreateShipmentFromQuoteRequestSchema.annotate({
      description: 'The create shipment from quote request.',
    }),
  ),
  response: Schema.toStandardSchemaV1(ShipmentSchema),
})

export const getShipmentShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(ShipmentSchema),
})

export const postShipmentShipmentIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(ShipmentSchema),
})

export const getShipmentShipmentIdDownloadLabelFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })),
})

export const postShippingQuoteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  json: Schema.toStandardSchemaV1(
    ShippingQuoteRequestSchema.annotate({
      description: 'The request object for <b>createShippingQuote</b>.',
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingQuoteSchema),
})

export const getShippingQuoteShippingQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shippingQuoteId: Schema.String })),
  response: Schema.toStandardSchemaV1(ShippingQuoteSchema),
})
