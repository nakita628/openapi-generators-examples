import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddLogRequestSchema = type({ message: 'string', source: 'string' })

export type AddLogRequest = typeof AddLogRequestSchema.infer

export const DimensionSchema = type({
  cubicweight: type('number').describe("Item's cubic weight."),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's height.",
  ),
  length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's length.",
  ),
  weight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's weight.",
  ),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's width.",
  ),
})

export type Dimension = typeof DimensionSchema.infer

export const AdditionalInfoSchema = type({
  brandId: type('string').describe("Item's brand ID."),
  brandName: type('string').describe("Item's brand name."),
  categoriesIds: type('string').describe("Item's category ID."),
  commercialConditionId: type('string').describe('Commercial conditions ID.'),
  dimension: DimensionSchema,
  offeringInfo: type('string | null').describe(
    'Information about services related to the item. For example: guarantee or installation.',
  ),
  offeringType: type('string | null').describe('Offering type.'),
  offeringTypeId: type('string | null').describe('Offering type ID.'),
  productClusterId: type('string').describe('All product clusters related to the item.'),
}).describe('Additional information about the item.')

export type AdditionalInfo = typeof AdditionalInfoSchema.infer

export const AddressSchema = type({
  addressId: type('string').describe('Shipping address ID.'),
  addressType: type('string').describe(
    'Type of address. For example, `Residential` or `Pickup`, among others.',
  ),
  city: type('string').describe('City of the shipping address.'),
  complement: type('string').describe('Complement to the shipping address when it applies.'),
  country: type('string').describe(
    'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
  ),
  entityId: type('string | null').describe('Shipping address entity ID.'),
  geoCoordinates: type('string[]').describe(
    'Array with two numbers with geocoordinates, first longitude then latitude.',
  ),
  neighborhood: type('string').describe('Neighborhood of the shipping address.'),
  number: type('string').describe(
    'Number of the building, house or apartment in the shipping address.',
  ),
  postalCode: type('string').describe('Postal code of the shipping address.'),
  receiverName: type('string').describe('Name of the person who is going to receive the order.'),
  reference: type('string | null').describe(
    'Complement to help locate the shipping address, in case of delivery.',
  ),
  state: type('string').describe('State of the shipping address.'),
  street: type('string').describe('Street of the shipping address.'),
  versionId: type('string | null').describe('Shipping address version ID.'),
}).describe('Shipping address details.')

export type Address = typeof AddressSchema.infer

export const BRLSchema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BRL = typeof BRLSchema.infer

export const BRL1Schema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type BRL1 = typeof BRL1Schema.infer

export const ItemsRemovedSchema = type({
  id: type('string').describe('SKU ID of the item removed from the order.'),
  name: type('string').describe('Name of the item removed from the order.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total amount of items removed from the order.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of items removed from the order.',
  ),
  unitMultiplier: type('string | null').describe(
    'Unit multiplier of the item removed from the order.',
  ),
})

export type ItemsRemoved = typeof ItemsRemovedSchema.infer

export const ReceiptSchema = type({
  date: type('string').describe('Date when the receipt was created.'),
  orderId: type('string').describe('ID of the order.'),
  receipt: type('string').describe("Receipt's unique identifier code."),
}).describe('Information about the receipt for changed orders.')

export type Receipt = typeof ReceiptSchema.infer

export const ChangesDatumSchema = type({
  discountValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order change discount value.',
  ),
  incrementValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order change increment value.',
  ),
  itemsAdded: type('string[]').describe('List of items added to the order.'),
  itemsRemoved: type(ItemsRemovedSchema).array().describe('List of items removed from the order.'),
  reason: type('string').describe(
    'Text explaining why there was a change in the order. This information may be shown to the customer in the UI or transactional emails.',
  ),
  receipt: ReceiptSchema,
})

export type ChangesDatum = typeof ChangesDatumSchema.infer

export const ChangesAttachmentSchema = type({
  changesData: type(ChangesDatumSchema).array().describe('Order change details.'),
  id: type('string').describe('Object ID, the expect value is `changeAttachment`.'),
}).describe('Information about changes in the order.')

export type ChangesAttachment = typeof ChangesAttachmentSchema.infer

export const ClientProfileDataSchema = type({
  corporateDocument: type('string | null').describe(
    'If the customer is a legal entity, here goes the corporate document.',
  ),
  corporateName: type('string | null').describe(
    'If the customer is a legal entity, here goes the corporate name.',
  ),
  corporatePhone: type('string | null').describe(
    "If the customer is a legal entity, here goes the corpany's phone number.",
  ),
  customerClass: type('string | null').describe(
    'Identification of the class the customer belongs to.',
  ),
  document: type('string').describe('Document identification code informed by the customer.'),
  documentType: type('string').describe('Type of the document informed by the customer.'),
  email: type('string').describe("Customer's email."),
  firstName: type('string').describe("Customer's first name."),
  id: type('string').describe('Object ID, the expected value is `clientProfileData`.'),
  isCorporate: type('boolean').describe(
    'The value is `true` when the customer is a legal entity and `false` when not.',
  ),
  lastName: type('string').describe("Customer's last name."),
  phone: type('string').describe("Customers's phone number."),
  stateInscription: type('string | null').describe(
    'If the customer is a legal entity, here goes the state inscription.',
  ),
  tradeName: type('string | null').describe(
    'If the customer is a legal entity, here goes the trade name.',
  ),
  userProfileId: type('string').describe('Customer user profile ID.'),
}).describe("Object with information on the client's profile.")

export type ClientProfileData = typeof ClientProfileDataSchema.infer

export const CommititemfeedorderstatusRequestSchema = type({
  handles: type('string[]').describe('List of item handles to commit'),
})

export type CommititemfeedorderstatusRequest = typeof CommititemfeedorderstatusRequestSchema.infer

export const ConfirmitemfeedorderstatusRequestSchema = type({ commitToken: 'string' })

export type ConfirmitemfeedorderstatusRequest = typeof ConfirmitemfeedorderstatusRequestSchema.infer

export const ConnectorResponsesSchema = type({
  Message: type('string | null').describe("Information about the connector's responses."),
  ReturnCode: type('string | null').describe('Connector return code.'),
  Tid: type('string').describe('Connector transaction ID.'),
  authId: type('string').describe('Connector authorization ID.'),
})

export type ConnectorResponses = typeof ConnectorResponsesSchema.infer

export const CurrencyCodeSchema = type({ BRL: BRLSchema })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CurrencyCode1Schema = type({ BRL: BRL1Schema })

export type CurrencyCode1 = typeof CurrencyCode1Schema.infer

export const CurrencyFormatInfoSchema = type({
  CurrencyDecimalDigits: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Quantity of currency decimal digits.'),
  CurrencyDecimalSeparator: type('string').describe(
    'Defines what currency decimal separator will be applied.',
  ),
  CurrencyGroupSeparator: type('string').describe(
    'Defines what currency group separator will be applied.',
  ),
  CurrencyGroupSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines how many characters will be grouped.',
  ),
  StartsWithCurrencySymbol: type('boolean').describe(
    'Defines if all prices will be initiated with the currency symbol (`true`) or not (`false`).',
  ),
}).describe('Object with currency format details.')

export type CurrencyFormatInfo = typeof CurrencyFormatInfoSchema.infer

export const DeliveryIdSchema = type({
  accountCarrierName: type('string').describe(
    "Name of the account's [carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE).",
  ),
  courierId: type('string').describe(
    "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE)'s ID.",
  ),
  courierName: type('string').describe("Carrier's name."),
  dockId: type('string').describe(
    'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj).',
  ),
  kitItemDetails: type('unknown[] | null').describe(
    'Information about [kits](https://help.vtex.com/tutorial/what-is-a-kit--5ov5s3eHM4AqAAgqWwoc28), if there are any.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of items.',
  ),
  warehouseId: type('string').describe(
    'ID of the [warehouse](https://help.vtex.com/tutorial/warehouse--6oIxvsVDTtGpO7y6zwhGpb).',
  ),
}).describe('Information about delivery IDs.')

export type DeliveryId = typeof DeliveryIdSchema.infer

export const EventSchema = type({
  city: 'string',
  date: 'string',
  description: 'string',
  state: 'string',
})

export type Event = typeof EventSchema.infer

