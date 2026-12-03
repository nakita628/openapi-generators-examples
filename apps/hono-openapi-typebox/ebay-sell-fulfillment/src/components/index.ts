import { Type, type Static } from 'typebox'

export const PhoneSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'The seller\'s country calling code. This field is needed if the buyer is located in a different country than the seller. It is also OK to provide if the buyer and seller are both located in the same country. For a full list of calling codes for all countries, see the <a href="https://countrycode.org/ " target="_blank">countrycode.org</a> site.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          "The seller's primary phone number associated with the return address. When this number is provided in a <strong>contestPaymentDispute</strong> or <strong>contestPaymentDispute</strong> method, it is provided as one continuous numeric string, including the area code. So, if the phone number's area code was '408', a number in this field may look something like this: <br><br><code>\"number\" : \"4088084356\"</code><br><br>If the buyer is located in a different country than the seller, the seller's country calling code will need to be specified in the <strong>countryCode</strong> field.",
      }),
    ),
  },
  {
    ref: 'Phone',
    description:
      'This type is used by the <strong>returnAddress</strong field that is used by the payment dispute methods. If a buyer is returning the item (under payment dispute) to the seller, a primary phone number for the seller must be provided.',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const ReturnAddressSchema = Type.Object(
  {
    addressLine1: Type.Optional(
      Type.String({ description: 'The first line of the street address.' }),
    ),
    addressLine2: Type.Optional(
      Type.String({
        description:
          'The second line of the street address. This line is not always necessarily, but is often used for apartment number or suite number, or other relevant information that can not fit on the first line.',
      }),
    ),
    city: Type.Optional(Type.String({ description: 'The city of the return address.' })),
    country: Type.Optional(
      Type.String({
        description:
          "The country's two-digt, ISO 3166-1 country code. See the enumeration type for a country's value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
      }),
    ),
    county: Type.Optional(
      Type.String({
        description:
          'The county of the return address. Counties are not applicable to all countries.',
      }),
    ),
    fullName: Type.Optional(Type.String({ description: 'The full name of return address owner.' })),
    postalCode: Type.Optional(
      Type.String({ description: 'The postal code of the return address.' }),
    ),
    primaryPhone: Type.Optional(PhoneSchema),
    stateOrProvince: Type.Optional(
      Type.String({ description: 'The state or province of the return address.' }),
    ),
  },
  {
    ref: 'ReturnAddress',
    description:
      'This type is used by the payment dispute methods, and is relevant if the buyer will be returning the item to the seller.',
  },
)

export type ReturnAddress = Static<typeof ReturnAddressSchema>

export const AcceptPaymentDisputeRequestSchema = Type.Object(
  {
    returnAddress: Type.Optional(ReturnAddressSchema),
    revision: Type.Optional(
      Type.Integer({
        description:
          'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
      }),
    ),
  },
  {
    ref: 'AcceptPaymentDisputeRequest',
    description:
      'This type is used by base request of the <strong>acceptPaymentDispute</strong> method.',
  },
)

export type AcceptPaymentDisputeRequest = Static<typeof AcceptPaymentDisputeRequestSchema>

export const FileEvidenceSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.String({
        description:
          'If an <strong>uploadEvidenceFile</strong> call is successful, a unique identifier of this evidence file will be returned in the <strong>uploadEvidenceFile</strong> response payload.  This unique <strong>fileId</strong> value is then used to either add this evidence file to a new evidence set using the <strong>addEvidence</strong> method, or to add this file to an existing evidence set using the <strong>updateEvidence</strong> method.<br><br>Note that if an evidence set already exists for a payment dispute, the <strong>getPaymentDispute</strong> method will return both the <strong>evidenceId</strong> (unique identifier of evidence set) value, and the <strong>fileId</strong> (unique identifier of a file within that evidence set) value(s).',
      }),
    ),
  },
  {
    ref: 'FileEvidence',
    description:
      'This type is used to store the unique identifier of an evidence file. Evidence files are used by seller to contest a payment dispute.',
  },
)

export type FileEvidence = Static<typeof FileEvidenceSchema>

export const OrderLineItemsSchema = Type.Object(
  {
    itemId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the eBay listing associated with the order.',
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the line item within the order. The <strong>lineItemId</strong> value is created once the buyer actually purchases the item, or if there is a commitment to buy (such as an auction that is won by the buyer, an accepted Best Offer, or other situation that does not require immediate payment from the buyer).',
      }),
    ),
  },
  {
    ref: 'OrderLineItems',
    description:
      'This type is used by the <strong>lineItems</strong> array that is used to identify one or more line items in the order with the payment dispute.',
  },
)

export type OrderLineItems = Static<typeof OrderLineItemsSchema>

export const AddEvidencePaymentDisputeRequestSchema = Type.Object(
  {
    evidenceType: Type.Optional(
      Type.String({
        description:
          "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
      }),
    ),
    files: Type.Optional(
      Type.Array(FileEvidenceSchema, {
        description:
          'This array is used to specify one or more evidence files that will become part of a new evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemsSchema, {
        description:
          'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
      }),
    ),
  },
  {
    ref: 'AddEvidencePaymentDisputeRequest',
    description:
      'This type is used by the request payload of the <strong>addEvidence</strong> method. The <strong>addEvidence</strong> method is used to create a new evidence set against a payment dispute with one or more evidence files.',
  },
)

export type AddEvidencePaymentDisputeRequest = Static<typeof AddEvidencePaymentDisputeRequestSchema>

export const AddEvidencePaymentDisputeResponseSchema = Type.Object(
  {
    evidenceId: Type.Optional(
      Type.String({
        description:
          'The value returned in this field is the unique identifier of the newly-created evidence set. Upon a successful call, this value is automatically genererated. This new evidence set for the payment dispute includes the evidence file(s) that were passed in to the <strong>fileId</strong> array in the request payload. The <strong>evidenceId</strong> value will be needed if the seller wishes to add to the evidence set by using the <strong>updateEvidence</strong> method, or if they want to retrieve a specific evidence file within the evidence set by using the <strong>fetchEvidenceContent</strong> method.',
      }),
    ),
  },
  {
    ref: 'AddEvidencePaymentDisputeResponse',
    description:
      'This type is used by the response payload of the <strong>addEvidence</strong> method. Its only field is an unique identifier of an evidence set.',
  },
)

export type AddEvidencePaymentDisputeResponse = Static<
  typeof AddEvidencePaymentDisputeResponseSchema
>

export const AddressSchema = Type.Object(
  {
    addressLine1: Type.Optional(
      Type.String({
        description:
          'The first line of the street address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine1</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
    addressLine2: Type.Optional(
      Type.String({
        description:
          'The second line of the street address. This field can be used for additional address information, such as a suite or apartment number. This field will be returned if defined for the shipping address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine2</b> will not be returned for any order that is more than 90 days old.</span><br><span class="tablenote"><b>Note:</b> As of January 31, 2022, <b>addressLine2</b> no longer returns EU VAT tax information. To determine line-item level VAT tax information, refer to <a href="#response.orders.lineItems.ebayCollectAndRemitTaxes.ebayReference">eBayReference</a>.</span>',
      }),
    ),
    city: Type.Optional(Type.String({ description: 'The city of the shipping destination.' })),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The country of the shipping destination, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <code>US</code> represents the United States, and <code>DE</code> represents Germany. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
      }),
    ),
    county: Type.Optional(
      Type.String({
        description:
          'The county of the shipping destination. Counties typically, but not always, contain multiple cities or towns. This field is returned if known/available.',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code of the shipping destination. Usually referred to as Zip codes in the US. Most countries have postal codes, but not all. The postal code will be returned if applicable.',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The state or province of the shipping destination. Most countries have states or provinces, but not all. The state or province will be returned if applicable.',
      }),
    ),
  },
  { ref: 'Address', description: 'This type contains the details of a geographical address.' },
)

export type Address = Static<typeof AddressSchema>

export const AmountSchema = Type.Object(
  {
    convertedFromCurrency: Type.Optional(
      Type.String({
        description:
          "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>convertedFromValue</b> field. This value is required or returned only if currency conversion/localization is required, and represents the pre-conversion currency. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    convertedFromValue: Type.Optional(
      Type.String({
        description:
          'The monetary amount before any conversion is performed, in the currency specified by the <b>convertedFromCurrency</b> field. This value is required or returned only if currency conversion/localization is required. The <b>value</b> field contains the converted amount of this value, in the currency specified by the <b>currency</b> field.',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. If currency conversion/localization is required, this is the post-conversion currency of the amount in the <b>value</b> field.<br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The monetary amount, in the currency specified by the <b>currency</b> field. If currency conversion/localization is required, this value is the converted amount, and the <b>convertedFromValue</b> field contains the amount in the original currency.  <br><br><i>Required in</i> the <b>amount</b> type.',
      }),
    ),
  },
  {
    ref: 'Amount',
    description:
      'This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable.',
  },
)

export type Amount = Static<typeof AmountSchema>

export const AppliedPromotionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the applied sales promotion.' }),
    ),
    discountAmount: Type.Optional(AmountSchema),
    promotionId: Type.Optional(
      Type.String({
        description:
          "An eBay-generated unique identifier of the sales promotion.<br><br> Multiple types of sales promotions are available to eBay Store owners, including order size/volume discounts, shipping discounts, special coupons, and price markdowns. Sales promotions can be managed through the Marketing tab of Seller Hub in My eBay, or by using the Trading API's <b>SetPromotionalSale</b> call or the Marketing API's <b>createItemPromotion</b> method.",
      }),
    ),
  },
  {
    ref: 'AppliedPromotion',
    description:
      'This type contains information about a sales promotion that is applied to a line item.',
  },
)

export type AppliedPromotion = Static<typeof AppliedPromotionSchema>

