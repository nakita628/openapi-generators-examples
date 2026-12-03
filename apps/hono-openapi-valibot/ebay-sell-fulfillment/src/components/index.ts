import * as v from 'valibot'

export const PhoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        countryCode: v.pipe(
          v.string(),
          v.description(
            'The seller\'s country calling code. This field is needed if the buyer is located in a different country than the seller. It is also OK to provide if the buyer and seller are both located in the same country. For a full list of calling codes for all countries, see the <a href="https://countrycode.org/ " target="_blank">countrycode.org</a> site.',
          ),
        ),
        number: v.pipe(
          v.string(),
          v.description(
            "The seller's primary phone number associated with the return address. When this number is provided in a <strong>contestPaymentDispute</strong> or <strong>contestPaymentDispute</strong> method, it is provided as one continuous numeric string, including the area code. So, if the phone number's area code was '408', a number in this field may look something like this: <br><br><code>\"number\" : \"4088084356\"</code><br><br>If the buyer is located in a different country than the seller, the seller's country calling code will need to be specified in the <strong>countryCode</strong> field.",
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>returnAddress</strong field that is used by the payment dispute methods. If a buyer is returning the item (under payment dispute) to the seller, a primary phone number for the seller must be provided.',
    ),
  ),
  v.metadata({ ref: 'Phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const ReturnAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressLine1: v.pipe(v.string(), v.description('The first line of the street address.')),
        addressLine2: v.pipe(
          v.string(),
          v.description(
            'The second line of the street address. This line is not always necessarily, but is often used for apartment number or suite number, or other relevant information that can not fit on the first line.',
          ),
        ),
        city: v.pipe(v.string(), v.description('The city of the return address.')),
        country: v.pipe(
          v.string(),
          v.description(
            "The country's two-digt, ISO 3166-1 country code. See the enumeration type for a country's value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
          ),
        ),
        county: v.pipe(
          v.string(),
          v.description(
            'The county of the return address. Counties are not applicable to all countries.',
          ),
        ),
        fullName: v.pipe(v.string(), v.description('The full name of return address owner.')),
        postalCode: v.pipe(v.string(), v.description('The postal code of the return address.')),
        primaryPhone: v.pipe(
          PhoneSchema,
          v.description(
            "This container shows the seller's primary phone number associated with the return address.",
          ),
        ),
        stateOrProvince: v.pipe(
          v.string(),
          v.description('The state or province of the return address.'),
        ),
      }),
    ),
    v.description(
      'This type is used by the payment dispute methods, and is relevant if the buyer will be returning the item to the seller.',
    ),
  ),
  v.metadata({ ref: 'ReturnAddress' }),
)

export type ReturnAddress = v.InferOutput<typeof ReturnAddressSchema>

export const AcceptPaymentDisputeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        returnAddress: v.pipe(
          ReturnAddressSchema,
          v.description(
            'This container is used if the seller wishes to provide a return address to the buyer. This container should be used if the seller is requesting that the buyer return the item.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by base request of the <strong>acceptPaymentDispute</strong> method.',
    ),
  ),
  v.metadata({ ref: 'AcceptPaymentDisputeRequest' }),
)

export type AcceptPaymentDisputeRequest = v.InferOutput<typeof AcceptPaymentDisputeRequestSchema>

export const FileEvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileId: v.pipe(
          v.string(),
          v.description(
            'If an <strong>uploadEvidenceFile</strong> call is successful, a unique identifier of this evidence file will be returned in the <strong>uploadEvidenceFile</strong> response payload.  This unique <strong>fileId</strong> value is then used to either add this evidence file to a new evidence set using the <strong>addEvidence</strong> method, or to add this file to an existing evidence set using the <strong>updateEvidence</strong> method.<br><br>Note that if an evidence set already exists for a payment dispute, the <strong>getPaymentDispute</strong> method will return both the <strong>evidenceId</strong> (unique identifier of evidence set) value, and the <strong>fileId</strong> (unique identifier of a file within that evidence set) value(s).',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to store the unique identifier of an evidence file. Evidence files are used by seller to contest a payment dispute.',
    ),
  ),
  v.metadata({ ref: 'FileEvidence' }),
)

export type FileEvidence = v.InferOutput<typeof FileEvidenceSchema>

export const OrderLineItemsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.description('The unique identifier of the eBay listing associated with the order.'),
        ),
        lineItemId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the line item within the order. The <strong>lineItemId</strong> value is created once the buyer actually purchases the item, or if there is a commitment to buy (such as an auction that is won by the buyer, an accepted Best Offer, or other situation that does not require immediate payment from the buyer).',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>lineItems</strong> array that is used to identify one or more line items in the order with the payment dispute.',
    ),
  ),
  v.metadata({ ref: 'OrderLineItems' }),
)

export type OrderLineItems = v.InferOutput<typeof OrderLineItemsSchema>

export const AddEvidencePaymentDisputeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceType: v.pipe(
          v.string(),
          v.description(
            "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
        files: v.pipe(
          v.array(FileEvidenceSchema),
          v.description(
            'This array is used to specify one or more evidence files that will become part of a new evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
          ),
        ),
        lineItems: v.pipe(
          v.array(OrderLineItemsSchema),
          v.description(
            'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the request payload of the <strong>addEvidence</strong> method. The <strong>addEvidence</strong> method is used to create a new evidence set against a payment dispute with one or more evidence files.',
    ),
  ),
  v.metadata({ ref: 'AddEvidencePaymentDisputeRequest' }),
)

export type AddEvidencePaymentDisputeRequest = v.InferOutput<
  typeof AddEvidencePaymentDisputeRequestSchema
>

export const AddEvidencePaymentDisputeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceId: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field is the unique identifier of the newly-created evidence set. Upon a successful call, this value is automatically genererated. This new evidence set for the payment dispute includes the evidence file(s) that were passed in to the <strong>fileId</strong> array in the request payload. The <strong>evidenceId</strong> value will be needed if the seller wishes to add to the evidence set by using the <strong>updateEvidence</strong> method, or if they want to retrieve a specific evidence file within the evidence set by using the <strong>fetchEvidenceContent</strong> method.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the response payload of the <strong>addEvidence</strong> method. Its only field is an unique identifier of an evidence set.',
    ),
  ),
  v.metadata({ ref: 'AddEvidencePaymentDisputeResponse' }),
)

export type AddEvidencePaymentDisputeResponse = v.InferOutput<
  typeof AddEvidencePaymentDisputeResponseSchema
>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressLine1: v.pipe(
          v.string(),
          v.description(
            'The first line of the street address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine1</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
        addressLine2: v.pipe(
          v.string(),
          v.description(
            'The second line of the street address. This field can be used for additional address information, such as a suite or apartment number. This field will be returned if defined for the shipping address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine2</b> will not be returned for any order that is more than 90 days old.</span><br><span class="tablenote"><b>Note:</b> As of January 31, 2022, <b>addressLine2</b> no longer returns EU VAT tax information. To determine line-item level VAT tax information, refer to <a href="#response.orders.lineItems.ebayCollectAndRemitTaxes.ebayReference">eBayReference</a>.</span>',
          ),
        ),
        city: v.pipe(v.string(), v.description('The city of the shipping destination.')),
        countryCode: v.pipe(
          v.string(),
          v.description(
            "The country of the shipping destination, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <code>US</code> represents the United States, and <code>DE</code> represents Germany. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
          ),
        ),
        county: v.pipe(
          v.string(),
          v.description(
            'The county of the shipping destination. Counties typically, but not always, contain multiple cities or towns. This field is returned if known/available.',
          ),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'The postal code of the shipping destination. Usually referred to as Zip codes in the US. Most countries have postal codes, but not all. The postal code will be returned if applicable.',
          ),
        ),
        stateOrProvince: v.pipe(
          v.string(),
          v.description(
            'The state or province of the shipping destination. Most countries have states or provinces, but not all. The state or province will be returned if applicable.',
          ),
        ),
      }),
    ),
    v.description('This type contains the details of a geographical address.'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        convertedFromCurrency: v.pipe(
          v.string(),
          v.description(
            "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>convertedFromValue</b> field. This value is required or returned only if currency conversion/localization is required, and represents the pre-conversion currency. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
          ),
        ),
        convertedFromValue: v.pipe(
          v.string(),
          v.description(
            'The monetary amount before any conversion is performed, in the currency specified by the <b>convertedFromCurrency</b> field. This value is required or returned only if currency conversion/localization is required. The <b>value</b> field contains the converted amount of this value, in the currency specified by the <b>currency</b> field.',
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. If currency conversion/localization is required, this is the post-conversion currency of the amount in the <b>value</b> field.<br><br><b>Default:</b> The default currency of the eBay marketplace that hosts the listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The monetary amount, in the currency specified by the <b>currency</b> field. If currency conversion/localization is required, this value is the converted amount, and the <b>convertedFromValue</b> field contains the amount in the original currency.  <br><br><i>Required in</i> the <b>amount</b> type.',
          ),
        ),
      }),
    ),
    v.description(
      'This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable.',
    ),
  ),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const AppliedPromotionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A description of the applied sales promotion.'),
        ),
        discountAmount: v.pipe(
          AmountSchema,
          v.description('The monetary amount of the sales promotion.'),
        ),
        promotionId: v.pipe(
          v.string(),
          v.description(
            "An eBay-generated unique identifier of the sales promotion.<br><br> Multiple types of sales promotions are available to eBay Store owners, including order size/volume discounts, shipping discounts, special coupons, and price markdowns. Sales promotions can be managed through the Marketing tab of Seller Hub in My eBay, or by using the Trading API's <b>SetPromotionalSale</b> call or the Marketing API's <b>createItemPromotion</b> method.",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about a sales promotion that is applied to a line item.',
    ),
  ),
  v.metadata({ ref: 'AppliedPromotion' }),
)

export type AppliedPromotion = v.InferOutput<typeof AppliedPromotionSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phoneNumber: v.pipe(
          v.string(),
          v.description('The primary telephone number for the shipping recipient.'),
        ),
      }),
    ),
    v.description('This type contains a string field representing a telephone number.'),
  ),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ExtendedContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        companyName: v.pipe(
          v.string(),
          v.description(
            'The company name associated with the buyer or eBay shipping partner. This field is only returned if defined/applicable to the buyer or eBay shipping partner.',
          ),
        ),
        contactAddress: v.pipe(
          AddressSchema,
          v.description(
            'This container shows the shipping address of the buyer or eBay shipping partner.',
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description(
            'This field contains the email address of the buyer. This address will be returned for up to 14 days from order creation. If an order is more than 14 days old, no address is returned.<br><br><span class="tablenote"> <strong>Note:</strong> If returned, this field contains the email address of the buyer, even for Global Shipping Program shipments.<br><br>The <b>email</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
        fullName: v.pipe(
          v.string(),
          v.description(
            'The full name of the buyer or eBay shipping partner.<br><br><span class="tablenote"><strong>Note:</strong> The <b>fullName</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
        primaryPhone: v.pipe(
          PhoneNumberSchema,
          v.description(
            'The primary telephone number of the buyer or eBay shipping partner.<br><br><span class="tablenote"><strong>Note:</strong> The <b>primaryPhone</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains shipping and contact information for a buyer or an eBay shipping partner.',
    ),
  ),
  v.metadata({ ref: 'ExtendedContact' }),
)

export type ExtendedContact = v.InferOutput<typeof ExtendedContactSchema>

export const TaxAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(
          v.string(),
          v.description('The city name that can be used by sellers for tax purpose.'),
        ),
        countryCode: v.pipe(
          v.string(),
          v.description(
            "The country code that can be used by sellers for tax purpose, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <strong>US</strong> represents the United States, and <strong>DE</strong> represents Germany. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
          ),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'The postal code that can be used by sellers for tax purpose. Usually referred to as Zip codes in the US.',
          ),
        ),
        stateOrProvince: v.pipe(
          v.string(),
          v.description('The state name that can be used by sellers for tax purpose.'),
        ),
      }),
    ),
    v.description(
      'This container consists of address information that can be used by sellers for tax purpose.',
    ),
  ),
  v.metadata({ ref: 'TaxAddress' }),
)

export type TaxAddress = v.InferOutput<typeof TaxAddressSchema>

export const TaxIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issuingCountry: v.pipe(
          v.string(),
          v.description(
            "This two-letter code indicates the country that issued the buyer's tax ID. The country that the two-letter code represents can be found in the <strong>CountryCodeEnum</strong> type, or in the  <a href=\"https://www.iso.org/iso-3166-country-codes.html \">ISO 3166</a> standard. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a>",
          ),
        ),
        taxIdentifierType: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the type of tax identification being used for the buyer. The different tax types are defined in the <strong>TaxIdentifierTypeEnum</strong> type. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxIdentifierTypeEnum'>eBay API documentation</a>",
          ),
        ),
        taxpayerId: v.pipe(
          v.string(),
          v.description(
            'This value is the unique tax ID associated with the buyer. The type of tax identification is shown in the <strong>taxIdentifierType</strong> field.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>taxIdentifier</strong> container that is returned in <strong>getOrder</strong>. The <strong>taxIdentifier</strong> container consists of taxpayer identification information for buyers from Italy, Spain, or Guatemala. It is currently only returned for orders occurring on the eBay Italy or eBay Spain marketplaces.<br><br><span class="tablenote"><strong>Note:</strong> Currently, the <strong>taxIdentifier</strong> container is only returned in <strong>getOrder</strong> and not in <strong>getOrders</strong>. So, if a seller wanted to view a buyer\'s tax information for a particular order returned in <strong>getOrders</strong>, that seller would need to use the <strong>orderId</strong> value for that particular order, and then run a <strong>getOrder</strong> call against that order ID. </span>',
    ),
  ),
  v.metadata({ ref: 'TaxIdentifier' }),
)