export const ExportCompletedResponseSchema = type({
  cancelled: type('boolean').describe(
    'If the export request was cancelled (`true`) or not (`false`).',
  ),
  completedDate: type('string').describe('Order export process completed date.'),
  dateOfRequest: type('string').describe('Order export request date.'),
  email: type('string').describe('Order export requester email.'),
  filter: type('string').describe('Order export request filter.'),
  hostUri: type('string').describe('Host URL.'),
  id: type('string').describe('Order export request ID.'),
  instanceId: type('string').describe('Instance ID.'),
  lasUpdateTime: type('string').describe('Order export process update time.'),
  linkToDownload: type('string').describe('Link to order export download.'),
  publishId: type('string').describe('Order export publish ID.'),
  query: type('string').describe('Order export request filter query.'),
  rowNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order export total rows.',
  ),
  rowsProcessed: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order export total processed rows.',
  ),
  startDate: type('string').describe('Order export process start date.'),
  utcTime: type('string').describe('UTC time.'),
})

export type ExportCompletedResponse = typeof ExportCompletedResponseSchema.infer

export const ExportInProgressResponseSchema = type({
  cancelled: type('boolean').describe(
    'If the export request was cancelled (`true`) or not (`false`).',
  ),
  completedDate: type('string').describe('Order export process completed date.'),
  dateOfRequest: type('string').describe('Order export request date.'),
  email: type('string').describe('Order export requester email.'),
  filter: type('string').describe('Order export request filter.'),
  hostUri: type('string').describe('Host URL.'),
  id: type('string').describe('Order export request ID.'),
  instanceId: type('string').describe('Instance ID.'),
  lasUpdateTime: type('string').describe('Order export process update time.'),
  linkToDownload: type('string').describe('Link to order export download.'),
  publishId: type('string').describe('Order export publish ID.'),
  query: type('string').describe('Order export request filter query.'),
  rowNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order export total rows.',
  ),
  rowsProcessed: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order export total processed rows.',
  ),
  startDate: type('string').describe('Order export process start date.'),
  utcTime: type('string').describe('UTC time.'),
})

export type ExportInProgressResponse = typeof ExportInProgressResponseSchema.infer

export const FulfillmentSchema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Fulfillment = typeof FulfillmentSchema.infer

export const Marketplace1Schema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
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
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Fulfillment1 = typeof Fulfillment1Schema.infer

export const Marketplace2Schema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: 'string | null',
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Marketplace2 = typeof Marketplace2Schema.infer

export const Origin1Schema = type({
  Fulfillment: Fulfillment1Schema,
  Marketplace: Marketplace2Schema,
})

export type Origin1 = typeof Origin1Schema.infer

export const Facets1Schema = type({ currencyCode: CurrencyCode1Schema, origin: Origin1Schema })

export type Facets1 = typeof Facets1Schema.infer

export const FeedFilterSchema = type({
  'disableSingleFire?': type('boolean').describe(
    'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
  ),
  'expression?': type('string').describe(
    'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is set to `FromOrders`.',
  ),
  'status?': type('string[]').describe(
    "List of order statuses that should be included in the feed. This should only be used in case `type` is set to `FromWorkflow`. The status event will be removed, if it can't deliver a message more than 100 times, 4 days progressively. \r\n\r\n**Status available to filter** \r\n\r\n- order-created \n\r\n- on-order-completed \n\r\n- on-order-completed-ffm \n\r\n- payment-pending \n\r\n- waiting-for-order-authorization \n\r\n- approve-payment \n\r\n- payment-approved \n\r\n- request-cancel \n\r\n- waiting-for-seller-decision \n\r\n- waiting-ffmt-authorization \n\r\n- waiting-for-authorization \n\r\n- waiting-for-manual-authorization \n\r\n- authorize-fulfillment \n\r\n- order-create-error \n\r\n- order-creation-error \n\r\n- window-to-cancel \n\r\n- window-to-change-seller \n\r\n- waiting-for-mkt-authorization \n\r\n- waiting-seller-handling \n\r\n- ready-for-handling \n\r\n- start-handling \n\r\n- handling \n\r\n- invoice-after-cancellation-deny \n\r\n- order-accepted \n\r\n- invoice \n\r\n- invoiced \n\r\n- replaced \n\r\n- cancellation-requested \n\r\n- cancel \n\r\n- canceled",
  ),
  type: type('string').describe(
    'Determines what orders appear in the feed and how they are filtered. There are two possible values:\n\r\n\r-`FromWorkflow`: the feed will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field described below.\n\r\n\r-`FromOrders`: the feed gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field described below.',
  ),
}).describe('Object with type and status that will filter feed orders.')

export type FeedFilter = typeof FeedFilterSchema.infer

export const QueueSchema = type({
  MessageRetentionPeriodInSeconds: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum life span of an order update in the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
  ),
  visibilityTimeoutInSeconds: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Period of time for which an item becomes invisible after it has been [retrieved](https://developers.vtex.com/vtex-rest-api/reference/feed-v3#getfeedorderstatus1). Measured in seconds.',
  ),
}).describe('Object with information about timeout and message retention.')

export type Queue = typeof QueueSchema.infer

export const FeedConfigurationRequestSchema = type({ filter: FeedFilterSchema, queue: QueueSchema })

export type FeedConfigurationRequest = typeof FeedConfigurationRequestSchema.infer

export const FromSchema = type({
  aliasMaskType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Conversation tracker mask type.',
  ),
  conversationRelatedTo: type('string').describe('Related order ID.'),
  conversationSubject: type('string').describe('Conversation subject.'),
  email: type('string').describe("Sender's email."),
  emailAlias: type('string').describe('Sender transactional tracker email.'),
  name: type('string').describe("Sender's name."),
  role: type('string | null').describe('If it is a client or null, for transactional emails.'),
}).describe('Conversation sender.')

export type From = typeof FromSchema.infer

export const ToSchema = type({
  aliasMaskType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Conversation tracker mask type.',
  ),
  conversationRelatedTo: type('string').describe('Related order ID.'),
  conversationSubject: type('string').describe('Conversation subject.'),
  email: type('string').describe("Receiver's email."),
  emailAlias: type('string').describe('Sender transactional tracker email.'),
  name: type('string').describe("Receiver's name."),
  role: type('string').describe('If it is a customer or null, for transactional emails.'),
}).describe('Conversation receiver.')

export type To = typeof ToSchema.infer

export const GetConversationSchema = type({
  attachmentNames: type(type('string').describe('Name of the attachment.'))
    .array()
    .describe("List with attachments' names, if there are any."),
  body: type('string').describe('Conversation content body.'),
  date: type('string').describe('Conversation date.'),
  firstWords: type('string').describe('First words of Conversation content.'),
  from: FromSchema,
  hasAttachment: type('boolean').describe(
    'When set as `true`, it means there are attachments, when set as `false`, there are not.',
  ),
  id: type('string').describe('Conversation ID.'),
  subject: type('string').describe('Conversation content subject.'),
  to: type(ToSchema).array().describe('Conversation receiver.'),
})

export type GetConversation = typeof GetConversationSchema.infer

export const ItemAttachmentSchema = type({
  content: type({}).describe("Attachment's custom field for content."),
  name: type('string | null').describe("Attachment's name."),
}).describe('Information about attachments, if it applies.')

export type ItemAttachment = typeof ItemAttachmentSchema.infer