export const PhoneNumberSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({ description: 'The primary telephone number for the shipping recipient.' }),
    ),
  },
  {
    ref: 'PhoneNumber',
    description: 'This type contains a string field representing a telephone number.',
  },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ExtendedContactSchema = Type.Object(
  {
    companyName: Type.Optional(
      Type.String({
        description:
          'The company name associated with the buyer or eBay shipping partner. This field is only returned if defined/applicable to the buyer or eBay shipping partner.',
      }),
    ),
    contactAddress: Type.Optional(AddressSchema),
    email: Type.Optional(
      Type.String({
        description:
          'This field contains the email address of the buyer. This address will be returned for up to 14 days from order creation. If an order is more than 14 days old, no address is returned.<br><br><span class="tablenote"> <strong>Note:</strong> If returned, this field contains the email address of the buyer, even for Global Shipping Program shipments.<br><br>The <b>email</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'The full name of the buyer or eBay shipping partner.<br><br><span class="tablenote"><strong>Note:</strong> The <b>fullName</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
    primaryPhone: Type.Optional(PhoneNumberSchema),
  },
  {
    ref: 'ExtendedContact',
    description:
      'This type contains shipping and contact information for a buyer or an eBay shipping partner.',
  },
)

export type ExtendedContact = Static<typeof ExtendedContactSchema>

export const TaxAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({ description: 'The city name that can be used by sellers for tax purpose.' }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The country code that can be used by sellers for tax purpose, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <strong>US</strong> represents the United States, and <strong>DE</strong> represents Germany. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code that can be used by sellers for tax purpose. Usually referred to as Zip codes in the US.',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({ description: 'The state name that can be used by sellers for tax purpose.' }),
    ),
  },
  {
    ref: 'TaxAddress',
    description:
      'This container consists of address information that can be used by sellers for tax purpose.',
  },
)

export type TaxAddress = Static<typeof TaxAddressSchema>

export const TaxIdentifierSchema = Type.Object(
  {
    issuingCountry: Type.Optional(
      Type.String({
        description:
          "This two-letter code indicates the country that issued the buyer's tax ID. The country that the two-letter code represents can be found in the <strong>CountryCodeEnum</strong> type, or in the  <a href=\"https://www.iso.org/iso-3166-country-codes.html \">ISO 3166</a> standard. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
      }),
    ),
    taxIdentifierType: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the type of tax identification being used for the buyer. The different tax types are defined in the <strong>TaxIdentifierTypeEnum</strong> type. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxIdentifierTypeEnum'>eBay API documentation</a>",
      }),
    ),
    taxpayerId: Type.Optional(
      Type.String({
        description:
          'This value is the unique tax ID associated with the buyer. The type of tax identification is shown in the <strong>taxIdentifierType</strong> field.',
      }),
    ),
  },
  {
    ref: 'TaxIdentifier',
    description:
      'This type is used by the <strong>taxIdentifier</strong> container that is returned in <strong>getOrder</strong>. The <strong>taxIdentifier</strong> container consists of taxpayer identification information for buyers from Italy, Spain, or Guatemala. It is currently only returned for orders occurring on the eBay Italy or eBay Spain marketplaces.<br><br><span class="tablenote"><strong>Note:</strong> Currently, the <strong>taxIdentifier</strong> container is only returned in <strong>getOrder</strong> and not in <strong>getOrders</strong>. So, if a seller wanted to view a buyer\'s tax information for a particular order returned in <strong>getOrders</strong>, that seller would need to use the <strong>orderId</strong> value for that particular order, and then run a <strong>getOrder</strong> call against that order ID. </span>',
  },
)

export type TaxIdentifier = Static<typeof TaxIdentifierSchema>

export const BuyerSchema = Type.Object(
  {
    buyerRegistrationAddress: Type.Optional(ExtendedContactSchema),
    taxAddress: Type.Optional(TaxAddressSchema),
    taxIdentifier: Type.Optional(TaxIdentifierSchema),
    username: Type.Optional(Type.String({ description: "The buyer's eBay user ID." })),
  },
  { ref: 'Buyer', description: "This type contains information about the order's buyer." },
)

export type Buyer = Static<typeof BuyerSchema>

export const CancelRequestSchema = Type.Object(
  {
    cancelCompletedDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the order cancellation was completed, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the cancellation request has actually been approved by the seller.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    cancelInitiator: Type.Optional(
      Type.String({
        description:
          "This string value indicates the party who made the initial cancellation request. Typically, either the 'Buyer' or 'Seller'. If a cancellation request has been made, this field should be returned.",
      }),
    ),
    cancelReason: Type.Optional(
      Type.String({
        description:
          "The reason why the <b>cancelInitiator</b> initiated the cancellation request. Cancellation reasons for a buyer might include 'order placed by mistake' or 'order won't arrive in time'. For a seller, a typical cancellation reason is 'out of stock'. If a cancellation request has been made, this field should be returned.",
      }),
    ),
    cancelRequestId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the order cancellation request. This field is returned for each cancellation request.',
      }),
    ),
    cancelRequestState: Type.Optional(
      Type.String({
        description:
          "The current stage or condition of the cancellation request. This field is returned for each cancellation request. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CancelRequestStateEnum'>eBay API documentation</a>",
      }),
    ),
    cancelRequestedDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the order cancellation was requested. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is returned for each cancellation request.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
  },
  {
    ref: 'CancelRequest',
    description: 'This type contains information about a buyer request to cancel an order.',
  },
)

export type CancelRequest = Static<typeof CancelRequestSchema>

export const CancelStatusSchema = Type.Object(
  {
    cancelRequests: Type.Optional(
      Type.Array(CancelRequestSchema, {
        description:
          'This array contains details of one or more buyer requests to cancel the order. <br><br><b>For the getOrders call:</b>  This array is returned but is always empty.<br><b>For the getOrder call:</b> This array is returned fully populated with information about any cancellation requests.',
      }),
    ),
    cancelState: Type.Optional(
      Type.String({
        description:
          "The state of the order with regard to cancellation. This field is always returned, and if there are no cancellation requests, a value of <code>NONE_REQUESTED</code> is returned.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CancelStateEnum'>eBay API documentation</a>",
      }),
    ),
    cancelledDate: Type.Optional(
      Type.String({
        description:
          'The date and time the order was cancelled, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
  },
  {
    ref: 'CancelStatus',
    description:
      'This type contains information about any requests that have been made to cancel an order.',
  },
)

export type CancelStatus = Static<typeof CancelStatusSchema>

export const ContestPaymentDisputeRequestSchema = Type.Object(
  {
    note: Type.Optional(
      Type.String({
        description:
          'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
      }),
    ),
    returnAddress: Type.Optional(ReturnAddressSchema),
    revision: Type.Optional(
      Type.Integer({
        description:
          'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
      }),
    ),
  },
  {
    ref: 'ContestPaymentDisputeRequest',
    description:
      'This type is used by the request payload of the <strong>contestPaymentDispute</strong> method.',
  },
)

export type ContestPaymentDisputeRequest = Static<typeof ContestPaymentDisputeRequestSchema>

export const DeliveryCostSchema = Type.Object(
  {
    discountAmount: Type.Optional(AmountSchema),
    handlingCost: Type.Optional(AmountSchema),
    importCharges: Type.Optional(AmountSchema),
    shippingCost: Type.Optional(AmountSchema),
    shippingIntermediationFee: Type.Optional(AmountSchema),
  },
  {
    ref: 'DeliveryCost',
    description:
      'This type contains a breakdown of all costs associated with the fulfillment of a line item.',
  },
)

export type DeliveryCost = Static<typeof DeliveryCostSchema>

export const DisputeAmountSchema = Type.Object(
  {
    convertedFromCurrency: Type.Optional(
      Type.String({
        description:
          'The three-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " target="_blank">ISO 4217</a> code representing the currency of the amount in the <b> convertedFromValue</b> field. This value is the pre-conversion currency.<br><br>This field is only returned if/when currency conversion was applied by eBay. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    convertedFromValue: Type.Optional(
      Type.String({
        description:
          'The monetary amount before any conversion is performed, in the currency specified by the <b> convertedFromCurrency</b> field. This value is the pre-conversion amount. The <b> value</b> field contains the converted amount of this value, in the currency specified by the <b> currency</b> field.<br><br>This field is only returned if/when currency conversion was applied by eBay.',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. This field is always returned with any container using <b>Amount</b> type. <br><br><b>Default</b>: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    exchangeRate: Type.Optional(
      Type.String({
        description:
          'The exchange rate used for the monetary conversion. This field shows the exchange rate used to convert the dollar value in the <b>value</b> field from the dollar value in the <b>convertedFromValue</b> field.<br><br>This field is only returned if/when currency conversion was applied by eBay.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The monetary amount, in the currency specified by the <b>currency</b> field. This field is always returned with any container using <b>Amount</b> type.',
      }),
    ),
  },
  {
    ref: 'DisputeAmount',
    description:
      'This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable.',
  },
)

export type DisputeAmount = Static<typeof DisputeAmountSchema>

export const FileInfoSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.String({ description: 'The unique identifier of the evidence file.' }),
    ),
    fileType: Type.Optional(
      Type.String({
        description:
          'The type of file uploaded. Supported file extensions are .JPEG, .JPG, and .PNG., and maximum file size allowed is 1.5 MB.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The seller-provided name of the evidence file.' }),
    ),
    uploadedDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller uploaded the evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
  },
  {
    ref: 'FileInfo',
    description:
      'This type is used by the <strong>files</strong> array, which shows the name, ID, file type, and upload date for each provided evidential file.',
  },
)

export type FileInfo = Static<typeof FileInfoSchema>

export const TrackingInfoSchema = Type.Object(
  {
    shipmentTrackingNumber: Type.Optional(
      Type.String({
        description: 'This string value represents the shipment tracking number of the package.',
      }),
    ),
    shippingCarrierCode: Type.Optional(
      Type.String({
        description: 'This string value represents the shipping carrier used to ship the package.',
      }),
    ),
  },
  {
    ref: 'TrackingInfo',
    description: 'This type is used for seller provided shipment tracking information.',
  },
)

export type TrackingInfo = Static<typeof TrackingInfoSchema>

export const DisputeEvidenceSchema = Type.Object(
  {
    evidenceId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set.',
      }),
    ),
    evidenceType: Type.Optional(
      Type.String({
        description:
          "This enumeration value shows the type of evidential file provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
      }),
    ),
    files: Type.Optional(
      Type.Array(FileInfoSchema, {
        description:
          'This array shows the name, ID, file type, and upload date for each provided file.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemsSchema, {
        description:
          'This array shows one or more order line items associated with the evidential document that has been provided.',
      }),
    ),
    providedDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller provided a requested evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    requestDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    respondByDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller was expected to provide a requested evidential document to eBay.  <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    shipmentTracking: Type.Optional(
      Type.Array(TrackingInfoSchema, {
        description:
          'This array shows the shipping carrier and shipment tracking number associated with each shipment package of the order. This array is returned under the <strong>evidence</strong> container if the seller has provided shipment tracking information as evidence to support <code>PROOF_OF_DELIVERY</code> for an INR-related payment dispute.',
      }),
    ),
  },
  {
    ref: 'DisputeEvidence',
    description:
      'This type is used by the <strong>evidence</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are associated with the payment dispute. ',
  },
)

export type DisputeEvidence = Static<typeof DisputeEvidenceSchema>

export const SimpleAmountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          "A three-letter ISO 4217 code (such as <code>USD</code> for US site) that indicates the currency of the amount in the <strong>value</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The monetary amount of the payment dispute. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container.',
      }),
    ),
  },
  {
    ref: 'SimpleAmount',
    description:
      'This type defines the monetary value of the payment dispute, and the currency used.',
  },
)

export type SimpleAmount = Static<typeof SimpleAmountSchema>

