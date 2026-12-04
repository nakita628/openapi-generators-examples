import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  addressId: type('string').describe('Address ID.'),
  addressType: type('string').describe('Address type.'),
  city: type('string').describe('Address city.'),
  complement: type('string').describe('Address complement.'),
  country: type('string').describe('Address country.'),
  geoCoordinates: type('string[]').describe('Geolocation coordinates.'),
  neighborhood: type('string').describe('Address neighborhood.'),
  number: type('string').describe('Address number.'),
  postalCode: type('string').describe('Address postal code.'),
  receiverName: type('string').describe('Address receiver name.'),
  reference: type('string | null').describe('Address reference.'),
  state: type('string').describe('Address state.'),
  street: type('string').describe('Address street.'),
})

export type Address = typeof AddressSchema.infer

export const BRLSchema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type BRL = typeof BRLSchema.infer

export const BRL1Schema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type BRL1 = typeof BRL1Schema.infer

export const ItemsRemovedSchema = type({
  id: type('string').describe('Id of removed item.'),
  name: type('string').describe('Name of removed item.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Removed items price in cents.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of items removed.',
  ),
  unitMultiplier: type('string | null').describe('Removed item unit multiplier.'),
})

export type ItemsRemoved = typeof ItemsRemovedSchema.infer

export const ReceiptSchema = type({
  date: type('string').describe('Date.'),
  orderId: type('string').describe('Order ID.'),
  receipt: type('string').describe('Receipt.'),
})

export type Receipt = typeof ReceiptSchema.infer

export const ChangesDatumSchema = type({
  discountValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Discount value in cents.',
  ),
  incrementValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order value increment in cents.',
  ),
  itemsAdded: type('string[]').describe('Array with information on items added to the order.'),
  itemsRemoved: type(ItemsRemovedSchema)
    .array()
    .describe('Array with information on items removed from the order.'),
  reason: type('string').describe('Change reason.'),
  receipt: ReceiptSchema,
})

export type ChangesDatum = typeof ChangesDatumSchema.infer

export const ChangesAttachmentSchema = type({
  changesData: type(ChangesDatumSchema).array().describe('Array with data on order changes.'),
  id: type('string').describe('Change ID.'),
})

export type ChangesAttachment = typeof ChangesAttachmentSchema.infer

export const ClientProfileDataSchema = type({
  corporateDocument: type('string | null').describe(
    'Company document, in case client is corporate.',
  ),
  corporateName: type('string | null').describe('Company name, in case client is corporate.'),
  corporatePhone: type('string | null').describe(
    'Company telephone number, in case client is corporate.',
  ),
  customerClass: type('string | null').describe('Customer class.'),
  document: type('string').describe('Client document.'),
  documentType: type('string').describe('Client document type.'),
  email: type('string').describe('Client email address.'),
  firstName: type('string').describe('Client first name.'),
  id: type('string').describe('Client ID.'),
  isCorporate: type('boolean').describe('Indicates whether client is corporate.'),
  lastName: type('string').describe('Client last name.'),
  phone: type('string').describe('Client telephone number.'),
  stateInscription: type('string | null').describe(
    'Company state inscription, in case client is corporate.',
  ),
  tradeName: type('string | null').describe('Company trade name, in case client is corporate.'),
  userProfileId: type('string').describe('User profile ID.'),
})

export type ClientProfileData = typeof ClientProfileDataSchema.infer

export const CurrencyCodeSchema = type({ BRL: BRLSchema })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CurrencyCode1Schema = type({ BRL: BRL1Schema })

export type CurrencyCode1 = typeof CurrencyCode1Schema.infer

export const CurrencyFormatInfoSchema = type({
  CurrencyDecimalDigits: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Currency decimal digits.'),
  CurrencyDecimalSeparator: type('string').describe('Currency decimal separator.'),
  CurrencyGroupSeparator: type('string').describe('Currency group separator.'),
  CurrencyGroupSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Currency group size.',
  ),
  StartsWithCurrencySymbol: type('boolean').describe(
    'Indicates whether value representations start with currency symbol.',
  ),
})