export const ItemSchema = type({
  additionalInfo: AdditionalInfoSchema,
  assemblies: type('unknown[] | null').describe(
    "Retrieves information about orders item's customizations.",
  ),
  attachmentOfferings: type(
    type(
      type({
        name: type('string | null').describe('Name of the attachment.'),
        required: type('boolean | null').describe(
          'If the attachment is required (`true`) or not (`false`).',
        ),
        schema: type(type({}))
          .or('null')
          .describe('Schema of the content declared in the field `attachmentOfferings`.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('List of attachments details.'),
  attachments: type('string[]').describe('Array containing information on attachments.'),
  bundleItems: type('string[]').describe(
    "Information on services sold along with the item's SKU. For example, a gift package.",
  ),
  callCenterOperator: type('string | null').describe(
    'Call center operator responsible for the order.',
  ),
  commission: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Commission value registered for the seller.',
  ),
  components: type('string[]').describe("Item's components."),
  costPrice: type('number.integer').describe("Item's cost price."),
  detailUrl: type('string').describe('URL slug of the item.'),
  ean: type('string | null').describe('EAN of the SKU.'),
  freightCommission: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value of the freight commission.',
  ),
  id: type('string').describe("Item's SKU ID, which is a unique numerical identifier."),
  imageUrl: type('string').describe("Item's SKU image URL."),
  isGift: type('boolean').describe(
    'This field is `true` when the item is a gift in order context and `false` when it is not.',
  ),
  itemAttachment: ItemAttachmentSchema,
  listPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's list price.",
  ),
  lockId: type('string').describe('Reservation ID.'),
  manualPrice: type('string | null').describe("Item's manual price."),
  measurementUnit: type('string').describe("Item's measurement unit."),
  name: type('string').describe("Item's name."),
  offerings: type(
    type('string').describe(
      'Name of the service related to the item. For example, guarantee or installation.',
    ),
  )
    .array()
    .describe(
      "Item's offerings, which are services related to the item. For example, guarantee or installation.",
    ),
  params: type('string[]').describe('Information about params.'),
  parentAssemblyBinding: type('string | null').describe('Parent assembly binding.'),
  parentItemIndex: type('string | null').describe('Parent item index.'),
  preSaleDate: type('string | null').describe("Item's pre sale date."),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's price.",
  ),
  priceDefinitions: type({
    calculatedSellingPrice: type('number.integer').describe(
      "Item's calculated unitary selling price in cents.",
    ),
    sellingPrices: type(
      type({
        quantity: type('number.integer').describe('Quantity of items.'),
        value: type('number.integer').describe('Total value of items in cents.'),
      }),
    )
      .array()
      .describe("Details on item's selling price."),
    total: type('number.integer').describe("Total value of all item's units in cents."),
  }).describe("Item's price information."),
  priceTags: type('string[]').describe("List of objects with item's price modifiers."),
  priceValidUntil: type('string | null').describe(
    'Date until when the price is going to be valid if there is a promotion.',
  ),
  productId: type('string').describe('ID of the Product associated with the item.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of items.',
  ),
  refId: type('string').describe('Product referencial code associated with the item.'),
  rewardValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's reward value.",
  ),
  seller: type('string').describe('Seller related to the order.'),
  sellerSku: type('string').describe('SKU ID from the seller perspective.'),
  sellingPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's selling price.",
  ),
  serialNumbers: type('string | null').describe(
    'This field identifies the order in the `handling` status in the workflow, and it was used for VTEX internal control.',
  ),
  shippingPrice: type('string | null').describe("Item's shipping price."),
  tax: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe("Item's tax."),
  taxCode: type('string | null').describe(" Item's tax code."),
  uniqueId: type('string').describe(
    'Unique ID is an alphanumeric sequence that identifies an SKU in a given order.',
  ),
  unitMultiplier: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's unit multiplier.",
  ),
})

export type Item = typeof ItemSchema.infer

export const MarketplaceSchema = type({
  baseURL: type('string').describe('Marketplace base URL.'),
  isCertified: type('string | null').describe('If is a certified marketplace.'),
  name: type('string').describe('Name of the marketplace.'),
}).describe('Details about the marketplace related to the order.')

export type Marketplace = typeof MarketplaceSchema.infer

export const PackageAttachmentSchema = type({
  packages: type('string[]').describe('Packages details.'),
}).describe('Package object populated after order invoiced.')

export type PackageAttachment = typeof PackageAttachmentSchema.infer

export const PaymentSchema = type({
  accountId: type('string').describe("Payment's account ID."),
  bankIssuedInvoiceBarCodeNumber: type('string').describe(
    'Number of the bank issued invoice bar code.',
  ),
  bankIssuedInvoiceBarCodeType: type('string').describe(
    'Type of the bank issued invoice bar code.',
  ),
  bankIssuedInvoiceIdentificationNumber: type('string').describe(
    'Numeric sequence that identifies the bank issued invoice.',
  ),
  bankIssuedInvoiceIdentificationNumberFormatted: type('string').describe(
    'Bank issued invoice ID formatted.',
  ),
  billingAddress: type({}).describe('Billing address information.'),
  cardHolder: type('string | null').describe('Name of the person who owns the card.'),
  cardNumber: type('string | null').describe(
    'Numeric sequence of the card used in the transaction.',
  ),
  connectorResponses: type({
    Message: type('string').describe("Provider's operation/error message to be logged."),
    ReturnCode: type('string').describe("Provider's operation/error code to be logged."),
    Tid: type('string').describe("Provider's unique identifier for the transaction."),
    authId: type('string').describe("Connector's authorization ID."),
  }).describe('Information about the connector responses.'),
  cvv2: type('string | null').describe(
    'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
  ),
  dueDate: type('string').describe('Payment due date, with the format `yyyy-mm-dd`.'),
  expireMonth: type('string | null').describe(
    'Expire month of the card used in the transaction (2-digits).',
  ),
  expireYear: type('string | null').describe(
    'Expire year of the card used in the transaction (4-digits).',
  ),
  firstDigits: type('string | null').describe('Fist digits of the card used in the transaction.'),
  giftCardAsDiscount: type('boolean').describe(
    'When this field is set as `true`, the Gift Card is a discount over the price, and when set as `false`, it is not a discount.',
  ),
  giftCardCaption: type('string | null').describe("Gift Card's caption."),
  giftCardId: type('string | null').describe("Gift Card's ID."),
  giftCardName: type('string | null').describe("Gift Card's name."),
  giftCardProvider: type('string').describe("Gift Card provider's ID."),
  group: type('string').describe('Name of the collection the Gift Card belongs to.'),
  id: type('string').describe('VTEX payment ID that can be used as unique identifier.'),
  installments: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of payment installments.',
  ),
  koinUrl: type('string').describe("Payment's account ID."),
  lastDigits: type('string | null').describe('Last digits of the card used in the transaction.'),
  parentAccountId: type('string').describe(
    'This field retrieves the main account if the payment was made in a subaccount.',
  ),
  paymentSystem: type('string').describe("Payment system's ID."),
  paymentSystemName: type('string').describe("Payment system's name."),
  redemptionCode: type('string | null').describe('Code for the customer to use the Gift Card.'),
  referenceValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Payment's reference value in cents.",
  ),
  tid: type('string | null').describe("Provider's unique identifier for the transaction."),
  url: type('string').describe("Payment's URL."),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Payment's final amount in cents.",
  ),
}).describe('Payment details.')

export type Payment = typeof PaymentSchema.infer

export const TransactionSchema = type({
  isActive: type('boolean').describe(
    'When this field is set as `true`, the payment is active, and when it is `false`, the payment is inactive.',
  ),
  merchantName: type('string').describe('Name of the merchant that will receive the payment.'),
  payments: type(PaymentSchema).array().describe('Detailed information about payment.'),
  transactionId: type('string').describe('ID of the transaction.'),
}).describe('Financial transaction details.')

export type Transaction = typeof TransactionSchema.infer

export const PaymentDataSchema = type({
  'giftCards?': type('unknown[]').describe('Array with information about Gift Cards.'),
  transactions: type(TransactionSchema)
    .array()
    .describe('Information about financial transactions.'),
}).describe('Object with information about the payment.')

export type PaymentData = typeof PaymentDataSchema.infer

export const RatesAndBenefitsDataSchema = type({
  id: type('string').describe('ID of the rate or benefit.'),
  rateAndBenefitsIdentifiers: type('string[]').describe(
    "Information about order's promotions and taxes identifiers.",
  ),
}).describe('Information on promotions and taxes that apply to the order.')

export type RatesAndBenefitsData = typeof RatesAndBenefitsDataSchema.infer

export const SellerSchema = type({
  fulfillmentEndpoint: type('string').describe(
    "URL of the endpoint for fulfillment of seller's orders.",
  ),
  id: type('string').describe('Seller ID that identifies the seller.'),
  logo: type('string').describe("URL of the seller's logo."),
  name: type('string').describe("Seller's name."),
}).describe('Information about the seller associated with the order.')

export type Seller = typeof SellerSchema.infer

export const PickupStoreInfoSchema = type({
  additionalInfo: type('string | null').describe('Additional information about the pickup point.'),
  address: type('string | null').describe("Pickup point's address."),
  dockId: type('string | null').describe(
    'ID of the [loading dock](https://help.vtex.com/pt/tutorial/doca--5DY8xHEjOLYDVL41Urd5qj) related to the delivery or the pickup point.',
  ),
  friendlyName: type('string | null').describe('Name of the pickup point displayed at checkout.'),
  isPickupStore: type('boolean').describe(
    'If this field is set `true`, it means the type of shipping is pickup, and if set as `false`, it is not.',
  ),
}).describe(
  'Detailed information about a [pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R).',
)

export type PickupStoreInfo = typeof PickupStoreInfoSchema.infer