export const PaymentDisputeSummarySchema = Type.Object(
  {
    amount: Type.Optional(SimpleAmountSchema),
    buyerUsername: Type.Optional(
      Type.String({
        description:
          "This is the buyer's eBay user ID. This field is returned for all payment disputes returned in the response.",
      }),
    ),
    closedDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    openDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'This is the unique identifier of the order involved in the payment dispute.',
      }),
    ),
    paymentDisputeId: Type.Optional(
      Type.String({
        description:
          'This is the unique identifier of the payment dispute. This identifier is automatically created by eBay once the payment dispute comes into the eBay system. This identifier is passed in at the end of the <strong>getPaymentDispute</strong> call URI to retrieve a specific payment dispute. The <strong>getPaymentDispute</strong> method returns more details about a payment dispute than the <strong>getPaymentDisputeSummaries</strong> method.',
      }),
    ),
    paymentDisputeStatus: Type.Optional(
      Type.String({
        description:
          "The enumeration value in this field gives the current status of the payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeStateEnum'>eBay API documentation</a>",
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeReasonEnum'>eBay API documentation</a>",
      }),
    ),
    respondByDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that require action by the seller, that same seller must call <strong>getPaymentDispute</strong> to see the next action(s) that they can take against the payment dispute.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
  },
  {
    ref: 'PaymentDisputeSummary',
    description:
      'This type is used by each payment dispute that is returned with the <strong>getPaymentDisputeSummaries</strong> method.',
  },
)

export type PaymentDisputeSummary = Static<typeof PaymentDisputeSummarySchema>

export const DisputeSummaryResponseSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description:
          'The URI of the <strong>getPaymentDisputeSummaries</strong> call request that produced the current page of the result set.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'This value shows the maximum number of payment disputes that will appear on one page of the result set. The <strong>limit</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>200</code>. If the value in the <strong>total</strong> field exceeds this <strong>limit</strong> value, there are multiple pages in the current result set.<br><br><b>Min</b>: 1; <b>Max</b>: 200; <b>Default</b>: 200',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the next page of the result set. For example, the following URI returns records 11 thru 20 from the collection of payment disputes:<br><br><code>path/payment_dispute_summary?limit=10&offset=10</code><br><br>This field is only returned if there is a next page of results to view based on the current input criteria.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'This integer value indicates the number of payment disputes skipped before listing the first payment dispute from the result set. The <strong>offset</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>0</code> and the first payment dispute of the result set is shown at the top of the response.',
      }),
    ),
    paymentDisputeSummaries: Type.Optional(
      Type.Array(PaymentDisputeSummarySchema, {
        description:
          'Each payment dispute that matches the input criteria is returned under this array. If no payment disputes are found, an empty array is returned.',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the previous page of the result set. For example, the following URI returns records 1 thru 10 from the collection of payment disputes:<br><br><code>path/payment_dispute_summary?limit=10&offset=0</code><br><br>This field is only returned if there is a previous page of results to view based on the current input criteria.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'This integer value is the total number of payment disputes that matched the input criteria. If the total number of entries exceeds the value that was set for <strong>limit</strong> in the request payload, you will have to make multiple API calls to see all pages of the results set. This field is returned even if it is <code>0</code>.',
      }),
    ),
  },
  {
    ref: 'DisputeSummaryResponse',
    description:
      'This type defines the base response payload of the <strong>getPaymentDisputeSummaries</strong> method. Each payment dispute that matches the input criteria is returned under the <strong>paymentDisputeSummaries</strong> array.',
  },
)

export type DisputeSummaryResponse = Static<typeof DisputeSummaryResponseSchema>

export const EbayTaxReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'This field value is returned to indicate the VAT tax type, which will vary by country/region. This string value will be one of the following:<ul><li><code>ABN</code>: if this string is returned, the ID in the <strong>value</strong> field is an Australia tax ID</li><li><code>DDG</code>: if this string is returned, it indicates that tax has been collected and remitted for Digitally Delivered Goods (DDG)</li><li><code>IOSS</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay EU or UK IOSS number</li><li><code>IRD</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay New Zealand tax ID</li><li><code>OSS</code>: if this string is returned, the ID in the <strong>value</strong> field is an  eBay Germany VAT ID</li><li><code>VOEC</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay Norway tax ID</li></ul>',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value returned in this field is the VAT identifier number (VATIN), which will vary by country/region. This field will be returned if VAT tax is applicable for the order. The <strong>name</strong> field indicates the VAT tax type, which will vary by country/region: <ul><li><strong>ABN</strong>: <em>eBay AU tax ID</em></li><li><strong>IOSS</strong>: <em>eBay EU IOSS number</em> / <em>eBay UK IOSS number</em></li><li><strong>IRD</strong>: <em>eBay NZ tax ID</em></li><li><strong>OSS</strong>: <em>eBay DE VAT ID</em></li><li><strong>VOEC</strong>: <em>eBay NO number</em></li></ul>',
      }),
    ),
  },
  {
    ref: 'EbayTaxReference',
    description:
      'This type describes the VAT tax details. The eBay VAT tax type and the eBay VAT identifier number will be returned if a VAT tax is applicable for the order.<br><br><span class="tablenote"><b>Note:</b>  As of January 31, 2022, <b>addressLine2</b> no longer returns EU VAT tax information.</span>',
  },
)

export type EbayTaxReference = Static<typeof EbayTaxReferenceSchema>

export const EbayCollectAndRemitTaxSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    collectionMethod: Type.Optional(
      Type.String({
        description:
          "This field indicates the collection method used to collect the 'Collect and Remit' tax for the order. This field is always returned for orders subject to 'Collect and Remit' tax, and its value is always <code>NET</code>.<br><br><span class=\"tablenote\"><strong>Note:</strong> Although the <strong>collectionMethod</strong> field is returned for all orders subject to 'Collect and Remit' tax, the <strong>collectionMethod</strong> field and the <strong>CollectionMethodEnum</strong> type are not currently of any practical use, although this field may have use in the future. If and when the logic of this field is changed, this note will be updated and a note will also be added to the Release Notes.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CollectionMethodEnum'>eBay API documentation</a>",
      }),
    ),
    ebayReference: Type.Optional(EbayTaxReferenceSchema),
    taxType: Type.Optional(
      Type.String({
        description:
          "The type of tax and fees that eBay will collect and remit to the taxing or fee authority. See the <strong>TaxTypeEnum</strong> type definition for more information about each tax or fee type. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxTypeEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'EbayCollectAndRemitTax',
    description:
      "This type contains information about the type and amount of tax that eBay will collect and remit to the state, province, country, or other taxing authority in the buyer's location, as required by that taxing authority.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, and New Zealand</li><li>VAT collected for the UK and EU countries</li></ul>",
  },
)

export type EbayCollectAndRemitTax = Static<typeof EbayCollectAndRemitTaxSchema>

export const EbayCollectedChargesSchema = Type.Object(
  { ebayShipping: Type.Optional(AmountSchema) },
  {
    ref: 'EbayCollectedCharges',
    description:
      'This type contains the breakdown of costs that are collected by eBay from the buyer.',
  },
)

export type EbayCollectedCharges = Static<typeof EbayCollectedChargesSchema>

export const EbayFulfillmentProgramSchema = Type.Object(
  {
    fulfilledBy: Type.Optional(
      Type.String({
        description:
          'The value returned in this field indicates the party that is handling fulfillment of the order line item. <br><br>Valid value: <code>EBAY</code>',
      }),
    ),
  },
  {
    ref: 'EbayFulfillmentProgram',
    description:
      'This type is used to provide details about an order line item being fulfilled by eBay or an eBay fulfillment partner.',
  },
)

export type EbayFulfillmentProgram = Static<typeof EbayFulfillmentProgramSchema>

export const EbayInternationalShippingSchema = Type.Object(
  {
    returnsManagedBy: Type.Optional(
      Type.String({
        description:
          'The value returned in this field indicates the party that is responsible for managing returns of the order line item.<br><br>Valid value: <code>EBAY</code>',
      }),
    ),
  },
  {
    ref: 'EbayInternationalShipping',
    description:
      'This type is used to provide details about an order line item being managed through eBay International Shipping.',
  },
)

export type EbayInternationalShipping = Static<typeof EbayInternationalShippingSchema>

export const EbayShippingSchema = Type.Object(
  {
    shippingLabelProvidedBy: Type.Optional(
      Type.String({
        description:
          'This field contains the shipping label provider. If <code>EBAY</code>, this order is managed by eBay shipping and a free shipping label by eBay is downloadable by the seller via the eBay website.',
      }),
    ),
  },
  {
    ref: 'EbayShipping',
    description:
      'This type contains information about the management of the shipping for the order.',
  },
)

export type EbayShipping = Static<typeof EbayShippingSchema>

export const EbayVaultProgramSchema = Type.Object(
  {
    fulfillmentType: Type.Optional(
      Type.String({
        description:
          "This field specifies how an eBay vault order will be fulfilled. Supported options are:<ul><li><b>Seller to Vault</b>: the order will be shipped by the seller to an authenticator.</li><li><b>Vault to Vault</b>: the order will be shipped from an eBay vault to the buyer's vault.</li><li><b>Vault to Buyer</b>: the order will be shipped from an eBay vault to the buyer's shipping address.</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:EbayVaultFulfillmentTypeEnum'>eBay API documentation</a>",
      }),
    ),
  },
  { ref: 'EbayVaultProgram' },
)

export type EbayVaultProgram = Static<typeof EbayVaultProgramSchema>

export const ErrorParameterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'This is the name of input field that caused an issue with the call request.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'This is the actual value that was passed in for the element specified in the <strong>name</strong> field.',
      }),
    ),
  },
  {
    ref: 'ErrorParameter',
    description:
      'This type contains the name and value of an input parameter that contributed to a specific error or warning condition.',
  },
)

export type ErrorParameter = Static<typeof ErrorParameterSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The context or source of this error or warning.' }),
    ),
    domain: Type.Optional(
      Type.String({
        description:
          'The name of the domain containing the service or application. For example, <code>sell</code> is a domain.',
      }),
    ),
    errorId: Type.Optional(
      Type.Integer({
        description:
          'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use these values as error code identifiers in your customized error-handling algorithms.',
      }),
    ),
    inputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of one or more specific request elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation.',
      }),
    ),
    longMessage: Type.Optional(
      Type.String({
        description:
          'An expanded version of the <b>message</b> field. <br><br><b>Maximum length:</b> 200 characters',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          "A message about the error or warning which is device agnostic and readable by end users and application developers. It explains what the error or warning is, and how to fix it (in a general sense). If applicable, the value is localized to the end user's requested locale. <br><br><b>Maximum length:</b> 50 characters",
      }),
    ),
    outputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of one or more specific response elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(ErrorParameterSchema, {
        description:
          'Contains a list of name-value pairs that provide additional information concerning this error or warning. Each item in the list is an input parameter that contributed to the error or warning condition.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          "The name of the domain's subsystem or subdivision. For example, <code>fulfillment</code> is a subdomain in the <code>sell</code> domain.",
      }),
    ),
  },
  {
    ref: 'Error',
    description: 'This type contains a error or warning related to a call request. ',
  },
)