export type TaxIdentifier = v.InferOutput<typeof TaxIdentifierSchema>

export const BuyerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyerRegistrationAddress: v.pipe(
          ExtendedContactSchema,
          v.description(
            "Buyer's contact information that includes the buyer's name, email, phone number, and address.",
          ),
        ),
        taxAddress: v.pipe(
          TaxAddressSchema,
          v.description(
            'This container consists of address information that can be used by sellers for tax purpose.<br><br><span class="tablenote"><strong>Note:</strong> When using the eBay vault program, if an item is shipped to a vault, the tax address will be the vault address.</span>',
          ),
        ),
        taxIdentifier: v.pipe(
          TaxIdentifierSchema,
          v.description(
            'This container consists of taxpayer identification information for buyers from Italy, Spain, or Guatemala. It is currently only returned for orders occurring on the eBay Italy or eBay Spain marketplaces.<br><br><span class="tablenote"><strong>Note:</strong> Currently, the <strong>taxIdentifier</strong> container is only returned in <strong>getOrder</strong> and not in <strong>getOrders</strong>. So, if a seller wanted to view a buyer\'s tax information for a particular order returned in <strong>getOrders</strong>, that seller would need to use the <strong>orderId</strong> value for that particular order, and then run a <strong>getOrder</strong> call against that order ID. </span>',
          ),
        ),
        username: v.pipe(v.string(), v.description("The buyer's eBay user ID.")),
      }),
    ),
    v.description("This type contains information about the order's buyer."),
  ),
  v.metadata({ ref: 'Buyer' }),
)

export type Buyer = v.InferOutput<typeof BuyerSchema>

export const CancelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cancelCompletedDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the order cancellation was completed, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the cancellation request has actually been approved by the seller.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        cancelInitiator: v.pipe(
          v.string(),
          v.description(
            "This string value indicates the party who made the initial cancellation request. Typically, either the 'Buyer' or 'Seller'. If a cancellation request has been made, this field should be returned.",
          ),
        ),
        cancelReason: v.pipe(
          v.string(),
          v.description(
            "The reason why the <b>cancelInitiator</b> initiated the cancellation request. Cancellation reasons for a buyer might include 'order placed by mistake' or 'order won't arrive in time'. For a seller, a typical cancellation reason is 'out of stock'. If a cancellation request has been made, this field should be returned.",
          ),
        ),
        cancelRequestId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the order cancellation request. This field is returned for each cancellation request.',
          ),
        ),
        cancelRequestState: v.pipe(
          v.string(),
          v.description(
            "The current stage or condition of the cancellation request. This field is returned for each cancellation request. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CancelRequestStateEnum'>eBay API documentation</a>",
          ),
        ),
        cancelRequestedDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the order cancellation was requested. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is returned for each cancellation request.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
      }),
    ),
    v.description('This type contains information about a buyer request to cancel an order.'),
  ),
  v.metadata({ ref: 'CancelRequest' }),
)

export type CancelRequest = v.InferOutput<typeof CancelRequestSchema>

export const CancelStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cancelRequests: v.pipe(
          v.array(CancelRequestSchema),
          v.description(
            'This array contains details of one or more buyer requests to cancel the order. <br><br><b>For the getOrders call:</b>  This array is returned but is always empty.<br><b>For the getOrder call:</b> This array is returned fully populated with information about any cancellation requests.',
          ),
        ),
        cancelState: v.pipe(
          v.string(),
          v.description(
            "The state of the order with regard to cancellation. This field is always returned, and if there are no cancellation requests, a value of <code>NONE_REQUESTED</code> is returned.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CancelStateEnum'>eBay API documentation</a>",
          ),
        ),
        cancelledDate: v.pipe(
          v.string(),
          v.description(
            'The date and time the order was cancelled, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about any requests that have been made to cancel an order.',
    ),
  ),
  v.metadata({ ref: 'CancelStatus' }),
)

export type CancelStatus = v.InferOutput<typeof CancelStatusSchema>

export const ContestPaymentDisputeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        note: v.pipe(
          v.string(),
          v.description(
            'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
          ),
        ),
        returnAddress: v.pipe(
          ReturnAddressSchema,
          v.description(
            'This container is needed if the seller is requesting that the buyer return the item. If this container is used, all relevant fields must be included, including <strong>fullName</strong> and <strong>primaryPhone</strong>.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the request payload of the <strong>contestPaymentDispute</strong> method.',
    ),
  ),
  v.metadata({ ref: 'ContestPaymentDisputeRequest' }),
)

export type ContestPaymentDisputeRequest = v.InferOutput<typeof ContestPaymentDisputeRequestSchema>

export const DeliveryCostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discountAmount: v.pipe(
          AmountSchema,
          v.description(
            'The amount of any shipping discount that has been applied to the line item. This container is returned only if a shipping discount applies to the line item.',
          ),
        ),
        handlingCost: v.pipe(
          AmountSchema,
          v.description(
            'The amount of any handing cost that has been applied to the line item. This container is returned only if a handling cost applies to the line item.',
          ),
        ),
        importCharges: v.pipe(
          AmountSchema,
          v.description(
            'The amount of any import charges applied to international shipping of the line item. This container is only returned if import charges apply to the line item.',
          ),
        ),
        shippingCost: v.pipe(
          AmountSchema,
          v.description(
            'The total cost of shipping all units of the line item. This container is always returned even when the shipping cost is free, in which case the <b>value</b> field will show <code>0.0</code> (dollars).',
          ),
        ),
        shippingIntermediationFee: v.pipe(
          AmountSchema,
          v.description(
            'This field shows the fee due to eBay\'s international shipping provider for a line item that is being shipped through the Global Shipping Program.<br><br>This container is only returned for line items being shipped internationally through the Global Shipping Program, which is currently only supported in the US and UK marketplaces.<br><br><span class="tablenote"><strong>Note:</strong> The value returned for this field will always be <code>0.0</code> for line items sold in the UK marketplace.</span>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains a breakdown of all costs associated with the fulfillment of a line item.',
    ),
  ),
  v.metadata({ ref: 'DeliveryCost' }),
)

export type DeliveryCost = v.InferOutput<typeof DeliveryCostSchema>

export const DisputeAmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        convertedFromCurrency: v.pipe(
          v.string(),
          v.description(
            'The three-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " target="_blank">ISO 4217</a> code representing the currency of the amount in the <b> convertedFromValue</b> field. This value is the pre-conversion currency.<br><br>This field is only returned if/when currency conversion was applied by eBay. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum\'>eBay API documentation</a>',
          ),
        ),
        convertedFromValue: v.pipe(
          v.string(),
          v.description(
            'The monetary amount before any conversion is performed, in the currency specified by the <b> convertedFromCurrency</b> field. This value is the pre-conversion amount. The <b> value</b> field contains the converted amount of this value, in the currency specified by the <b> currency</b> field.<br><br>This field is only returned if/when currency conversion was applied by eBay.',
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            "A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. This field is always returned with any container using <b>Amount</b> type. <br><br><b>Default</b>: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
          ),
        ),
        exchangeRate: v.pipe(
          v.string(),
          v.description(
            'The exchange rate used for the monetary conversion. This field shows the exchange rate used to convert the dollar value in the <b>value</b> field from the dollar value in the <b>convertedFromValue</b> field.<br><br>This field is only returned if/when currency conversion was applied by eBay.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The monetary amount, in the currency specified by the <b>currency</b> field. This field is always returned with any container using <b>Amount</b> type.',
          ),
        ),
      }),
    ),
    v.description(
      'This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable.',
    ),
  ),
  v.metadata({ ref: 'DisputeAmount' }),
)

export type DisputeAmount = v.InferOutput<typeof DisputeAmountSchema>

export const FileInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileId: v.pipe(v.string(), v.description('The unique identifier of the evidence file.')),
        fileType: v.pipe(
          v.string(),
          v.description(
            'The type of file uploaded. Supported file extensions are .JPEG, .JPG, and .PNG., and maximum file size allowed is 1.5 MB.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The seller-provided name of the evidence file.')),
        uploadedDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller uploaded the evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>files</strong> array, which shows the name, ID, file type, and upload date for each provided evidential file.',
    ),
  ),
  v.metadata({ ref: 'FileInfo' }),
)

export type FileInfo = v.InferOutput<typeof FileInfoSchema>

export const TrackingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shipmentTrackingNumber: v.pipe(
          v.string(),
          v.description(
            'This string value represents the shipment tracking number of the package.',
          ),
        ),
        shippingCarrierCode: v.pipe(
          v.string(),
          v.description(
            'This string value represents the shipping carrier used to ship the package.',
          ),
        ),
      }),
    ),
    v.description('This type is used for seller provided shipment tracking information.'),
  ),
  v.metadata({ ref: 'TrackingInfo' }),
)

export type TrackingInfo = v.InferOutput<typeof TrackingInfoSchema>

export const DisputeEvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceId: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set.',
          ),
        ),
        evidenceType: v.pipe(
          v.string(),
          v.description(
            "This enumeration value shows the type of evidential file provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
        files: v.pipe(
          v.array(FileInfoSchema),
          v.description(
            'This array shows the name, ID, file type, and upload date for each provided file.',
          ),
        ),
        lineItems: v.pipe(
          v.array(OrderLineItemsSchema),
          v.description(
            'This array shows one or more order line items associated with the evidential document that has been provided.',
          ),
        ),
        providedDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller provided a requested evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        requestDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        respondByDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller was expected to provide a requested evidential document to eBay.  <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        shipmentTracking: v.pipe(
          v.array(TrackingInfoSchema),
          v.description(
            'This array shows the shipping carrier and shipment tracking number associated with each shipment package of the order. This array is returned under the <strong>evidence</strong> container if the seller has provided shipment tracking information as evidence to support <code>PROOF_OF_DELIVERY</code> for an INR-related payment dispute.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>evidence</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are associated with the payment dispute. ',
    ),
  ),
  v.metadata({ ref: 'DisputeEvidence' }),
)

export type DisputeEvidence = v.InferOutput<typeof DisputeEvidenceSchema>

export const SimpleAmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(
            "A three-letter ISO 4217 code (such as <code>USD</code> for US site) that indicates the currency of the amount in the <strong>value</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CurrencyCodeEnum'>eBay API documentation</a>",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The monetary amount of the payment dispute. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container.',
          ),
        ),
      }),
    ),
    v.description(
      'This type defines the monetary value of the payment dispute, and the currency used.',
    ),
  ),
  v.metadata({ ref: 'SimpleAmount' }),
)

export type SimpleAmount = v.InferOutput<typeof SimpleAmountSchema>

export const PaymentDisputeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          SimpleAmountSchema,
          v.description(
            "This container shows the dollar value associated with the payment dispute in the currency used by the seller's marketplace. This container is returned for all payment disputes returned in the response.",
          ),
        ),
        buyerUsername: v.pipe(
          v.string(),
          v.description(
            "This is the buyer's eBay user ID. This field is returned for all payment disputes returned in the response.",
          ),
        ),
        closedDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        openDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        orderId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the order involved in the payment dispute.',
          ),
        ),
        paymentDisputeId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the payment dispute. This identifier is automatically created by eBay once the payment dispute comes into the eBay system. This identifier is passed in at the end of the <strong>getPaymentDispute</strong> call URI to retrieve a specific payment dispute. The <strong>getPaymentDispute</strong> method returns more details about a payment dispute than the <strong>getPaymentDisputeSummaries</strong> method.',
          ),
        ),
        paymentDisputeStatus: v.pipe(
          v.string(),
          v.description(
            "The enumeration value in this field gives the current status of the payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeStateEnum'>eBay API documentation</a>",
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeReasonEnum'>eBay API documentation</a>",
          ),
        ),
        respondByDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that require action by the seller, that same seller must call <strong>getPaymentDispute</strong> to see the next action(s) that they can take against the payment dispute.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by each payment dispute that is returned with the <strong>getPaymentDisputeSummaries</strong> method.',
    ),
  ),
  v.metadata({ ref: 'PaymentDisputeSummary' }),
)

export type PaymentDisputeSummary = v.InferOutput<typeof PaymentDisputeSummarySchema>

