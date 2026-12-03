import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        description:
          'The base currency applied to the <b>value</b> field to establish a monetary amount.  <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html" title="https://www.iso.org" target="_blank">ISO 4217</a> currency code. For example, the code for the Canadian Dollar is <code>CAD</code>.  <br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CurrencyCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    value: t.Optional(
      t.String({ description: 'The monetary amount in the specified <b>currency</b>.' }),
    ),
  },
  {
    description:
      'A complex type that describes the value of a monetary amount as represented by a global currency.',
  },
)

export const AdditionalOptionSchema = t.Object(
  {
    additionalCost: t.Optional(AmountSchema),
    optionType: t.Optional(
      t.String({
        description:
          'The name of a shipping option that can be purchased in addition to the base shipping cost of this rate. The value supplied in this field must match exactly the option name as supplied by the selected rate.',
      }),
    ),
  },
  {
    description:
      'This complex type contains information about a shipping option that can be purchased in addition to the base shipping cost of a recommended rate. Additional options for each rate are defined, named, and offered by the selected shipping carrier. Examples include shipping insurance or the requirement for a recipient signature.',
  },
)

export const ContactAddressSchema = t.Object(
  {
    addressLine1: t.Optional(t.String({ description: 'The first line of the street address.' })),
    addressLine2: t.Optional(
      t.String({
        description:
          'The second line of the street address. Use this field for additional address information, such as a suite or apartment number.',
      }),
    ),
    city: t.Optional(t.String({ description: 'The city in which the address is located.' })),
    countryCode: t.Optional(
      t.String({
        description:
          'The country of the address, represented as two-letter <a href="https://www.iso.org/iso-3166-country-codes.html" title="https://www.iso.org" target="_blank">ISO 3166</a> country code. For example, <code>US</code> represents the United States and <code>DE</code> represents Germany. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/logistics/types/bas:CountryCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    county: t.Optional(
      t.String({
        description:
          'The county (not country) in which the address is located. Counties typically contain multiple cities or towns.',
      }),
    ),
    postalCode: t.Optional(t.String({ description: 'The postal code of the address.' })),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province in which the address is located. States and provinces often contain multiple counties.',
      }),
    ),
  },
  { description: 'This complex type specifies the details of a geographical address.' },
)

export const PhoneNumberSchema = t.Object(
  { phoneNumber: t.Optional(t.String({ description: 'A telephone number.' })) },
  { description: 'This complex type contains a string field representing a telephone number.' },
)

export const ContactSchema = t.Object(
  {
    companyName: t.Optional(
      t.String({ description: 'The company name with which the contact is associated.' }),
    ),
    contactAddress: t.Optional(ContactAddressSchema),
    fullName: t.Optional(t.String({ description: "The contact's full name." })),
    primaryPhone: t.Optional(PhoneNumberSchema),
  },
  {
    description:
      'This complex type contains contact information for an individual buyer or seller.',
  },
)

export const CreateShipmentFromQuoteRequestSchema = t.Object(
  {
    additionalOptions: t.Optional(
      t.Array(AdditionalOptionSchema, {
        description:
          "Supply a list of one or more shipping options that the seller wants to purchase for this shipment.  <br><br>The <b>baseShippingCost</b> field that's associated with the selected shipping rate is the cost of the base service offered in the rate. In addition to the base service, sellers can add additional shipping services to the base service. Shipping options include things such as shipping insurance or a recipient's signature upon delivery. The cost of any added services is summed with the base shipping cost to determine the final cost for the shipment. All options added to the shipment must be chosen from the set of shipping options offered with the selected rate.",
      }),
    ),
    labelCustomMessage: t.Optional(
      t.String({
        description:
          'Optional text to be printed on the shipping label if the selected shipping carrier supports custom messages on their labels.',
      }),
    ),
    labelSize: t.Optional(
      t.String({
        description:
          'The seller\'s desired label size. Any supplied value is applied only if the shipping carrier supports multiple label sizes, otherwise the carrier\'s default label size is used.  <br><brCurrently, the only valid value is: <code>4"x6"</code>',
      }),
    ),
    rateId: t.Optional(
      t.String({
        description:
          'The eBay-assigned ID of the shipping rate that the seller selected for the shipment. This value is generated by a call to <b>createShippingQuote</b> and is returned in the <b>rates.rateId</b> field.',
      }),
    ),
    returnTo: t.Optional(ContactSchema),
    shippingQuoteId: t.Optional(
      t.String({
        description:
          'The unique eBay-assigned ID of the shipping quote that was generated by a call to <b>createShippingQuote</b>.',
      }),
    ),
  },
  {
    description:
      'This complex type contains the request payload for the <b>createFromShippingQuote</b> method.',
  },
)