export type Error = Static<typeof ErrorSchema>

export const EvidenceRequestSchema = Type.Object(
  {
    evidenceId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set.',
      }),
    ),
    evidenceType: Type.Optional(
      Type.String({
        description:
          "This enumeration value shows the type of evidential document provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemsSchema, {
        description:
          'This array shows one or more order line items associated with the evidential document that has been provided.',
      }),
    ),
    requestDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    respondByDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller is expected to provide a requested evidential document to eBay.  <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
  },
  {
    ref: 'EvidenceRequest',
    description:
      'This type is used by the <strong>evidenceRequests</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are being requested to help resolve the payment dispute.',
  },
)

export type EvidenceRequest = Static<typeof EvidenceRequestSchema>

export const PickupStepSchema = Type.Object(
  {
    merchantLocationKey: Type.Optional(
      Type.String({
        description:
          "A merchant-defined unique identifier of the merchant's store where the buyer will pick up their In-Store Pickup order.<br><br> This field is always returned with the <b>pickupStep</b> container.",
      }),
    ),
  },
  {
    ref: 'PickupStep',
    description:
      "This type is used to indicate the merchant's store where the buyer will pickup their In-Store Pickup order. The <b>pickupStep</b> container is only returned for In-Store Pickup orders. The In-Store Pickup feature is supported in the US, Canada, UK, Germany, and Australia marketplaces.",
  },
)

export type PickupStep = Static<typeof PickupStepSchema>

export const ShippingStepSchema = Type.Object(
  {
    shipTo: Type.Optional(ExtendedContactSchema),
    shipToReferenceId: Type.Optional(
      Type.String({
        description:
          'This is the unique identifer of the Global Shipping Program (GSP) shipment. This field is only returned if the line item is being shipped via GSP (the value of the <b>fulfillmentStartInstructions.ebaySupportedFulfillment</b> field will be <code>true</code>. The international shipping provider uses the <b>shipToReferenceId</b> value as the primary reference number to retrieve the relevant details about the buyer, the order, and the fulfillment, so the shipment can be completed. <br><br>Sellers must include this value on the shipping label immediately above the street address of the international shipping provider. <br><br>Example: "Reference #1234567890123456" <br><br><span class="tablenote"><strong>Note:</strong> This value is the same as the <b>ShipToAddress.ReferenceID</b> value returned by the Trading API\'s GetOrders call.</span>',
      }),
    ),
    shippingCarrierCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the shipping carrier being used to ship the line item. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call can be used to retrieve the latest shipping carrier and shipping service option enumeration values.</span>',
      }),
    ),
    shippingServiceCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the shipping service option being used to ship the line item.<br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier and shipping service option enumeration values. When making the <a href="/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingServiceDetails</code>. Each valid shipping service option (returned in <strong>ShippingServiceDetails.ShippingService</strong> field) and corresponding shipping carrier (returned in <strong>ShippingServiceDetails.ShippingCarrier</strong> field) is returned in response payload.</span>',
      }),
    ),
  },
  {
    ref: 'ShippingStep',
    description:
      'This type contains shipping information for a fulfillment, including the shipping carrier, the shipping service option, the shipment destination, and the Global Shipping Program reference ID.',
  },
)

export type ShippingStep = Static<typeof ShippingStepSchema>

export const FulfillmentStartInstructionSchema = Type.Object(
  {
    ebaySupportedFulfillment: Type.Optional(
      Type.Boolean({
        description:
          'This field is only returned if its value is <code>true</code> and indicates that the fulfillment will be shipped via eBay\'s Global Shipping Program, eBay International Shipping, or the Authenticity Guarantee service program. <br><br>For more information, see the <a href="https://www.ebay.com/help/selling/shipping-items/setting-shipping-options/global-shipping-program?id=4646 " target="_blank">Global Shipping Program</a> help topic.',
      }),
    ),
    finalDestinationAddress: Type.Optional(AddressSchema),
    fulfillmentInstructionsType: Type.Optional(
      Type.String({
        description:
          "The enumeration value returned in this field indicates the method of fulfillment that will be used to deliver this set of line items (this package) to the buyer. This field will have a value of <code>SHIP_TO</code> if the <b>ebaySupportedFulfillment</b> field is returned with a value of <code>true</code>. See the <strong>FulfillmentInstructionsType</strong> definition for more information about different fulfillment types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:FulfillmentInstructionsType'>eBay API documentation</a>",
      }),
    ),
    maxEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          'This is the estimated latest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned ifthe value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or <code>PREPARE_FOR_PICKUP</code>.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    minEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          'This is the estimated earliest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned if  the value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or <code>PREPARE_FOR_PICKUP</code>.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    pickupStep: Type.Optional(PickupStepSchema),
    shippingStep: Type.Optional(ShippingStepSchema),
  },
  {
    ref: 'FulfillmentStartInstruction',
    description:
      "This type contains a set of specifications for processing a fulfillment of an order, including the type of fulfillment, shipping carrier and service, addressing details, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the listing parameters, and the buyer's checkout selections. The seller can use them as a starting point for packaging, addressing, and shipping the order.",
  },
)

export type FulfillmentStartInstruction = Static<typeof FulfillmentStartInstructionSchema>

export const GiftDetailsSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          'This field contains the gift message from the buyer to the gift recipient. This field is only returned if the buyer of the gift included a message for the gift.<br><br><span class="tablenote"><strong>Note:</strong> The <b>message</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
    recipientEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the gift recipient. The seller will send the digital gift card to this email address.<br><br><span class="tablenote"><strong>Note:</strong> The <b>recipientEmail</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
    senderName: Type.Optional(
      Type.String({
        description:
          'The name of the buyer, which will appear on the email that is sent to the gift recipient.<br><br><span class="tablenote"><strong>Note:</strong> The <b>senderName</b> will not be returned for any order that is more than 90 days old.</span>',
      }),
    ),
  },
  {
    ref: 'GiftDetails',
    description:
      'This type contains information about a digital gift card line item that was purchased as a gift and sent to the recipient by email.<br><br><span class="tablenote"><strong>Note:</strong> <b>GiftDetails</b> will not be returned for any order that is more than 90 days old.</span>',
  },
)

export type GiftDetails = Static<typeof GiftDetailsSchema>

export const InfoFromBuyerSchema = Type.Object(
  {
    note: Type.Optional(
      Type.String({
        description:
          'This field shows any note that was left by the buyer in regard to the dispute.',
      }),
    ),
    returnShipmentTracking: Type.Optional(
      Type.Array(TrackingInfoSchema, {
        description:
          'This array shows shipment tracking information for one or more shipping packages being returned to the buyer after a payment dispute.',
      }),
    ),
  },
  {
    ref: 'InfoFromBuyer',
    description:
      'This container is returned if the buyer is returning one or more line items in an order that is associated with the payment dispute, and that buyer has provided return shipping tracking information and/or a note about the return.',
  },
)

export type InfoFromBuyer = Static<typeof InfoFromBuyerSchema>

export const LegacyReferenceSchema = Type.Object(
  {
    legacyItemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of a listing in legacy/Trading API format. <br><br><span class="tablenote"><strong>Note:</strong> Both <b>legacyItemId</b> and <b>legacyTransactionId</b> are needed to identify an order line item. </span>',
      }),
    ),
    legacyTransactionId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of a sale/transaction in legacy/Trading API format. A 'transaction ID' is created once a buyer purchases a 'Buy It Now' item or if an auction listing ends with a winning bidder. <br><br><span class=\"tablenote\"><strong>Note:</strong> Both <b>legacyItemId</b> and <b>legacyTransactionId</b> are needed to identify an order line item. </span>",
      }),
    ),
  },
  {
    ref: 'LegacyReference',
    description:
      'Type defining the <b>legacyReference</b> container. This container is needed if the seller is issuing a refund for an individual order line item, and wishes to use an item ID and transaction ID to identify the order line item.',
  },
)

export type LegacyReference = Static<typeof LegacyReferenceSchema>

export const RefundItemSchema = Type.Object(
  {
    legacyReference: Type.Optional(LegacyReferenceSchema),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of an order line item. This identifier is created once a buyer purchases a \'Buy It Now\' item or if an auction listing ends with a winning bidder. Either this field or the <b>legacyReference</b> container is needed to identify an individual order line item that will receive a refund.<br><br><span class="tablenote"><strong>Note:</strong> The <b>lineItemId</b> field is used to identify an order line item in REST API format, and the  <b>legacyReference</b> container is used to identify an order line item in Trading/legacy API format. Both legacy and REST API identifiers are returned in <b>getOrder</b> (Fulfillment API) and <b>GetOrders</b> (Trading API).</span>',
      }),
    ),
    refundAmount: Type.Optional(SimpleAmountSchema),
  },
  {
    ref: 'RefundItem',
    description:
      'This type is used if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
  },
)

export type RefundItem = Static<typeof RefundItemSchema>

export const IssueRefundRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'This free-text field allows the seller to clarify why the refund is being issued to the buyer.<br><br><b>Max Length</b>: 100',
      }),
    ),
    orderLevelRefundAmount: Type.Optional(SimpleAmountSchema),
    reasonForRefund: Type.Optional(
      Type.String({
        description:
          "The enumeration value passed into this field indicates the reason for the refund. One of the defined enumeration values in the <b>ReasonForRefundEnum</b> type must be used.<br><br>This field is required, and it is highly recommended that sellers use the correct refund reason, especially in the case of a buyer-requested cancellation or 'buyer remorse' return to indicate that there was nothing wrong with the item(s) or with the shipment of the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> If issuing refunds for more than one order line item, keep in mind that the refund reason must be the same for each of the order line items. If the refund reason is different for one or more order line items in an order, the seller would need to make separate <b>issueRefund</b> calls, one for each refund reason. </span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ReasonForRefundEnum'>eBay API documentation</a>",
      }),
    ),
    refundItems: Type.Optional(
      Type.Array(RefundItemSchema, {
        description:
          'The <b>refundItems</b> array is only required if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
      }),
    ),
  },
  {
    ref: 'IssueRefundRequest',
    description: 'The base type used by the request payload of the <b>issueRefund</b> method.',
  },
)

export type IssueRefundRequest = Static<typeof IssueRefundRequestSchema>

export const ItemLocationSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code representing the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum\'>eBay API documentation</a>',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Indicates the geographical location of the item (along with the value in the <strong>countryCode</strong> field). This field provides city, province, state, or similar information.',
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'The postal code of the address.' })),
  },
  { ref: 'ItemLocation', description: 'This type describes the physical location of an order.' },
)