export const SlaSchema = type({
  deliveryChannel: type('string').describe(
    'If the delivery channel is `delivery` or `pickup-in-point`.',
  ),
  deliveryWindow: type('string | null').describe(
    '[Scheduled delivery window](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) information, if it applies to the item.',
  ),
  id: type('string').describe(
    'ID of the shipping method used in the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140).',
  ),
  lockTTL: type('string').describe(
    'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time of the SLA.',
  ),
  name: type('string').describe('Name of the shipping policy.'),
  pickupDistance: type('number').describe(
    "Distance in kilometers between the pickup point and the customer's address. The distance is measured as a straight line.",
  ),
  pickupPointId: type('string').describe(
    '[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) ID related to the SLA.',
  ),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: type('string | null').describe(
    'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
  ),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
  ),
  shippingEstimate: type('string').describe(
    'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
  ),
  transitTime: type('string').describe(
    'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
  ),
})

export type Sla = typeof SlaSchema.infer

export const LogisticsInfoSchema = type({
  addressId: type('string').describe('Address ID.'),
  deliveryChannel: type('string').describe(
    'If the delivery channel is `delivery` or `pickup-in-point`.',
  ),
  deliveryChannels: type(
    type({
      id: type('string').describe(
        "Delivery channel's shipping type, which can be `delivery` or `pickup-in-point`.",
      ),
      stockBalance: type('number.integer').describe('Stock check for an SKU availability.'),
    }),
  )
    .array()
    .describe('List of delivery channels associated with the trade policy.'),
  deliveryCompany: type('string').describe(
    "[Carrier](https://help.vtex.com/en/tutorial/transportadoras-na-vtex--7u9duMD5UQa2QQwukAWMcE) company's name.",
  ),
  deliveryIds: type(DeliveryIdSchema).array().describe('Information about delivery IDs.'),
  deliveryWindow: type('string | null').describe(
    '[Scheduled delivery](https://help.vtex.com/tutorial/scheduled-delivery--22g3HAVCGLFiU7xugShOBi) window information, if it applies to the item.',
  ),
  entityId: type('string').describe('Shipping address entity ID.'),
  itemIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the item starting from 0.',
  ),
  listPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "SKU's optional price for a specific trade policy.",
  ),
  lockTTL: type('string').describe(
    'Logistics [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92) waiting time.',
  ),
  pickupPointId: type('string').describe(
    "[Pickup point](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R)'s ID.",
  ),
  pickupStoreInfo: PickupStoreInfoSchema,
  polygonName: type('string | null').describe(
    'Name of the [polygon](https://help.vtex.com/en/tutorial/registering-geolocation/) associated with the shipping policy.',
  ),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Shipping price for the item in cents. Does not account for the whole order's shipping price.",
  ),
  selectedSla: type('string').describe('Selected shipping option.'),
  sellingPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's selling price.",
  ),
  shippingEstimate: type('string').describe(
    'Total shipping estimate time in days. For instance, three business days is represented `3bd`.',
  ),
  shippingEstimateDate: type('string').describe(
    'Shipping estimate date. It is defined only after the confirmation of the order.',
  ),
  shipsTo: type('string[]').describe(
    'Three letters ISO code of the country of the shipping address (ISO 3166 ALPHA-3).',
  ),
  slas: type(SlaSchema)
    .array()
    .describe(
      'Information on Service Level Agreement (SLA), corresponding to [shipping policies](https://help.vtex.com/tutorial/shipping-policy--tutorials_140).',
    ),
  transitTime: type('string').describe(
    'Duration in business days of the time the carrier takes in transit to fulfill the order. For example, three business days is represented `3bd`.',
  ),
  versionId: type('string | null').describe('Shipping address version ID.'),
})

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const SelectedAddressSchema = type({
  addressId: type('string').describe('Selected address ID.'),
  addressType: type('string').describe(
    "Selected adress's shipping type, which can be `pickup`, `residential`, `invoice`, `search`, `inStore`, `commercial` or `giftRegistry`.",
  ),
  city: type('string').describe('City of the selected address.'),
  complement: type('string').describe('Complement to the selected address if it applies.'),
  country: type('string').describe(
    'Three letters ISO code of the country of the selected address (ISO 3166 ALPHA-3).',
  ),
  entityId: type('string | null').describe('Shipping address entity ID  of the selected address.'),
  geoCoordinates: type('string[]').describe(
    "Array with two numbers with the selected address's geocoordinates, first longitude then latitude.",
  ),
  neighborhood: type('string').describe('Neighborhood of the selected address.'),
  number: type('string').describe(
    'Number of the building, house or apartment of the selected address.',
  ),
  postalCode: type('string').describe('Postal code of the selected address.'),
  receiverName: type('string').describe(
    'Name of the person who is going to receive the order in the selected address.',
  ),
  reference: type('string | null').describe('Complement to help locate the selected address.'),
  state: type('string').describe('State of the selected address.'),
  street: type('string').describe('Street of the selected address.'),
  versionId: type('string | null').describe('Shipping address version ID of the selected address.'),
})

export type SelectedAddress = typeof SelectedAddressSchema.infer

export const ShippingDataSchema = type({
  address: AddressSchema,
  id: type('string').describe('Object ID, the expected value is `shippingData`.'),
  logisticsInfo: type(LogisticsInfoSchema)
    .array()
    .describe("Array of objects containing item's logistics information."),
  selectedAddresses: type(SelectedAddressSchema)
    .array()
    .describe('Information about selected adresses.'),
  trackingHints: 'string | null',
}).describe('Object containing shipping data.')

export type ShippingData = typeof ShippingDataSchema.infer

export const StorePreferencesDataSchema = type({
  countryCode: type('string').describe('Three letters ISO code of the country (ISO 3166 ALPHA-3).'),
  currencyCode: type('string').describe('Currency code in ISO 4217. For example, `BRL`.'),
  currencyFormatInfo: CurrencyFormatInfoSchema,
  currencyLocale: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Currency Locale Code in LCID in decimal.',
  ),
  currencySymbol: type('string').describe('Currency symbol.'),
  timeZone: type('string').describe('Time zone from where the order was made.'),
}).describe("Object with data from the store's configuration - stored in VTEX's License Manager.")

export type StorePreferencesData = typeof StorePreferencesDataSchema.infer

export const TotalSchema = type({
  id: type('string').describe(
    'Code that identifies if the information is about `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
  ),
  name: type('string').describe('Name of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.'),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total amount of `Items`, `Discounts`, `Shipping`, `Tax` or `Change`.',
  ),
})

export type Total = typeof TotalSchema.infer

export const GetOrderSchema = type({
  affiliateId: 'string',
  allowCancellation: 'boolean',
  allowEdition: 'boolean',
  approvedBy: 'string | null',
  authorizedDate: 'string',
  callCenterOperatorData: 'string | null',
  cancelReason: type('string | null').describe('Explanation for cancellation'),
  cancelledBy: type('string | null').describe('User that canceled the order.'),
  changesAttachment: ChangesAttachmentSchema,
  clientProfileData: ClientProfileDataSchema,
  commercialConditionData: 'string | null',
  creationDate: 'string',
  customData: 'string | null',
  emailTracked: 'string',
  followUpEmail: 'string',
  giftRegistryData: 'string | null',
  hostname: 'string',
  invoiceData: type(type({})).or('null').describe("Information pertinent to the order's invoice."),
  invoicedDate: 'string | null',
  isCheckedIn: 'boolean',
  isCompleted: 'boolean',
  items: type(ItemSchema).array().describe(''),
  lastChange: 'string',
  lastMessage: 'string | null',
  marketingData: 'string | null',
  marketplace: MarketplaceSchema,
  marketplaceItems: type('string[]').describe(''),
  marketplaceOrderId: 'string',
  marketplaceServicesEndpoint: 'string',
  merchantName: 'string | null',
  openTextField: type('string | null').describe(
    'This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
  ),
  orderFormId: 'string',
  orderGroup: 'string | null',
  orderId: 'string',
  origin: 'string',
  packageAttachment: PackageAttachmentSchema,
  paymentData: PaymentDataSchema,
  ratesAndBenefitsData: RatesAndBenefitsDataSchema,
  roundingError: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'string',
  sellerOrderId: 'string',
  sellers: type(SellerSchema).array().describe(''),
  sequence: 'string',
  shippingData: ShippingDataSchema,
  status: 'string',
  statusDescription: type('string').describe(
    '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
  ),
  storePreferencesData: StorePreferencesDataSchema,
  totals: type(TotalSchema).array().describe(''),
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type GetOrder = typeof GetOrderSchema.infer

export const Payment1Schema = type({
  cardHolder: type('string | null').describe('Payment card holder.'),
  cardNumber: type('string | null').describe('Payment card number.'),
  connectorResponses: ConnectorResponsesSchema,
  cvv2: type('string | null').describe(
    'Card Verification Value (CVV2) is a security code used by payment processors to reduce fraudulent credit and debit card transactions.',
  ),
  dueDate: type('string | null').describe('Payment due date.'),
  expireMonth: type('string | null').describe('Payment card expire month.'),
  expireYear: type('string | null').describe('Payment card expire year.'),
  firstDigits: type('string').describe('Payment card first digits.'),
  giftCardCaption: type('string | null').describe('Gift Card caption.'),
  giftCardId: type('string | null').describe('Gift Card ID.'),
  giftCardName: type('string | null').describe('Gift Card name.'),
  group: type('string').describe(
    'It represents the payment method. For each method, it can have the following values: \n\r\n- **Credit card:** `creditCard` \r\n\r\n- **Debid card:** `debitCard`\r\n\r\n- **Bank invoice:** `bankInvoice`\r\n\r\n- **Promissory:** `promissory` \r\n\r\n- **Gift card:** `giftCard` \n\r\n- **Pix:** `instantPayment`',
  ),
  id: type('string').describe('Payment ID.'),
  installments: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment Installments quantity.',
  ),
  lastDigits: type('string').describe('Payment card last digits.'),
  paymentSystem: type('string').describe('Payment system ID.'),
  paymentSystemName: type('string').describe('Payment system name.'),
  redemptionCode: type('string | null').describe('Code for the customer to use the Gift Card.'),
  referenceValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment reference Value.',
  ),
  tid: type('string').describe('Payment transaction ID.'),
  url: type('string | null').describe('Payment URL.'),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment value.',
  ),
})

