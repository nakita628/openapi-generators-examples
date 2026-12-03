import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html" title="https://www.iso.org" target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CurrencyCodeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The monetary amount in the specified <b>currency</b>.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that describes the value of a monetary amount as represented by a global currency.',
  })

export type Amount = z.infer<typeof AmountSchema>

export const AdditionalOptionSchema = z
  .object({
    additionalCost: AmountSchema.meta({
      description:
        'The monetary cost of the additional shipping option identified by the <b>optionType</b> field.',
    }).exactOptional(),
    optionType: z
      .string()
      .meta({
        description:
          'The name of a shipping option that can be purchased in addition to the base shipping cost of this rate. The value supplied in this field must match exactly the option name as supplied by the selected rate.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type contains information about a shipping option that can be purchased in addition to the base shipping cost of a recommended rate. Additional options for each rate are defined, named, and offered by the selected shipping carrier. Examples include shipping insurance or the requirement for a recipient signature.',
  })

export type AdditionalOption = z.infer<typeof AdditionalOptionSchema>

export const ContactAddressSchema = z
  .object({
    addressLine1: z
      .string()
      .meta({ description: 'The first line of the street address.' })
      .exactOptional(),
    addressLine2: z
      .string()
      .meta({
        description:
          'The second line of the street address. Use this field for additional address information, such as a suite or apartment number.',
      })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'The city in which the address is located.' })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The country of the address, represented as two-letter <a href="https://www.iso.org/iso-3166-country-codes.html" title="https://www.iso.org" target="_blank">ISO 3166</a> country code. For example, <code>US</code> represents the United States and <code>DE</code> represents Germany. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
      })
      .exactOptional(),
    county: z
      .string()
      .meta({
        description:
          'The county (not country) in which the address is located. Counties typically contain multiple cities or towns.',
      })
      .exactOptional(),
    postalCode: z.string().meta({ description: 'The postal code of the address.' }).exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The state or province in which the address is located. States and provinces often contain multiple counties.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This complex type specifies the details of a geographical address.' })

export type ContactAddress = z.infer<typeof ContactAddressSchema>

export const PhoneNumberSchema = z
  .object({ phoneNumber: z.string().meta({ description: 'A telephone number.' }).exactOptional() })
  .meta({
    description: 'This complex type contains a string field representing a telephone number.',
  })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ContactSchema = z
  .object({
    companyName: z
      .string()
      .meta({ description: 'The company name with which the contact is associated.' })
      .exactOptional(),
    contactAddress: ContactAddressSchema.meta({
      description: "The details of the contact's geographical address.",
    }).exactOptional(),
    fullName: z.string().meta({ description: "The contact's full name." }).exactOptional(),
    primaryPhone: PhoneNumberSchema.meta({
      description: "The contact's primary telephone number.",
    }).exactOptional(),
  })
  .meta({
    description:
      'This complex type contains contact information for an individual buyer or seller.',
  })

export type Contact = z.infer<typeof ContactSchema>