export type ItemLocation = Static<typeof ItemLocationSchema>

export const LineItemFulfillmentInstructionsSchema = Type.Object(
  {
    guaranteedDelivery: Type.Optional(
      Type.Boolean({
        description:
          "This field is returned as <code>true</code> if the order line item is qualified for eBay Guaranteed Delivery, or <code>false</code> if it is not eligible. Only domestic shipments are available for eBay Guaranteed Delivery. At this time, eBay Guaranteed Delivery is only available to a select number of sellers on the US and Australia sites, but this feature will be enabled on more eBay sites in 2019.<br><br>  There are two different eBay Guaranteed Delivery options - 'Handling time' option and 'Door-to-Door' option. With both options, the seller is commiting to getting the order delivered to the buyer within three business days after purchase. <br><br> With the 'Handling time' option, the seller's stated handling time for a listing must be 'same-day' or '1-day', and at least one of the available shipping service options should have a shipping time that guarantees that the buyer receives the order on time. With this option, eBay will set the 'ship-by date' and expected delivery window for the seller, and the seller should just make sure they physically ship the order by the <strong>shipToDate</strong>.<br><br> With the 'Door-to-door' option, the seller must create regional shipping rate tables (with shipping costs and delivery times based on destination regions), and then apply these regional shipping rates/delivery times to the listing. <br><br> If a 'Door-to-door' order does not arrive on time, the seller must refund the buyer the full shipping cost (if any), and the buyer also has the option of returning the item for a full refund, and the seller will also have to pay the return shipping cost. With 'Handling time' option, as long as the seller meets the stated handling time, and ships using the correct shipping service option, eBay will refund the buyer the shipping cost and pay for return shipping label (if buyer wants to return item) if the order arrives after the expected delivery time. <br><br> For more information on the details and requirements of eBay Guaranteed Delivery, see the <a href=\"https://www.ebay.com/help/selling/shipping-items/offering-ebay-guaranteed-delivery?id=4645 \" target=\"_blank\">Offering eBay Guaranteed Delivery</a> help topic.<br><br> This field will always be returned regardless of whether the listing site offers eBay Guaranteed Delivery or if the seller is opted in to the feature.",
      }),
    ),
    maxEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          "The estimated latest date and time that the buyer can expect to receive the line item based on the seller's stated handling time and the transit times of the available shipping service options. If the listing is eligible for eBay Guaranteed Delivery (value of <b>guaranteedDelivery</b> field is <code>true</code>, the seller must pay extra attention to this date, as a failure to deliver by this date/time can result in a 'Late shipment' seller defect, and can affect seller level and Top-Rated Seller status. In addition to the seller defect, buyers will be eligible for a shipping cost refund, and will also be eligible to return the item for a full refund (with no return shipping charge) if they choose. <br><br><span class=\"tablenote\"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>",
      }),
    ),
    minEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          'The estimated earliest date and time that the buyer can expect to receive the line item based on the seller\'s stated handling time and the transit times of the available shipping service options.<br><br><span class="tablenote"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>',
      }),
    ),
    shipByDate: Type.Optional(
      Type.String({
        description:
          "The latest date and time by which the seller should ship line item in order to meet the expected delivery window. This timestamp will be set by eBay based on time of purchase and the seller's stated handling time. If the listing is eligible for eBay Guaranteed Delivery (value of <b>guaranteedDelivery</b> field is <code>true</code>, the seller must pay extra attention to this date, as a failure to physically ship the line item by this date/time can result in a 'Late shipment' seller defect, and can affect seller level and Top-Rated Seller status. In addition to the seller defect, buyers will be eligible for a shipping cost refund, and will also be eligible to return the item for a full refund (with no return shipping charge) if they choose. <br><br><span class=\"tablenote\"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>",
      }),
    ),
  },
  {
    ref: 'LineItemFulfillmentInstructions',
    description:
      'This type contains the specifications for processing the fulfillment of a line item, including the handling window and the delivery window. These fields provide guidance for <i>eBay Guaranteed Delivery</i> as well as for non-guaranteed delivery.',
  },
)

export type LineItemFulfillmentInstructions = Static<typeof LineItemFulfillmentInstructionsSchema>

export const NameValuePairSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The text representing the name of the aspect for the name-value pair. For example, <code>color</code>, or <code>Tire Type</code>.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the aspect for the name-value pair. For example, <code>red</code>, or <code>All Season</code>.',
      }),
    ),
  },
  {
    ref: 'NameValuePair',
    description:
      'This type contains the name-value specifics of a multi-variation listing (<b>variationAspects</b>) or the name-value specifics for all item aspects of a linked line item (<b>linkedOrderLineItems</b>).',
  },
)

export type NameValuePair = Static<typeof NameValuePairSchema>

export const LinkedOrderLineItemSchema = Type.Object(
  {
    lineItemAspects: Type.Optional(
      Type.Array(NameValuePairSchema, {
        description:
          'This array contains the complete set of items aspects for the linked line item. For example:<br><pre>"lineItemAspects": [<br>    {<br>        "name": "Tire Type",<br>        "value": "All Season"<br>    },<br><br>    ...<br> <br>    {<br>        "name": "Car Type",<br>        "value": "Performance"<br>    }<br>]</pre><span class="tablenote"><strong>Note:</strong> All item specifics for the listing are returned. The name/value pairs returned are in the language of the linked line item\'s listing site, which may vary from the seller\'s language.</span>',
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({ description: 'The unique identifier of the linked order line item.' }),
    ),
    maxEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          'The end of the date range in which the linked line item is expected to be delivered to the shipping address.',
      }),
    ),
    minEstimatedDeliveryDate: Type.Optional(
      Type.String({
        description:
          'The beginning of the date range in which the linked line item is expected to be delivered to the shipping address.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the order to which the linked line item belongs.',
      }),
    ),
    sellerId: Type.Optional(
      Type.String({
        description:
          'The eBay user ID of the seller who sold the linked line item. For example, the user ID of the tire seller.',
      }),
    ),
    shipments: Type.Optional(
      Type.Array(TrackingInfoSchema, {
        description:
          'An array containing any shipment tracking information available for the linked line item.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The listing title of the linked line item.' }),
    ),
  },
  {
    ref: 'LinkedOrderLineItem',
    description:
      'This type contains data on a line item that is related to, but not a part of the order.',
  },
)

export type LinkedOrderLineItem = Static<typeof LinkedOrderLineItemSchema>

export const LineItemPropertiesSchema = Type.Object(
  {
    buyerProtection: Type.Optional(
      Type.Boolean({
        description:
          "A value of <code>true</code> indicates that the line item is covered by eBay's Buyer Protection program.",
      }),
    ),
    fromBestOffer: Type.Optional(
      Type.Boolean({
        description:
          'This field is only returned if <code>true</code> and indicates that the purchase occurred by the buyer and seller mutually agreeing on a Best Offer amount. The Best Offer feature can be set up for any listing type, but if this feature is set up for an auction listing, it will no longer be available once a bid has been placed on the listing.',
      }),
    ),
    soldViaAdCampaign: Type.Optional(
      Type.Boolean({
        description:
          "This field is only returned if <code>true</code> and indicates that the line item was sold as a result of a seller's ad campaign.",
      }),
    ),
  },
  {
    ref: 'LineItemProperties',
    description:
      'This type contains information about the eBay programs under which a line item was listed and sold.',
  },
)

export type LineItemProperties = Static<typeof LineItemPropertiesSchema>

export const LineItemRefundSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    refundDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the refund was issued for the line item. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    refundId: Type.Optional(
      Type.String({
        description:
          "Unique identifier of a refund that was initiated for an order's line item through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue a refund at the order level, this identifier is returned at the order level instead (<b>paymentSummary.refunds.refundId</b> field).<br><br> A <b>refundId</b> value is returned in the response of the <b>issueRefund</b> method, and this same value will be returned in the <b>getOrder</b> and <b>getOrders</b> responses for pending and completed refunds.",
      }),
    ),
    refundReferenceId: Type.Optional(
      Type.String({ description: 'This field is reserved for internal or future use.' }),
    ),
  },
  { ref: 'LineItemRefund', description: 'This type contains refund information for a line item.' },
)

export type LineItemRefund = Static<typeof LineItemRefundSchema>