export const DisputeSummaryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        href: v.pipe(
          v.string(),
          v.description(
            'The URI of the <strong>getPaymentDisputeSummaries</strong> call request that produced the current page of the result set.',
          ),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This value shows the maximum number of payment disputes that will appear on one page of the result set. The <strong>limit</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>200</code>. If the value in the <strong>total</strong> field exceeds this <strong>limit</strong> value, there are multiple pages in the current result set.<br><br><b>Min</b>: 1; <b>Max</b>: 200; <b>Default</b>: 200',
          ),
        ),
        next: v.pipe(
          v.string(),
          v.description(
            'The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the next page of the result set. For example, the following URI returns records 11 thru 20 from the collection of payment disputes:<br><br><code>path/payment_dispute_summary?limit=10&offset=10</code><br><br>This field is only returned if there is a next page of results to view based on the current input criteria.',
          ),
        ),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This integer value indicates the number of payment disputes skipped before listing the first payment dispute from the result set. The <strong>offset</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>0</code> and the first payment dispute of the result set is shown at the top of the response.',
          ),
        ),
        paymentDisputeSummaries: v.pipe(
          v.array(PaymentDisputeSummarySchema),
          v.description(
            'Each payment dispute that matches the input criteria is returned under this array. If no payment disputes are found, an empty array is returned.',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description(
            'The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the previous page of the result set. For example, the following URI returns records 1 thru 10 from the collection of payment disputes:<br><br><code>path/payment_dispute_summary?limit=10&offset=0</code><br><br>This field is only returned if there is a previous page of results to view based on the current input criteria.',
          ),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This integer value is the total number of payment disputes that matched the input criteria. If the total number of entries exceeds the value that was set for <strong>limit</strong> in the request payload, you will have to make multiple API calls to see all pages of the results set. This field is returned even if it is <code>0</code>.',
          ),
        ),
      }),
    ),
    v.description(
      'This type defines the base response payload of the <strong>getPaymentDisputeSummaries</strong> method. Each payment dispute that matches the input criteria is returned under the <strong>paymentDisputeSummaries</strong> array.',
    ),
  ),
  v.metadata({ ref: 'DisputeSummaryResponse' }),
)

export type DisputeSummaryResponse = v.InferOutput<typeof DisputeSummaryResponseSchema>

export const EbayTaxReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'This field value is returned to indicate the VAT tax type, which will vary by country/region. This string value will be one of the following:<ul><li><code>ABN</code>: if this string is returned, the ID in the <strong>value</strong> field is an Australia tax ID</li><li><code>DDG</code>: if this string is returned, it indicates that tax has been collected and remitted for Digitally Delivered Goods (DDG)</li><li><code>IOSS</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay EU or UK IOSS number</li><li><code>IRD</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay New Zealand tax ID</li><li><code>OSS</code>: if this string is returned, the ID in the <strong>value</strong> field is an  eBay Germany VAT ID</li><li><code>VOEC</code>: if this string is returned, the ID in the <strong>value</strong> field is an eBay Norway tax ID</li></ul>',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field is the VAT identifier number (VATIN), which will vary by country/region. This field will be returned if VAT tax is applicable for the order. The <strong>name</strong> field indicates the VAT tax type, which will vary by country/region: <ul><li><strong>ABN</strong>: <em>eBay AU tax ID</em></li><li><strong>IOSS</strong>: <em>eBay EU IOSS number</em> / <em>eBay UK IOSS number</em></li><li><strong>IRD</strong>: <em>eBay NZ tax ID</em></li><li><strong>OSS</strong>: <em>eBay DE VAT ID</em></li><li><strong>VOEC</strong>: <em>eBay NO number</em></li></ul>',
          ),
        ),
      }),
    ),
    v.description(
      'This type describes the VAT tax details. The eBay VAT tax type and the eBay VAT identifier number will be returned if a VAT tax is applicable for the order.<br><br><span class="tablenote"><b>Note:</b>  As of January 31, 2022, <b>addressLine2</b> no longer returns EU VAT tax information.</span>',
    ),
  ),
  v.metadata({ ref: 'EbayTaxReference' }),
)

export type EbayTaxReference = v.InferOutput<typeof EbayTaxReferenceSchema>

export const EbayCollectAndRemitTaxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            "The monetary amount of the 'Collect and Remit' tax. This currently includes:<br><ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, and New Zealand</li><li>VAT collected for the UK and EU countries</li></ul><br><br><span class=\"tablenote\"><strong>Note:</strong> If the corresponding <strong>taxType</strong> is <code>STATE_SALES_TAX</code>, <code>PROVINCE_SALES_TAX</code>, <code>GST</code>, or <code>VAT</code>, and the <strong>lineItems.taxes</strong> container also appears for this line item with the same tax amount, the order is subject to 'eBay Collect and Remit' tax. For orders that are subject to 'eBay Collect and Remit' tax, the tax amount in this field will be included in the <strong>lineItems.total</strong>, <strong>paymentSummary.payments.amount</strong>, <strong>paymentSummary.totalDueSeller</strong>, and <strong>pricingSummary.total</strong> fields.</span>",
          ),
        ),
        collectionMethod: v.pipe(
          v.string(),
          v.description(
            "This field indicates the collection method used to collect the 'Collect and Remit' tax for the order. This field is always returned for orders subject to 'Collect and Remit' tax, and its value is always <code>NET</code>.<br><br><span class=\"tablenote\"><strong>Note:</strong> Although the <strong>collectionMethod</strong> field is returned for all orders subject to 'Collect and Remit' tax, the <strong>collectionMethod</strong> field and the <strong>CollectionMethodEnum</strong> type are not currently of any practical use, although this field may have use in the future. If and when the logic of this field is changed, this note will be updated and a note will also be added to the Release Notes.</span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CollectionMethodEnum'>eBay API documentation</a>",
          ),
        ),
        ebayReference: v.pipe(
          EbayTaxReferenceSchema,
          v.description(
            'This container field describes the line-item level VAT tax details.<br><br><span class="tablenote"><b>Note:</b> As of January 31, 2022, <b>addressLine2</b> no longer returns EU VAT tax information.</span>',
          ),
        ),
        taxType: v.pipe(
          v.string(),
          v.description(
            "The type of tax and fees that eBay will collect and remit to the taxing or fee authority. See the <strong>TaxTypeEnum</strong> type definition for more information about each tax or fee type. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxTypeEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      "This type contains information about the type and amount of tax that eBay will collect and remit to the state, province, country, or other taxing authority in the buyer's location, as required by that taxing authority.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, and New Zealand</li><li>VAT collected for the UK and EU countries</li></ul>",
    ),
  ),
  v.metadata({ ref: 'EbayCollectAndRemitTax' }),
)

export type EbayCollectAndRemitTax = v.InferOutput<typeof EbayCollectAndRemitTaxSchema>

export const EbayCollectedChargesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ebayShipping: v.pipe(
          AmountSchema,
          v.description(
            'This container consists of costs related to eBay Shipping collected by eBay from the buyer of this order.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the breakdown of costs that are collected by eBay from the buyer.',
    ),
  ),
  v.metadata({ ref: 'EbayCollectedCharges' }),
)

export type EbayCollectedCharges = v.InferOutput<typeof EbayCollectedChargesSchema>

export const EbayFulfillmentProgramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fulfilledBy: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field indicates the party that is handling fulfillment of the order line item. <br><br>Valid value: <code>EBAY</code>',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to provide details about an order line item being fulfilled by eBay or an eBay fulfillment partner.',
    ),
  ),
  v.metadata({ ref: 'EbayFulfillmentProgram' }),
)

export type EbayFulfillmentProgram = v.InferOutput<typeof EbayFulfillmentProgramSchema>

export const EbayInternationalShippingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        returnsManagedBy: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field indicates the party that is responsible for managing returns of the order line item.<br><br>Valid value: <code>EBAY</code>',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to provide details about an order line item being managed through eBay International Shipping.',
    ),
  ),
  v.metadata({ ref: 'EbayInternationalShipping' }),
)

export type EbayInternationalShipping = v.InferOutput<typeof EbayInternationalShippingSchema>

export const EbayShippingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shippingLabelProvidedBy: v.pipe(
          v.string(),
          v.description(
            'This field contains the shipping label provider. If <code>EBAY</code>, this order is managed by eBay shipping and a free shipping label by eBay is downloadable by the seller via the eBay website.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about the management of the shipping for the order.',
    ),
  ),
  v.metadata({ ref: 'EbayShipping' }),
)

export type EbayShipping = v.InferOutput<typeof EbayShippingSchema>

export const EbayVaultProgramSchema = v.pipe(
  v.partial(
    v.object({
      fulfillmentType: v.pipe(
        v.string(),
        v.description(
          "This field specifies how an eBay vault order will be fulfilled. Supported options are:<ul><li><b>Seller to Vault</b>: the order will be shipped by the seller to an authenticator.</li><li><b>Vault to Vault</b>: the order will be shipped from an eBay vault to the buyer's vault.</li><li><b>Vault to Buyer</b>: the order will be shipped from an eBay vault to the buyer's shipping address.</li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:EbayVaultFulfillmentTypeEnum'>eBay API documentation</a>",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EbayVaultProgram' }),
)

export type EbayVaultProgram = v.InferOutput<typeof EbayVaultProgramSchema>

export const ErrorParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'This is the name of input field that caused an issue with the call request.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'This is the actual value that was passed in for the element specified in the <strong>name</strong> field.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the name and value of an input parameter that contributed to a specific error or warning condition.',
    ),
  ),
  v.metadata({ ref: 'ErrorParameter' }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description('The context or source of this error or warning.'),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            'The name of the domain containing the service or application. For example, <code>sell</code> is a domain.',
          ),
        ),
        errorId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use these values as error code identifiers in your customized error-handling algorithms.',
          ),
        ),
        inputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of one or more specific request elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation.',
          ),
        ),
        longMessage: v.pipe(
          v.string(),
          v.description(
            'An expanded version of the <b>message</b> field. <br><br><b>Maximum length:</b> 200 characters',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            "A message about the error or warning which is device agnostic and readable by end users and application developers. It explains what the error or warning is, and how to fix it (in a general sense). If applicable, the value is localized to the end user's requested locale. <br><br><b>Maximum length:</b> 50 characters",
          ),
        ),
        outputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of one or more specific response elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation.',
          ),
        ),
        parameters: v.pipe(
          v.array(ErrorParameterSchema),
          v.description(
            'Contains a list of name-value pairs that provide additional information concerning this error or warning. Each item in the list is an input parameter that contributed to the error or warning condition.',
          ),
        ),
        subdomain: v.pipe(
          v.string(),
          v.description(
            "The name of the domain's subsystem or subdivision. For example, <code>fulfillment</code> is a subdomain in the <code>sell</code> domain.",
          ),
        ),
      }),
    ),
    v.description('This type contains a error or warning related to a call request. '),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EvidenceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceId: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set.',
          ),
        ),
        evidenceType: v.pipe(
          v.string(),
          v.description(
            "This enumeration value shows the type of evidential document provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
        lineItems: v.pipe(
          v.array(OrderLineItemsSchema),
          v.description(
            'This array shows one or more order line items associated with the evidential document that has been provided.',
          ),
        ),
        requestDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        respondByDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller is expected to provide a requested evidential document to eBay.  <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>evidenceRequests</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are being requested to help resolve the payment dispute.',
    ),
  ),
  v.metadata({ ref: 'EvidenceRequest' }),
)

export type EvidenceRequest = v.InferOutput<typeof EvidenceRequestSchema>

export const PickupStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        merchantLocationKey: v.pipe(
          v.string(),
          v.description(
            "A merchant-defined unique identifier of the merchant's store where the buyer will pick up their In-Store Pickup order.<br><br> This field is always returned with the <b>pickupStep</b> container.",
          ),
        ),
      }),
    ),
    v.description(
      "This type is used to indicate the merchant's store where the buyer will pickup their In-Store Pickup order. The <b>pickupStep</b> container is only returned for In-Store Pickup orders. The In-Store Pickup feature is supported in the US, Canada, UK, Germany, and Australia marketplaces.",
    ),
  ),
  v.metadata({ ref: 'PickupStep' }),
)

export type PickupStep = v.InferOutput<typeof PickupStepSchema>

export const ShippingStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shipTo: v.pipe(
          ExtendedContactSchema,
          v.description(
            'This container consists of shipping and contact information about the individual or organization to whom the fulfillment package will be shipped.<br><span class="tablenote"><strong>Note:</strong> When <b>FulfillmentInstructionsType</b> is <code>FULFILLED_BY_EBAY</code>, there will be no <b>shipTo</b> address displayed.</span><br><span class="tablenote"><strong>Note:</strong> For Digitally Delivered Goods (DDG), this address is the same as the Buyer\'s Registration Address.</span><br><span class="tablenote"><strong>Note:</strong> For a Global Shipping Program shipment, this is the address of the international shipping provider\'s domestic warehouse. The international shipping provider is responsible for delivery to the final destination address. For more information, see <a href="https://developer.ebay.com/devzone/guides/features-guide/default.html#Development/Shipping-APIWork.html#AddressingaGlobalShippingProgramShipment " target="_blank">Addressing a Global Shipping Program Shipment</a>.</span>',
          ),
        ),
        shipToReferenceId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifer of the Global Shipping Program (GSP) shipment. This field is only returned if the line item is being shipped via GSP (the value of the <b>fulfillmentStartInstructions.ebaySupportedFulfillment</b> field will be <code>true</code>. The international shipping provider uses the <b>shipToReferenceId</b> value as the primary reference number to retrieve the relevant details about the buyer, the order, and the fulfillment, so the shipment can be completed. <br><br>Sellers must include this value on the shipping label immediately above the street address of the international shipping provider. <br><br>Example: "Reference #1234567890123456" <br><br><span class="tablenote"><strong>Note:</strong> This value is the same as the <b>ShipToAddress.ReferenceID</b> value returned by the Trading API\'s GetOrders call.</span>',
          ),
        ),
        shippingCarrierCode: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the shipping carrier being used to ship the line item. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call can be used to retrieve the latest shipping carrier and shipping service option enumeration values.</span>',
          ),
        ),
        shippingServiceCode: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the shipping service option being used to ship the line item.<br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier and shipping service option enumeration values. When making the <a href="/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingServiceDetails</code>. Each valid shipping service option (returned in <strong>ShippingServiceDetails.ShippingService</strong> field) and corresponding shipping carrier (returned in <strong>ShippingServiceDetails.ShippingCarrier</strong> field) is returned in response payload.</span>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains shipping information for a fulfillment, including the shipping carrier, the shipping service option, the shipment destination, and the Global Shipping Program reference ID.',
    ),
  ),
  v.metadata({ ref: 'ShippingStep' }),
)