export const DimensionsSchema = t.Object(
  {
    height: t.Optional(
      t.String({ description: 'The numeric value of the height of the package.' }),
    ),
    length: t.Optional(
      t.String({ description: 'The numeric value of the length of the package.' }),
    ),
    unit: t.Optional(
      t.String({
        description:
          "The unit of measure used to express the height, length, and width of the package. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:LengthUnitOfMeasureEnum'>eBay API documentation</a>",
      }),
    ),
    width: t.Optional(t.String({ description: 'The numeric value of the width of the package.' })),
  },
  { description: 'This complex type defines the dimensions of a package to be shipped.' },
)

export const ErrorParameterSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the entity that threw the error.' })),
    value: t.Optional(t.String({ description: 'A description of the error.' })),
  },
  { description: 'Container for an error parameter.' },
)

export const ErrorSchema = t.Object(
  {
    category: t.Optional(
      t.String({
        description:
          'The category type for this error or warning. It takes a string that can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service\'s business logic, system failures, or request errors from a dependency.</li><li><code>Business</code>: Used when your service or a dependent service refused to continue processing on the resource because of a business rule violation such as "Seller does not ship item to Antarctica" or "Buyer ineligible to purchase an alcoholic item". Business errors are not syntactical input errors.</li><li><code>Request</code>: Used when there is anything wrong with the request, such as authentication, syntactical errors, rate limiting or missing headers, bad HTTP header values, and so on.</li></ul>',
      }),
    ),
    domain: t.Optional(
      t.String({ description: 'Name of the domain containing the service or application.' }),
    ),
    errorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms.',
      }),
    ),
    inputRefIds: t.Optional(
      t.Array(t.String(), {
        description:
          "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation.",
      }),
    ),
    longMessage: t.Optional(
      t.String({
        description:
          'An expanded version of message that should be around 100-200 characters long, but is not required to be such.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          "An end user and app-developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
      }),
    ),
    outputRefIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ErrorParameterSchema, {
        description:
          'This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a <code>value</code>.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          "Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain.",
      }),
    ),
  },
  { description: 'A container that defines the elements of error and warning message.' },
)

export const OrderSchema = t.Object(
  {
    channel: t.Optional(
      t.String({
        description:
          'The e-commerce platform or environment where the order was created. Use the value <code>EBAY</code> to get the rates available for eBay orders.',
      }),
    ),
    orderId: t.Optional(
      t.String({
        description:
          'The unique ID of the order supplied by the channel of origin. For eBay orders, this would be the <b>orderId</b>.',
      }),
    ),
  },
  {
    description:
      'This complex type defines an order from which a seller is including one or more line items in a single package to be shipped.',
  },
)

export const WeightSchema = t.Object(
  {
    unit: t.Optional(
      t.String({
        description:
          "The unit of measurement used to specify the weight of a shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If the English system of measurement is being used, the applicable values for weight units are <code>POUND</code> and <code>OUNCE</CODE>. If the metric system of measurement is being used, the applicable values for weight units are <code>KILOGRAM</code> and <code>GRAM</code>. The metric system is used by most countries outside of the US. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:WeightUnitOfMeasureEnum'>eBay API documentation</a>",
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The numeric value of the weight of the package, as measured by the value of <b>unit</b>.',
      }),
    ),
  },
  {
    description:
      'This complex type contains information about the weight of an object such as a shipping package.',
  },
)

export const PackageSpecificationSchema = t.Object(
  { dimensions: t.Optional(DimensionsSchema), weight: t.Optional(WeightSchema) },
  { description: 'This complex type specifies the dimensions and weight of a package.' },
)