export type Payment1 = typeof Payment1Schema.infer

export const GetPaymenttransactionSchema = type({
  isActive: type('boolean').describe('If it is an active transaction (`true`) or not (`false`).'),
  merchantName: type('string').describe("Transaction merchant's name."),
  payments: type(Payment1Schema).array().describe("Payments' details object."),
  status: type('string').describe('Transaction status.'),
  transactionId: type('string').describe('Transaction ID.'),
})

export type GetPaymenttransaction = typeof GetPaymenttransactionSchema.infer

export const GetfeedorderstatusSchema = type({
  currentChange: 'string',
  domain: 'string',
  eventId: 'string',
  handle: 'string',
  lastChange: 'string',
  lastState: 'string',
  orderId: 'string',
  state: 'string',
})

export type Getfeedorderstatus = typeof GetfeedorderstatusSchema.infer

export const HeadersSchema = type({ key: 'string' })

export type Headers = typeof HeadersSchema.infer

export const HookSchema = type({ headers: HeadersSchema, url: 'string' })

export type Hook = typeof HookSchema.infer

export const Origin2Schema = type({ Account: 'string', Key: 'string' })

export type Origin2 = typeof Origin2Schema.infer

export const HookConfigurationSchema = type({
  CurrentChange: 'string',
  Domain: 'string',
  LastChange: 'string',
  LastState: 'string',
  OrderId: 'string',
  Origin: Origin2Schema,
  State: 'string',
})

export type HookConfiguration = typeof HookConfigurationSchema.infer

export const HookFilterSchema = type({
  'disableSingleFire?': type('boolean').describe(
    'Sets a limit to how many times a specific order shows on the hook, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the hook only once. Send this field if you want to filter `FromOrders`.',
  ),
  'expression?': type('string').describe(
    'JSONata query expression that defines what conditions must be met for an order to be included in the hook. This should only be used in case `type` is `FromOrders`.',
  ),
  'status?': type('string[]').describe(
    'List of order statuses that should be included in the hook. This should only be used in case `type` is `FromWorkflow`.',
  ),
  type: type('string').describe(
    'Determines what orders appear in the hook and how they are filtered. As shown in the examples above, there are two ways:\r\n\r\n - `FromWorkflow`: the hook will receive order updates only when there is a change or update in the [order status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196). You must send at least one value for the `status` field to determine by which status the orders will be filtered.\r\n\r\n - `FromOrders`: the hook will receive order updates when there is a change in the order. In this case, orders can be filtered by any property, according to JSONata expressions passed in the `expression` field. You must send the request with values for the `expression` and `disableSingleFire` fields.',
  ),
})

export type HookFilter = typeof HookFilterSchema.infer

export const HookConfigurationRequestSchema = type({ filter: HookFilterSchema, hook: HookSchema })

export type HookConfigurationRequest = typeof HookConfigurationRequestSchema.infer

export const Item1Schema = type({
  'description?': type('string').describe(
    'You can use this field for additional information about the SKU being invoiced.',
  ),
  id: type('string').describe('ID of the SKU being invoiced.'),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total price of the SKU being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity currently in inventory of the SKU being invoiced.',
  ),
})

export type Item1 = typeof Item1Schema.infer

export const InvoiceNotificationRequestSchema = type({
  'courier?': type('string | null').describe(
    'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
  ),
  'dispatchedDate?': type('string | null').describe('Order dispatch date. May be `null`.'),
  'embeddedInvoice?': type('string | null').describe(
    'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
  ),
  'invoiceKey?': type('string | null').describe(''),
  invoiceNumber: type('string | null').describe('Number that identifies the invoice.'),
  'invoiceUrl?': type('string | null').describe(
    'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
  ),
  invoiceValue: type('string').describe(
    'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
  ),
  issuanceDate: type('string').describe(
    'Issuance date of the invoice. You must add date and time in this field.',
  ),
  items: type(Item1Schema).array().describe('Array containing the SKUs that are being invoiced.'),
  'trackingNumber?': type('string | null').describe(
    'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
  ),
  'trackingUrl?': type('string | null').describe(
    'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
  ),
  type: type('string').describe(
    'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
  ),
})

export type InvoiceNotificationRequest = typeof InvoiceNotificationRequestSchema.infer

export const Item2Schema = type({
  description: type('string').describe('Description of items.'),
  ean: type('string | null').describe('EAN of the SKU.'),
  id: type('string').describe("Item's SKU ID, which is a unique numerical identifier."),
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Item's price.",
  ),
  productId: type('string').describe('ID of the Product associated with the item.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quantity of SKUs.',
  ),
  refId: type('string | null').describe("Item's reference ID."),
  seller: type('string').describe('Seller related to the order.'),
  sellingPrice: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Details on item's selling price.",
  ),
})

export type Item2 = typeof Item2Schema.infer

export const ListSchema = type({
  ShippingEstimatedDate: 'string | null',
  ShippingEstimatedDateMax: 'string | null',
  ShippingEstimatedDateMin: 'string | null',
  affiliateId: 'string',
  authorizedDate: 'string | null',
  callCenterOperatorName: 'string | null',
  clientName: 'string',
  creationDate: 'string',
  currencyCode: 'string',
  items: 'string | null',
  lastMessageUnread: 'string | null',
  listId: 'string | null',
  listType: 'string | null',
  marketPlaceOrderId: 'string | null',
  orderId: 'string',
  orderIsComplete: 'boolean',
  origin: 'string',
  paymentNames: 'string',
  salesChannel: 'string',
  sequence: 'string',
  status: 'string',
  statusDescription: type('string').describe(
    '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
  ),
  totalItems: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  workflowInErrorState: 'boolean',
  workflowInRetry: 'boolean',
})

export type List = typeof ListSchema.infer