export type ShippingStep = v.InferOutput<typeof ShippingStepSchema>

export const FulfillmentStartInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ebaySupportedFulfillment: v.pipe(
          v.boolean(),
          v.description(
            'This field is only returned if its value is <code>true</code> and indicates that the fulfillment will be shipped via eBay\'s Global Shipping Program, eBay International Shipping, or the Authenticity Guarantee service program. <br><br>For more information, see the <a href="https://www.ebay.com/help/selling/shipping-items/setting-shipping-options/global-shipping-program?id=4646 " target="_blank">Global Shipping Program</a> help topic.',
          ),
        ),
        finalDestinationAddress: v.pipe(
          AddressSchema,
          v.description(
            'This container is only returned if the value of <b>ebaySupportedFulfillment</b> field is <code>true</code>. <br><br>This is the final destination address for a Global Shipping Program shipment or an eBay International Shipping shipment, which is usually the recipient\'s home. Sellers should not ship directly to this address; instead they should ship this package to their international shipping provider\'s domestic warehouse. The international shipping provider is responsible for delivery to the final destination address.<br><br>For more information, see <a href="https://developer.ebay.com/devzone/guides/features-guide/default.html#Development/Shipping-APIWork.html#AddressingaGlobalShippingProgramShipment " target="_blank">Addressing a Global Shipping Program Shipment</a>.<p> <span class="tablenote"><strong>Note:</strong> For Authenticity Guarantee program shipment, this is the address of the authenticator\'s warehouse. The authenticator is responsible for delivery to the buyer shipping address.</span></p>',
          ),
        ),
        fulfillmentInstructionsType: v.pipe(
          v.string(),
          v.description(
            "The enumeration value returned in this field indicates the method of fulfillment that will be used to deliver this set of line items (this package) to the buyer. This field will have a value of <code>SHIP_TO</code> if the <b>ebaySupportedFulfillment</b> field is returned with a value of <code>true</code>. See the <strong>FulfillmentInstructionsType</strong> definition for more information about different fulfillment types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:FulfillmentInstructionsType'>eBay API documentation</a>",
          ),
        ),
        maxEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            'This is the estimated latest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned ifthe value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or <code>PREPARE_FOR_PICKUP</code>.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        minEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            'This is the estimated earliest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned if  the value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or <code>PREPARE_FOR_PICKUP</code>.  <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        pickupStep: v.pipe(
          PickupStepSchema,
          v.description(
            "This container is only returned for In-Store Pickup orders, and it indicates the specific merchant's store where the buyer will pick up the order. The In-Store Pickup feature is supported in the US, Canada, UK, Germany, and Australia marketplaces.",
          ),
        ),
        shippingStep: v.pipe(
          ShippingStepSchema,
          v.description(
            'This container consists of shipping information for this fulfillment, including the shipping carrier, the shipping service option, and the shipment destination. This container is not returned if the value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code>, or for In-Store Pickup orders. <br><br> For Click and Collect orders, the shipping destination will be a brick-and-mortar store where the buyer will pick up the order.',
          ),
        ),
      }),
    ),
    v.description(
      "This type contains a set of specifications for processing a fulfillment of an order, including the type of fulfillment, shipping carrier and service, addressing details, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the listing parameters, and the buyer's checkout selections. The seller can use them as a starting point for packaging, addressing, and shipping the order.",
    ),
  ),
  v.metadata({ ref: 'FulfillmentStartInstruction' }),
)

export type FulfillmentStartInstruction = v.InferOutput<typeof FulfillmentStartInstructionSchema>

export const GiftDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description(
            'This field contains the gift message from the buyer to the gift recipient. This field is only returned if the buyer of the gift included a message for the gift.<br><br><span class="tablenote"><strong>Note:</strong> The <b>message</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
        recipientEmail: v.pipe(
          v.string(),
          v.description(
            'The email address of the gift recipient. The seller will send the digital gift card to this email address.<br><br><span class="tablenote"><strong>Note:</strong> The <b>recipientEmail</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
        senderName: v.pipe(
          v.string(),
          v.description(
            'The name of the buyer, which will appear on the email that is sent to the gift recipient.<br><br><span class="tablenote"><strong>Note:</strong> The <b>senderName</b> will not be returned for any order that is more than 90 days old.</span>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about a digital gift card line item that was purchased as a gift and sent to the recipient by email.<br><br><span class="tablenote"><strong>Note:</strong> <b>GiftDetails</b> will not be returned for any order that is more than 90 days old.</span>',
    ),
  ),
  v.metadata({ ref: 'GiftDetails' }),
)

export type GiftDetails = v.InferOutput<typeof GiftDetailsSchema>

export const InfoFromBuyerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        note: v.pipe(
          v.string(),
          v.description(
            'This field shows any note that was left by the buyer in regard to the dispute.',
          ),
        ),
        returnShipmentTracking: v.pipe(
          v.array(TrackingInfoSchema),
          v.description(
            'This array shows shipment tracking information for one or more shipping packages being returned to the buyer after a payment dispute.',
          ),
        ),
      }),
    ),
    v.description(
      'This container is returned if the buyer is returning one or more line items in an order that is associated with the payment dispute, and that buyer has provided return shipping tracking information and/or a note about the return.',
    ),
  ),
  v.metadata({ ref: 'InfoFromBuyer' }),
)

export type InfoFromBuyer = v.InferOutput<typeof InfoFromBuyerSchema>

export const LegacyReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        legacyItemId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of a listing in legacy/Trading API format. <br><br><span class="tablenote"><strong>Note:</strong> Both <b>legacyItemId</b> and <b>legacyTransactionId</b> are needed to identify an order line item. </span>',
          ),
        ),
        legacyTransactionId: v.pipe(
          v.string(),
          v.description(
            "The unique identifier of a sale/transaction in legacy/Trading API format. A 'transaction ID' is created once a buyer purchases a 'Buy It Now' item or if an auction listing ends with a winning bidder. <br><br><span class=\"tablenote\"><strong>Note:</strong> Both <b>legacyItemId</b> and <b>legacyTransactionId</b> are needed to identify an order line item. </span>",
          ),
        ),
      }),
    ),
    v.description(
      'Type defining the <b>legacyReference</b> container. This container is needed if the seller is issuing a refund for an individual order line item, and wishes to use an item ID and transaction ID to identify the order line item.',
    ),
  ),
  v.metadata({ ref: 'LegacyReference' }),
)

export type LegacyReference = v.InferOutput<typeof LegacyReferenceSchema>

export const RefundItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        legacyReference: v.pipe(
          LegacyReferenceSchema,
          v.description(
            'This container is needed if the seller is issuing a refund for an individual order line item, and wishes to use an item ID/transaction ID pair to identify the order line item. Either this container or the <b>lineItemId</b> field is needed to identify an individual order line item that will receive a refund. <br><br><span class="tablenote"><strong>Note:</strong> The <b>lineItemId</b> field is used to identify an order line item in REST API format, and the  <b>legacyReference</b> container is used to identify an order line item in Trading/legacy API format. Both legacy and REST API identifiers are returned in <b>getOrder</b> (Fulfillment API) and <b>GetOrders</b> (Trading API).</span>',
          ),
        ),
        lineItemId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of an order line item. This identifier is created once a buyer purchases a \'Buy It Now\' item or if an auction listing ends with a winning bidder. Either this field or the <b>legacyReference</b> container is needed to identify an individual order line item that will receive a refund.<br><br><span class="tablenote"><strong>Note:</strong> The <b>lineItemId</b> field is used to identify an order line item in REST API format, and the  <b>legacyReference</b> container is used to identify an order line item in Trading/legacy API format. Both legacy and REST API identifiers are returned in <b>getOrder</b> (Fulfillment API) and <b>GetOrders</b> (Trading API).</span>',
          ),
        ),
        refundAmount: v.pipe(
          SimpleAmountSchema,
          v.description(
            'This container is used to specify the amount of the refund for the corresponding order line item. If a seller wants to issue a refund for an entire order, the seller would use the <b>orderLevelRefundAmount</b> container instead.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
    ),
  ),
  v.metadata({ ref: 'RefundItem' }),
)

export type RefundItem = v.InferOutput<typeof RefundItemSchema>

export const IssueRefundRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comment: v.pipe(
          v.string(),
          v.description(
            'This free-text field allows the seller to clarify why the refund is being issued to the buyer.<br><br><b>Max Length</b>: 100',
          ),
        ),
        orderLevelRefundAmount: v.pipe(
          SimpleAmountSchema,
          v.description(
            'This container is used to specify the amount of the refund for the entire order. If a seller wants to issue a refund for an individual line item within a multiple line item order, the seller would use the <b>refundItems</b> array instead.',
          ),
        ),
        reasonForRefund: v.pipe(
          v.string(),
          v.description(
            "The enumeration value passed into this field indicates the reason for the refund. One of the defined enumeration values in the <b>ReasonForRefundEnum</b> type must be used.<br><br>This field is required, and it is highly recommended that sellers use the correct refund reason, especially in the case of a buyer-requested cancellation or 'buyer remorse' return to indicate that there was nothing wrong with the item(s) or with the shipment of the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> If issuing refunds for more than one order line item, keep in mind that the refund reason must be the same for each of the order line items. If the refund reason is different for one or more order line items in an order, the seller would need to make separate <b>issueRefund</b> calls, one for each refund reason. </span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ReasonForRefundEnum'>eBay API documentation</a>",
          ),
        ),
        refundItems: v.pipe(
          v.array(RefundItemSchema),
          v.description(
            'The <b>refundItems</b> array is only required if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
          ),
        ),
      }),
    ),
    v.description('The base type used by the request payload of the <b>issueRefund</b> method.'),
  ),
  v.metadata({ ref: 'IssueRefundRequest' }),
)

export type IssueRefundRequest = v.InferOutput<typeof IssueRefundRequestSchema>

export const ItemLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        countryCode: v.pipe(
          v.string(),
          v.description(
            'The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code representing the country of the address. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum\'>eBay API documentation</a>',
          ),
        ),
        location: v.pipe(
          v.string(),
          v.description(
            'Indicates the geographical location of the item (along with the value in the <strong>countryCode</strong> field). This field provides city, province, state, or similar information.',
          ),
        ),
        postalCode: v.pipe(v.string(), v.description('The postal code of the address.')),
      }),
    ),
    v.description('This type describes the physical location of an order.'),
  ),
  v.metadata({ ref: 'ItemLocation' }),
)

export type ItemLocation = v.InferOutput<typeof ItemLocationSchema>

export const LineItemFulfillmentInstructionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        guaranteedDelivery: v.pipe(
          v.boolean(),
          v.description(
            "This field is returned as <code>true</code> if the order line item is qualified for eBay Guaranteed Delivery, or <code>false</code> if it is not eligible. Only domestic shipments are available for eBay Guaranteed Delivery. At this time, eBay Guaranteed Delivery is only available to a select number of sellers on the US and Australia sites, but this feature will be enabled on more eBay sites in 2019.<br><br>  There are two different eBay Guaranteed Delivery options - 'Handling time' option and 'Door-to-Door' option. With both options, the seller is commiting to getting the order delivered to the buyer within three business days after purchase. <br><br> With the 'Handling time' option, the seller's stated handling time for a listing must be 'same-day' or '1-day', and at least one of the available shipping service options should have a shipping time that guarantees that the buyer receives the order on time. With this option, eBay will set the 'ship-by date' and expected delivery window for the seller, and the seller should just make sure they physically ship the order by the <strong>shipToDate</strong>.<br><br> With the 'Door-to-door' option, the seller must create regional shipping rate tables (with shipping costs and delivery times based on destination regions), and then apply these regional shipping rates/delivery times to the listing. <br><br> If a 'Door-to-door' order does not arrive on time, the seller must refund the buyer the full shipping cost (if any), and the buyer also has the option of returning the item for a full refund, and the seller will also have to pay the return shipping cost. With 'Handling time' option, as long as the seller meets the stated handling time, and ships using the correct shipping service option, eBay will refund the buyer the shipping cost and pay for return shipping label (if buyer wants to return item) if the order arrives after the expected delivery time. <br><br> For more information on the details and requirements of eBay Guaranteed Delivery, see the <a href=\"https://www.ebay.com/help/selling/shipping-items/offering-ebay-guaranteed-delivery?id=4645 \" target=\"_blank\">Offering eBay Guaranteed Delivery</a> help topic.<br><br> This field will always be returned regardless of whether the listing site offers eBay Guaranteed Delivery or if the seller is opted in to the feature.",
          ),
        ),
        maxEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            "The estimated latest date and time that the buyer can expect to receive the line item based on the seller's stated handling time and the transit times of the available shipping service options. If the listing is eligible for eBay Guaranteed Delivery (value of <b>guaranteedDelivery</b> field is <code>true</code>, the seller must pay extra attention to this date, as a failure to deliver by this date/time can result in a 'Late shipment' seller defect, and can affect seller level and Top-Rated Seller status. In addition to the seller defect, buyers will be eligible for a shipping cost refund, and will also be eligible to return the item for a full refund (with no return shipping charge) if they choose. <br><br><span class=\"tablenote\"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>",
          ),
        ),
        minEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            'The estimated earliest date and time that the buyer can expect to receive the line item based on the seller\'s stated handling time and the transit times of the available shipping service options.<br><br><span class="tablenote"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>',
          ),
        ),
        shipByDate: v.pipe(
          v.string(),
          v.description(
            "The latest date and time by which the seller should ship line item in order to meet the expected delivery window. This timestamp will be set by eBay based on time of purchase and the seller's stated handling time. If the listing is eligible for eBay Guaranteed Delivery (value of <b>guaranteedDelivery</b> field is <code>true</code>, the seller must pay extra attention to this date, as a failure to physically ship the line item by this date/time can result in a 'Late shipment' seller defect, and can affect seller level and Top-Rated Seller status. In addition to the seller defect, buyers will be eligible for a shipping cost refund, and will also be eligible to return the item for a full refund (with no return shipping charge) if they choose. <br><br><span class=\"tablenote\"><strong>Note:</strong> This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code></span>",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the specifications for processing the fulfillment of a line item, including the handling window and the delivery window. These fields provide guidance for <i>eBay Guaranteed Delivery</i> as well as for non-guaranteed delivery.',
    ),
  ),
  v.metadata({ ref: 'LineItemFulfillmentInstructions' }),
)