export const PickupSlotSchema = t.Object(
  {
    pickupSlotEndTime: t.Optional(
      t.String({
        description:
          'The date and time the pickup slot ends, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      }),
    ),
    pickupSlotId: t.Optional(
      t.String({
        description: 'Seller-defined name for the pickup slot. <!-- Max characters? -->',
      }),
    ),
    pickupSlotStartTime: t.Optional(
      t.String({
        description:
          'The date and time the pickup slot begins, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
      }),
    ),
    pickupSlotTimeZone: t.Optional(
      t.String({
        description:
          'The time zone of the pickup location, returned as <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a> ID (also know as an Olson time zone ID).',
      }),
    ),
  },
  { description: 'This complex type defines a time window for the pickup of a package.' },
)

export const PurchasedRateSchema = t.Object(
  {
    additionalOptions: t.Optional(
      t.Array(AdditionalOptionSchema, {
        description:
          'An list of additional, optional features that have been purchased for the shipment.',
      }),
    ),
    baseShippingCost: t.Optional(AmountSchema),
    destinationTimeZone: t.Optional(
      t.String({
        description:
          'The time zone of the destination according to <a href="https://www.iana.org/time-zones" target="_blank">Time Zone Database</a>. For example, "America/Los_Angeles".',
      }),
    ),
    maxEstimatedDeliveryDate: t.Optional(
      t.String({
        description:
          'A string value representing maximum (latest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      }),
    ),
    minEstimatedDeliveryDate: t.Optional(
      t.String({
        description:
          'A string value representing minimum (earliest) estimated delivery time, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a>ISO 8601</a> UTC string.',
      }),
    ),
    pickupNetworks: t.Optional(
      t.Array(t.String(), {
        description: 'A list of pickup networks compatible with the shipping service.',
      }),
    ),
    pickupSlotId: t.Optional(
      t.String({
        description:
          'This unique eBay-assigned ID value is returned only if the shipment has been configured for a scheduled pickup.',
      }),
    ),
    pickupType: t.Optional(
      t.String({
        description:
          "The type of pickup or drop off configured for the shipment. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    rateId: t.Optional(
      t.String({
        description:
          'The eBay-generated ID of the shipping rate that the seller has chosen to purchase for the shipment.',
      }),
    ),
    shippingCarrierCode: t.Optional(
      t.String({
        description: 'The ID code for the carrier that was selected for the package shipment.',
      }),
    ),
    shippingCarrierName: t.Optional(t.String({ description: 'The name of the shipping carrier.' })),
    shippingQuoteId: t.Optional(
      t.String({
        description:
          'The unique eBay-generated ID of the <i>shipping quote</i> from which the seller selected a shipping rate (<b>rateId</b>).',
      }),
    ),
    shippingServiceCode: t.Optional(
      t.String({
        description:
          'String ID code for the shipping service selected for the package shipment. This is a service that the shipping carrier supplies.',
      }),
    ),
    shippingServiceName: t.Optional(t.String({ description: 'The name of the shipping service.' })),
    totalShippingCost: t.Optional(AmountSchema),
  },
  {
    description:
      'The "rate" that has been selected and purchased for the shipment, as referenced by the <b>rateId</b> value.',
  },
)

export const RateSchema = t.Object(
  {
    additionalOptions: t.Optional(
      t.Array(AdditionalOptionSchema, {
        description:
          'Contains service and pricing information for one or more shipping options that are offered by the carrier and can be purchased in addition to the base shipping service provided by this rate. Shipping options can include items such as <code>INSURANCE</code> and <code>SIGNATURE</code>.',
      }),
    ),
    baseShippingCost: t.Optional(AmountSchema),
    destinationTimeZone: t.Optional(
      t.String({
        description:
          'The name of the time zone region, as defined in the <a href="http://www.iana.org/time-zones"  target="_blank">IANA Time Zone Database</a>, to which the package is being shipped.  <br><br>Delivery dates are calculated relative to this time zone.  <br><br><span class="tablenote"><strong>Note:</strong> This is different from a Coordinated Universal Time (UTC) offset. For example, the <i>America/Los_Angeles</i> time zone identifies a region with the UTC standard time offset of <code>-08:00</code>, but so do several other time zones, including <i>America/Tijuana</i>,<i>America/Dawson</i>, and <i>Pacific/Pitcairn</i>.</span>',
      }),
    ),
    maxEstimatedDeliveryDate: t.Optional(
      t.String({
        description:
          'The latest stated date and time the shipment will be delivered at this rate.  <br><br>The time stamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      }),
    ),
    minEstimatedDeliveryDate: t.Optional(
      t.String({
        description:
          'The estimated earliest date and time the shipment will be delivered at this rate. The time stamp is formatted as an ISO 8601 UTC string.',
      }),
    ),
    pickupNetworks: t.Optional(
      t.Array(t.String(), {
        description: 'A list of pickup networks compatible with the shipping service.',
      }),
    ),
    pickupSlots: t.Optional(
      t.Array(PickupSlotSchema, {
        description: 'A list of available pickup slots for the package.',
      }),
    ),
    pickupType: t.Optional(
      t.String({
        description:
          "The type of pickup or drop-off service associated with the <b>pickupSlots</b> time frames. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:PickupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    rateId: t.Optional(
      t.String({ description: 'The unique eBay-assigned ID for this shipping rate.' }),
    ),
    rateRecommendation: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:RateRecommendationEnum'>eBay API documentation</a>",
        }),
        {
          description:
            "A list of reasons this rate is recommended. Available values are: <ul> <li><code>BUYER_CHOSEN</code> &mdash; The rate meets or exceeds the requirements of the buyer's preferred shipping option.</li> <li><code>CHEAPEST_ON_TIME</code> &mdash; The rate is the cheapest rate available that will provide delivery within the seller's time frame commitment.</li>  <li><code>EBAY_PLUS_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Plus program.</li> <li><code>FASTEST_ON_TIME</code> &mdash; The rate has the fastest shipping time, and will provide delivery within the seller's time frame commitment.</li> <li><code>GUARANTEED_DELIVERY_OK</code> &mdash; The rate complies with the shipping requirements of the eBay Guaranteed Delivery program.</li></ul>",
        },
      ),
    ),
    shippingCarrierCode: t.Optional(
      t.String({
        description:
          'The code name of the shipping carrier who will provide the service identified by <b>shippingServiceCode</b>.',
      }),
    ),
    shippingCarrierName: t.Optional(
      t.String({ description: 'The common name of the shipping carrier.' }),
    ),
    shippingServiceCode: t.Optional(
      t.String({
        description:
          'The code name of the shipping service to be provided by the carrier identified by <b>shippingCarrierCode</b>.',
      }),
    ),
    shippingServiceName: t.Optional(
      t.String({ description: 'The common name of the shipping service.' }),
    ),
  },
  {
    description:
      "This complex type contains live quote information about a shipping service that's available for a given shipping quote request, including the shipping carrier and service, delivery window, shipping cost, and additional shipping options.",
  },
)

export const ShipmentCancellationSchema = t.Object(
  {
    cancellationRequestedDate: t.Optional(
      t.String({
        description:
          'The time and date the request was made to cancel the shipment, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> UTC string.',
      }),
    ),
    cancellationStatus: t.Optional(
      t.String({
        description:
          "This enum specifies the current cancellation status of a shipment, if a cancellation request has been made. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/logistics/types/api:ShipmentCancellationStatusEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    description:
      'This type defines a shipment cancellation by the date and time the cancellation request was made and the current status of the request.',
  },
)

export const ShipmentSchema = t.Object(
  {
    cancellation: t.Optional(ShipmentCancellationSchema),
    creationDate: t.Optional(
      t.String({
        description:
          'The date and time the shipment was created, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[HH]:[MM]:[SS].[SSS]Z</code> <br><b>Example:</b> <code>2018-08-20T07:09:00.000Z</code>',
      }),
    ),
    labelCustomMessage: t.Optional(
      t.String({
        description:
          'If supported by the selected shipping carrier, this field can contain optional seller text to be printed on the shipping label.',
      }),
    ),
    labelDownloadUrl: t.Optional(
      t.String({
        description:
          'The direct URL the seller can use to download an image of the shipping label. By default, the file format is PDF. See <a href="/api-docs/sell/logistics/resources/shipment/methods/downloadLabelFile">downloadLabelFile</a> for requesting different response file formats.',
      }),
    ),
    labelSize: t.Optional(
      t.String({
        description:
          'The seller\'s desired label size. The support for multi-sized labels is shipping-carrier specific and if the size requested in the <b>creaateFromShippingQuote</b> call matches a size the carrier supports, the value will be represented here in the shipment. <br><br>Currently, the only valid value is: <code>4"x6"</code>',
      }),
    ),
    orders: t.Optional(
      t.Array(OrderSchema, {
        description:
          'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
      }),
    ),
    packageSpecification: t.Optional(PackageSpecificationSchema),
    rate: t.Optional(PurchasedRateSchema),
    returnTo: t.Optional(ContactSchema),
    shipFrom: t.Optional(ContactSchema),
    shipTo: t.Optional(ContactSchema),
    shipmentId: t.Optional(
      t.String({
        description:
          'The unique eBay-assigned ID for the shipment. The ID is generated when the shipment is created by a call to <b>createFromShippingQuote</b>.',
      }),
    ),
    shipmentTrackingNumber: t.Optional(
      t.String({
        description: 'A unique carrier-assigned ID string that can be used to track the shipment.',
      }),
    ),
  },
  {
    description:
      'This complex type defines a shipment for a specific package (for example, a box or letter). Shipments are always linked to a purchased shipping label. ',
  },
)

export const ShippingQuoteSchema = t.Object(
  {
    creationDate: t.Optional(
      t.String({
        description:
          'The date and time this quote was created, expressed as an ISO 8601 UTC string.',
      }),
    ),
    expirationDate: t.Optional(
      t.String({
        description:
          'The last date and time that this quote will be honored, expressed as an ISO 8601 UTC string. After this time the quote expires and the expressed rates can no longer be purchased.',
      }),
    ),
    orders: t.Optional(
      t.Array(OrderSchema, {
        description:
          'This list value is optionally assigned by the seller. When present, each element in the returned list contains seller-assigned information about an order (such as an order number). Because a package can contain all or part of one or more orders, this field provides a way for sellers to identify the packages that contain specific orders.',
      }),
    ),
    packageSpecification: t.Optional(PackageSpecificationSchema),
    rates: t.Optional(
      t.Array(RateSchema, {
        description:
          "A list of <i>rates</i> where each rate, as identified by a <b>rateId</b>, contains information about a specific shipping service offered by a carrier.  Rates include shipping carrier and service, the to and from locations, the pickup and delivery windows, the seller's shipping parameters, the service constraints, and the cost for the base service and a list of additional shipping options.  <br><br>Each rate offered is supported by a label service where you can purchase the rate, and associated shipping label, via a call to <b>createFromShippingQuote</b>.",
      }),
    ),
    shipFrom: t.Optional(ContactSchema),
    shipTo: t.Optional(ContactSchema),
    shippingQuoteId: t.Optional(
      t.String({
        description:
          'The unique eBay-assigned ID for this shipping quote. The value of this field is associated with a specific package, based on its origin, destination, and size.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ErrorSchema, { description: 'A list of any warnings triggered by the request.' }),
    ),
  },
  {
    description:
      'This complex type describes a "shipping quote," which contains the parameters for a package shipment. The shipping quote contains a list of "live quotes" or <i>rates</i> for the shipment. Rates are offerd by a carrier for a particular service, of set of services, for shipping the package. Included in the shipping quote are the package specifications, the shipment\'s origin and destination addresses, and the shipping parameters specified by the seller.  <br><br>Use the <b>rateId</b> value to select the specific service you want when you create a shipment by calling <b>createFromShippingQuote</b>.',
  },
)

export const ShippingQuoteRequestSchema = t.Object(
  {
    orders: t.Optional(
      t.Array(OrderSchema, {
        description:
          'A seller-defined list that contains information about the orders in the package. This allows sellers to include information about the line items in the package with the shipment information.  <br><br>A package can contain any number of line items from one or more orders, providing they all ship in the same package.  <br><br><b>Maximum list size:</b> 10',
      }),
    ),
    packageSpecification: t.Optional(PackageSpecificationSchema),
    shipFrom: t.Optional(ContactSchema),
    shipTo: t.Optional(ContactSchema),
  },
  {
    description:
      'This complex type defines the request body for <b>createShippingQuote</b>. Sellers <i>request a quote</i> for a shipment by defining the "To" and "From" addresses for the package, plus the package\'s size.  <br><br>Carriers respond by offering up a "rate" for the service of theirs that best fits seller\'s needs.',
  },
)