export const CreateShipmentFromQuoteRequestSchema = z
  .object({
    additionalOptions: z
      .array(AdditionalOptionSchema)
      .meta({
        description:
          "Supply a list of one or more shipping options that the seller wants to purchase for this shipment.  <br><br>The <b>baseShippingCost</b> field that's associated with the selected shipping rate is the cost of the base service offered in the rate. In addition to the base service, sellers can add additional shipping services to the base service. Shipping options include things such as shipping insurance or a recipient's signature upon delivery. The cost of any added services is summed with the base shipping cost to determine the final cost for the shipment. All options added to the shipment must be chosen from the set of shipping options offered with the selected rate.",
      })
      .exactOptional(),
    labelCustomMessage: z
      .string()
      .meta({
        description:
          'Optional text to be printed on the shipping label if the selected shipping carrier supports custom messages on their labels.',
      })
      .exactOptional(),
    labelSize: z
      .string()
      .meta({
        description:
          'The seller\'s desired label size. Any supplied value is applied only if the shipping carrier supports multiple label sizes, otherwise the carrier\'s default label size is used.  <br><brCurrently, the only valid value is: <code>4"x6"</code>',
      })
      .exactOptional(),
    rateId: z
      .string()
      .meta({
        description:
          'The eBay-assigned ID of the shipping rate that the seller selected for the shipment. This value is generated by a call to <b>createShippingQuote</b> and is returned in the <b>rates.rateId</b> field.',
      })
      .exactOptional(),
    returnTo: ContactSchema.meta({
      description:
        'The optional return address and contact details for the shipment. The return address is printed on the shipping label. If not specified, the return address defaults to the <b>shipFrom</b> address returned in shipping quote. ',
    }).exactOptional(),
    shippingQuoteId: z
      .string()
      .meta({
        description:
          'The unique eBay-assigned ID of the shipping quote that was generated by a call to <b>createShippingQuote</b>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type contains the request payload for the <b>createFromShippingQuote</b> method.',
  })

export type CreateShipmentFromQuoteRequest = z.infer<typeof CreateShipmentFromQuoteRequestSchema>

export const DimensionsSchema = z
  .object({
    height: z
      .string()
      .meta({ description: 'The numeric value of the height of the package.' })
      .exactOptional(),
    length: z
      .string()
      .meta({ description: 'The numeric value of the length of the package.' })
      .exactOptional(),
    unit: z
      .string()
      .meta({
        description:
          "The unit of measure used to express the height, length, and width of the package. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:LengthUnitOfMeasureEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    width: z
      .string()
      .meta({ description: 'The numeric value of the width of the package.' })
      .exactOptional(),
  })
  .meta({ description: 'This complex type defines the dimensions of a package to be shipped.' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const ErrorParameterSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the entity that threw the error.' })
      .exactOptional(),
    value: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
  })
  .meta({ description: 'Container for an error parameter.' })

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          'The category type for this error or warning. It takes a string that can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Name of the domain containing the service or application.' })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({
        description:
          'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
      })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({
        description:
          "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
      })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({
        description:
          'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "An end user and app-developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({
        description:
          'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
      })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A container that defines the elements of error and warning message.' })

export type Error = z.infer<typeof ErrorSchema>

export const OrderSchema = z
  .object({
    channel: z
      .string()
      .meta({
        description:
          'The e-commerce platform or environment where the order was created. Use the value <code>EBAY</code> to get the rates available for eBay orders.',
      })
      .exactOptional(),
    orderId: z
      .string()
      .meta({
        description:
          'The unique ID of the order supplied by the channel of origin. For eBay orders, this would be the <b>orderId</b>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines an order from which a seller is including one or more line items in a single package to be shipped.',
  })

export type Order = z.infer<typeof OrderSchema>

export const WeightSchema = z
  .object({
    unit: z
      .string()
      .meta({
        description:
          "The unit of measurement used to specify the weight of a shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If the English system of measurement is being used, the applicable values for weight units are <code>POUND</code> and <code>OUNCE</CODE>. If the metric system of measurement is being used, the applicable values for weight units are <code>KILOGRAM</code> and <code>GRAM</code>. The metric system is used by most countries outside of the US. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:WeightUnitOfMeasureEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The numeric value of the weight of the package, as measured by the value of <b>unit</b>.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type contains information about the weight of an object such as a shipping package.',
  })

export type Weight = z.infer<typeof WeightSchema>

export const PackageSpecificationSchema = z
  .object({
    dimensions: DimensionsSchema.meta({
      description:
        'Declares the height, length, width, and unit of measure for the package to be shipped.',
    }).exactOptional(),
    weight: WeightSchema.meta({
      description: 'Declares the weight of the package.',
    }).exactOptional(),
  })
  .meta({ description: 'This complex type specifies the dimensions and weight of a package.' })

export type PackageSpecification = z.infer<typeof PackageSpecificationSchema>

export const PickupSlotSchema = z
  .object({
    pickupSlotEndTime: z
      .string()
      .meta({
        description:
          'The date and time the pickup slot ends, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      })
      .exactOptional(),
    pickupSlotId: z
      .string()
      .meta({ description: 'Seller-defined name for the pickup slot. <!-- Max characters? -->' })
      .exactOptional(),
    pickupSlotStartTime: z
      .string()
      .meta({
        description:
          'The date and time the pickup slot begins, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
      })
      .exactOptional(),
    pickupSlotTimeZone: z
      .string()
      .meta({
        description:
          'The time zone of the pickup location, returned as <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a> ID (also know as an Olson time zone ID).',
      })
      .exactOptional(),
  })
  .meta({ description: 'This complex type defines a time window for the pickup of a package.' })

export type PickupSlot = z.infer<typeof PickupSlotSchema>

export const PurchasedRateSchema = z
  .object({
    additionalOptions: z
      .array(AdditionalOptionSchema)
      .meta({
        description:
          'An list of additional, optional features that have been purchased for the shipment.',
      })
      .exactOptional(),
    baseShippingCost: AmountSchema.meta({
      description:
        'The amount of the "base cost" for the shipment as set by the given carrier for the specified service. This cost excludes any addition costs accrued from the addition of any optional shipping options.',
    }).exactOptional(),
    destinationTimeZone: z
      .string()
      .meta({
        description:
          'The time zone of the destination according to <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a>. For example, "America/Los_Angeles".',
      })
      .exactOptional(),
    maxEstimatedDeliveryDate: z
      .string()
      .meta({
        description:
          'A string value representing maximum (latest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      })
      .exactOptional(),
    minEstimatedDeliveryDate: z
      .string()
      .meta({
        description:
          'A string value representing minimum (earliest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a>ISO 8601</a> UTC string.',
      })
      .exactOptional(),
    pickupNetworks: z
      .array(z.string())
      .meta({ description: 'A list of pickup networks compatible with the shipping service.' })
      .exactOptional(),
    pickupSlotId: z
      .string()
      .meta({
        description:
          'This unique eBay-assigned ID value is returned only if the shipment has been configured for a scheduled pickup.',
      })
      .exactOptional(),
    pickupType: z
      .string()
      .meta({
        description:
          "The type of pickup or drop off configured for the shipment. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    rateId: z
      .string()
      .meta({
        description:
          'The eBay-generated ID of the shipping rate that the seller has chosen to purchase for the shipment.',
      })
      .exactOptional(),
    shippingCarrierCode: z
      .string()
      .meta({
        description: 'The ID code for the carrier that was selected for the package shipment.',
      })
      .exactOptional(),
    shippingCarrierName: z
      .string()
      .meta({ description: 'The name of the shipping carrier.' })
      .exactOptional(),
    shippingQuoteId: z
      .string()
      .meta({
        description:
          'The unique eBay-generated ID of the <i>shipping quote</i> from which the seller selected a shipping rate (<b>rateId</b>).',
      })
      .exactOptional(),
    shippingServiceCode: z
      .string()
      .meta({
        description:
          'String ID code for the shipping service selected for the package shipment. This is a service that the shipping carrier supplies.',
      })
      .exactOptional(),
    shippingServiceName: z
      .string()
      .meta({ description: 'The name of the shipping service.' })
      .exactOptional(),
    totalShippingCost: AmountSchema.meta({
      description:
        'The total shipping cost, which is the sum cost of the base shipping cost and the cost of all the selected shipping options.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The "rate" that has been selected and purchased for the shipment, as referenced by the <b>rateId</b> value.',
  })

export type PurchasedRate = z.infer<typeof PurchasedRateSchema>

export const RateSchema = z
  .object({
    additionalOptions: z
      .array(AdditionalOptionSchema)
      .meta({
        description:
          'Contains service and pricing information for one or more shipping options that are offered by the carrier and can be purchased in addition to the base shipping service provided by this rate. Shipping options can include items such as <code>INSURANCE</code> and <code>SIGNATURE</code>.',
      })
      .exactOptional(),
    baseShippingCost: AmountSchema.meta({
      description:
        'A live quote for the cost that the carrier (identified by <b>shippingCarrierCode</b>) is charging for the shipping service being offered (identified by <b>shippingServiceCode</b>), excluding any additional shipping options.',
    }).exactOptional(),
    destinationTimeZone: z
      .string()
      .meta({
        description:
          'The name of the time zone region, as defined in the <a href="http://www.iana.org/time-zones"  target="_blank">IANA Time Zone Database</a>, to which the package is being shipped.  <br><br>Delivery dates are calculated relative to this time zone.  <br><br><span class="tablenote"><strong>Note:</strong> This is different from a Coordinated Universal Time (UTC) offset. For example, the <i>America/Los_Angeles</i> time zone identifies a region with the UTC standard time offset of <code>-08:00</code>, but so do several other time zones, including <i>America/Tijuana</i>,<i>America/Dawson</i>, and <i>Pacific/Pitcairn</i>.</span>',
      })
      .exactOptional(),
    maxEstimatedDeliveryDate: z
      .string()
      .meta({
        description:
          'The latest stated date and time the shipment will be delivered at this rate.  <br><br>The time stamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      })
      .exactOptional(),
    minEstimatedDeliveryDate: z
      .string()
      .meta({
        description:
          'The estimated earliest date and time the shipment will be delivered at this rate. The time stamp is formatted as an ISO 8601 UTC string.',
      })
      .exactOptional(),
    pickupNetworks: z
      .array(z.string())
      .meta({ description: 'A list of pickup networks compatible with the shipping service.' })
      .exactOptional(),
    pickupSlots: z
      .array(PickupSlotSchema)
      .meta({ description: 'A list of available pickup slots for the package.' })
      .exactOptional(),
    pickupType: z
      .string()
      .meta({
        description:
          "The type of pickup or drop-off service associated with the <b>pickupSlots</b> time frames. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    rateId: z
      .string()
      .meta({ description: 'The unique eBay-assigned ID for this shipping rate.' })
      .exactOptional(),
    rateRecommendation: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:RateRecommendationEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          "A list of reasons this rate is recommended. Available values are: <ul> <li><code>BUYER_CHOSEN</code> &mdash; The rate meets or exceeds the requirements of the buyer's preferred shipping option.</li> <li><code>CHEAPEST_ON_TIME</code> &mdash; The rate is the cheapest rate available that will provide delivery within the seller's time frame commitment.</li>  <li><code>EBAY_PLUS_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Plus program.</li> <li><code>FASTEST_ON_TIME</code> &mdash; The rate has the fastest shipping time, and will provide delivery within the seller's time frame commitment.</li> <li><code>GUARANTEED_DELIVERY_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Guaranteed Delivery program.</li></ul>",
      })
      .exactOptional(),
    shippingCarrierCode: z
      .string()
      .meta({
        description:
          'The code name of the shipping carrier who will provide the service identified by <b>shippingServiceCode</b>.',
      })
      .exactOptional(),
    shippingCarrierName: z
      .string()
      .meta({ description: 'The common name of the shipping carrier.' })
      .exactOptional(),
    shippingServiceCode: z
      .string()
      .meta({
        description:
          'The code name of the shipping service to be provided by the carrier identified by <b>shippingCarrierCode</b>.',
      })
      .exactOptional(),
    shippingServiceName: z
      .string()
      .meta({ description: 'The common name of the shipping service.' })
      .exactOptional(),
  })
  .meta({
    description:
      "This complex type contains live quote information about a shipping service that's available for a given shipping quote request, including the shipping carrier and service, delivery window, shipping cost, and additional shipping options.",
  })

export type Rate = z.infer<typeof RateSchema>

export const ShipmentCancellationSchema = z
  .object({
    cancellationRequestedDate: z
      .string()
      .meta({
        description:
          'The time and date the request was made to cancel the shipment, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
      })
      .exactOptional(),
    cancellationStatus: z
      .string()
      .meta({
        description:
          "This enum specifies the current cancellation status of a shipment, if a cancellation request has been made. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:ShipmentCancellationStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This type defines a shipment cancellation by the date and time the cancellation request was made and the current status of the request.',
  })

export type ShipmentCancellation = z.infer<typeof ShipmentCancellationSchema>

export const ShipmentSchema = z
  .object({
    cancellation: ShipmentCancellationSchema.meta({
      description: 'Cancellation status for the package, if one exists.',
    }).exactOptional(),
    creationDate: z
      .string()
      .meta({
        description:
          'The date and time the shipment was created, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      })
      .exactOptional(),
    labelCustomMessage: z
      .string()
      .meta({
        description:
          'If supported by the selected shipping carrier, this field can contain optional seller text to be printed on the shipping label.',
      })
      .exactOptional(),
    labelDownloadUrl: z
      .string()
      .meta({
        description:
          'The direct URL the seller can use to download an image of the shipping label. By default, the file format is PDF. See <a href="/api-docs/sell/logistics/resources/shipment/methods/downloadLabelFile">downloadLabelFile</a> for requesting different response file formats.',
      })
      .exactOptional(),
    labelSize: z
      .string()
      .meta({
        description:
          'The seller\'s desired label size. The support for multi-sized labels is shipping-carrier specific and if the size requested in the <b>creaateFromShippingQuote</b> call matches a size the carrier supports, the value will be represented here in the shipment. <br><br>Currently, the only valid value is: <code>4"x6"</code>',
      })
      .exactOptional(),
    orders: z
      .array(OrderSchema)
      .meta({
        description:
          'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
      })
      .exactOptional(),
    packageSpecification: PackageSpecificationSchema.meta({
      description: 'The weight and dimensions of the package.',
    }).exactOptional(),
    rate: PurchasedRateSchema.meta({
      description:
        'The shipping rate that the seller has chosen to purchase for this shipment. Each rate, identified by a <b>rateId</b>, contains the offered base service, options, and shipping parameters that were selected for the package shipment.',
    }).exactOptional(),
    returnTo: ContactSchema.meta({
      description:
        'The address and contact details that should be used for item returns. Sellers have the option to define a return address that is different from their <b>shipFrom</b> address. If not specified, the return address defaults to the <b>shipFrom</b> address in the shipping quote.',
    }).exactOptional(),
    shipFrom: ContactSchema.meta({
      description: 'The address and contact details for the origin of the package shipment.',
    }).exactOptional(),
    shipTo: ContactSchema.meta({
      description: 'The address and contact details for the destination of the shipment.',
    }).exactOptional(),
    shipmentId: z
      .string()
      .meta({
        description:
          'The unique eBay-assigned ID for the shipment. The ID is generated when the shipment is created by a call to <b>createFromShippingQuote</b>.',
      })
      .exactOptional(),
    shipmentTrackingNumber: z
      .string()
      .meta({
        description: 'A unique carrier-assigned ID string that can be used to track the shipment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines a shipment for a specific package (for example, a box or letter). Shipments are always linked to a purchased shipping label. ',
  })

export type Shipment = z.infer<typeof ShipmentSchema>

export const ShippingQuoteSchema = z
  .object({
    creationDate: z
      .string()
      .meta({
        description:
          'The date and time this quote was created, expressed as an ISO 8601 UTC string.',
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The last date and time that this quote will be honored, expressed as an ISO 8601 UTC string. After this time the quote expires and the expressed rates can no longer be purchased.',
      })
      .exactOptional(),
    orders: z
      .array(OrderSchema)
      .meta({
        description:
          'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
      })
      .exactOptional(),
    packageSpecification: PackageSpecificationSchema.meta({
      description: 'The weight and dimensions of the package covered by this shipping quote.',
    }).exactOptional(),
    rates: z
      .array(RateSchema)
      .meta({
        description:
          "A list of <i>rates</i> where each rate, as identified by a <b>rateId</b>, contains information about a specific shipping service offered by a carrier.  Rates include shipping carrier and service, the to and from locations, the pickup and delivery windows, the seller's shipping parameters, the service constraints, and the cost for the base service and a list of additional shipping options.  <br><br>Each rate offered is supported by a label service where you can purchase the rate, and associated shipping label, via a call to <b>createFromShippingQuote</b>.",
      })
      .exactOptional(),
    shipFrom: ContactSchema.meta({
      description: 'The address and contact details for the origin of the shipment.',
    }).exactOptional(),
    shipTo: ContactSchema.meta({
      description:
        'The address and contact details for the origin of the shipment.  <!-- which address should this be for a GSP shipment?-->',
    }).exactOptional(),
    shippingQuoteId: z
      .string()
      .meta({
        description:
          'The unique eBay-assigned ID for this shipping quote. The value of this field is associated with a specific package, based on its origin, destination, and size.',
      })
      .exactOptional(),
    warnings: z
      .array(ErrorSchema)
      .meta({ description: 'A list of any warnings triggered by the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type describes a "shipping quote," which contains the parameters for a package shipment. The shipping quote contains a list of "live quotes" or <i>rates</i> for the shipment. Rates are offerd by a carrier for a particular service, of set of services, for shipping the package. Included in the shipping quote are the package specifications, the shipment\'s origin and destination addresses, and the shipping parameters specified by the seller.  <br><br>Use the <b>rateId</b> value to select the specific service you want when you create a shipment by calling <b>createFromShippingQuote</b>.',
  })

export type ShippingQuote = z.infer<typeof ShippingQuoteSchema>

export const ShippingQuoteRequestSchema = z
  .object({
    orders: z
      .array(OrderSchema)
      .meta({
        description:
          'A seller-defined list that contains information about the orders in the package. This allows sellers to include information about the line items in the package with the shipment information.  <br><br>A package can contain any number of line items from one or more orders, providing they all ship in the same package.  <br><br><b>Maximum list size:</b> 10',
      })
      .exactOptional(),
    packageSpecification: PackageSpecificationSchema.meta({
      description: 'Declares the weight and dimensions of the package.',
    }).exactOptional(),
    shipFrom: ContactSchema.meta({
      description: 'The address and contact details pertaining to the origin of the shipment.',
    }).exactOptional(),
    shipTo: ContactSchema.meta({
      description:
        "The address and contact details pertaining to the shipment's destination.  <!--<br><br>If you are using eBay's Global Shipping Program (GSP) to ship internationally, supply the address to -->",
    }).exactOptional(),
  })
  .meta({
    description:
      'This complex type defines the request body for <b>createShippingQuote</b>. Sellers <i>request a quote</i> for a shipment by defining the "To" and "From" addresses for the package, plus the package\'s size.  <br><br>Carriers respond by offering up a "rate" for the service of theirs that best fits seller\'s needs.',
  })

export type ShippingQuoteRequest = z.infer<typeof ShippingQuoteRequestSchema>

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
  json: CreateShipmentFromQuoteRequestSchema.meta({
    description: 'The create shipment from quote request.',
  }),
  response: ShipmentSchema,
})

export const getShipmentShipmentIdHandler = defineHandler({
  param: z.object({ shipmentId: z.string() }),
  response: ShipmentSchema,
})

export const postShipmentShipmentIdCancelHandler = defineHandler({
  param: z.object({ shipmentId: z.string() }),
  response: ShipmentSchema,
})

export const getShipmentShipmentIdDownloadLabelFileHandler = defineHandler({
  param: z.object({ shipmentId: z.string() }),
})

export const postShippingQuoteHandler = defineHandler({
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  json: ShippingQuoteRequestSchema.meta({
    description: 'The request object for <b>createShippingQuote</b>.',
  }),
  response: ShippingQuoteSchema,
})

export const getShippingQuoteShippingQuoteIdHandler = defineHandler({
  param: z.object({ shippingQuoteId: z.string() }),
  response: ShippingQuoteSchema,
})