export type CurrencyFormatInfo = typeof CurrencyFormatInfoSchema.infer

export const DeliveryIdSchema = type({
  courierId: type('string').describe('Courier ID.'),
  courierName: type('string').describe('Courier name.'),
  dockId: type('string').describe('Dock ID.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity.',
  ),
  warehouseId: type('string').describe('Warehouse ID.'),
})

export type DeliveryId = typeof DeliveryIdSchema.infer

export const FulfillmentSchema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sum of squares.',
  ),
})

export type Fulfillment = typeof FulfillmentSchema.infer

export const Marketplace1Schema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type Marketplace1 = typeof Marketplace1Schema.infer

export const OriginSchema = type({
  Fulfillment: FulfillmentSchema,
  Marketplace: Marketplace1Schema,
})

export type Origin = typeof OriginSchema.infer

export const FacetsSchema = type({ currencyCode: CurrencyCodeSchema, origin: OriginSchema })

export type Facets = typeof FacetsSchema.infer

export const Fulfillment1Schema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type Fulfillment1 = typeof Fulfillment1Schema.infer

export const Marketplace2Schema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type Marketplace2 = typeof Marketplace2Schema.infer

export const Origin1Schema = type({
  Fulfillment: Fulfillment1Schema,
  Marketplace: Marketplace2Schema,
})

export type Origin1 = typeof Origin1Schema.infer

export const Facets1Schema = type({ currencyCode: CurrencyCode1Schema, origin: Origin1Schema })

export type Facets1 = typeof Facets1Schema.infer

export const Item1Schema = type({
  itemIndex: type('string').describe('Index of the SKU being invoiced.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity cof the SKU being invoiced.',
  ),
})

export type Item1 = typeof Item1Schema.infer

export const InvoiceNotificationRequestSchema = type({
  'cfop?': type('string').describe('Fiscal code used in Brazil.'),
  'courier?': type('string | null').describe(
    'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
  ),
  'extraValue?': type('number.integer').describe(
    'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  'invoiceKey?': type('string | null').describe('Invoice key.'),
  invoiceNumber: type('string').describe('Number that identifies the invoice.'),
  'invoiceUrl?': type('string').describe(
    'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
  ),
  invoiceValue: type('string').describe(
    'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  issuedDate: type('string').describe('Issuance date of the invoice in ISO format.'),
  items: type(Item1Schema).array().describe('Array containing the SKUs that are being invoiced.'),
  'trackingNumber?': type('string | null').describe(
    'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
  ),
  'trackingUrl?': type('string | null').describe(
    'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
  ),
  type: type('string').describe(
    'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
  ),
  'volumes?': type('number.integer').describe('Number of volumes in the invoice.'),
})

export type InvoiceNotificationRequest = typeof InvoiceNotificationRequestSchema.infer

export const ListSchema = type({
  ShippingEstimatedDate: type('string | null').describe('Shipping estimate date.'),
  ShippingEstimatedDateMax: type('string | null').describe('Maximum shipping estimate date.'),
  ShippingEstimatedDateMin: type('string | null').describe('Minimum shipping estimate date.'),
  affiliateId: type('string').describe(
    'Three letter code indicating the marketplace in which the order was placed.',
  ),
  authorizedDate: type('string | null').describe('Authorized date.'),
  callCenterOperatorName: type('string | null').describe('Call center operator name.'),
  clientName: type('string').describe('Client name.'),
  creationDate: type('string').describe('Creation date.'),
  currencyCode: type('string').describe('Currency code.'),
  items: type('string | null').describe('Order items.'),
  lastMessageUnread: type('string | null').describe('Last unread message.'),
  listId: type('string | null').describe('List ID.'),
  listType: type('string | null').describe('List type.'),
  marketPlaceOrderId: type('string | null').describe('ID of the order in the marketplace.'),
  orderId: type('string').describe('Order ID.'),
  orderIsComplete: type('boolean').describe('Indicates whether order is complete.'),
  origin: type('string').describe('Indicates whether order is marketplace, fulfillment or chain.'),
  paymentNames: type('string').describe('Order payment names.'),
  salesChannel: type('string').describe('Sales channel.'),
  sequence: type('string').describe('Order sequence number.'),
  status: type('string').describe('Order status.'),
  statusDescription: type('string').describe('Order status description.'),
  totalItems: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total items.',
  ),
  totalValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order total value in cents.',
  ),
  workflowInErrorState: type('boolean').describe(
    'Indicates whether order workflow is in error state.',
  ),
  workflowInRetry: type('boolean').describe('Indicates whether workflow is in retry.'),
})