export const List1Schema = type({
  ShippingEstimatedDate: type('string | null').describe('Estimate shipping date.'),
  ShippingEstimatedDateMax: type('string | null').describe(
    'The most extended shipping estimation possible.',
  ),
  ShippingEstimatedDateMin: type('string | null').describe(
    'The least extended shipping estimation possible.',
  ),
  affiliateId: type('string').describe(
    'Corresponds to the three-digits [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
  ),
  authorizedDate: type('string | null').describe('Authorized order date.'),
  callCenterOperatorName: type('string | null').describe(
    'Call center operator responsible for the order.',
  ),
  clientName: type('string').describe("Order's customer name."),
  creationDate: type('string').describe("Order's creation date."),
  currencyCode: type('string | null').describe('Currency code in ISO 4217. For example, `BRL`.'),
  items: type(type(Item2Schema).array()).or('null').describe("Information about order's items"),
  lastMessageUnread: type('string | null').describe('Last sent transactional message.'),
  listId: type('string | null').describe('Related Gift List ID.'),
  listType: type('string | null').describe('Related Gift list type.'),
  marketPlaceOrderId: type('string | null').describe('Marketplace order ID.'),
  orderId: type('string').describe('Order ID is a unique code that identifies an order.'),
  orderIsComplete: type('boolean').describe(
    'If it is a completed order (`true`) or not (`false`). For more information, see [Order flow and status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  ),
  origin: type('string').describe('Order Origin, if `Marketplace` or `Fulfillment`.'),
  paymentNames: type('string | null').describe('Payment system name.'),
  salesChannel: type('string').describe(
    'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
  ),
  sequence: type('string').describe(
    'Six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
  ),
  status: type('string').describe(
    'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  ),
  statusDescription: type('string').describe(
    'Status description which is displayed on the Admin panel. This field is deprecated and may not return any value.',
  ),
  totalItems: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Order's total amount of items.",
  ),
  totalValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total value amount.',
  ),
  workflowInErrorState: type('boolean').describe(
    'If there is a work flow error (`true`) or not (`false`).',
  ),
  workflowInRetry: type('boolean').describe(
    'If the order is in a work flow retry (`true`) or not (`false`).',
  ),
})

export type List1 = typeof List1Schema.infer

export const PagingSchema = type({
  currentPage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  perPage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Paging = typeof PagingSchema.infer

export const TotalItemsSchema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: Facets1Schema,
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TotalItems = typeof TotalItemsSchema.infer

export const TotalValueSchema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: FacetsSchema,
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TotalValue = typeof TotalValueSchema.infer

export const Stats1Schema = type({ totalItems: TotalItemsSchema, totalValue: TotalValueSchema })

export type Stats1 = typeof Stats1Schema.infer

export const StatsSchema = type({ stats: Stats1Schema })

export type Stats = typeof StatsSchema.infer

export const ListOrdersSchema = type({
  facets: type('string[]').describe(''),
  list: type(ListSchema).array().describe(''),
  paging: PagingSchema,
  stats: StatsSchema,
})

export type ListOrders = typeof ListOrdersSchema.infer

export const RegisterChangeSchema = type({
  'date?': type('string').describe('Date of order change.'),
  'orderId?': type('string').describe('ID of the order.'),
  'receipt?': type('string').describe('Receipt'),
})

export type RegisterChange = typeof RegisterChangeSchema.infer

export const RegisterChangeRequestSchema = type({
  discountValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field can be used to apply a discount to the total value of the order. Value in cents.',
  ),
  incrementValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This field can be used to increment the total value of the order. Value in cents.',
  ),
  'itemsAdded?': type(
    type({
      id: type('string').describe('Product ID of the item.'),
      price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Price of the item in cents.',
      ),
      quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Amount of items to be added.',
      ),
    }),
  )
    .array()
    .describe('List of items that should be added to the order.'),
  'itemsRemoved?': type(
    type({
      id: type('string').describe('Product ID of the item.'),
      price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Price of the item in cents.',
      ),
      quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Amount of items to be removed.',
      ),
    }),
  )
    .array()
    .describe('List of items that should be removed from the order.'),
  reason: type('string').describe(
    'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
  ),
  requestId: type('string').describe(
    'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
  ),
})

export type RegisterChangeRequest = typeof RegisterChangeRequestSchema.infer

export const TotalItems1Schema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: type({}),
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TotalItems1 = typeof TotalItems1Schema.infer