export type LineItemFulfillmentInstructions = v.InferOutput<
  typeof LineItemFulfillmentInstructionsSchema
>

export const NameValuePairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The text representing the name of the aspect for the name-value pair. For example, <code>color</code>, or <code>Tire Type</code>.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the aspect for the name-value pair. For example, <code>red</code>, or <code>All Season</code>.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the name-value specifics of a multi-variation listing (<b>variationAspects</b>) or the name-value specifics for all item aspects of a linked line item (<b>linkedOrderLineItems</b>).',
    ),
  ),
  v.metadata({ ref: 'NameValuePair' }),
)

export type NameValuePair = v.InferOutput<typeof NameValuePairSchema>

export const LinkedOrderLineItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lineItemAspects: v.pipe(
          v.array(NameValuePairSchema),
          v.description(
            'This array contains the complete set of items aspects for the linked line item. For example:<br><pre>"lineItemAspects": [<br>    {<br>        "name": "Tire Type",<br>        "value": "All Season"<br>    },<br><br>    ...<br> <br>    {<br>        "name": "Car Type",<br>        "value": "Performance"<br>    }<br>]</pre><span class="tablenote"><strong>Note:</strong> All item specifics for the listing are returned. The name/value pairs returned are in the language of the linked line item\'s listing site, which may vary from the seller\'s language.</span>',
          ),
        ),
        lineItemId: v.pipe(
          v.string(),
          v.description('The unique identifier of the linked order line item.'),
        ),
        maxEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            'The end of the date range in which the linked line item is expected to be delivered to the shipping address.',
          ),
        ),
        minEstimatedDeliveryDate: v.pipe(
          v.string(),
          v.description(
            'The beginning of the date range in which the linked line item is expected to be delivered to the shipping address.',
          ),
        ),
        orderId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the order to which the linked line item belongs.',
          ),
        ),
        sellerId: v.pipe(
          v.string(),
          v.description(
            'The eBay user ID of the seller who sold the linked line item. For example, the user ID of the tire seller.',
          ),
        ),
        shipments: v.pipe(
          v.array(TrackingInfoSchema),
          v.description(
            'An array containing any shipment tracking information available for the linked line item.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The listing title of the linked line item.')),
      }),
    ),
    v.description(
      'This type contains data on a line item that is related to, but not a part of the order.',
    ),
  ),
  v.metadata({ ref: 'LinkedOrderLineItem' }),
)

export type LinkedOrderLineItem = v.InferOutput<typeof LinkedOrderLineItemSchema>

export const LineItemPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyerProtection: v.pipe(
          v.boolean(),
          v.description(
            "A value of <code>true</code> indicates that the line item is covered by eBay's Buyer Protection program.",
          ),
        ),
        fromBestOffer: v.pipe(
          v.boolean(),
          v.description(
            'This field is only returned if <code>true</code> and indicates that the purchase occurred by the buyer and seller mutually agreeing on a Best Offer amount. The Best Offer feature can be set up for any listing type, but if this feature is set up for an auction listing, it will no longer be available once a bid has been placed on the listing.',
          ),
        ),
        soldViaAdCampaign: v.pipe(
          v.boolean(),
          v.description(
            "This field is only returned if <code>true</code> and indicates that the line item was sold as a result of a seller's ad campaign.",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about the eBay programs under which a line item was listed and sold.',
    ),
  ),
  v.metadata({ ref: 'LineItemProperties' }),
)

export type LineItemProperties = v.InferOutput<typeof LineItemPropertiesSchema>

export const LineItemRefundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            'This field shows the refund amount for a line item. This field is only returned if the buyer is due a refund for the line item.<br><br><span class="tablenote"><b>Note:</b> The refund amount shown is the seller\'s <i><b>net amount</b></i> received from the sale/transaction. eBay-collected tax will not be included in this amount, so the actual amount of the buyer\'s refund may be higher than this value.</span>',
          ),
        ),
        refundDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the refund was issued for the line item. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        refundId: v.pipe(
          v.string(),
          v.description(
            "Unique identifier of a refund that was initiated for an order's line item through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue a refund at the order level, this identifier is returned at the order level instead (<b>paymentSummary.refunds.refundId</b> field).<br><br> A <b>refundId</b> value is returned in the response of the <b>issueRefund</b> method, and this same value will be returned in the <b>getOrder</b> and <b>getOrders</b> responses for pending and completed refunds.",
          ),
        ),
        refundReferenceId: v.pipe(
          v.string(),
          v.description('This field is reserved for internal or future use.'),
        ),
      }),
    ),
    v.description('This type contains refund information for a line item.'),
  ),
  v.metadata({ ref: 'LineItemRefund' }),
)

export type LineItemRefund = v.InferOutput<typeof LineItemRefundSchema>

export const TaxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The monetary amount of the tax. The <strong>taxes</strong> array is always returned for each line item in the order, but this <strong>amount</strong> will only be returned when the line item is subject to any type of sales tax. ',
          ),
        ),
        taxType: v.pipe(
          v.string(),
          v.description(
            "Tax type. This field is only available when <strong>fieldGroups</strong> is set to <code>TAX_BREAKDOWN</code>. If the order has fees, a breakdown of the fees is also provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:TaxTypeEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description('This type contains information about any sales tax applied to a line item.'),
  ),
  v.metadata({ ref: 'Tax' }),
)

export type Tax = v.InferOutput<typeof TaxSchema>

export const LineItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appliedPromotions: v.pipe(
          v.array(AppliedPromotionSchema),
          v.description(
            'This array contains information about one or more sales promotions or discounts applied to the line item. It is always returned, but will be returned as an empty array if no special sales promotions or discounts apply to the order line item.',
          ),
        ),
        deliveryCost: v.pipe(
          DeliveryCostSchema,
          v.description(
            'This container consists of a breakdown of all costs associated with the fulfillment of the line item.',
          ),
        ),
        discountedLineItemCost: v.pipe(
          AmountSchema,
          v.description(
            'The cost of the line item after applying any discounts. This container is only returned if the order line item was discounted through a promotion.',
          ),
        ),
        ebayCollectAndRemitTaxes: v.pipe(
          v.array(EbayCollectAndRemitTaxSchema),
          v.description(
            "This container will be returned if the order line item is subject to a 'Collect and Remit' tax that eBay will collect and remit to the proper taxing authority on the buyer's behalf.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, and New Zealand</li><li>VAT collected for the UK and EU countries</li></ul>The amount of this tax is shown in the <strong>amount</strong> field, and the type of tax is shown in the <strong>taxType</strong> field.<br><br>eBay will display the tax type and amount during checkout in accordance with the buyer's address, and handle collection and remittance of the tax without requiring the seller to take any action.",
          ),
        ),
        ebayCollectedCharges: v.pipe(
          EbayCollectedChargesSchema,
          v.description(
            'This container consists of a breakdown of costs that are collected by eBay from the buyer for this order. <br><br><span class="tablenote"><strong>Note:</strong> Currently, this container is returned only if eBay is directly charging the buyer for eBay shipping.</span>',
          ),
        ),
        giftDetails: v.pipe(
          GiftDetailsSchema,
          v.description(
            'This container consists of information that is needed by the seller to send a digital gift card to the buyer, or recipient of the digital gift card. This container is only returned and applicable for digital gift card line items.',
          ),
        ),
        itemLocation: v.pipe(
          ItemLocationSchema,
          v.description(
            'This container field describes the physical location of the order line item.',
          ),
        ),
        legacyItemId: v.pipe(
          v.string(),
          v.description(
            'The eBay-generated legacy listing item ID of the listing. Note that the unique identifier of a listing in REST-based APIs is called the <strong>listingId</strong> instead.',
          ),
        ),
        legacyVariationId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of a single variation within a multiple-variation listing. This field is only returned if the line item purchased was from a multiple-variation listing.',
          ),
        ),
        lineItemCost: v.pipe(
          AmountSchema,
          v.description(
            'The selling price of the line item before applying any discounts. The value of this field is calculated by multiplying the single unit price by the number of units purchased (value of the <b>quantity</b> field).',
          ),
        ),
        lineItemFulfillmentInstructions: v.pipe(
          LineItemFulfillmentInstructionsSchema,
          v.description(
            "This container consists of information related to shipping dates and expectations, including the 'ship-by date' and expected delivery windows that are based on the seller's stated handling time and the shipping service option that will be used. These fields provide guidance on making sure expected delivery dates are made, whether the order is a <i>eBay Guaranteed Delivery</i> order or a non-guaranteed delivery order.",
          ),
        ),
        lineItemFulfillmentStatus: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the current fulfillment status of the line item. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:LineItemFulfillmentStatusEnum'>eBay API documentation</a>",
          ),
        ),
        lineItemId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of an eBay order line item. This field is created as soon as there is a commitment to buy from the seller.',
          ),
        ),
        linkedOrderLineItems: v.pipe(
          v.array(LinkedOrderLineItemSchema),
          v.description(
            'An array of one or more line items related to the corresponding order, but not a part of that order. Details include the order ID, line item ID, and title of the linked line item, the seller of that item, item specifics, estimated delivery times, and shipment tracking (if available).',
          ),
        ),
        listingMarketplaceId: v.pipe(
          v.string(),
          v.description(
            "The unique identifier of the eBay marketplace where the line item was listed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
          ),
        ),
        properties: v.pipe(
          LineItemPropertiesSchema,
          v.description(
            'Contains information about the eBay programs, if any, under which the line item was listed.',
          ),
        ),
        purchaseMarketplaceId: v.pipe(
          v.string(),
          v.description(
            "The unique identifier of the eBay marketplace where the line item was listed. Often, the <strong>listingMarketplaceId</strong> and the <strong>purchaseMarketplaceId</strong> identifier are the same, but there are occasions when an item will surface on multiple eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
          ),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of units of the line item in the order. These are represented as a group by a single <b>lineItemId</b>.',
          ),
        ),
        refunds: v.pipe(
          v.array(LineItemRefundSchema),
          v.description(
            'This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund.',
          ),
        ),
        sku: v.pipe(
          v.string(),
          v.description(
            "Seller-defined Stock-Keeping Unit (SKU). This inventory identifier must be unique within the seller's eBay inventory. SKUs are optional when listing in the legacy/Trading API system, but SKUs are required when listing items through the Inventory API model.",
          ),
        ),
        soldFormat: v.pipe(
          v.string(),
          v.description(
            "The eBay listing type of the line item. The most common listing types are <code>AUCTION</code> and <code>FIXED_PRICE</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:SoldFormatEnum'>eBay API documentation</a>",
          ),
        ),
        taxes: v.pipe(
          v.array(TaxSchema),
          v.description(
            'Contains a list of taxes applied to the line item, if any. This array is always returned, but will be returned as empty if no taxes are applicable to the line item.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the listing.')),
        total: v.pipe(
          AmountSchema,
          v.description(
            "This is the total price that the buyer must pay for the line item after all costs (item cost, delivery cost, taxes,) are added, minus any discounts and/or promotions.<br><br><span class=\"tablenote\"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, the 'Collect and Remit' tax amount for the order will be included in this <strong>total</strong> value only when the <strong>fieldGroups</strong> query parameter is set to <code>TAX_BREAKDOWN</code>. If the <strong>fieldGroups</strong> query parameter is not set to <code>TAX_BREAKDOWN</code>, 'Collect and Remit' will not be added into this <strong>total</strong> value.<br><br>To determine if 'Collect and Remit' taxes were added into this <strong>total</strong> value, the user can check for the corresponding <strong>lineItems.ebayCollectAndRemitTaxes</strong> and the <strong>lineItems.taxes</strong> containers in the response. If both of these containers appear for one or more line items in the response with the following <strong>taxType</strong> values, the 'Collect and Remit' tax amount that the buyer paid is in this amount:<ul><li><code>STATE_SALES_TAX</code>: US state-mandated sales tax</li><li><code>PROVINCE_SALES_TAX</code>: Provincial Sales Tax in Canada</li><li><code>GST</code>: 'Goods and Services' tax in Canada, Australia, and New Zealand</li><li><code>VAT</code>: VAT collected for UK and EU countries</li></ul></span>",
          ),
        ),
        variationAspects: v.pipe(
          v.array(NameValuePairSchema),
          v.description(
            'An array of aspect name-value pairs that identifies the specific variation of a multi-variation listing. This array can contain multiple name-value pairs, such as <code>color:blue</code> and <code>size:large</code>, and will only be returned for orders created from a multiple-variation listing.',
          ),
        ),
      }),
    ),
    v.description('This type contains the details of each line item in an order.'),
  ),
  v.metadata({ ref: 'LineItem' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const LineItemReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lineItemId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the eBay order line item that is part of the shipping fulfillment. The line item ID is created as soon as there is a commitment to buy from the seller.',
          ),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This is the number of lineItems associated with the <a href="#request.trackingNumber">trackingNumber</a> specified by the seller. This must be a whole number greater than zero (0).',
          ),
        ),
      }),
    ),
    v.description(
      'This type identifies the line item and quantity of that line item that comprises one fulfillment, such as a shipping package.',
    ),
  ),
  v.metadata({ ref: 'LineItemReference' }),
)