export type List = typeof ListSchema.infer

export const PagingSchema = type({
  currentPage: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current returned page.',
  ),
  pages: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of pages.',
  ),
  perPage: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned per page.',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Paging total.',
  ),
})

export type Paging = typeof PagingSchema.infer

export const TotalItemsSchema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Count.'),
  Facets: type('string | null').describe('Facets.'),
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Maximum.'),
  Mean: type('number').describe('Mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Minimum.'),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing.',
  ),
  StdDev: type('number').describe('Standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sum of squares.'),
})

export type TotalItems = typeof TotalItemsSchema.infer

export const TotalValueSchema = type({
  Count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value count.',
  ),
  Facets: FacetsSchema,
  Max: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value maximum.',
  ),
  Mean: type('number').describe('Value mean.'),
  Min: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value minimum.',
  ),
  Missing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Missing values.',
  ),
  StdDev: type('number').describe('Values standard deviation.'),
  Sum: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Values sum.'),
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Values sum of squares'),
})

export type TotalValue = typeof TotalValueSchema.infer

export const Stats1Schema = type({ totalItems: TotalItemsSchema, totalValue: TotalValueSchema })

export type Stats1 = typeof Stats1Schema.infer

export const StatsSchema = type({ stats: Stats1Schema })

export type Stats = typeof StatsSchema.infer

export const ListOrdersSchema = type({
  facets: type('string[]').describe('Array of facets.'),
  list: type(ListSchema).array().describe('Array containing information on orders listed.'),
  paging: PagingSchema,
  stats: StatsSchema,
})

export type ListOrders = typeof ListOrdersSchema.infer

export const PickupStoreInfoSchema = type({
  additionalInfo: type('string | null').describe('Pickup additional information.'),
  address: type('string | null').describe('Pickup address.'),
  dockId: type('string | null').describe('Pickup dock ID.'),
  friendlyName: type('string | null').describe('Pickup friendly name.'),
  isPickupStore: type('boolean').describe('Indicates whether it is pickup store.'),
})

export type PickupStoreInfo = typeof PickupStoreInfoSchema.infer

export const SlaSchema = type({
  deliveryChannel: type('string').describe('SLA delivery channel.'),
  deliveryWindow: type('string | null').describe('SLA delivery window.'),
  id: type('string').describe('SLA ID.'),
  name: type('string').describe('SLA name.'),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: type('string | null').describe('SLA polygon name.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SLA price in cents.',
  ),
  shippingEstimate: type('string').describe('SLA shipping estimate.'),
})

export type Sla = typeof SlaSchema.infer

export const LogisticsInfoSchema = type({
  addressId: type('string').describe('Address ID.'),
  deliveryChannel: type('string').describe('Delivery channel.'),
  deliveryCompany: type('string').describe('Delivery company.'),
  deliveryIds: type(DeliveryIdSchema).array().describe('Array of delivery IDs.'),
  deliveryWindow: type('string | null').describe('Delivery window information.'),
  itemIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Item index, matching the index in the `items` array.',
  ),
  listPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'List price in cents.',
  ),
  lockTTL: type('string').describe('Reservation lasting period.'),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: type('string | null').describe('Polygon name.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Prince in cents.',
  ),
  selectedSla: type('string').describe('Selected SLA.'),
  sellingPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Selling price in cents.',
  ),
  shippingEstimate: type('string').describe('Shipping estimate.'),
  shippingEstimateDate: type('string').describe('Shipping estimate date.'),
  shipsTo: type('string[]').describe(
    'List of countries (three letter ISO code) to which shipping is available.',
  ),
  slas: type(SlaSchema).array().describe('Array with information on the SLAs.'),
})

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const MarketplaceSchema = type({
  baseURL: type('string').describe('Marketplace base URL.'),
  isCertified: type('string | null').describe('Indicates whether marketplace is certified.'),
  name: type('string').describe('Marketplace name.'),
})

