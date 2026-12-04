import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Address' })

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
}).configure({ ref: 'BRL' })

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
}).configure({ ref: 'BRL1' })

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
}).configure({ ref: 'ItemsRemoved' })

export type ItemsRemoved = typeof ItemsRemovedSchema.infer

export const ReceiptSchema = type({
  date: type('string').describe('Date.'),
  orderId: type('string').describe('Order ID.'),
  receipt: type('string').describe('Receipt.'),
}).configure({ ref: 'Receipt' })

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
}).configure({ ref: 'ChangesDatum' })

export type ChangesDatum = typeof ChangesDatumSchema.infer

export const ChangesAttachmentSchema = type({
  changesData: type(ChangesDatumSchema).array().describe('Array with data on order changes.'),
  id: type('string').describe('Change ID.'),
}).configure({ ref: 'ChangesAttachment' })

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
}).configure({ ref: 'ClientProfileData' })

export type ClientProfileData = typeof ClientProfileDataSchema.infer

export const CurrencyCodeSchema = type({ BRL: BRLSchema }).configure({ ref: 'CurrencyCode' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CurrencyCode1Schema = type({ BRL: BRL1Schema }).configure({ ref: 'CurrencyCode1' })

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
}).configure({ ref: 'CurrencyFormatInfo' })

export type CurrencyFormatInfo = typeof CurrencyFormatInfoSchema.infer

export const DeliveryIdSchema = type({
  courierId: type('string').describe('Courier ID.'),
  courierName: type('string').describe('Courier name.'),
  dockId: type('string').describe('Dock ID.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity.',
  ),
  warehouseId: type('string').describe('Warehouse ID.'),
}).configure({ ref: 'DeliveryId' })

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
}).configure({ ref: 'Fulfillment' })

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
}).configure({ ref: 'Marketplace1' })

export type Marketplace1 = typeof Marketplace1Schema.infer

export const OriginSchema = type({
  Fulfillment: FulfillmentSchema,
  Marketplace: Marketplace1Schema,
}).configure({ ref: 'Origin' })

export type Origin = typeof OriginSchema.infer

export const FacetsSchema = type({
  currencyCode: CurrencyCodeSchema,
  origin: OriginSchema,
}).configure({ ref: 'Facets' })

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
}).configure({ ref: 'Fulfillment1' })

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
}).configure({ ref: 'Marketplace2' })

export type Marketplace2 = typeof Marketplace2Schema.infer

export const Origin1Schema = type({
  Fulfillment: Fulfillment1Schema,
  Marketplace: Marketplace2Schema,
}).configure({ ref: 'Origin1' })

export type Origin1 = typeof Origin1Schema.infer

export const Facets1Schema = type({
  currencyCode: CurrencyCode1Schema,
  origin: Origin1Schema,
}).configure({ ref: 'Facets1' })

export type Facets1 = typeof Facets1Schema.infer

export const Item1Schema = type({
  itemIndex: type('string').describe('Index of the SKU being invoiced.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity cof the SKU being invoiced.',
  ),
}).configure({ ref: 'Item1' })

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
}).configure({ ref: 'InvoiceNotificationRequest' })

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
}).configure({ ref: 'List' })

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
}).configure({ ref: 'Paging' })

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
}).configure({ ref: 'TotalItems' })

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
}).configure({ ref: 'TotalValue' })

export type TotalValue = typeof TotalValueSchema.infer

export const Stats1Schema = type({
  totalItems: TotalItemsSchema,
  totalValue: TotalValueSchema,
}).configure({ ref: 'Stats1' })

export type Stats1 = typeof Stats1Schema.infer

export const StatsSchema = type({ stats: Stats1Schema }).configure({ ref: 'Stats' })

export type Stats = typeof StatsSchema.infer

export const ListOrdersSchema = type({
  facets: type('string[]').describe('Array of facets.'),
  list: type(ListSchema).array().describe('Array containing information on orders listed.'),
  paging: PagingSchema,
  stats: StatsSchema,
}).configure({ ref: 'ListOrders' })

export type ListOrders = typeof ListOrdersSchema.infer

export const PickupStoreInfoSchema = type({
  additionalInfo: type('string | null').describe('Pickup additional information.'),
  address: type('string | null').describe('Pickup address.'),
  dockId: type('string | null').describe('Pickup dock ID.'),
  friendlyName: type('string | null').describe('Pickup friendly name.'),
  isPickupStore: type('boolean').describe('Indicates whether it is pickup store.'),
}).configure({ ref: 'PickupStoreInfo' })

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
}).configure({ ref: 'Sla' })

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
}).configure({ ref: 'LogisticsInfo' })

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const MarketplaceSchema = type({
  baseURL: type('string').describe('Marketplace base URL.'),
  isCertified: type('string | null').describe('Indicates whether marketplace is certified.'),
  name: type('string').describe('Marketplace name.'),
}).configure({ ref: 'Marketplace' })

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
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const TransactionSchema = type({
  isActive: type('boolean').describe('Indicates whether transaction is active.'),
  merchantName: type('string').describe('Merchant name.'),
  payments: type(PaymentSchema)
    .array()
    .describe('Array with information on each payment for the order.'),
  transactionId: type('string').describe('Transaction ID.'),
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const PaymentDataSchema = type({
  transactions: type(TransactionSchema)
    .array()
    .describe('Array with information on each transaction of the order.'),
}).configure({ ref: 'PaymentData' })

export type PaymentData = typeof PaymentDataSchema.infer

export const RatesAndBenefitsDataSchema = type({
  id: type('string').describe('Field ID.'),
  rateAndBenefitsIdentifiers: type('string[]').describe('Array with rates and benefits IDs.'),
}).configure({ ref: 'RatesAndBenefitsData' })

export type RatesAndBenefitsData = typeof RatesAndBenefitsDataSchema.infer

export const SelectedAddressSchema = AddressSchema

export type SelectedAddress = typeof SelectedAddressSchema.infer

export const SellerSchema = type({
  id: type('string').describe('Seller ID.'),
  logo: type('string').describe('Seller logo.'),
  name: type('string').describe('Seller name.'),
}).configure({ ref: 'Seller' })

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
}).configure({ ref: 'ShippingData' })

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
}).configure({ ref: 'StorePreferencesData' })

export type StorePreferencesData = typeof StorePreferencesDataSchema.infer

export const AcceptParamsSchema = resolver(type('string'))
export const ContentTypeParamsSchema = resolver(type('string'))
export const FHasInputInvoiceParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const OrderIdParamsSchema = resolver(type('string'))
export const PaymentIdParamsSchema = resolver(type('string'))
export const ReasonParamsSchema = resolver(type('string'))

export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
}
export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