export const TotalValue1Schema = type({
  Count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Facets: type({}),
  Max: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Mean: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Min: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Missing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  StdDev: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Sum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  SumOfSquares: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TotalValue1 = typeof TotalValue1Schema.infer

export const Stats3Schema = type({ totalItems: TotalItems1Schema, totalValue: TotalValue1Schema })

export type Stats3 = typeof Stats3Schema.infer

export const Stats2Schema = type({ stats: Stats3Schema })

export type Stats2 = typeof Stats2Schema.infer

export const TestJSONataExpressionSchema = type({
  Document: type('string').describe('JSON document to be evaluated by the expression.'),
  Expression: type('string').describe('JSONata expression to be tested.'),
})

export type TestJSONataExpression = typeof TestJSONataExpressionSchema.infer

export const UpdateTrackingStatusSchema = type({
  date: 'string',
  orderId: 'string',
  receipt: 'string',
})

export type UpdateTrackingStatus = typeof UpdateTrackingStatusSchema.infer

export const UpdateTrackingStatusRequestSchema = type({
  deliveredDate: type('string | null').describe(
    'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
  ),
  events: type(EventSchema).array().describe(''),
  isDelivered: 'boolean',
})

export type UpdateTrackingStatusRequest = typeof UpdateTrackingStatusRequestSchema.infer

export const UpdatepartialinvoiceSendTrackingNumberSchema = type({
  date: 'string',
  orderId: 'string',
  receipt: 'string',
})

export type UpdatepartialinvoiceSendTrackingNumber =
  typeof UpdatepartialinvoiceSendTrackingNumberSchema.infer

export const UpdatepartialinvoiceSendTrackingNumberRequestSchema = type({
  courier: type('string | null').describe(
    'The name of the carrier responsible for delivering the order.',
  ),
  dispatchedDate: type('string | null').describe(
    'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
  ),
  trackingNumber: type('string').describe('The number code that identifies the order tracking.'),
  trackingUrl: type('string | null').describe('Package tracking URL.'),
})

export type UpdatepartialinvoiceSendTrackingNumberRequest =
  typeof UpdatepartialinvoiceSendTrackingNumberRequestSchema.infer

export const UserorderdetailsSchema = type({
  affiliateId: type('string').describe(
    'Corresponds to the three-digit [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) identification code of the seller responsible for the order.',
  ),
  allowCancellation: type('boolean').describe(
    'When set as `true`, the order can be canceled, and when set as `false`, it is no longer possible to cancel the order.',
  ),
  allowEdition: type('boolean').describe(
    'When set as `true`, the order can be edited, and when set as `false`, it is no longer possible to edit the order.',
  ),
  authorizedDate: type('string').describe('Authorized order date.'),
  callCenterOperatorData: type('string | null').describe(
    'Call center operator responsible for the order.',
  ),
  cancelReason: type('string | null').describe('Reason for order cancellation.'),
  cancellationData: type({
    CancellationDate: type('string').describe('The date when the order was cancelled.'),
    Reason: type('string').describe('The reason why the order was cancelled.'),
    RequestedByPaymentNotification: type('boolean').describe(
      'If the order cancellation was requested by the payment gateway (`true`) or not (`false`).',
    ),
    RequestedBySellerNotification: type('boolean').describe(
      'If the order cancellation was requested by the seller (`true`) or not (`false`).',
    ),
    RequestedBySystem: type('boolean').describe(
      'If the order cancellation was made by the system (`true`) or not (`false`). This type of order cancellation happens in [incomplete orders](https://help.vtex.com/en/tutorial/how-incomplete-orders-work--tutorials_294), for example.',
    ),
    RequestedByUser: type('boolean').describe(
      'If the order cancellation was requested by the costumer (`true`) or not (`false`).',
    ),
  }).describe('Information about order cancellation, when it applies.'),
  changesAttachment: ChangesAttachmentSchema,
  checkedInPickupPointId: type('string').describe(
    'If the field `isCheckedIn` is set as `true`, the `checkedInPickupPointId` will retrieve the ID of the physical store where the order was made.',
  ),
  clientPreferencesData: type({
    locale: type('string').describe("Customer's prefered language while accessing the store."),
    optinNewsLetter: type('boolean').describe(
      'When set as `true`, this field indicates customers opted to receive the newsletters, and when set as `false`, it means they did not.',
    ),
  }).describe("Information about customer's preferences."),
  clientProfileData: ClientProfileDataSchema,
  commercialConditionData: type('string | null').describe(
    'Information about commercial conditions.',
  ),
  creationDate: type('string').describe("Order's creation date."),
  customData: type('string | null').describe(
    'Custom information in the order. This field is useful for storing data not included in other fields, for example, a message for a gift or a name to be printed in a shirt.',
  ),
  followUpEmail: type('string').describe(
    "Email of the store's employee responsible for managing the order.",
  ),
  giftRegistryData: type('string | null').describe('Information about gift list, when it applies.'),
  hostname: type('string').describe('Account Hostname registered in License Manager.'),
  invoiceData: type(type({})).or('null').describe("Information pertinent to the order's invoice."),
  invoicedDate: type('string | null').describe("Order's invoice date."),
  isCheckedIn: type('boolean').describe(
    'This field is set `true` when the order was made via inStore and `false` when it was not.',
  ),
  isCompleted: type('boolean').describe(
    "When set as `true`, the order's payment has been settled, and when set as `false`, it has not been settled yet.",
  ),
  itemMetadata: type({
    Items: type(
      type({
        AssemblyOptions: type(
          type({
            Composition: type(type({}))
              .or('null')
              .describe("Displays the attachment's composition."),
            Id: type('string').describe('ID of the attachment related to the order.'),
            InputValues: type(type({})).or('null').describe("Displays the attachment's content."),
            Name: type('string').describe('Name of the attachment related to the order.'),
            Required: type('boolean').describe(
              'If this field is set as `true`, when the customer purchases the item sending the attachment is required, and when set as `false`, sending the attachment is optional.',
            ),
          }),
        )
          .array()
          .describe(
            'Displays information about [assembly options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH) related to the item, if there are any.',
          ),
        DetailUrl: type('string').describe('URL slug of the item.'),
        Ean: type('string').describe('EAN of the item.'),
        Id: type('string').describe("Item's SKU ID, which is a unique numerical identifier."),
        ImageUrl: type('string').describe("Item's SKU image URL."),
        Name: type('string').describe(
          'Name of the item as displayed to customers in the storefront.',
        ),
        ProductId: type('string').describe('ID of the Product associated with the item.'),
        RefId: type('string').describe("Item's reference ID."),
        Seller: type('string').describe(
          'Seller ID that identifies the seller the item belongs to.',
        ),
        SkuName: type('string').describe('Name of the SKU corresponding to the item.'),
      }),
    )
      .array()
      .describe('Metadata items.'),
  }).describe("Metadata information about the order's items."),
  items: type(ItemSchema).array().describe("Information about order's items."),
  lastChange: type('string').describe("Order's last change date."),
  lastMessage: type('string | null').describe('Last sent transactional message.'),
  marketingData: type({
    coupon: type('string').describe("Coupon's code information."),
    id: type('string').describe('Object ID which expected value is `marketingData`.'),
    marketingTags: type('string[]').describe(
      'Marketing tags information. This field can be used to register campaign data or informative tags regarding promotions.',
    ),
    utmCampaign: type('string').describe(
      'Value of the `utm_campaign` parameter of the URL that led to the request.',
    ),
    utmMedium: type('string').describe(
      'Value of the `utm_medium` parameter of the URL that led to the request.',
    ),
    utmPartner: type('string').describe('UTM Source Parameters.'),
    utmSource: type('string').describe(
      'Value of the `utm_source` parameter of the URL that led to the request.',
    ),
    utmiCampaign: type('string').describe('Internal UTM value `utmi_cp`.'),
    utmiPart: type('string').describe('Internal UTM value `utmi_pc`.'),
    utmipage: type('string').describe('Internal UTM value `utmi_p`.'),
  }).describe(
    'Information about promotions and marketing. For example, coupon tracking information and internal or external UTMs.',
  ),
  marketplace: MarketplaceSchema,
  marketplaceItems: type('string[]').describe('Marketplace details object.'),
  marketplaceOrderId: type('string').describe('Marketplace order ID.'),
  marketplaceServicesEndpoint: type('string').describe('Marketplace services endpoint.'),
  merchantName: type('string').describe('Name of the merchant.'),
  openTextField: type('string | null').describe(
    'Optional field with order\'s additional information. This field must be filled in using the following format: \n\r```\n\r{\r\n    "fieldExample": "ValueExample"\r\n  }\n\r```\n\r',
  ),
  orderFormId: type('string').describe(
    '[Order form](https://developers.vtex.com/docs/guides/orderform-fields) ID. ',
  ),
  orderGroup: type('string').describe("Order's group ID."),
  orderId: type('string').describe('Order ID is a unique code that identifies an order.'),
  origin: type('string').describe('Order Origin, if `Marketplace` or `Fulfillment`.'),
  packageAttachment: PackageAttachmentSchema,
  paymentData: PaymentDataSchema,
  ratesAndBenefitsData: RatesAndBenefitsDataSchema,
  roundingError: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Rounding error total amount, if it applies. For example, in orders with a discount over non-integer multiplier items, the rounding price is performed per item, not after the sum of all items. That can cause a difference in the total discount amount, which is informed in this field.',
  ),
  salesChannel: type('string').describe(
    'Sales channel (or [trade policy](https://help.vtex.com/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) ID related to the order.',
  ),
  sellerOrderId: type('string').describe(
    'ID of the seller related to the order. It can be a VTEX seller or an external seller.',
  ),
  sellers: type(SellerSchema).array().describe('List of all sellers associated with the order.'),
  sequence: type('string').describe(
    'Sequence is a six-digit string that follows the order ID. For example, in order `1268540501456-01 (501456)`, the sequence is `501456`.',
  ),
  shippingData: ShippingDataSchema,
  status: type('string').describe(
    'Order [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196).',
  ),
  statusDescription: type('string').describe(
    '`Deprecated`. Status description which is displayed on the Admin panel. This field is obsolete and may not return any value.',
  ),
  storePreferencesData: StorePreferencesDataSchema,
  subscriptionData: type(
    type({
      SubscriptionGroupId: type('string').describe(
        "ID of the subscription's group. If this field returns `null` and the `executionCount` is `0`, the order is the first one with subscriptions.",
      ),
      Subscriptions: type(
        type(
          type({
            ExecutionCount: type('number.integer').describe(
              'Position of the order in the subscription cycle. The first order will have the value `0`, the second will have the value `1`, and so on.',
            ),
            ItemIndex: type('number.integer').describe(
              "Each item in the subscriptions' order is identified by an index. The position starts in`0`, followed by `1`, `2`, and so on.",
            ),
            Plan: type({
              frequency: type({
                interval: type('number.integer').describe(
                  "Number of the time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the field's value will correspond to days, for `MONTHLY` to months, and so on.",
                ),
                periodicity: type('string').describe(
                  'Defines the subscriptions recurrence period. The possible values are `DAILY`,`WEEKLY`, `MONTHLY` and `YEARLY`.',
                ),
              }).describe("Information about subscriptions' recurrence."),
              type: type('string').describe('Type of plan.'),
              validity: type({
                begin: type('string').describe(
                  "Subscriptions' beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
                ),
                end: type('string').describe(
                  "Subscriptions' ending date with the format `yyyy-mm-ddThh:mm:ss`.",
                ),
              }).describe(
                'Information about the period during which the subscription will be valid.',
              ),
            }).describe("Information about the subscription's validility and frequency."),
            PriceAtSubscriptionDate: type('number').describe(
              'Price of the order when the customer signed up for subscriptions. Subscriptions created from Admin UI or APIs do not have an original order, so the field returns `0.0`. This field was valid only for Subscriptions v2 and is deprecated in Subscriptions v3.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe('List with subscriptions and their details.'),
    }),
  )
    .or('null')
    .describe(
      'Information about [subscriptions](https://help.vtex.com/tutorial/how-subscriptions-work--frequentlyAskedQuestions_4453).',
    ),
  taxData: type({
    areTaxesDesignatedByMarketplace: type('boolean').describe(
      'If the taxes were designated by the marketplace (`true`), or not (`false`).',
    ),
    taxInfoCollection: type(
      type({
        itemIndex: type('number.integer').describe("Item's indexing number."),
        priceTags: type(
          type({
            isPercentual: type('boolean').describe(
              'If the tax is a percentage (`true`) or note (`false`).',
            ),
            name: type('string').describe('Name that identifies the tax.'),
            rawValue: type('string').describe('The amount that corresponds to the tax.'),
          }),
        )
          .array()
          .describe('Price tag information.'),
        sku: type('string').describe('Alphanumeric sequence that identifies an SKU.'),
      }),
    )
      .array()
      .describe("Array with taxes' details."),
  }).describe("Order's tax information."),
  totals: type(TotalSchema).array().describe("List with details about orders' totals."),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Order's total amount.",
  ),
})

export type Userorderdetails = typeof UserorderdetailsSchema.infer

export const UserorderslistSchema = type({
  facets: type('string[]').describe(''),
  list: type(List1Schema).array().describe("List with user's orders details."),
  paging: PagingSchema,
  stats: Stats2Schema,
}).describe('Order list object.')

export type Userorderslist = typeof UserorderslistSchema.infer

export const ReasonParamsSchema = type('string')

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      waitingTime: type('number.integer').describe(
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      ),
    })['~standard'],
  },
})