export type Marketplace = typeof MarketplaceSchema.infer

export const PaymentSchema = type({
  cardHolder: type('string | null').describe('Card holder'),
  cardNumber: type('string | null').describe('Card number.'),
  connectorResponses: type({}).describe('Connector responses.'),
  cvv2: type('string | null').describe('Card verification code.'),
  dueDate: type('string').describe('Due date.'),
  expireMonth: type('string | null').describe('Card expiration month.'),
  expireYear: type('string | null').describe('Card expiration year.'),
  firstDigits: type('string | null').describe('Card first digits.'),
  giftCardCaption: type('string | null').describe('Gift card caption.'),
  giftCardId: type('string | null').describe('Gift card ID.'),
  giftCardName: type('string | null').describe('Gift card name.'),
  group: type('string').describe('Payment group.'),
  id: type('string').describe('Payment ID.'),
  installments: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment installments.',
  ),
  lastDigits: type('string | null').describe('Card last digits.'),
  paymentSystem: type('string').describe('Payment system.'),
  paymentSystemName: type('string').describe('Payment system name.'),
  redemptionCode: type('string | null').describe('Redemption code.'),
  referenceValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reference value for interest calculation in cents.',
  ),
  tid: type('string | null').describe('Payment TID.'),
  url: type('string').describe('Payment URL.'),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment value in cents.',
  ),
})

export type Payment = typeof PaymentSchema.infer

export const TransactionSchema = type({
  isActive: type('boolean').describe('Indicates whether transaction is active.'),
  merchantName: type('string').describe('Merchant name.'),
  payments: type(PaymentSchema)
    .array()
    .describe('Array with information on each payment for the order.'),
  transactionId: type('string').describe('Transaction ID.'),
})

export type Transaction = typeof TransactionSchema.infer

export const PaymentDataSchema = type({
  transactions: type(TransactionSchema)
    .array()
    .describe('Array with information on each transaction of the order.'),
})

export type PaymentData = typeof PaymentDataSchema.infer

export const RatesAndBenefitsDataSchema = type({
  id: type('string').describe('Field ID.'),
  rateAndBenefitsIdentifiers: type('string[]').describe('Array with rates and benefits IDs.'),
})

export type RatesAndBenefitsData = typeof RatesAndBenefitsDataSchema.infer

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = typeof SelectedAddressSchema.infer

export const SellerSchema = type({
  id: type('string').describe('Seller ID.'),
  logo: type('string').describe('Seller logo.'),
  name: type('string').describe('Seller name.'),
})

export type Seller = typeof SellerSchema.infer

export const ShippingDataSchema = type({
  address: AddressSchema,
  id: type('string').describe('Field ID.'),
  logisticsInfo: type(LogisticsInfoSchema)
    .array()
    .describe('Array with logistics information of each item in the order.'),
  selectedAddresses: type(AddressSchema)
    .array()
    .describe("Array of the selected addresses' information."),
  trackingHints: type('string | null').describe('Tracking hints.'),
})

export type ShippingData = typeof ShippingDataSchema.infer

export const StorePreferencesDataSchema = type({
  countryCode: type('string').describe('Three letter ISO country code.'),
  currencyCode: type('string').describe('Currency code.'),
  currencyFormatInfo: CurrencyFormatInfoSchema,
  currencyLocale: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Currency locale.',
  ),
  currencySymbol: type('string').describe('Currency symbol.'),
  timeZone: type('string').describe('Time zone.'),
})

export type StorePreferencesData = typeof StorePreferencesDataSchema.infer