export type LineItemReference = v.InferOutput<typeof LineItemReferenceSchema>

export const MonetaryTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          DisputeAmountSchema,
          v.description(
            'The amount involved in the monetary transaction. For active cross-border trade orders, the currency conversion and <b>exchangeRate</b> fields will be displayed as well.',
          ),
        ),
        date: v.pipe(
          v.string(),
          v.description(
            'This timestamp indicates when the monetary transaction occurred. A date is returned for all monetary transactions.<br><br> The following format is used: <code>YYYY-MM-DDTHH:MM:SS.SSSZ</code>. For example, <code>2015-08-04T19:09:02.768Z</code>.',
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the reason for the monetary transaction. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionReasonEnum'>eBay API documentation</a>",
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates whether the monetary transaction is a charge or a credit to the seller. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionTypeEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to provide details about one or more monetary transactions that occur as part of a payment dispute.',
    ),
  ),
  v.metadata({ ref: 'MonetaryTransaction' }),
)

export type MonetaryTransaction = v.InferOutput<typeof MonetaryTransactionSchema>

export const SellerActionsToReleaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sellerActionToRelease: v.pipe(
          v.string(),
          v.description(
            'A possible action that the seller can take to expedite the release of a payment hold. A <strong>sellerActionToRelease</strong> field is returned for each possible action that a seller may take. Possible actions may include providing shipping/tracking information, issuing a refund, providing refund information, contacting customer support, etc.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to state possible action(s) that a seller can take to release a payment hold placed against an order.',
    ),
  ),
  v.metadata({ ref: 'SellerActionsToRelease' }),
)

export type SellerActionsToRelease = v.InferOutput<typeof SellerActionsToReleaseSchema>

export const PaymentHoldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expectedReleaseDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the payment being held is expected to be released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field will be returned if known by eBay. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        holdAmount: v.pipe(
          AmountSchema,
          v.description(
            'The monetary amount of the payment being held. This field is always returned with the <strong>paymentHolds</strong> array. ',
          ),
        ),
        holdReason: v.pipe(
          v.string(),
          v.description(
            "The reason that the payment is being held. A seller's payment may be held for a number of reasons, including when the seller is new, the seller's level is below standard, or if a return case or 'Significantly not as described' case is pending against the seller. This field is always returned with the <strong>paymentHolds</strong> array.",
          ),
        ),
        holdState: v.pipe(
          v.string(),
          v.description(
            'The current stage or condition of the hold. This field is always returned with the <strong>paymentHolds</strong> array.<br><br><b>Applicable values:</b><ul><li><code>HELD</code></li><li><code>HELD_PENDING</code></li><li><code>NOT_HELD</code></li><li><code>RELEASE_CONFIRMED</code></li><li><code>RELEASE_FAILED</code></li><li><code>RELEASE_PENDING</code></li><li><code>RELEASED</code></li></ul>',
          ),
        ),
        releaseDate: v.pipe(
          v.string(),
          v.description(
            "The date and time that the payment being held was actually released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the seller's payment is actually released into the seller's account.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>",
          ),
        ),
        sellerActionsToRelease: v.pipe(
          v.array(SellerActionsToReleaseSchema),
          v.description(
            'A list of one or more possible actions that the seller can take to expedite the release of the payment hold.',
          ),
        ),
      }),
    ),
    v.description(
      "This type contains information about a hold placed on a payment to a seller for an order, including the reason why the buyer's payment for the order is being held, the expected release date of the funds into the seller's account, the current state of the hold, and the actual release date if the payment has been released, and possible actions the seller can take to expedite the payout of funds into their account.",
    ),
  ),
  v.metadata({ ref: 'PaymentHold' }),
)

export type PaymentHold = v.InferOutput<typeof PaymentHoldSchema>

export const PaymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            "The amount that seller receives for the order via the payment method mentioned in <strong>Payment.paymentMethod</strong>.<br><br><span class=\"tablenote\"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, which includes US state-mandated sales tax, Federal and Provincial Sales Tax in Canada, 'Good and Services' tax in Canada, Australia, and New Zealand, and VAT collected for UK or EU, the 'Collect and Remit' tax amount for the order will be included in this <strong>amount.value</strong> field (and in the <strong>amount.convertedFromValue</strong> field if currency conversion is applicable).<br><br> To determine if 'Collect and Remit' taxes were added into this <strong>totalDueSeller</strong> value, the user can check for the corresponding <strong>lineItems.ebayCollectAndRemitTaxes</strong> and the <strong>lineItems.taxes</strong> containers in the response. If both of these containers appear for one or more line items in the response with the following <strong>taxType</strong> values, the 'Collect and Remit' tax amount that the buyer paid is included in this amount:<ul><li><code>STATE_SALES_TAX</code>: US</li><li><code>PROVINCE_SALES_TAX</code>: Provincial Sales Tax in Canada</li><li><code>GST</code>: Canada, Australia, and New Zealand</li><li><code>VAT</code>: UK and EU countries</li></ul></span>",
          ),
        ),
        paymentDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the payment was received by the seller. This field will not be returned if buyer has yet to pay for the order. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        paymentHolds: v.pipe(
          v.array(PaymentHoldSchema),
          v.description(
            "This container is only returned if eBay is temporarily holding the seller's funds for the order. If a payment hold has been placed on the order, this container includes the reason for the payment hold, the expected release date of the funds into the seller's account, the current state of the hold, and as soon as the payment hold has been released, the actual release date.",
          ),
        ),
        paymentMethod: v.pipe(
          v.string(),
          v.description(
            "The payment method used to pay for the order. See the <strong>PaymentMethodTypeEnum</strong> type for more information on the payment methods. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:PaymentMethodTypeEnum'>eBay API documentation</a>",
          ),
        ),
        paymentReferenceId: v.pipe(
          v.string(),
          v.description(
            'This field is only returned if payment has been made by the buyer, and the <strong>paymentMethod</strong> is <code>ESCROW</code>. This field contains a special ID for ESCROW.',
          ),
        ),
        paymentStatus: v.pipe(
          v.string(),
          v.description(
            "The enumeration value returned in this field indicates the status of the payment for the order. See the <strong>PaymentStatusEnum</strong> type definition for more information on the possible payment states. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:PaymentStatusEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description('This type is used to provide details about the seller payments for an order.'),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const OrderRefundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            'This field shows the refund amount for an order. This container is always returned for each refund.<br><br><span class="tablenote"><b>Note:</b> The refund amount shown is the seller\'s <i><b>net amount</b></i> received from the sale/transaction. eBay-collected tax will not be included in this amount, so the actual amount of the buyer\'s refund may be higher than this value.</span>',
          ),
        ),
        refundDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the refund was issued. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        refundId: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of a refund that was initiated for an order through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue one or more refunds at the line item level, these refund identifiers are returned at the line item level instead (<b>lineItems.refunds.refundId</b> field).<br><br> A <b>refundId</b> value is returned in the response of the <b>issueRefund</b> method, and this same value will be returned in the <b>getOrders</b> and <b>getOrders</b> responses for pending and completed refunds. For other refunds, see the <b>refundReferenceId</b> field.',
          ),
        ),
        refundReferenceId: v.pipe(
          v.string(),
          v.description(
            'The eBay-generated unique identifier for the refund. This field is not returned until the refund has been issued.',
          ),
        ),
        refundStatus: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the current status of the refund to the buyer. This container is always returned for each refund. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:RefundStatusEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about a refund issued for an order. This does not include line item level refunds.',
    ),
  ),
  v.metadata({ ref: 'OrderRefund' }),
)

export type OrderRefund = v.InferOutput<typeof OrderRefundSchema>

export const PaymentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payments: v.pipe(
          v.array(PaymentSchema),
          v.description(
            'This array consists of payment information for the order, including payment status, payment method, payment amount, and payment date. This array is always returned, although some of the fields under this container will not be returned until payment has been made.',
          ),
        ),
        refunds: v.pipe(
          v.array(OrderRefundSchema),
          v.description(
            'This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund.',
          ),
        ),
        totalDueSeller: v.pipe(
          AmountSchema,
          v.description(
            "This is the total price that the seller receives for the entire order after all costs (item cost, delivery cost, taxes) are added for all line items, minus any discounts and/or promotions for any of the line items. Note that this value is subject to change before payment is actually made by the buyer (if the <strong>paymentStatus</strong> value was <code>PENDING</code> or <code>FAILED</code>), or if a partial or full refund occurs with the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, the 'Collect and Remit' tax amount for the order will be included in this <strong>totalDueSeller</strong> value.<br><br>To determine if 'Collect and Remit' taxes were added into this <strong>totalDueSeller</strong> value, the user can check for the corresponding <strong>lineItems.ebayCollectAndRemitTaxes</strong> and the <strong>lineItems.taxes</strong> containers in the response. If both of these containers appear for one or more line items in the response with the following <strong>taxType</strong> values, the 'Collect and Remit' tax amount that the buyer paid is included in this amount:<ul><li><code>STATE_SALES_TAX</code>: US</li><li><code>PROVINCE_SALES_TAX</code>: Provincial Sales Tax in Canada</li><li><code>GST</code>: Canada, Australia, and New Zealand</li><li><code>VAT</code>: VAT collected for UK and EU countries</li></ul></span>",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains information about the various monetary exchanges that apply to the net balance due for the order.',
    ),
  ),
  v.metadata({ ref: 'PaymentSummary' }),
)

export type PaymentSummary = v.InferOutput<typeof PaymentSummarySchema>

export const PricingSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adjustment: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total amount of any adjustments that were applied to the cost of the item(s) in the order. This amount does not include shipping, discounts, fixed fees, or taxes.<br><br>This container is only returned if price adjustments were made to the order after the initial transaction/commitment to buy occurred.',
          ),
        ),
        deliveryCost: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total cost of delivering the order to the buyer, before any shipping/delivery discount is applied.',
          ),
        ),
        deliveryDiscount: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total amount of delivery discounts (including shipping discounts) that apply to the order. This should be a negative real number.<br><br>This container is only returned if delivery discounts are being applied to the order.',
          ),
        ),
        fee: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total amount of any special fees applied to the order, such as a tire recycling fee or an electronic waste fee. <br><br>This container is returned if special fees are being applied to the order and if the <b>fieldGroups</b> is set to <code>TAX_BREAKDOWN</code>.',
          ),
        ),
        priceDiscount: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total amount of all item price discounts (including promotions) that apply to the order and reduce its cost to the buyer. This should be a negative real number. <br><br>This container is only returned if special discounts are being applied to the order.',
          ),
        ),
        priceSubtotal: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the cumulative costs of of all units of all line items in the order, before any discount is applied.',
          ),
        ),
        tax: v.pipe(
          AmountSchema,
          v.description(
            'This container shows the total amount of tax for the order. To calculate the tax percentage rate, divide this value by the value of the <b>total</b> field. <br><br>This container is only returned if any type of tax (sales tax, tax on shipping, tax on handling, import tax, etc.) is applied to the order.',
          ),
        ),
        total: v.pipe(
          AmountSchema,
          v.description(
            "The total cost of the order after adding all line item costs, delivery costs, sales tax, and special fees, and then subtracting all special discounts and price adjustments.<br><br><span class=\"tablenote\"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, the 'Collect and Remit' tax amount for the order will be included in this <strong>total</strong> value only when the <strong>fieldGroups</strong> query parameter is set to <code>TAX_BREAKDOWN</code>. If the <strong>fieldGroups</strong> query parameter is not set to <code>TAX_BREAKDOWN</code>, 'Collect and Remit' will not be added into this <strong>total</strong> value.<br><br>To determine if 'Collect and Remit' taxes were added into this <strong>total</strong> value, the user can check for the corresponding <strong>lineItems.ebayCollectAndRemitTaxes</strong> and the <strong>lineItems.taxes</strong> containers in the response. If both of these containers appear for one or more line items in the response with the following <strong>taxType</strong> values, the 'Collect and Remit' tax amount that the buyer paid is included in this amount:<ul><li><code>STATE_SALES_TAX</code>: US state-mandated sales tax</li><li><code>PROVINCE_SALES_TAX</code>: Provincial Sales Tax in Canada</li><li><code>GST</code>: 'Good and Services' tax in Canada, Australia, and New Zealand</li><li><code>VAT</code>: VAT collected for UK and EU countries</li></ul></span>",
          ),
        ),
      }),
    ),
    v.description(
      'This type contains a summary of cumulative costs and charges for all line items of an order, including item price, price adjustments, sales taxes, delivery costs, and order discounts.',
    ),
  ),
  v.metadata({ ref: 'PricingSummary' }),
)