export const TaxSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    taxType: Type.Optional(
      Type.String({
        description:
          "Tax type. This field is only available when <strong>fieldGroups</strong> is set to <code>TAX_BREAKDOWN</code>. If the order has fees, a breakdown of the fees is also provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxTypeEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'Tax',
    description: 'This type contains information about any sales tax applied to a line item.',
  },
)

export type Tax = Static<typeof TaxSchema>

export const LineItemSchema = Type.Object(
  {
    appliedPromotions: Type.Optional(
      Type.Array(AppliedPromotionSchema, {
        description:
          'This array contains information about one or more sales promotions or discounts applied to the line item. It is always returned, but will be returned as an empty array if no special sales promotions or discounts apply to the order line item.',
      }),
    ),
    deliveryCost: Type.Optional(DeliveryCostSchema),
    discountedLineItemCost: Type.Optional(AmountSchema),
    ebayCollectAndRemitTaxes: Type.Optional(
      Type.Array(EbayCollectAndRemitTaxSchema, {
        description:
          "This container will be returned if the order line item is subject to a 'Collect and Remit' tax that eBay will collect and remit to the proper taxing authority on the buyer's behalf.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, and New Zealand</li><li>VAT collected for the UK and EU countries</li></ul>The amount of this tax is shown in the <strong>amount</strong> field, and the type of tax is shown in the <strong>taxType</strong> field.<br><br>eBay will display the tax type and amount during checkout in accordance with the buyer's address, and handle collection and remittance of the tax without requiring the seller to take any action.",
      }),
    ),
    ebayCollectedCharges: Type.Optional(EbayCollectedChargesSchema),
    giftDetails: Type.Optional(GiftDetailsSchema),
    itemLocation: Type.Optional(ItemLocationSchema),
    legacyItemId: Type.Optional(
      Type.String({
        description:
          'The eBay-generated legacy listing item ID of the listing. Note that the unique identifier of a listing in REST-based APIs is called the <strong>listingId</strong> instead.',
      }),
    ),
    legacyVariationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of a single variation within a multiple-variation listing. This field is only returned if the line item purchased was from a multiple-variation listing.',
      }),
    ),
    lineItemCost: Type.Optional(AmountSchema),
    lineItemFulfillmentInstructions: Type.Optional(LineItemFulfillmentInstructionsSchema),
    lineItemFulfillmentStatus: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the current fulfillment status of the line item. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:LineItemFulfillmentStatusEnum'>eBay API documentation</a>",
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'This is the unique identifier of an eBay order line item. This field is created as soon as there is a commitment to buy from the seller.',
      }),
    ),
    linkedOrderLineItems: Type.Optional(
      Type.Array(LinkedOrderLineItemSchema, {
        description:
          'An array of one or more line items related to the corresponding order, but not a part of that order. Details include the order ID, line item ID, and title of the linked line item, the seller of that item, item specifics, estimated delivery times, and shipment tracking (if available).',
      }),
    ),
    listingMarketplaceId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of the eBay marketplace where the line item was listed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      }),
    ),
    properties: Type.Optional(LineItemPropertiesSchema),
    purchaseMarketplaceId: Type.Optional(
      Type.String({
        description:
          "The unique identifier of the eBay marketplace where the line item was listed. Often, the <strong>listingMarketplaceId</strong> and the <strong>purchaseMarketplaceId</strong> identifier are the same, but there are occasions when an item will surface on multiple eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The number of units of the line item in the order. These are represented as a group by a single <b>lineItemId</b>.',
      }),
    ),
    refunds: Type.Optional(
      Type.Array(LineItemRefundSchema, {
        description:
          'This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description:
          "Seller-defined Stock-Keeping Unit (SKU). This inventory identifier must be unique within the seller's eBay inventory. SKUs are optional when listing in the legacy/Trading API system, but SKUs are required when listing items through the Inventory API model.",
      }),
    ),
    soldFormat: Type.Optional(
      Type.String({
        description:
          "The eBay listing type of the line item. The most common listing types are <code>AUCTION</code> and <code>FIXED_PRICE</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:SoldFormatEnum'>eBay API documentation</a>",
      }),
    ),
    taxes: Type.Optional(
      Type.Array(TaxSchema, {
        description:
          'Contains a list of taxes applied to the line item, if any. This array is always returned, but will be returned as empty if no taxes are applicable to the line item.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the listing.' })),
    total: Type.Optional(AmountSchema),
    variationAspects: Type.Optional(
      Type.Array(NameValuePairSchema, {
        description:
          'An array of aspect name-value pairs that identifies the specific variation of a multi-variation listing. This array can contain multiple name-value pairs, such as <code>color:blue</code> and <code>size:large</code>, and will only be returned for orders created from a multiple-variation listing.',
      }),
    ),
  },
  { ref: 'LineItem', description: 'This type contains the details of each line item in an order.' },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineItemReferenceSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'This is the unique identifier of the eBay order line item that is part of the shipping fulfillment. The line item ID is created as soon as there is a commitment to buy from the seller.',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'This is the number of lineItems associated with the <a href="#request.trackingNumber">trackingNumber</a> specified by the seller. This must be a whole number greater than zero (0).',
      }),
    ),
  },
  {
    ref: 'LineItemReference',
    description:
      'This type identifies the line item and quantity of that line item that comprises one fulfillment, such as a shipping package.',
  },
)

export type LineItemReference = Static<typeof LineItemReferenceSchema>

export const MonetaryTransactionSchema = Type.Object(
  {
    amount: Type.Optional(DisputeAmountSchema),
    date: Type.Optional(
      Type.String({
        description:
          'This timestamp indicates when the monetary transaction occurred. A date is returned for all monetary transactions.<br><br> The following format is used: <code>YYYY-MM-DDTHH:MM:SS.SSSZ</code>. For example, <code>2015-08-04T19:09:02.768Z</code>.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the reason for the monetary transaction. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionReasonEnum'>eBay API documentation</a>",
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates whether the monetary transaction is a charge or a credit to the seller. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionTypeEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'MonetaryTransaction',
    description:
      'This type is used to provide details about one or more monetary transactions that occur as part of a payment dispute.',
  },
)

export type MonetaryTransaction = Static<typeof MonetaryTransactionSchema>

export const SellerActionsToReleaseSchema = Type.Object(
  {
    sellerActionToRelease: Type.Optional(
      Type.String({
        description:
          'A possible action that the seller can take to expedite the release of a payment hold. A <strong>sellerActionToRelease</strong> field is returned for each possible action that a seller may take. Possible actions may include providing shipping/tracking information, issuing a refund, providing refund information, contacting customer support, etc.',
      }),
    ),
  },
  {
    ref: 'SellerActionsToRelease',
    description:
      'This type is used to state possible action(s) that a seller can take to release a payment hold placed against an order.',
  },
)

export type SellerActionsToRelease = Static<typeof SellerActionsToReleaseSchema>

export const PaymentHoldSchema = Type.Object(
  {
    expectedReleaseDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the payment being held is expected to be released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field will be returned if known by eBay. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    holdAmount: Type.Optional(AmountSchema),
    holdReason: Type.Optional(
      Type.String({
        description:
          "The reason that the payment is being held. A seller's payment may be held for a number of reasons, including when the seller is new, the seller's level is below standard, or if a return case or 'Significantly not as described' case is pending against the seller. This field is always returned with the <strong>paymentHolds</strong> array.",
      }),
    ),
    holdState: Type.Optional(
      Type.String({
        description:
          'The current stage or condition of the hold. This field is always returned with the <strong>paymentHolds</strong> array.<br><br><b>Applicable values:</b><ul><li><code>HELD</code></li><li><code>HELD_PENDING</code></li><li><code>NOT_HELD</code></li><li><code>RELEASE_CONFIRMED</code></li><li><code>RELEASE_FAILED</code></li><li><code>RELEASE_PENDING</code></li><li><code>RELEASED</code></li></ul>',
      }),
    ),
    releaseDate: Type.Optional(
      Type.String({
        description:
          "The date and time that the payment being held was actually released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the seller's payment is actually released into the seller's account.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>",
      }),
    ),
    sellerActionsToRelease: Type.Optional(
      Type.Array(SellerActionsToReleaseSchema, {
        description:
          'A list of one or more possible actions that the seller can take to expedite the release of the payment hold.',
      }),
    ),
  },
  {
    ref: 'PaymentHold',
    description:
      "This type contains information about a hold placed on a payment to a seller for an order, including the reason why the buyer's payment for the order is being held, the expected release date of the funds into the seller's account, the current state of the hold, and the actual release date if the payment has been released, and possible actions the seller can take to expedite the payout of funds into their account.",
  },
)

export type PaymentHold = Static<typeof PaymentHoldSchema>

export const PaymentSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    paymentDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the payment was received by the seller. This field will not be returned if buyer has yet to pay for the order. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    paymentHolds: Type.Optional(
      Type.Array(PaymentHoldSchema, {
        description:
          "This container is only returned if eBay is temporarily holding the seller's funds for the order. If a payment hold has been placed on the order, this container includes the reason for the payment hold, the expected release date of the funds into the seller's account, the current state of the hold, and as soon as the payment hold has been released, the actual release date.",
      }),
    ),
    paymentMethod: Type.Optional(
      Type.String({
        description:
          "The payment method used to pay for the order. See the <strong>PaymentMethodTypeEnum</strong> type for more information on the payment methods. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:PaymentMethodTypeEnum'>eBay API documentation</a>",
      }),
    ),
    paymentReferenceId: Type.Optional(
      Type.String({
        description:
          'This field is only returned if payment has been made by the buyer, and the <strong>paymentMethod</strong> is <code>ESCROW</code>. This field contains a special ID for ESCROW.',
      }),
    ),
    paymentStatus: Type.Optional(
      Type.String({
        description:
          "The enumeration value returned in this field indicates the status of the payment for the order. See the <strong>PaymentStatusEnum</strong> type definition for more information on the possible payment states. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:PaymentStatusEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'Payment',
    description: 'This type is used to provide details about the seller payments for an order.',
  },
)

export type Payment = Static<typeof PaymentSchema>

export const OrderRefundSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    refundDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the refund was issued. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    refundId: Type.Optional(
      Type.String({
        description:
          'Unique identifier of a refund that was initiated for an order through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue one or more refunds at the line item level, these refund identifiers are returned at the line item level instead (<b>lineItems.refunds.refundId</b> field).<br><br> A <b>refundId</b> value is returned in the response of the <b>issueRefund</b> method, and this same value will be returned in the <b>getOrders</b> and <b>getOrders</b> responses for pending and completed refunds. For other refunds, see the <b>refundReferenceId</b> field.',
      }),
    ),
    refundReferenceId: Type.Optional(
      Type.String({
        description:
          'The eBay-generated unique identifier for the refund. This field is not returned until the refund has been issued.',
      }),
    ),
    refundStatus: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the current status of the refund to the buyer. This container is always returned for each refund. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:RefundStatusEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'OrderRefund',
    description:
      'This type contains information about a refund issued for an order. This does not include line item level refunds.',
  },
)

export type OrderRefund = Static<typeof OrderRefundSchema>

export const PaymentSummarySchema = Type.Object(
  {
    payments: Type.Optional(
      Type.Array(PaymentSchema, {
        description:
          'This array consists of payment information for the order, including payment status, payment method, payment amount, and payment date. This array is always returned, although some of the fields under this container will not be returned until payment has been made.',
      }),
    ),
    refunds: Type.Optional(
      Type.Array(OrderRefundSchema, {
        description:
          'This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund.',
      }),
    ),
    totalDueSeller: Type.Optional(AmountSchema),
  },
  {
    ref: 'PaymentSummary',
    description:
      'This type contains information about the various monetary exchanges that apply to the net balance due for the order.',
  },
)

export type PaymentSummary = Static<typeof PaymentSummarySchema>

export const PricingSummarySchema = Type.Object(
  {
    adjustment: Type.Optional(AmountSchema),
    deliveryCost: Type.Optional(AmountSchema),
    deliveryDiscount: Type.Optional(AmountSchema),
    fee: Type.Optional(AmountSchema),
    priceDiscount: Type.Optional(AmountSchema),
    priceSubtotal: Type.Optional(AmountSchema),
    tax: Type.Optional(AmountSchema),
    total: Type.Optional(AmountSchema),
  },
  {
    ref: 'PricingSummary',
    description:
      'This type contains a summary of cumulative costs and charges for all line items of an order, including item price, price adjustments, sales taxes, delivery costs, and order discounts.',
  },
)

export type PricingSummary = Static<typeof PricingSummarySchema>

export const PostSaleAuthenticationProgramSchema = Type.Object(
  {
    outcomeReason: Type.Optional(
      Type.String({
        description:
          "This field indicates the result of the authenticity verification inspection on an order line item. This field is not returned when the status value of the order line item is <code>PENDING</code> or <code>PASSED</code>. The possible values returned here are <code>NOT_AUTHENTIC</code>, <code>NOT_AS_DESCRIBED</code>, <code>CUSTOMIZED</code>, <code>MISCATEGORIZED</code>, or <code>NOT_AUTHENTIC_NO_RETURN</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AuthenticityVerificationReasonEnum'>eBay API documentation</a>",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The value in this field indicates whether the order line item has passed or failed the authenticity verification inspection, or if the inspection and/or results are still pending. The possible values returned here are <code>PENDING</code>, <code>PASSED</code>, <code>FAILED</code>, or <code>PASSED_WITH_EXCEPTION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AuthenticityVerificationStatusEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'PostSaleAuthenticationProgram',
    description:
      'This type is used to provide the status and outcome of an order line item going through the Authenticity Guarantee verification process.',
  },
)

export type PostSaleAuthenticationProgram = Static<typeof PostSaleAuthenticationProgramSchema>

export const ProgramSchema = Type.Object(
  {
    authenticityVerification: Type.Optional(PostSaleAuthenticationProgramSchema),
    ebayInternationalShipping: Type.Optional(EbayInternationalShippingSchema),
    ebayShipping: Type.Optional(EbayShippingSchema),
    ebayVault: Type.Optional(EbayVaultProgramSchema),
    fulfillmentProgram: Type.Optional(EbayFulfillmentProgramSchema),
  },
  {
    ref: 'Program',
    description:
      'This type is returned for order line items eligible for the Authenticity Guarantee service and/or for order line items fulfilled by the eBay Fulfillment program or eBay shipping.',
  },
)

export type Program = Static<typeof ProgramSchema>

export const OrderSchema = Type.Object(
  {
    buyer: Type.Optional(BuyerSchema),
    buyerCheckoutNotes: Type.Optional(
      Type.String({
        description:
          'This field contains any comments that the buyer left for the seller about the order during checkout process. This field is only returned if a buyer left comments at checkout time. ',
      }),
    ),
    cancelStatus: Type.Optional(CancelStatusSchema),
    creationDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the order was created. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    ebayCollectAndRemitTax: Type.Optional(
      Type.Boolean({
        description:
          "This field is only returned if <code>true</code>, and indicates that eBay will collect tax (US state-mandated sales tax, Federal and Provincial Sales Tax in Canada, 'Goods and Services' tax in Canada, Australia, and New Zealand, and VAT collected for UK and EU countries,) for at least one line item in the order, and remit the tax to the taxing authority of the buyer's residence. If this field is returned, the seller should search for one or more <strong>ebayCollectAndRemitTaxes</strong> containers at the line item level to get more information about the type of tax and the amount.",
      }),
    ),
    fulfillmentHrefs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This array contains a list of one or more <strong>getShippingFulfillment</strong> call URIs that can be used to retrieve shipping fulfillments that have been set up for the order.',
      }),
    ),
    fulfillmentStartInstructions: Type.Optional(
      Type.Array(FulfillmentStartInstructionSchema, {
        description:
          "This container consists of a set of specifications for fulfilling the order, including the type of fulfillment, shipping carrier and service, shipping address, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the listing parameters, and the buyer's checkout selections. The seller can use them as a starting point for packaging, addressing, and shipping the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> Although this container is presented as an array, it currently returns only one set of fulfillment specifications. Additional array members will be supported in future functionality.</span>",
      }),
    ),
    lastModifiedDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the order was last modified. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    legacyOrderId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the order in legacy format, as traditionally used by the Trading API (and other legacy APIs). Both the <b>orderId</b> field and this field are always returned.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemSchema, {
        description: 'This array contains the details for all line items that comprise the order.',
      }),
    ),
    orderFulfillmentStatus: Type.Optional(
      Type.String({
        description:
          "The degree to which fulfillment of the order is complete. See the <strong>OrderFulfillmentStatus</strong> type definition for more information about each possible fulfillment state. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:OrderFulfillmentStatus'>eBay API documentation</a>",
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the order. Both the <b>legacyOrderId</b> field (traditionally used by Trading and other legacy APIS) and this field are always returned.',
      }),
    ),
    orderPaymentStatus: Type.Optional(
      Type.String({
        description:
          "The enumeration value returned in this field indicates the current payment status of an order, or in case of a refund request, the current status of the refund. See the <strong>OrderPaymentStatusEnum</strong> type definition for more information about each possible payment/refund state. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:OrderPaymentStatusEnum'>eBay API documentation</a>",
      }),
    ),
    paymentSummary: Type.Optional(PaymentSummarySchema),
    pricingSummary: Type.Optional(PricingSummarySchema),
    program: Type.Optional(ProgramSchema),
    salesRecordReference: Type.Optional(
      Type.String({
        description:
          'An eBay-generated identifier that is used to identify and manage orders through the Selling Manager and Selling Manager Pro tools. This order identifier can also be found on the Orders grid page and in the Sales Record pages in Seller Hub. A <strong>salesRecordReference</strong> number is only generated and returned at the order level, and not at the order line item level.<br><br> In cases where the seller does not have a Selling Manager or Selling Manager Pro subscription nor access to Seller Hub, this field may not be returned.',
      }),
    ),
    sellerId: Type.Optional(
      Type.String({ description: 'The unique eBay user ID of the seller who sold the order.' }),
    ),
    totalFeeBasisAmount: Type.Optional(AmountSchema),
    totalMarketplaceFee: Type.Optional(AmountSchema),
  },
  {
    ref: 'Order',
    description:
      'This type contains the details of an order, including information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status.',
  },
)