export const AcceptParamsSchema = type('string')
export const ContentTypeParamsSchema = type('string')
export const FHasInputInvoiceParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const OrderIdParamsSchema = type('string')
export const PaymentIdParamsSchema = type('string')
export const ReasonParamsSchema = type('string')

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiOrdersExtendsearchOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'f_hasInputInvoice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      f_creationDate: type('string').describe(
        'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
      ),
      page: type('number.integer').describe('Number of the page to be retrieved.'),
      per_page: type('number.integer').describe('Number of orders per page.'),
      'q?': type('string').describe('Full-text search for the orders.'),
    })['~standard'],
  },
})

export const getApiOrdersPvtDocumentOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'affiliateId?': type('string').describe(
        'Three letter code identifying the marketplace where the order was placed.',
      ),
      'allowCancellation?': type('boolean').describe(
        'Indicates whether cancelation is allowed for the order.',
      ),
      'allowEdition?': type('boolean').describe(
        'Indicates whether edition is allowed for the order.',
      ),
      'approvedBy?': type('string').describe(
        'User that approved the order, in case of manual approval.',
      ),
      'authorizedDate?': type('string').describe('Date in which the order was authorized in UTC.'),
      'callCenterOperatorData?': type('string | null').describe('Call center operator data.'),
      'cancelReason?': type('string').describe('Reason for cancelation.'),
      'cancelledBy?': type('string').describe('User that canceled the order.'),
      'changesAttachment?': ChangesAttachmentSchema,
      'clientProfileData?': ClientProfileDataSchema,
      'commercialConditionData?': type('string | null').describe('Commercial condition data.'),
      'creationDate?': type('string').describe('Creation date.'),
      'customData?': type('string | null').describe('Custom data.'),
      'emailTracked?': type('string').describe('Email tracked.'),
      'followUpEmail?': type('string').describe('Follow up email.'),
      'giftRegistryData?': type('string | null').describe('Gift registry data.'),
      'hostname?': type('string').describe('Host name.'),
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Information pertinent to the order's invoice."),
      'invoicedDate?': type('string').describe('Date in which the order was invoiced in UTC.'),
      'isCheckedIn?': type('boolean').describe('Indicates whether client is checked in.'),
      'isCompleted?': type('boolean').describe('Indicates whether order is completed.'),
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type('string').describe('Dimension.'),
            'offeringInfo?': type('string').describe('Offering information.'),
            'offeringType?': type('string').describe('Offering type.'),
            'offeringTypeId?': type('string').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Name.'),
              'price?': type('number.integer').describe('Price in cents.'),
              'type?': type('string').describe('Type'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string').describe('European Article Number.'),
          'id?': type('string').describe('ID.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'manualPrice?': type('number.integer').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit'),
          'modalType?': type('string').describe('Modal type.'),
          'name?': type('string').describe('Name.'),
          'parentAssemblyBinding?': type('string').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer').describe('Parent item index.'),
          'preSaleDate?': type('string').describe('Presale date.'),
          'price?': type('number.integer').describe('Price in cents.'),
          'priceDefinition?': type({
            'calculatedSellingPrice?': type('number.integer').describe(
              'Calculated selling price in cents.',
            ),
            'sellingPrices?': type(
              type({
                'quantity?': type('number.integer').describe('Quantity.'),
                'value?': type('number.integer').describe('Value in cents.'),
              }),
            )
              .array()
              .describe('Selling prices.'),
            'total?': type('number.integer').describe('Total in cents.'),
          }).describe('Price information.'),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                'Indicates whether price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Name.'),
              'rawValue?': type('number.integer').describe('Raw value.'),
              'value?': type('number.integer').describe('Value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe("Order's item unique ID."),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'lastChange?': type('string').describe('Date of last change.'),
      'lastMessage?': type('string | null').describe('Last message.'),
      'marketingData?': type('string | null').describe('Marketing data.'),
      'marketplace?': MarketplaceSchema,
      'marketplaceItems?': type('string[]').describe('Marketplace items.'),
      'marketplaceOrderId?': type('string').describe('ID of the order in the marketplace.'),
      'marketplaceServicesEndpoint?': type('string').describe(
        'Marketplace endpoint for post purchase communication.',
      ),
      'merchantName?': type('string').describe('Merchant name.'),
      'openTextField?': type('string | null').describe('Open text field.'),
      'orderFormId?': type('string').describe(
        'ID of the shopping cart from which the order was created.',
      ),
      'orderGroup?': type('string').describe('Order group.'),
      'orderId?': type('string').describe('Order ID.'),
      'origin?': type('string').describe('Origin.'),
      'packageAttachment?': type({
        'packages?': type(
          type({
            'cfop?': type('string').describe('Fiscal operation code.'),
            'courier?': type('string').describe('Courier.'),
            'courierStatus?': type('string').describe('Courier status.'),
            'embeddedInvoice?': type('string').describe('Embedded voice in XML.'),
            'invoiceKey?': type('string').describe('Invoice key.'),
            'invoiceNumber?': type('string').describe('Invoice number.'),
            'invoiceUrl?': type('string').describe('Invoice URL.'),
            'invoiceValue?': type('number.integer').describe('Invoice value in cents.'),
            'issuanceDate?': type('string').describe('Issuance date.'),
            'items?': type(
              type({
                'description?': type('string').describe('Item description.'),
                'itemIndex?': type('number.integer').describe(
                  'Item index in reference to the position of the item in the `items` array.',
                ),
                'price?': type('number.integer').describe('Item price in cents.'),
                'quantity?': type('number.integer').describe('Item quantity.'),
                'unitMultiplier?': type('number').describe('Item unit multiplier.'),
              }),
            )
              .array()
              .describe('Information on each item in the package.'),
            'restitutions?': type({
              'refund?': type({
                'items?': type(
                  type({
                    'itemIndex?': type('string').describe(
                      'Item index corresponding to the position of the item in the main `items` array.',
                    ),
                    'quantity?': type('number.integer').describe('Quantity.'),
                  }),
                )
                  .array()
                  .describe('Information on items.'),
              }).describe('Information on refunds.'),
            }).describe(
              'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
            ),
            'trackingNumber?': type('string').describe('Tracking number.'),
            'trackingUrl?': type('string').describe('Tracking URL.'),
            'type?': type('string').describe(
              'Invoice type `Output` for sales and `Input` for returns.',
            ),
            'volumes?': type('number.integer').describe(
              'Quantity of packages involved in the order.',
            ),
          }),
        )
          .array()
          .describe('Information on each package.'),
      }).describe('Package attachment.'),
      'paymentData?': PaymentDataSchema,
      'ratesAndBenefitsData?': RatesAndBenefitsDataSchema,
      'roundingError?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Rounding error in cents.'),
      'salesChannel?': type('string').describe('Sales channel.'),
      'sellerOrderId?': type('string').describe('Seller order ID.'),
      'sellers?': type(SellerSchema).array().describe('Array with sellers information.'),
      'sequence?': type('string').describe('Sequence number.'),
      'shippingData?': ShippingDataSchema,
      'status?': type('string').describe('Status in the order workflow.'),
      'statusDescription?': type('string').describe(
        'Status description which is displayed on the Admin panel.',
      ),
      'storePreferencesData?': StorePreferencesDataSchema,
      'totals?': type(
        type({
          'id?': type('string').describe("Order's total ID."),
          'name?': type('string').describe("Order's total name."),
          'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "Order's total value.",
          ),
        }),
      )
        .array()
        .describe("Information on each of the order's totals."),
      'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Value in cents.',
      ),
    })['~standard'],
  },
})

export const postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiOrdersPvtDocumentOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'reason?': type('string').describe('Reason for cancelling the order.') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'date?': type('string').describe('Date and time when the notification was received.'),
      'orderId?': type('string').describe('Identification of the order in the seller.'),
      'receipt?': type('string').describe(
        'Protocol code generated by the update. It may be `null`.',
      ),
    })['~standard'],
  },
})

export const postApiOrdersPvtDocumentOrderIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': InvoiceNotificationRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'date?': type('string').describe('Date and time when the notification was received.'),
      'orderId?': type('string').describe('Identification of the order in the seller.'),
      'receipt?': type('string').describe(
        'Protocol code generated by the update. It may be `null`.',
      ),
    })['~standard'],
  },
})

export const postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string', paymentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})