export type PricingSummary = v.InferOutput<typeof PricingSummarySchema>

export const PostSaleAuthenticationProgramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outcomeReason: v.pipe(
          v.string(),
          v.description(
            "This field indicates the result of the authenticity verification inspection on an order line item. This field is not returned when the status value of the order line item is <code>PENDING</code> or <code>PASSED</code>. The possible values returned here are <code>NOT_AUTHENTIC</code>, <code>NOT_AS_DESCRIBED</code>, <code>CUSTOMIZED</code>, <code>MISCATEGORIZED</code>, or <code>NOT_AUTHENTIC_NO_RETURN</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AuthenticityVerificationReasonEnum'>eBay API documentation</a>",
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            "The value in this field indicates whether the order line item has passed or failed the authenticity verification inspection, or if the inspection and/or results are still pending. The possible values returned here are <code>PENDING</code>, <code>PASSED</code>, <code>FAILED</code>, or <code>PASSED_WITH_EXCEPTION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AuthenticityVerificationStatusEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This type is used to provide the status and outcome of an order line item going through the Authenticity Guarantee verification process.',
    ),
  ),
  v.metadata({ ref: 'PostSaleAuthenticationProgram' }),
)

export type PostSaleAuthenticationProgram = v.InferOutput<
  typeof PostSaleAuthenticationProgramSchema
>

export const ProgramSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authenticityVerification: v.pipe(
          PostSaleAuthenticationProgramSchema,
          v.description(
            'This field is returned when the third-party authenticator performs the authentication verification inspection on the order line item. Different values will be returned based on whether the item passed or failed the authentication verification inspection.',
          ),
        ),
        ebayInternationalShipping: v.pipe(
          EbayInternationalShippingSchema,
          v.description(
            'This container is returned if the order is being fulfilled through eBay International Shipping.',
          ),
        ),
        ebayShipping: v.pipe(
          EbayShippingSchema,
          v.description(
            'This container is returned only if the order is an eBay shipping order. It consists of a field that indicates the provider of a shipping label for this order.',
          ),
        ),
        ebayVault: v.pipe(
          EbayVaultProgramSchema,
          v.description(
            'This field provides information about the eBay vault program that has been selected for an order. This is returned only for those items that are eligible for the eBay Vault Program.',
          ),
        ),
        fulfillmentProgram: v.pipe(
          EbayFulfillmentProgramSchema,
          v.description(
            'This field provides details about an order line item being handled by eBay fulfillment. It is only returned for paid orders being fulfilled by eBay or an eBay fulfillment partner.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is returned for order line items eligible for the Authenticity Guarantee service and/or for order line items fulfilled by the eBay Fulfillment program or eBay shipping.',
    ),
  ),
  v.metadata({ ref: 'Program' }),
)

export type Program = v.InferOutput<typeof ProgramSchema>

export const OrderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer: v.pipe(
          BuyerSchema,
          v.description(
            "This container consists of information about the order's buyer. At this time, only the buyer's eBay user ID is returned, but it's possible that more buyer information can be added to this container in the future.",
          ),
        ),
        buyerCheckoutNotes: v.pipe(
          v.string(),
          v.description(
            'This field contains any comments that the buyer left for the seller about the order during checkout process. This field is only returned if a buyer left comments at checkout time. ',
          ),
        ),
        cancelStatus: v.pipe(
          CancelStatusSchema,
          v.description(
            'This container consists of order cancellation information if a cancel request has been made. This container is always returned, and if no cancel request has been made, the <strong>cancelState</strong> field is returned with a value of <code>NONE_REQUESTED</code>, and an empty <strong>cancelRequests</strong> array is also returned.',
          ),
        ),
        creationDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the order was created. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        ebayCollectAndRemitTax: v.pipe(
          v.boolean(),
          v.description(
            "This field is only returned if <code>true</code>, and indicates that eBay will collect tax (US state-mandated sales tax, Federal and Provincial Sales Tax in Canada, 'Goods and Services' tax in Canada, Australia, and New Zealand, and VAT collected for UK and EU countries,) for at least one line item in the order, and remit the tax to the taxing authority of the buyer's residence. If this field is returned, the seller should search for one or more <strong>ebayCollectAndRemitTaxes</strong> containers at the line item level to get more information about the type of tax and the amount.",
          ),
        ),
        fulfillmentHrefs: v.pipe(
          v.array(v.string()),
          v.description(
            'This array contains a list of one or more <strong>getShippingFulfillment</strong> call URIs that can be used to retrieve shipping fulfillments that have been set up for the order.',
          ),
        ),
        fulfillmentStartInstructions: v.pipe(
          v.array(FulfillmentStartInstructionSchema),
          v.description(
            "This container consists of a set of specifications for fulfilling the order, including the type of fulfillment, shipping carrier and service, shipping address, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the listing parameters, and the buyer's checkout selections. The seller can use them as a starting point for packaging, addressing, and shipping the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> Although this container is presented as an array, it currently returns only one set of fulfillment specifications. Additional array members will be supported in future functionality.</span>",
          ),
        ),
        lastModifiedDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the order was last modified. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        legacyOrderId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the order in legacy format, as traditionally used by the Trading API (and other legacy APIs). Both the <b>orderId</b> field and this field are always returned.',
          ),
        ),
        lineItems: v.pipe(
          v.array(LineItemSchema),
          v.description(
            'This array contains the details for all line items that comprise the order.',
          ),
        ),
        orderFulfillmentStatus: v.pipe(
          v.string(),
          v.description(
            "The degree to which fulfillment of the order is complete. See the <strong>OrderFulfillmentStatus</strong> type definition for more information about each possible fulfillment state. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:OrderFulfillmentStatus'>eBay API documentation</a>",
          ),
        ),
        orderId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the order. Both the <b>legacyOrderId</b> field (traditionally used by Trading and other legacy APIS) and this field are always returned.',
          ),
        ),
        orderPaymentStatus: v.pipe(
          v.string(),
          v.description(
            "The enumeration value returned in this field indicates the current payment status of an order, or in case of a refund request, the current status of the refund. See the <strong>OrderPaymentStatusEnum</strong> type definition for more information about each possible payment/refund state. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:OrderPaymentStatusEnum'>eBay API documentation</a>",
          ),
        ),
        paymentSummary: v.pipe(
          PaymentSummarySchema,
          v.description(
            'This container consists of detailed payment information for the order, including buyer payment for the order, refund information (if applicable), and seller payment holds (if applicable).',
          ),
        ),
        pricingSummary: v.pipe(
          PricingSummarySchema,
          v.description(
            'This container consists of a summary of cumulative costs and charges for all line items of an order, including item price, price adjustments, sales taxes, delivery costs, and order discounts.',
          ),
        ),
        program: v.pipe(
          ProgramSchema,
          v.description(
            "This container is returned for orders that are eligible for eBay's Authenticity Guarantee service. The seller ships Authenticity Guarantee service items to the authentication partner instead of the buyer. The authenticator address is found in the <code>fulfillmentStartInstructions.shippingStep.shipTo</code> container. If the item is successfully authenticated, the authenticator will ship the item to the buyer.",
          ),
        ),
        salesRecordReference: v.pipe(
          v.string(),
          v.description(
            'An eBay-generated identifier that is used to identify and manage orders through the Selling Manager and Selling Manager Pro tools. This order identifier can also be found on the Orders grid page and in the Sales Record pages in Seller Hub. A <strong>salesRecordReference</strong> number is only generated and returned at the order level, and not at the order line item level.<br><br> In cases where the seller does not have a Selling Manager or Selling Manager Pro subscription nor access to Seller Hub, this field may not be returned.',
          ),
        ),
        sellerId: v.pipe(
          v.string(),
          v.description('The unique eBay user ID of the seller who sold the order.'),
        ),
        totalFeeBasisAmount: v.pipe(
          AmountSchema,
          v.description(
            'This is the cumulative base amount used to calculate the final value fees for each order. The final value fees are deducted from the seller payout associated with the order. Final value fees are calculated as a percentage of order cost (item cost + shipping cost) and the percentage rate can vary by eBay category. ',
          ),
        ),
        totalMarketplaceFee: v.pipe(
          AmountSchema,
          v.description(
            'This is the cumulative fees accrued for the order and deducted from the seller payout.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the details of an order, including information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status.',
    ),
  ),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderSearchPagedCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        href: v.pipe(
          v.string(),
          v.description(
            'The URI of the <b>getOrders</b> call request that produced the current page of the result set.',
          ),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of orders returned per page of the result set. The <strong>limit</strong> value can be passed in as a query parameter, or if omitted, its value defaults to <code>50</code>. <br><br><span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer orders than the <strong>limit</strong> value.  To determine the number of pages in a result set, divide the <b>total</b> value (total number of orders matching input criteria) by this <strong>limit</strong> value, and then round up to the next integer. For example, if the <b>total</b> value was <code>120</code> (120 total orders) and the <strong>limit</strong> value was <code>50</code> (show 50 orders per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getOrders</strong> calls to view all orders matching the input criteria. </span><b>Default:</b> <code>50</code>',
          ),
        ),
        next: v.pipe(
          v.string(),
          v.description(
            'The <b>getOrders</b> call URI to use if you wish to view the  next page of the result set. For example, the following URI returns records 41 thru 50 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=40 </code><br><br>This field is only returned if there is a next page of results to view based on the current input criteria.<br>',
          ),
        ),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
          ),
        ),
        orders: v.pipe(
          v.array(OrderSchema),
          v.description(
            'This array contains one or more orders that are part of the current result set, that is controlled by the input criteria. The details of each order include information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status. <br><br>By default, orders are returned according to creation date (oldest to newest), but the order will vary according to any filter that is set in request.',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description(
            'The <b>getOrders</b> call URI for the previous result set. For example, the following URI returns orders 21 thru 30 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=20</code><br><br>This field is only returned if there is a previous page of results to view based on the current input criteria.',
          ),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of orders in the results set based on the current input criteria.<br><br><span class="tablenote"><strong>Note:</strong> If no orders are found, this field is returned with a value of <code>0</code>.</span>',
          ),
        ),
        warnings: v.pipe(
          v.array(ErrorSchema),
          v.description(
            'This array is returned if one or more errors or warnings occur with the call request.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the specifications for the collection of orders that match the search or filter criteria of a <b>getOrders</b> call. The collection is grouped into a result set, and based on the query parameters that are set (including the <strong>limit</strong> and <strong>offset</strong> parameters), the result set may included multiple pages, but only one page of the result set can be viewed at a time.',
    ),
  ),
  v.metadata({ ref: 'OrderSearchPagedCollection' }),
)

export type OrderSearchPagedCollection = v.InferOutput<typeof OrderSearchPagedCollectionSchema>

export const PaymentDisputeOutcomeDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fees: v.pipe(
          SimpleAmountSchema,
          v.description(
            'This container will show the dollar value of any fees associated with the payment dispute. This container is only returned if there are fees associated with the payment dispute.',
          ),
        ),
        protectedAmount: v.pipe(
          SimpleAmountSchema,
          v.description(
            "This container shows the amount of money that the seller is protected against in a payment dispute under eBay's seller protection policy.",
          ),
        ),
        protectionStatus: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates if the seller is fully protected, partially protected, or not protected by eBay for the payment dispute. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ProtectionStatusEnum'>eBay API documentation</a>",
          ),
        ),
        reasonForClosure: v.pipe(
          v.string(),
          v.description(
            "The enumeration value returned in this field indicates the outcome of the payment dispute for the seller. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:OutcomeEnum'>eBay API documentation</a>",
          ),
        ),
        recoupAmount: v.pipe(
          SimpleAmountSchema,
          v.description(
            "This container shows the dollar amount being recouped from the seller. This container is empty if the seller wins the payment dispute or if the seller is fully protected by eBay's seller protection policy.",
          ),
        ),
        totalFeeCredit: v.pipe(
          SimpleAmountSchema,
          v.description(
            'This container shows the amount of money in selling fee credits due back to the seller after a payment dispute is settled.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the <strong>resolution</strong> container that is returned for payment disputes that have been resolved.',
    ),
  ),
  v.metadata({ ref: 'PaymentDisputeOutcomeDetail' }),
)

export type PaymentDisputeOutcomeDetail = v.InferOutput<typeof PaymentDisputeOutcomeDetailSchema>