export type Order = Static<typeof OrderSchema>

export const OrderSearchPagedCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description:
          'The URI of the <b>getOrders</b> call request that produced the current page of the result set.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of orders returned per page of the result set. The <strong>limit</strong> value can be passed in as a query parameter, or if omitted, its value defaults to <code>50</code>. <br><br><span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer orders than the <strong>limit</strong> value.  To determine the number of pages in a result set, divide the <b>total</b> value (total number of orders matching input criteria) by this <strong>limit</strong> value, and then round up to the next integer. For example, if the <b>total</b> value was <code>120</code> (120 total orders) and the <strong>limit</strong> value was <code>50</code> (show 50 orders per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getOrders</strong> calls to view all orders matching the input criteria. </span><b>Default:</b> <code>50</code>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The <b>getOrders</b> call URI to use if you wish to view the  next page of the result set. For example, the following URI returns records 41 thru 50 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=40 </code><br><br>This field is only returned if there is a next page of results to view based on the current input criteria.<br>',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    orders: Type.Optional(
      Type.Array(OrderSchema, {
        description:
          'This array contains one or more orders that are part of the current result set, that is controlled by the input criteria. The details of each order include information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status. <br><br>By default, orders are returned according to creation date (oldest to newest), but the order will vary according to any filter that is set in request.',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The <b>getOrders</b> call URI for the previous result set. For example, the following URI returns orders 21 thru 30 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=20</code><br><br>This field is only returned if there is a previous page of results to view based on the current input criteria.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'The total number of orders in the results set based on the current input criteria.<br><br><span class="tablenote"><strong>Note:</strong> If no orders are found, this field is returned with a value of <code>0</code>.</span>',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'This array is returned if one or more errors or warnings occur with the call request.',
      }),
    ),
  },
  {
    ref: 'OrderSearchPagedCollection',
    description:
      'This type contains the specifications for the collection of orders that match the search or filter criteria of a <b>getOrders</b> call. The collection is grouped into a result set, and based on the query parameters that are set (including the <strong>limit</strong> and <strong>offset</strong> parameters), the result set may included multiple pages, but only one page of the result set can be viewed at a time.',
  },
)

export type OrderSearchPagedCollection = Static<typeof OrderSearchPagedCollectionSchema>

export const PaymentDisputeOutcomeDetailSchema = Type.Object(
  {
    fees: Type.Optional(SimpleAmountSchema),
    protectedAmount: Type.Optional(SimpleAmountSchema),
    protectionStatus: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates if the seller is fully protected, partially protected, or not protected by eBay for the payment dispute. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ProtectionStatusEnum'>eBay API documentation</a>",
      }),
    ),
    reasonForClosure: Type.Optional(
      Type.String({
        description:
          "The enumeration value returned in this field indicates the outcome of the payment dispute for the seller. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:OutcomeEnum'>eBay API documentation</a>",
      }),
    ),
    recoupAmount: Type.Optional(SimpleAmountSchema),
    totalFeeCredit: Type.Optional(SimpleAmountSchema),
  },
  {
    ref: 'PaymentDisputeOutcomeDetail',
    description:
      'This type is used by the <strong>resolution</strong> container that is returned for payment disputes that have been resolved.',
  },
)

export type PaymentDisputeOutcomeDetail = Static<typeof PaymentDisputeOutcomeDetailSchema>