export const getApiOmsPvtAdminReportsCompletedHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiOmsPvtAdminReportsInprogressHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiOmsPvtFeedOrdersStatusHandler = defineHandler({
  query: { '~standard': type({ maxLot: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiOmsPvtOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'orderBy?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      f_creationDate: 'string',
      'f_hasInputInvoice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': 'string',
      'utc?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'f_shippingEstimate?': 'string',
      'f_invoicedDate?': 'string',
      'f_authorizedDate?': 'string',
      'f_UtmSource?': 'string',
      'f_sellerNames?': 'string',
      'f_callCenterOperatorName?': 'string',
      'f_salesChannel?': 'string',
      'salesChannelId?': 'string',
      'f_affiliateId?': 'string',
      'f_status?': 'string',
      'incompleteOrders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'f_paymentNames?': 'string',
      'f_RnB?': 'string',
      'searchField?': 'string',
      'f_isInstore?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiOmsPvtOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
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
      'approvedBy?': type('string | null').describe(
        'User that approved the order, in case of manual approval.',
      ),
      'authorizedDate?': type('string').describe('Date in which the order was authorized in UTC.'),
      'callCenterOperatorData?': 'string | null',
      'cancelReason?': type('string | null').describe('Reason for cancelation.'),
      'cancelledBy?': type('string | null').describe('User that canceled the order.'),
      'changesAttachment?': ChangesAttachmentSchema,
      'clientProfileData?': ClientProfileDataSchema,
      'commercialConditionData?': 'string | null',
      'creationDate?': type('string | null').describe('Creation date.'),
      'customData?': 'string | null',
      'emailTracked?': type('string').describe('Email tracked.'),
      'followUpEmail?': 'string',
      'giftRegistryData?': 'string | null',
      'hostname?': 'string',
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Information pertinent to the order's invoice."),
      'invoicedDate?': type('string | null').describe(
        'Date in which the order was invoiced in UTC.',
      ),
      'isCheckedIn?': type('boolean').describe('Indicates whether client is checked in.'),
      'isCompleted?': 'boolean',
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type({
              'cubicweight?': type('number').describe("The item's cubic weight."),
              'height?': type('number').describe("The item's height."),
              'length?': type('number').describe("The item's length."),
              'weight?': type('number').describe("The item's weight."),
              'width?': type('number').describe("The item's width."),
            }).describe('Dimension of the item.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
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
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean | null').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer | null').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit'),
          'modalType?': type('string').describe('Modal type.'),
          'name?': type('string').describe('Name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
          'price?': type('number.integer | null').describe('Price in cents.'),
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
          'priceValidUntil?': type('string | null').describe('Price expiration date and time.'),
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
          'rewardValue?': type('number.integer | null').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer | null').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer | null').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe("Order's item unique ID."),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'lastChange?': type('string | null').describe('Date of last change.'),
      'lastMessage?': 'string | null',
      'marketingData?': 'string | null',
      'marketplace?': MarketplaceSchema,
      'marketplaceItems?': type('string[]').describe('Marketplace items.'),
      'marketplaceOrderId?': type('string | null').describe('ID of the order in the marketplace.'),
      'marketplaceServicesEndpoint?': type('string | null').describe(
        'Marketplace endpoint for post purchase communication.',
      ),
      'merchantName?': type('string | null').describe('Merchant name.'),
      'openTextField?': 'string | null',
      'orderFormId?': 'string',
      'orderGroup?': type('string | null').describe('Order group.'),
      'orderId?': type('string').describe('Order ID.'),
      'origin?': type('string | null').describe('Origin.'),
      'packageAttachment?': type({
        'packages?': type(
          type({
            'cfop?': type('string').describe('Fiscal operation code.'),
            'courier?': type('string').describe(
              'The name of the carrier responsible for delivering the order.',
            ),
            'courierStatus?': type('string').describe('Courier status.'),
            'embeddedInvoice?': type('string').describe('Embedded voice in XML.'),
            'invoiceKey?': type('string').describe('Invoice key.'),
            'invoiceNumber?': type('string').describe('Number that identifies the invoice.'),
            'invoiceUrl?': type('string | null').describe('Invoice URL.'),
            'invoiceValue?': type('number.integer').describe('Invoice value in cents.'),
            'issuanceDate?': type('string').describe('Issuance date.'),
            'items?': type(
              type({
                'description?': type('string').describe('Description.'),
                'itemIndex?': type('number.integer').describe(
                  'Item index in reference to the position of the item in the `items` array.',
                ),
                'price?': type('number.integer').describe('Price in cents.'),
                'quantity?': type('number.integer').describe('Quantity.'),
                'unitMultiplier?': type('number').describe('Unit multiplier.'),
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
            'trackingNumber?': type('string').describe(
              'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            ),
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
      'roundingError?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'salesChannel?': type('string | null').describe('Sales channel.'),
      'sellerOrderId?': type('string | null').describe('Seller order ID.'),
      'sellers?': type(SellerSchema).array().describe(''),
      'sequence?': type('string | null').describe('Sequence number.'),
      'shippingData?': ShippingDataSchema,
      'status?': type('string').describe('Status in the order workflow.'),
      'statusDescription?': type('string').describe(
        '`Deprecated`. Status description which is displayed on the Admin panel.',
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
      'value?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Value in cents.'),
    })['~standard'],
  },
})

export const postApiOmsPvtOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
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

export const postApiOmsPvtOrdersOrderIdChangesHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': RegisterChangeRequestSchema['~standard'] },
  response: { '~standard': RegisterChangeSchema['~standard'] },
})

export const getApiOmsPvtOrdersOrderIdConversationMessageHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const postApiOmsPvtOrdersOrderIdInteractionsHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': AddLogRequestSchema['~standard'] },
})

export const postApiOmsPvtOrdersOrderIdInvoiceHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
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

export const patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string', invoiceNumber: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdatepartialinvoiceSendTrackingNumberRequestSchema['~standard'] },
  response: { '~standard': UpdatepartialinvoiceSendTrackingNumberSchema['~standard'] },
})

export const putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string', invoiceNumber: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdateTrackingStatusRequestSchema['~standard'] },
})

export const getApiOmsPvtOrdersOrderIdPaymentTransactionHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': GetPaymenttransactionSchema['~standard'] },
})

export const postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string', paymentId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const postApiOmsPvtOrdersOrderIdStartHandlingHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiOmsUserOrdersHandler = defineHandler({
  query: {
    '~standard': type({ clientEmail: 'string', page: 'string', per_page: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': UserorderslistSchema['~standard'] },
})

export const getApiOmsUserOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  query: { '~standard': type({ clientEmail: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': UserorderdetailsSchema['~standard'] },
})

export const postApiOrdersExpressionsJsonataHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': TestJSONataExpressionSchema['~standard'] },
})

export const getApiOrdersFeedHandler = defineHandler({
  query: { '~standard': type({ maxlot: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type(GetfeedorderstatusSchema).array()['~standard'] },
})

export const postApiOrdersFeedHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CommititemfeedorderstatusRequestSchema['~standard'] },
})

export const getApiOrdersFeedConfigHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'approximateAgeOfOldestMessageInSeconds?': type('number').describe(
        'Aproximate age of the oldest message in the feed, measured in seconds.',
      ),
      'filter?': type({
        'disableSingleFire?': type('boolean').describe(
          'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
        ),
        'expression?': type('string').describe(
          'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
        ),
        'status?': type(type('string').describe('Order status to be filtered in the feed.'))
          .array()
          .describe(
            'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
          ),
        'type?': type('string').describe(
          'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
        ),
      }).describe('Information on how orders are filtered to show on the feed.'),
      'quantity?': type('number.integer').describe(
        'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
      ),
      'queue?': type({
        'MessageRetentionPeriodInSeconds?': type('number.integer').describe(
          'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
        ),
        'visibilityTimeoutInSeconds?': type('number.integer').describe(
          'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
        ),
      }).describe('Information that define the functioning of the queue.'),
    })['~standard'],
  },
})

export const postApiOrdersFeedConfigHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': FeedConfigurationRequestSchema['~standard'] },
})

export const deleteApiOrdersFeedConfigHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiOrdersHookConfigHandler = defineHandler({
  query: {
    '~standard': type({ 'clientEmail?': 'string', 'page?': 'string', 'per_page?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiOrdersHookConfigHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': HookConfigurationRequestSchema['~standard'] },
  response: { '~standard': HookConfigurationSchema['~standard'] },
})

export const deleteApiOrdersHookConfigHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})