export const PaymentDisputeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          SimpleAmountSchema,
          v.description(
            "This container shows the dollar value associated with the payment dispute in the currency used by the seller's marketplace.",
          ),
        ),
        availableChoices: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:SellerDecisionEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description(
            'The value(s) returned in this array indicate the choices that the seller has when responding to the payment dispute. Once the seller has responded to the payment dispute, this field will no longer be shown, and instead, the <strong>sellerResponse</strong> field will show the decision that the seller made.',
          ),
        ),
        buyerProvided: v.pipe(
          InfoFromBuyerSchema,
          v.description(
            'This container is returned if the buyer is returning one or more line items in an order that is associated with the payment dispute, and that buyer has provided return shipping tracking information and/or a note about the return.',
          ),
        ),
        buyerUsername: v.pipe(
          v.string(),
          v.description(
            'This is the eBay user ID of the buyer that initiated the payment dispute.',
          ),
        ),
        closedDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        evidence: v.pipe(
          v.array(DisputeEvidenceSchema),
          v.description(
            'This container shows any evidence that has been provided by the seller to contest the payment dispute. Evidence may include shipment tracking information, proof of authentication documentation, image(s) to proof that an item is as described, or financial documentation/invoice.<br><br>This container is only returned if the seller has provided at least one document used as evidence against the payment dispute.',
          ),
        ),
        evidenceRequests: v.pipe(
          v.array(EvidenceRequestSchema),
          v.description(
            'This container is returned if one or more evidence documents are being requested from the seller.',
          ),
        ),
        lineItems: v.pipe(
          v.array(OrderLineItemsSchema),
          v.description(
            'This array is used to identify one or more order line items associated with the payment dispute. There will always be at least one <b>itemId</b>/<b>lineItemId</b> pair returned in this array.',
          ),
        ),
        monetaryTransactions: v.pipe(
          v.array(MonetaryTransactionSchema),
          v.description(
            'This array provide details about one or more monetary transactions that occur as part of a payment dispute. This array is only returned once one or more monetary transacations occur with a payment dispute.',
          ),
        ),
        note: v.pipe(
          v.string(),
          v.description(
            'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
          ),
        ),
        openDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        orderId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the order involved in the payment dispute.',
          ),
        ),
        paymentDisputeId: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the payment dispute. This is the same identifier that is passed in to the call URI. This identifier is automatically created by eBay once the payment dispute comes into the eBay system.',
          ),
        ),
        paymentDisputeStatus: v.pipe(
          v.string(),
          v.description(
            "The enumeration value in this field gives the current status of the payment dispute. The status of a payment dispute partially determines other fields that are returned in the response. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeStateEnum'>eBay API documentation</a>",
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeReasonEnum'>eBay API documentation</a>",
          ),
        ),
        resolution: v.pipe(
          PaymentDisputeOutcomeDetailSchema,
          v.description(
            'This container gives details about a payment dispute that has been resolved. This container is only returned for resolved/closed payment disputes.',
          ),
        ),
        respondByDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that currently require action by the seller, that same seller should look at the <strong>availableChoices</strong> array to see the available actions.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        returnAddress: v.pipe(
          ReturnAddressSchema,
          v.description(
            'This container gives the address where the order will be returned to. This container is returned if the seller is accepting the payment dispute and will issue a refund to the buyer once the item is returned to this address.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This integer value indicates the revision number of the payment dispute. Each time an action is taken against a payment dispute, this integer value increases by 1.',
          ),
        ),
        sellerResponse: v.pipe(
          v.string(),
          v.description(
            "The enumeration value returned in this field indicates how the seller has responded to the payment dispute. The seller has the option of accepting the payment dispute and agreeing to issue a refund, accepting the payment dispute and agreeing to issue a refund as long as the buyer returns the item, or contesting the payment dispute. This field is returned as soon as the seller makes an initial decision on the payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:SellerResponseEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the base response of the <strong>getPaymentDispute</strong> method. The <strong>getPaymentDispute</strong> method retrieves detailed information on a specific payment dispute.',
    ),
  ),
  v.metadata({ ref: 'PaymentDispute' }),
)

export type PaymentDispute = v.InferOutput<typeof PaymentDisputeSchema>

export const PaymentDisputeActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityDate: v.pipe(
          v.string(),
          v.description(
            'The timestamp in this field shows the date/time of the payment dispute activity.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format looks like this: <em>yyyy-MM-ddThh:mm.ss.sssZ</em>. An example would be <code>2019-08-04T19:09:02.768Z</code>.',
          ),
        ),
        activityType: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the type of activity that occured on the payment dispute. For example, a value of <code>DISPUTE_OPENED</code> is returned when a payment disute is first created,  a value indicating the seller's decision on the dispute, such as <code>SELLER_CONTEST</code>, is returned when seller makes a decision to accept or contest dispute, and a value of <code>DISPUTE_CLOSED</code> is returned when a payment disute is resolved. See <strong>ActivityEnum</strong> for an explanation of each of the values that may be returned here. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ActivityEnum'>eBay API documentation</a>",
          ),
        ),
        actor: v.pipe(
          v.string(),
          v.description(
            "This enumeration value indicates the actor that performed the action. Possible values include the <code>BUYER</code>, <code>SELLER</code>, <code>CS_AGENT</code> (eBay customer service), or <code>SYSTEM</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ActorEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by each recorded activity on a payment dispute, from creation to resolution.',
    ),
  ),
  v.metadata({ ref: 'PaymentDisputeActivity' }),
)

export type PaymentDisputeActivity = v.InferOutput<typeof PaymentDisputeActivitySchema>

export const PaymentDisputeActivityHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activity: v.pipe(
          v.array(PaymentDisputeActivitySchema),
          v.description(
            'This array holds all activities of a payment dispute, from creation to resolution. For each activity, the activity type, the actor, and a timestamp is shown. The <strong>getActivities</strong> response is dynamic, and grows with each recorded activity.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the base response of the <strong>getActivities</strong> method, and includes a log of all activities of a payment dispute, from creation to resolution.',
    ),
  ),
  v.metadata({ ref: 'PaymentDisputeActivityHistory' }),
)

export type PaymentDisputeActivityHistory = v.InferOutput<
  typeof PaymentDisputeActivityHistorySchema
>

export const RefundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        refundId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the order refund. This value is returned unless the refund operation fails (<b>refundStatus</b> value shows <code>FAILED</code>). This identifier can be used to track the status of the refund through a <b>getOrder</b> or <b>getOrders</b> call. For order-level refunds, check the <b>paymentSummary.refunds.refundId</b> field in the <b>getOrder</b>/<b>getOrders</b> response, and for line item level refunds, check the <b>lineItems.refunds.refundId</b> field(s) in the <b>getOrder</b>/<b>getOrders</b> response.',
          ),
        ),
        refundStatus: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field indicates the success or failure of the refund operation. A successful <b>issueRefund</b> operation should result in a value of <code>PENDING</code>. A failed <b>issueRefund</b> operation should result in a value of <code>FAILED</code>, and an HTTP status code and/or and API error code may also get returned to possibly indicate the issue.<br><br>The refunds issued through this method are processed asynchronously, so the refund will not show as \'Refunded\' right away. A seller will have to make a subsequent <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> call to check the status of the refund.  The status of an order refund can be found in the <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder#response.paymentSummary.refunds.refundStatus" target="_blank">paymentSummary.refunds.refundStatus</a> field of the <a href="https://developer.ebay.com/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> response. For implementation help, refer to <a href=\'https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:RefundStatusEnum\'>eBay API documentation</a>',
          ),
        ),
      }),
    ),
    v.description(
      'This is the base type of the <b>issueRefund</b> response payload. As long as the <b>issueRefund</b> method does not trigger an error, a response payload will be returned.',
    ),
  ),
  v.metadata({ ref: 'Refund' }),
)

export type Refund = v.InferOutput<typeof RefundSchema>

export const ShippingFulfillmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fulfillmentId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the fulfillment; for example, <code>9405509699937003457459</code>. This eBay-generated value is created with a successful <b>createShippingFulfillment</b> call.',
          ),
        ),
        lineItems: v.pipe(
          v.array(LineItemReferenceSchema),
          v.description(
            'This array contains a list of one or more line items (and purchased quantity) to which the fulfillment applies.',
          ),
        ),
        shipmentTrackingNumber: v.pipe(
          v.string(),
          v.description(
            'The tracking number provided by the shipping carrier for the package shipped in this fulfillment. This field is returned if available.',
          ),
        ),
        shippedDate: v.pipe(
          v.string(),
          v.description(
            'The date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field should only be returned if the package has been shipped.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code>',
          ),
        ),
        shippingCarrierCode: v.pipe(
          v.string(),
          v.description(
            'The eBay code identifying the shipping carrier for this fulfillment. This field is returned if available. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API\'s <b>ShippingCarrierCodeType</b> enumeration type contains the most current list of eBay shipping carrier codes and the countries served by each carrier. See <a href="https://developer.ebay.com/Devzone/XML/docs/Reference/eBay/types/ShippingCarrierCodeType.html " target="_blank">ShippingCarrierCodeType</a>.</span>',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the complete details of an existing fulfillment for an order.',
    ),
  ),
  v.metadata({ ref: 'ShippingFulfillment' }),
)

export type ShippingFulfillment = v.InferOutput<typeof ShippingFulfillmentSchema>

export const ShippingFulfillmentDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lineItems: v.pipe(
          v.array(LineItemReferenceSchema),
          v.description(
            'This array contains a list of or more line items and the quantity that will be shipped in the same package.',
          ),
        ),
        shippedDate: v.pipe(
          v.string(),
          v.description(
            'This is the actual date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. The seller should use the actual date/time that the package was shipped, but if this field is omitted, it will default to the current date/time.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code><br><br><b>Default:</b> The current date and time.',
          ),
        ),
        shippingCarrierCode: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the shipping carrier being used to ship the line item(s). Technically, the <strong>shippingCarrierCode</strong> and <strong>trackingNumber</strong> fields are optional, but generally these fields will be provided if the shipping carrier and tracking number are known. <br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier enumeration values. When making the <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingCarrierDetails</code>. Each valid shipping carrier enumeration value is returned in a <strong>ShippingCarrierDetails.ShippingCarrier</strong> field in the response payload.</span>',
          ),
        ),
        trackingNumber: v.pipe(
          v.string(),
          v.description(
            'The tracking number provided by the shipping carrier for this fulfillment. The seller should be careful that this tracking number is accurate since the buyer will use this tracking number to track shipment, and eBay has no way to verify the accuracy of this number.<br><br>This field and the <b>shippingCarrierCode</b> field are mutually dependent. If you include one, you must also include the other.<br><br><span class="tablenote"><strong>Note:</strong> If you include <b>trackingNumber</b> (and <b>shippingCarrierCode</b>) in the request, the resulting fulfillment\'s ID (returned in the HTTP location code) is the tracking number. If you do not include shipment tracking information, the resulting fulfillment ID will default to an arbitrary number such as <code>999</code>.</span><br><span class="tablenote"><strong>Note:</strong> Only alphanumeric characters are supported for shipment tracking numbers. Spaces, hyphens, and all other special characters are not supported. Do not include a space in the tracking number even if a space appears in the tracking number on the shipping label.</span>',
          ),
        ),
      }),
    ),
    v.description('This type contains the details for creating a fulfillment for an order.'),
  ),
  v.metadata({ ref: 'ShippingFulfillmentDetails' }),
)

export type ShippingFulfillmentDetails = v.InferOutput<typeof ShippingFulfillmentDetailsSchema>

export const ShippingFulfillmentPagedCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fulfillments: v.pipe(
          v.array(ShippingFulfillmentSchema),
          v.description(
            'This array contains one or more fulfillments required for the order that was specified in method endpoint.',
          ),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of fulfillments in the specified order.<br><br><span class="tablenote"><strong>Note:</strong> If no fulfillments are found for the order, this field is returned with a value of <code>0</code>.</span>',
          ),
        ),
        warnings: v.pipe(
          v.array(ErrorSchema),
          v.description(
            'This array is only returned if one or more errors or warnings occur with the call request.',
          ),
        ),
      }),
    ),
    v.description(
      'This type contains the specifications for the entire collection of shipping fulfillments that are associated with the order specified by a <b>getShippingFulfillments</b> call. The <b>fulfillments</b> container returns an array of all the fulfillments in the collection.',
    ),
  ),
  v.metadata({ ref: 'ShippingFulfillmentPagedCollection' }),
)

export type ShippingFulfillmentPagedCollection = v.InferOutput<
  typeof ShippingFulfillmentPagedCollectionSchema
>

export const UpdateEvidencePaymentDisputeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the evidence set that is being updated with new evidence files.',
          ),
        ),
        evidenceType: v.pipe(
          v.string(),
          v.description(
            "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
          ),
        ),
        files: v.pipe(
          v.array(FileEvidenceSchema),
          v.description(
            'This array is used to specify one or more evidence files that will be added to the evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
          ),
        ),
        lineItems: v.pipe(
          v.array(OrderLineItemsSchema),
          v.description(
            'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
          ),
        ),
      }),
    ),
    v.description(
      'This type is used by the request payload of the <strong>updateEvidence</strong> method. The <strong>updateEvidence</strong> method is used to update an existing evidence set against a payment dispute with one or more evidence files.',
    ),
  ),
  v.metadata({ ref: 'UpdateEvidencePaymentDisputeRequest' }),
)

export type UpdateEvidencePaymentDisputeRequest = v.InferOutput<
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