export const PaymentDisputeSchema = Type.Object(
  {
    amount: Type.Optional(SimpleAmountSchema),
    availableChoices: Type.Optional(
      Type.Array(
        Type.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:SellerDecisionEnum'>eBay API documentation</a>",
        }),
        {
          description:
            'The value(s) returned in this array indicate the choices that the seller has when responding to the payment dispute. Once the seller has responded to the payment dispute, this field will no longer be shown, and instead, the <strong>sellerResponse</strong> field will show the decision that the seller made.',
        },
      ),
    ),
    buyerProvided: Type.Optional(InfoFromBuyerSchema),
    buyerUsername: Type.Optional(
      Type.String({
        description: 'This is the eBay user ID of the buyer that initiated the payment dispute.',
      }),
    ),
    closedDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    evidence: Type.Optional(
      Type.Array(DisputeEvidenceSchema, {
        description:
          'This container shows any evidence that has been provided by the seller to contest the payment dispute. Evidence may include shipment tracking information, proof of authentication documentation, image(s) to proof that an item is as described, or financial documentation/invoice.<br><br>This container is only returned if the seller has provided at least one document used as evidence against the payment dispute.',
      }),
    ),
    evidenceRequests: Type.Optional(
      Type.Array(EvidenceRequestSchema, {
        description:
          'This container is returned if one or more evidence documents are being requested from the seller.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemsSchema, {
        description:
          'This array is used to identify one or more order line items associated with the payment dispute. There will always be at least one <b>itemId</b>/<b>lineItemId</b> pair returned in this array.',
      }),
    ),
    monetaryTransactions: Type.Optional(
      Type.Array(MonetaryTransactionSchema, {
        description:
          'This array provide details about one or more monetary transactions that occur as part of a payment dispute. This array is only returned once one or more monetary transacations occur with a payment dispute.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        description:
          'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
      }),
    ),
    openDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'This is the unique identifier of the order involved in the payment dispute.',
      }),
    ),
    paymentDisputeId: Type.Optional(
      Type.String({
        description:
          'This is the unique identifier of the payment dispute. This is the same identifier that is passed in to the call URI. This identifier is automatically created by eBay once the payment dispute comes into the eBay system.',
      }),
    ),
    paymentDisputeStatus: Type.Optional(
      Type.String({
        description:
          "The enumeration value in this field gives the current status of the payment dispute. The status of a payment dispute partially determines other fields that are returned in the response. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeStateEnum'>eBay API documentation</a>",
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeReasonEnum'>eBay API documentation</a>",
      }),
    ),
    resolution: Type.Optional(PaymentDisputeOutcomeDetailSchema),
    respondByDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that currently require action by the seller, that same seller should look at the <strong>availableChoices</strong> array to see the available actions.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    returnAddress: Type.Optional(ReturnAddressSchema),
    revision: Type.Optional(
      Type.Integer({
        description:
          'This integer value indicates the revision number of the payment dispute. Each time an action is taken against a payment dispute, this integer value increases by 1.',
      }),
    ),
    sellerResponse: Type.Optional(
      Type.String({
        description:
          "The enumeration value returned in this field indicates how the seller has responded to the payment dispute. The seller has the option of accepting the payment dispute and agreeing to issue a refund, accepting the payment dispute and agreeing to issue a refund as long as the buyer returns the item, or contesting the payment dispute. This field is returned as soon as the seller makes an initial decision on the payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:SellerResponseEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'PaymentDispute',
    description:
      'This type is used by the base response of the <strong>getPaymentDispute</strong> method. The <strong>getPaymentDispute</strong> method retrieves detailed information on a specific payment dispute.',
  },
)

export type PaymentDispute = Static<typeof PaymentDisputeSchema>

export const PaymentDisputeActivitySchema = Type.Object(
  {
    activityDate: Type.Optional(
      Type.String({
        description:
          'The timestamp in this field shows the date/time of the payment dispute activity.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
      }),
    ),
    activityType: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the type of activity that occured on the payment dispute. For example, a value of <code>DISPUTE_OPENED</code> is returned when a payment disute is first created,  a value indicating the seller's decision on the dispute, such as <code>SELLER_CONTEST</code>, is returned when seller makes a decision to accept or contest dispute, and a value of <code>DISPUTE_CLOSED</code> is returned when a payment disute is resolved. See <strong>ActivityEnum</strong> for an explanation of each of the values that may be returned here. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ActivityEnum'>eBay API documentation</a>",
      }),
    ),
    actor: Type.Optional(
      Type.String({
        description:
          "This enumeration value indicates the actor that performed the action. Possible values include the <code>BUYER</code>, <code>SELLER</code>, <code>CS_AGENT</code> (eBay customer service), or <code>SYSTEM</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ActorEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'PaymentDisputeActivity',
    description:
      'This type is used by each recorded activity on a payment dispute, from creation to resolution.',
  },
)

export type PaymentDisputeActivity = Static<typeof PaymentDisputeActivitySchema>

export const PaymentDisputeActivityHistorySchema = Type.Object(
  {
    activity: Type.Optional(
      Type.Array(PaymentDisputeActivitySchema, {
        description:
          'This array holds all activities of a payment dispute, from creation to resolution. For each activity, the activity type, the actor, and a timestamp is shown. The <strong>getActivities</strong> response is dynamic, and grows with each recorded activity.',
      }),
    ),
  },
  {
    ref: 'PaymentDisputeActivityHistory',
    description:
      'This type is used by the base response of the <strong>getActivities</strong> method, and includes a log of all activities of a payment dispute, from creation to resolution.',
  },
)

export type PaymentDisputeActivityHistory = Static<typeof PaymentDisputeActivityHistorySchema>

export const RefundSchema = Type.Object(
  {
    refundId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the order refund. This value is returned unless the refund operation fails (<b>refundStatus</b> value shows <code>FAILED</code>). This identifier can be used to track the status of the refund through a <b>getOrder</b> or <b>getOrders</b> call. For order-level refunds, check the <b>paymentSummary.refunds.refundId</b> field in the <b>getOrder</b>/<b>getOrders</b> response, and for line item level refunds, check the <b>lineItems.refunds.refundId</b> field(s) in the <b>getOrder</b>/<b>getOrders</b> response.',
      }),
    ),
    refundStatus: Type.Optional(
      Type.String({
        description:
          'The value returned in this field indicates the success or failure of the refund operation. A successful <b>issueRefund</b> operation should result in a value of <code>PENDING</code>. A failed <b>issueRefund</b> operation should result in a value of <code>FAILED</code>, and an HTTP status code and/or and API error code may also get returned to possibly indicate the issue.<br><br>The refunds issued through this method are processed asynchronously, so the refund will not show as \'Refunded\' right away. A seller will have to make a subsequent <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> call to check the status of the refund.  The status of an order refund can be found in the <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder#response.paymentSummary.refunds.refundStatus" target="_blank">paymentSummary.refunds.refundStatus</a> field of the <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> response. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:RefundStatusEnum\'>eBay API documentation</a>',
      }),
    ),
  },
  {
    ref: 'Refund',
    description:
      'This is the base type of the <b>issueRefund</b> response payload. As long as the <b>issueRefund</b> method does not trigger an error, a response payload will be returned.',
  },
)

export type Refund = Static<typeof RefundSchema>

export const ShippingFulfillmentSchema = Type.Object(
  {
    fulfillmentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the fulfillment; for example, <code>9405509699937003457459</code>. This eBay-generated value is created with a successful <b>createShippingFulfillment</b> call.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemReferenceSchema, {
        description:
          'This array contains a list of one or more line items (and purchased quantity) to which the fulfillment applies.',
      }),
    ),
    shipmentTrackingNumber: Type.Optional(
      Type.String({
        description:
          'The tracking number provided by the shipping carrier for the package shipped in this fulfillment. This field is returned if available.',
      }),
    ),
    shippedDate: Type.Optional(
      Type.String({
        description:
          'The date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field should only be returned if the package has been shipped.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
      }),
    ),
    shippingCarrierCode: Type.Optional(
      Type.String({
        description:
          'The eBay code identifying the shipping carrier for this fulfillment. This field is returned if available. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API\'s <b>ShippingCarrierCodeType</b> enumeration type contains the most current list of eBay shipping carrier codes and the countries served by each carrier. See <a href="https://developer.ebay.com/Devzone/XML/docs/Reference/eBay/types/ShippingCarrierCodeType.html " target="_blank">ShippingCarrierCodeType</a>.</span>',
      }),
    ),
  },
  {
    ref: 'ShippingFulfillment',
    description: 'This type contains the complete details of an existing fulfillment for an order.',
  },
)

export type ShippingFulfillment = Static<typeof ShippingFulfillmentSchema>

export const ShippingFulfillmentDetailsSchema = Type.Object(
  {
    lineItems: Type.Optional(
      Type.Array(LineItemReferenceSchema, {
        description:
          'This array contains a list of or more line items and the quantity that will be shipped in the same package.',
      }),
    ),
    shippedDate: Type.Optional(
      Type.String({
        description:
          'This is the actual date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. The seller should use the actual date/time that the package was shipped, but if this field is omitted, it will default to the current date/time.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code><br><br><b>Default:</b> The current date and time.',
      }),
    ),
    shippingCarrierCode: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the shipping carrier being used to ship the line item(s). Technically, the <strong>shippingCarrierCode</strong> and <strong>trackingNumber</strong> fields are optional, but generally these fields will be provided if the shipping carrier and tracking number are known. <br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier enumeration values. When making the <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingCarrierDetails</code>. Each valid shipping carrier enumeration value is returned in a <strong>ShippingCarrierDetails.ShippingCarrier</strong> field in the response payload.</span>',
      }),
    ),
    trackingNumber: Type.Optional(
      Type.String({
        description:
          'The tracking number provided by the shipping carrier for this fulfillment. The seller should be careful that this tracking number is accurate since the buyer will use this tracking number to track shipment, and eBay has no way to verify the accuracy of this number.<br><br>This field and the <b>shippingCarrierCode</b> field are mutually dependent. If you include one, you must also include the other.<br><br><span class="tablenote"><strong>Note:</strong> If you include <b>trackingNumber</b> (and <b>shippingCarrierCode</b>) in the request, the resulting fulfillment\'s ID (returned in the HTTP location code) is the tracking number. If you do not include shipment tracking information, the resulting fulfillment ID will default to an arbitrary number such as <code>999</code>.</span><br><span class="tablenote"><strong>Note:</strong> Only alphanumeric characters are supported for shipment tracking numbers. Spaces, hyphens, and all other special characters are not supported. Do not include a space in the tracking number even if a space appears in the tracking number on the shipping label.</span>',
      }),
    ),
  },
  {
    ref: 'ShippingFulfillmentDetails',
    description: 'This type contains the details for creating a fulfillment for an order.',
  },
)

export type ShippingFulfillmentDetails = Static<typeof ShippingFulfillmentDetailsSchema>

export const ShippingFulfillmentPagedCollectionSchema = Type.Object(
  {
    fulfillments: Type.Optional(
      Type.Array(ShippingFulfillmentSchema, {
        description:
          'This array contains one or more fulfillments required for the order that was specified in method endpoint.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'The total number of fulfillments in the specified order.<br><br><span class="tablenote"><strong>Note:</strong> If no fulfillments are found for the order, this field is returned with a value of <code>0</code>.</span>',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'This array is only returned if one or more errors or warnings occur with the call request.',
      }),
    ),
  },
  {
    ref: 'ShippingFulfillmentPagedCollection',
    description:
      'This type contains the specifications for the entire collection of shipping fulfillments that are associated with the order specified by a <b>getShippingFulfillments</b> call. The <b>fulfillments</b> container returns an array of all the fulfillments in the collection.',
  },
)

export type ShippingFulfillmentPagedCollection = Static<
  typeof ShippingFulfillmentPagedCollectionSchema
>

export const UpdateEvidencePaymentDisputeRequestSchema = Type.Object(
  {
    evidenceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the evidence set that is being updated with new evidence files.',
      }),
    ),
    evidenceType: Type.Optional(
      Type.String({
        description:
          "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
      }),
    ),
    files: Type.Optional(
      Type.Array(FileEvidenceSchema, {
        description:
          'This array is used to specify one or more evidence files that will be added to the evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemsSchema, {
        description:
          'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
      }),
    ),
  },
  {
    ref: 'UpdateEvidencePaymentDisputeRequest',
    description:
      'This type is used by the request payload of the <strong>updateEvidence</strong> method. The <strong>updateEvidence</strong> method is used to update an existing evidence set against a payment dispute with one or more evidence files.',
  },
)

export type UpdateEvidencePaymentDisputeRequest = Static<
  typeof UpdateEvidencePaymentDisputeRequestSchema
>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.finances':
          'View and manage your payment and order information to display this information to you and allow you to initiate refunds using the third party application',
        'https://api.ebay.com/oauth/api_scope/sell.fulfillment':
          'View and manage your order fulfillments',
        'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly':
          'View your order fulfillments',
        'https://api.ebay.com/oauth/api_scope/sell.payment.dispute':
          'View and manage disputes and related details (including payment and order information).',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}
