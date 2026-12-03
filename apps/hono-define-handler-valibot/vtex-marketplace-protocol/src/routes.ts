import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApproveorderSchema = v.pipe(
  v.object({
    accountName: v.pipe(
      v.nullable(v.string()),
      v.description('String that indicates which account made the request.'),
      v.metadata({ examples: ['accountName'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the Response Codes section of this API Reference.',
      ),
      v.metadata({ examples: ['SOI001'] }),
    ),
    errors: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                ),
                v.metadata({ examples: ['FMT005'] }),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'String containing the error message/description returned by the source.',
                ),
                v.metadata({ examples: ['Message describing the error.'] }),
              ),
              source: v.pipe(
                v.string(),
                v.description(
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                ),
                v.metadata({ examples: ['Fulfillment'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  code: 'FMT005',
                  description: 'Message describing the error.',
                  source: 'Fulfillment',
                },
              ],
            }),
          ),
        ),
      ),
      v.description('List with errors related to the response, if there is any.'),
    ),
    fields: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fields: v.pipe(
              v.object({
                franchiseOrderId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    ),
                    v.metadata({ examples: ['432874921387409182347'] }),
                  ),
                ),
                mainOrderId: v.pipe(
                  v.string(),
                  v.description(
                    'String with the order’s ID inside the main seller account in VTEX.',
                  ),
                  v.metadata({ examples: ['MKP-123456789'] }),
                ),
              }),
              v.metadata({
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              }),
            ),
          }),
        ),
      ),
      v.description(
        "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
      ),
      v.metadata({ examples: [{ franchiseOrderId: '38475934875' }] }),
    ),
    flow: v.pipe(
      v.string(),
      v.description(
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders. \n\n`ApproveOrder`: when approving existing orders. \n\n`Unknown`: when we’re not able to identify the flow.',
      ),
      v.metadata({ examples: ['ApproveOrder'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('String with a message explaining the code returned in the response.'),
      v.metadata({ examples: ['The order was integrated into VTEX successfully'] }),
    ),
    operationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Boolean that indicates if the response is successful or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        accountName: null,
        code: 'SOI003',
        errors: null,
        fields: null,
        flow: 'ApproveOrder',
        marketplaceOrderId: '7e62fcd3-827b-400d-be8a-f050a79c4976',
        message: 'Order successfully enqueued',
        operationId: null,
        success: true,
      },
    ],
  }),
)

export type Approveorder = v.InferOutput<typeof ApproveorderSchema>

export const ClientProfileDataSchema = v.pipe(
  v.object({
    corporateDocument: v.pipe(
      v.nullable(v.string()),
      v.description('String with the company’s document number, in case of corporate orders.'),
      v.metadata({ examples: ['99999999999'] }),
    ),
    corporateName: v.pipe(
      v.nullable(v.string()),
      v.description('String with the company’s name, in case of corporate orders.'),
      v.metadata({ examples: ['The Witcher Inc.'] }),
    ),
    corporatePhone: v.pipe(
      v.nullable(v.string()),
      v.description('String with the company’s phone number, in case of corporate orders.'),
      v.metadata({ examples: ['99999999999'] }),
    ),
    document: v.pipe(
      v.string(),
      v.description('String with the customer’s document number.'),
      v.metadata({ examples: ['99999999999'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description("String with the customer's email."),
      v.metadata({ examples: ['cirilla@cintra.com'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description("String with the customer's first name."),
      v.metadata({ examples: ['Cirilla'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('String with the customer’s surname.'),
      v.metadata({ examples: ['Cintra'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('String with the customer’s phone number.'),
      v.metadata({ examples: ['99999999999'] }),
    ),
    stateInscription: v.pipe(
      v.nullable(v.string()),
      v.description('String with the company’s state registration, in case of corporate orders.'),
      v.metadata({ examples: ['99999999999'] }),
    ),
    tradeName: v.pipe(
      v.nullable(v.string()),
      v.description('String with the company’s fantasy name, in case of corporate orders.'),
      v.metadata({ examples: ['The Witcher'] }),
    ),
  }),
  v.description(
    "Structure with the customer's information. An order will be identified as corporate if any of the corporate fields are filled out (`corporateDocument`, `corporatePhone`, `corporateName` or `tradeName`).",
  ),
)

export type ClientProfileData = v.InferOutput<typeof ClientProfileDataSchema>

export const FieldsSchema = v.pipe(
  v.object({
    marketplacePaymentMethod: v.pipe(
      v.string(),
      v.description("String with field's key and value."),
      v.metadata({ examples: ['credit card'] }),
    ),
  }),
  v.description(
    'String dictionary with the names of the fields and their respective values that must be inserted into the order.',
  ),
  v.metadata({ examples: [{ marketplacePaymentMethod: 'credit card' }] }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const CustomAppSchema = v.pipe(
  v.object({
    fields: FieldsSchema,
    id: v.pipe(v.string(), v.description("App's ID."), v.metadata({ examples: ['ID'] })),
    major: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Integer with the major version of the app. Optional, defaulting to one.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        fields: { marketplacePaymentMethod: 'credit card' },
        id: 'marketplace-integration',
        major: 1,
      },
    ],
  }),
)

export type CustomApp = v.InferOutput<typeof CustomAppSchema>

export const CustomDataSchema = v.pipe(
  v.object({ customApps: v.pipe(v.array(CustomAppSchema), v.description('')) }),
  v.description(
    "Structure with the order's customizable fields. To insert custom fields in the order, you must first go through the process of [Creating an app](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), and then adding the app, as well as the desired fields, within the seller's `orderForm`. More information on [Creating customizable fields in the cart with Checkout API](https://developers.vtex.com/vtex-rest-api/docs/customizable-fields-with-checkout-api).",
  ),
  v.metadata({
    examples: [
      {
        customApps: [
          {
            fields: { marketplacePaymentMethod: 'credit card' },
            id: 'marketplace-integration',
            major: 1,
          },
        ],
      },
    ],
  }),
)

export type CustomData = v.InferOutput<typeof CustomDataSchema>

export const DeliveryIdsSchema = v.pipe(
  v.object({
    warehouseId: v.pipe(
      v.string(),
      v.description(
        'String with the ID of the warehouse used for marketplace fulfillment. Required when `isFob` = `true` and `isMarketplaceFulfillment` = `true`.',
      ),
      v.metadata({ examples: ['AR1'] }),
    ),
  }),
  v.description(
    'List of delivery IDs, used for orders where the marketplace is responsible for the fulfillment of the order, including keeping inventory at a warehouse as well as the delivery.',
  ),
  v.metadata({ examples: [{ warehouseId: 'AR1' }] }),
)

export type DeliveryIds = v.InferOutput<typeof DeliveryIdsSchema>

export const DeliverybyfranchisesellerSchema = v.pipe(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('String that indicates which account made the request.'),
      v.metadata({ examples: ['accountName'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      ),
      v.metadata({ examples: ['SOI001'] }),
    ),
    errors: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                ),
                v.metadata({ examples: ['FMT005'] }),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'String containing the error message/description returned by the source.',
                ),
                v.metadata({ examples: ['Message describing the error.'] }),
              ),
              source: v.pipe(
                v.string(),
                v.description(
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                ),
                v.metadata({ examples: ['Fulfillment'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  code: 'FMT005',
                  description: 'Message describing the error.',
                  source: 'Fulfillment',
                },
              ],
            }),
          ),
        ),
      ),
      v.description("List with errors related to the response, if there's any."),
    ),
    fields: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fields: v.pipe(
              v.object({
                franchiseOrderId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    ),
                    v.metadata({ examples: ['432874921387409182347'] }),
                  ),
                ),
                mainOrderId: v.pipe(
                  v.string(),
                  v.description(
                    'String with the order’s ID inside the main seller account in VTEX.',
                  ),
                  v.metadata({ examples: ['MKP-123456789'] }),
                ),
              }),
              v.metadata({
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              }),
            ),
          }),
        ),
      ),
      v.description(
        "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
      ),
      v.metadata({ examples: [{ franchiseOrderId: '38475934875' }] }),
    ),
    flow: v.pipe(
      v.string(),
      v.description(
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      ),
      v.metadata({ examples: ['ApproveOrder'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    message: v.pipe(
      v.nullable(v.string()),
      v.description('String with a message explaining the code returned in the response. '),
      v.metadata({ examples: ['The order was integrated into VTEX successfully'] }),
    ),
    operationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Boolean that indicates if the response is successful or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        accountName: 'grocery1',
        code: 'SOI003',
        errors: null,
        fields: null,
        flow: 'PlaceOrder',
        marketplaceOrderId: null,
        message: 'Order successfully enqueued',
        operationId: null,
        success: true,
      },
    ],
  }),
)

export type Deliverybyfranchiseseller = v.InferOutput<typeof DeliverybyfranchisesellerSchema>

export const DeliverybysellerSchema = v.pipe(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('String that indicates which account made the request.'),
      v.metadata({ examples: ['accountName'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      ),
      v.metadata({ examples: ['SOI001'] }),
    ),
    errors: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                ),
                v.metadata({ examples: ['FMT005'] }),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'String containing the error message/description returned by the source.',
                ),
                v.metadata({ examples: ['Message describing the error.'] }),
              ),
              source: v.pipe(
                v.string(),
                v.description(
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                ),
                v.metadata({ examples: ['Fulfillment'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  code: 'FMT005',
                  description: 'Message describing the error.',
                  source: 'Fulfillment',
                },
              ],
            }),
          ),
        ),
      ),
      v.description("List with errors related to the response, if there's any."),
    ),
    fields: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fields: v.pipe(
              v.object({
                franchiseOrderId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    ),
                    v.metadata({ examples: ['432874921387409182347'] }),
                  ),
                ),
                mainOrderId: v.pipe(
                  v.string(),
                  v.description(
                    'String with the order’s ID inside the main seller account in VTEX.',
                  ),
                  v.metadata({ examples: ['MKP-123456789'] }),
                ),
              }),
              v.metadata({
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              }),
            ),
          }),
        ),
      ),
      v.description(
        "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
      ),
      v.metadata({ examples: [{ franchiseOrderId: '38475934875' }] }),
    ),
    flow: v.pipe(
      v.string(),
      v.description(
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      ),
      v.metadata({ examples: ['ApproveOrder'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('String with a message explaining the code returned in the response. '),
      v.metadata({ examples: ['The order was integrated into VTEX successfully'] }),
    ),
    operationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Boolean that indicates if the response is successful or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        accountName: 'grocery1',
        code: 'SOI003',
        errors: null,
        fields: null,
        flow: 'PlaceOrder',
        marketplaceOrderId: null,
        message: 'Order successfully enqueued',
        operationId: null,
        success: true,
      },
    ],
  }),
)

export type Deliverybyseller = v.InferOutput<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = v.pipe(
  v.object({
    paymentMethods: v.pipe(
      v.array(v.string()),
      v.description(
        'List of strings with the payment methods used in the order. Required only if invoiceData is defined. The format and some possible values of payment methods accepted in this list can be found in the call [Fetching marketplace information with the Orders API](https://developers.vtex.com/vtex-rest-api/docs/get-marketplace-data-orders-api).',
      ),
      v.metadata({ examples: [['creditCardPaymentGroup']] }),
    ),
  }),
  v.description(
    'Structure with the order’s payment data. Required only if `invoiceData` is defined.',
  ),
  v.metadata({ examples: [{ paymentMethods: ['creditCardPaymentGroup'] }] }),
)

export type UserPaymentInfo = v.InferOutput<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = v.pipe(
  v.object({ userPaymentInfo: UserPaymentInfoSchema }),
  v.description("Object with the order's billing data."),
  v.metadata({ examples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }] }),
)

export type InvoiceData = v.InferOutput<typeof InvoiceDataSchema>

export const ItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('String with the SKU ID in VTEX’s catalog.'),
      v.metadata({ examples: ['1'] }),
    ),
    price: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer with the SKU’s unit price. If the value is `USD110.50`, convert it to the format → `11050`.',
      ),
      v.metadata({ examples: [11050] }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer with the quantity of the SKU present in the order. The value should be greater than zero.',
      ),
      v.metadata({ examples: [10] }),
    ),
  }),
  v.metadata({ examples: [{ id: '1', price: 975, quantity: 1 }] }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const LogisticsInfoSchema = v.pipe(
  v.object({
    deliveryIds: DeliveryIdsSchema,
    lockTTL: v.pipe(
      v.string(),
      v.description(
        "String with the inventory reservation period in VTEX's logistics system. To fill in this field insert the number of days, followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\nExample formats: `12d`, `5d`.",
      ),
      v.metadata({ examples: ['5d'] }),
    ),
    price: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer indicating the shipping price for this SKU. If the value is `USD20.50`, convert it to the format → `2050`.',
      ),
      v.metadata({ examples: [2050] }),
    ),
    selectedDeliveryChannel: v.pipe(
      v.string(),
      v.description(
        'String with the selected delivery channel. This field supports the following values:  \n\n- `delivery`,  \n\n- `pickup-in-point`.',
      ),
      v.metadata({ examples: ['delivery'] }),
    ),
    selectedSla: v.pipe(
      v.string(),
      v.description('String with the selected delivery SLA.'),
      v.metadata({ examples: ['T-G1-2-Express'] }),
    ),
    shippingEstimate: v.pipe(
      v.string(),
      v.description(
        "String with the order's estimated delivery time. To fill in this field, insert a number,  followed by the letter for the chosen unit. \n\n- Days: `d` \n\n- Business days: `bd`. \n\n- Hours: `h` \n\n- Minutes: `m`. \n\nExample formats: `12d`, `5bd`, `3h`, `50m`.",
      ),
      v.metadata({ examples: ['7d'] }),
    ),
  }),
  v.description(
    'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
  ),
  v.metadata({
    examples: [
      {
        deliveryIds: { warehouseId: 'AR1' },
        lockTTL: '1d',
        price: 2050,
        selectedDeliveryChannel: 'delivery',
        selectedSla: 'Express',
        shippingEstimate: '2d',
      },
    ],
  }),
)

export type LogisticsInfo = v.InferOutput<typeof LogisticsInfoSchema>

export const GeoCoordinatesSchema = v.pipe(
  v.object({
    latitude: v.pipe(
      v.string(),
      v.description(
        'Double value with the latitude coordinates of the address. Required only if the geoCoordinates field is defined. \n\nExample format: `-25.4158764`.',
      ),
      v.metadata({ examples: ['-25.4158764'] }),
    ),
    longitude: v.pipe(
      v.string(),
      v.description(
        'Double value with the longitude coordinates of the address. Required only if the geoCoordinates field is defined. Example format: `-49.342759`.',
      ),
      v.metadata({ examples: ['-49.342759'] }),
    ),
  }),
  v.description(
    'Structure with the address geocoordinates. Optional for `delivery` orders, required for `pickup-in-point` orders.',
  ),
)

export type GeoCoordinates = v.InferOutput<typeof GeoCoordinatesSchema>

export const SelectedAddressSchema = v.pipe(
  v.object({
    addressId: v.pipe(
      v.string(),
      v.description(
        'String with the address identifier. Optional for `delivery` type orders, and required for `pickup-in-point` orders.',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    addressType: v.pipe(
      v.string(),
      v.description(
        'String with the address type. The field supports the values: `residential`, `commercial`, `pickup`.',
      ),
      v.metadata({ examples: ['commercial'] }),
    ),
    city: v.optional(
      v.pipe(
        v.string(),
        v.description('String with the city’s name.'),
        v.metadata({ examples: ['City'] }),
      ),
    ),
    complement: v.optional(
      v.pipe(
        v.string(),
        v.description("String with the address' complement, like building name, or extra number."),
        v.metadata({ examples: ['Complement to address'] }),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description("String with the state's name, filled in with three letter code."),
      v.metadata({ examples: ['BRA'] }),
    ),
    geoCoordinates: v.optional(GeoCoordinatesSchema),
    neighborhood: v.optional(
      v.pipe(
        v.string(),
        v.description("String with the neighborhood's name."),
        v.metadata({ examples: ["Neighborhood's name"] }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description("String with the street's number."),
        v.metadata({ examples: ['1986'] }),
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description("String with the address' postal code."),
      v.metadata({ examples: ['81020-235'] }),
    ),
    receiverName: v.pipe(
      v.string(),
      v.description('String with the name of the person responsible for receiving the order.'),
      v.metadata({ examples: ['Yennefer of Vengerberg'] }),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description("String with the state's name, filled in with two letter code."),
        v.metadata({ examples: ['RJ'] }),
      ),
    ),
    street: v.optional(
      v.pipe(
        v.string(),
        v.description("String with the street's name."),
        v.metadata({ examples: ['The Witcher Avenue'] }),
      ),
    ),
  }),
  v.description(
    'List with the delivery addresses selected for the order. We currently only support a single delivery address.',
  ),
)

export type SelectedAddress = v.InferOutput<typeof SelectedAddressSchema>

export const ShippingDataSchema = v.object({
  isFob: v.pipe(
    v.boolean(),
    v.description(
      "Boolean that indicates whether the order's delivery is the marketplace responsibility. Optional, defaulting to false.",
    ),
    v.metadata({ examples: [false] }),
  ),
  isMarketplaceFulfillment: v.pipe(
    v.boolean(),
    v.description(
      "Boolean that indicates whether the order's inventory in warehouse is the marketplace's responsibility. Optional, defaulting to false.",
    ),
    v.metadata({ examples: [false] }),
  ),
  logisticsInfo: v.pipe(
    v.array(LogisticsInfoSchema),
    v.description(
      'List that references the SLAs responsible for delivering each item in the order.  \n\nThis list must contain the same number of items as the `items` list, previously defined. For example: if the order contains 3 SKUs, you must describe 3 SLAs in this list, one for each SKU (even in cases where the same SLA will deliver all of them).  \n\nThe order of the SLAs in this list must also follow the same order as in the `items` list. For example: if the SLA named **Correios Express** will be responsible for delivering the SKU with ID equal to **1015**, which is found at index 0 of the `items` list, it must be in index 0 of the `logisticsInfo` list as well.',
    ),
  ),
  selectedAddresses: v.pipe(v.array(SelectedAddressSchema), v.description('')),
})

export type ShippingData = v.InferOutput<typeof ShippingDataSchema>

export const EnqueueNewOrderRequestSchema = v.pipe(
  v.object({
    allowFranchises: v.pipe(
      v.boolean(),
      v.description(
        'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    clientProfileData: ClientProfileDataSchema,
    connectorEndpoint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        ),
        v.metadata({ examples: ['https://{{externalconnector.com}}/api/vtex'] }),
      ),
    ),
    connectorName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        ),
        v.metadata({ examples: ['connectorName'] }),
      ),
    ),
    customData: v.optional(CustomDataSchema),
    invoiceData: InvoiceDataSchema,
    items: v.array(ItemSchema),
    marketplaceOrderId: v.pipe(
      v.string(),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    marketplaceOrderStatus: v.pipe(
      v.string(),
      v.description(
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
      ),
      v.metadata({ examples: ['new'] }),
    ),
    marketplacePaymentValue: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
      ),
      v.metadata({ examples: [11050] }),
    ),
    pickupAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
        ),
        v.metadata({ examples: ['accountName'] }),
      ),
    ),
    shippingData: ShippingDataSchema,
  }),
  v.metadata({
    examples: [
      {
        allowFranchises: false,
        clientProfileData: {
          corporateDocument: null,
          corporateName: null,
          corporatePhone: null,
          document: '99999999999',
          email: 'email@email.com.br',
          firstName: 'John',
          lastName: 'Doe',
          phone: '99999999999',
          stateInscription: null,
          tradeName: null,
        },
        connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
        connectorName: 'SkyHub',
        customData: {
          customApps: [
            {
              fields: { marketplacePaymentMethod: 'credit card' },
              id: 'marketplace-integration',
              major: 1,
            },
          ],
        },
        invoiceData: { userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } },
        items: [{ id: '1', price: 975, quantity: 1 }],
        marketplaceOrderId: '{{$guid}}',
        marketplaceOrderStatus: 'NEW',
        marketplacePaymentValue: 3025,
        pickupAccountName: '',
        shippingData: {
          isFob: true,
          isMarketplaceFulfillment: true,
          logisticsInfo: [
            {
              deliveryIds: { warehouseId: 'AR1' },
              lockTTL: '1d',
              price: 2050,
              selectedDeliveryChannel: 'delivery',
              selectedSla: 'Express',
              shippingEstimate: '2d',
            },
          ],
          selectedAddresses: [
            {
              addressId: '1',
              addressType: 'Residential',
              city: 'Curitiba',
              complement: '101',
              country: 'BRA',
              geoCoordinates: { latitude: '-29.5', longitude: '-45.8' },
              neighborhood: 'Portão',
              number: '4125',
              postalCode: '81020-235',
              receiverName: 'John Doe',
              state: 'PR',
              street: 'Rua Eduardo Carlos Pereira',
            },
          ],
        },
      },
    ],
  }),
)

export type EnqueueNewOrderRequest = v.InferOutput<typeof EnqueueNewOrderRequestSchema>

export const PickupInPointSchema = v.pipe(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('String that indicates which account made the request.'),
      v.metadata({ examples: ['accountName'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      ),
      v.metadata({ examples: ['SOI001'] }),
    ),
    errors: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                ),
                v.metadata({ examples: ['FMT005'] }),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'String containing the error message/description returned by the source.',
                ),
                v.metadata({ examples: ['Message describing the error.'] }),
              ),
              source: v.pipe(
                v.string(),
                v.description(
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                ),
                v.metadata({ examples: ['Fulfillment'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  code: 'FMT005',
                  description: 'Message describing the error.',
                  source: 'Fulfillment',
                },
              ],
            }),
          ),
        ),
      ),
      v.description("List with errors related to the response, if there's any."),
    ),
    fields: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fields: v.pipe(
              v.object({
                franchiseOrderId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    ),
                    v.metadata({ examples: ['432874921387409182347'] }),
                  ),
                ),
                mainOrderId: v.pipe(
                  v.string(),
                  v.description(
                    "String with the order's ID inside the main seller account in VTEX.",
                  ),
                  v.metadata({ examples: ['MKP-123456789'] }),
                ),
              }),
              v.metadata({
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              }),
            ),
          }),
        ),
      ),
      v.description(
        "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
      ),
      v.metadata({ examples: [{ franchiseOrderId: '38475934875' }] }),
    ),
    flow: v.pipe(
      v.string(),
      v.description(
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      ),
      v.metadata({ examples: ['ApproveOrder'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('String with a message explaining the code returned in the response. '),
      v.metadata({ examples: ['The order was integrated into VTEX successfully'] }),
    ),
    operationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Boolean that indicates if the response is successful or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        accountName: 'grocery1',
        code: 'SOI003',
        errors: null,
        fields: null,
        flow: 'PlaceOrder',
        marketplaceOrderId: null,
        message: 'Order successfully enqueued',
        operationId: null,
        success: true,
      },
    ],
  }),
)

export type PickupInPoint = v.InferOutput<typeof PickupInPointSchema>

export const PickupInPointfranchiseSchema = v.pipe(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('String that indicates which account made the request.'),
      v.metadata({ examples: ['accountName'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'String with a internal Channel Order API code that classifies the response. The possible values returned in this field are described in the [Response Codes]() section.',
      ),
      v.metadata({ examples: ['SOI001'] }),
    ),
    errors: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'String containing the code returned by the source. Example value: If the source is `Fulfillment`, the code can be FMT005 to indicate that the item(s) in the order are not available.',
                ),
                v.metadata({ examples: ['FMT005'] }),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'String containing the error message/description returned by the source.',
                ),
                v.metadata({ examples: ['Message describing the error.'] }),
              ),
              source: v.pipe(
                v.string(),
                v.description(
                  'Includes the following fields pointing out the context of the error: \n\n`Fulfillment` \n\n`Checkout` \n\n`Order Integration`',
                ),
                v.metadata({ examples: ['Fulfillment'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  code: 'FMT005',
                  description: 'Message describing the error.',
                  source: 'Fulfillment',
                },
              ],
            }),
          ),
        ),
      ),
      v.description("List with errors related to the response, if there's any."),
    ),
    fields: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fields: v.pipe(
              v.object({
                franchiseOrderId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \r\n- SLA chosen for the order is from a franchise account",
                    ),
                    v.metadata({ examples: ['432874921387409182347'] }),
                  ),
                ),
                mainOrderId: v.pipe(
                  v.string(),
                  v.description(
                    'String with the order’s ID inside the main seller account in VTEX.',
                  ),
                  v.metadata({ examples: ['MKP-123456789'] }),
                ),
              }),
              v.metadata({
                examples: [
                  { franchiseOrderId: '432874921387409182347', mainOrderId: 'MKP-123456789' },
                ],
              }),
            ),
          }),
        ),
      ),
      v.description(
        "Structure with important fields for the connector. This structure is only returned if the response is successful. Includes the following fields: \n\n`mainOrderId`: String with the order's ID inside the main seller account in VTEX. \n\n`franchiseOrderId`: - String with the order's ID inside the franchise seller account in VTEX. Only returned if the order was integrated using the [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) feature, that is: \n\n- `allowFranchises` field set to `true` when integrating the order \n\n- `SLA` chosen for the order is from a franchise account.",
      ),
      v.metadata({ examples: [{ franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' }] }),
    ),
    flow: v.pipe(
      v.string(),
      v.description(
        'String containing the name of the flow responsible for the response. This field can contain the following values: \n\n`PlaceOrder`: when integrating new orders \n\n`ApproveOrder`: when approving existing orders \n\n`Unknown`: when we’re not able to identify the flow',
      ),
      v.metadata({ examples: ['ApproveOrder'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.nullable(v.string()),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('String with a message explaining the code returned in the response. '),
      v.metadata({ examples: ['The order was integrated into VTEX successfully'] }),
    ),
    operationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'String GUID that identifies the operation in our service. This field can be used to help us analyze unexpected errors or behaviors.',
      ),
      v.metadata({ examples: ['1234567'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Boolean that indicates if the response is successful or not.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        accountName: 'grocery1',
        code: 'SOI003',
        errors: null,
        fields: null,
        flow: 'PlaceOrder',
        marketplaceOrderId: null,
        message: 'Order successfully enqueued',
        operationId: null,
        success: true,
      },
    ],
  }),
)

export type PickupInPointfranchise = v.InferOutput<typeof PickupInPointfranchiseSchema>

export const UpdateOrderStatusRequestSchema = v.pipe(
  v.object({
    connectorEndpoint: v.pipe(
      v.string(),
      v.description(
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      ),
      v.metadata({ examples: ['https://{{externalconnector.com}}/api/vtex'] }),
    ),
    connectorName: v.pipe(
      v.string(),
      v.description(
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      ),
      v.metadata({ examples: ['connectorName'] }),
    ),
    marketplaceOrderId: v.pipe(
      v.string(),
      v.description("String that indicates the order's ID in the marketplace."),
      v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
    ),
    marketplaceOrderStatus: v.pipe(
      v.string(),
      v.description(
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
      ),
      v.metadata({ examples: ['new'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        connectorEndpoint: 'https://connector-endpoint.com/api/vtex',
        connectorName: 'Skyhub',
        marketplaceOrderId: '{{$guid}}',
        marketplaceOrderStatus: 'APPROVED',
      },
    ],
  }),
)

export type UpdateOrderStatusRequest = v.InferOutput<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = v.object({
  CategoryTreeProcessingNotificationEndpoint: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
      ),
      v.metadata({ examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'] }),
    ),
  ),
  categoryTreeEndPoint: v.pipe(
    v.string(),
    v.description(
      'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
    ),
    v.metadata({
      examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories'],
    }),
  ),
  displayName: v.pipe(
    v.string(),
    v.description('Marketplace Name, that will be displayed in VTEX Mapper.'),
    v.metadata({ examples: ['Marketplace A'] }),
  ),
  mappingEndPoint: v.pipe(
    v.string(),
    v.description('Secure endpoint that will receive the category mapping sent by VTEX Mapper.'),
    v.metadata({
      examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
    }),
  ),
  properties: v.pipe(
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['allowsRemap'].every((key) => key in input)),
    ),
    v.description('Refers to the `allowsRemap` property.'),
  ),
})

export type VtexMapperRegistration = v.InferOutput<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Service identifier.'),
      v.metadata({ examples: [7436] }),
    ),
    name: v.pipe(v.string(), v.description('Service name.'), v.metadata({ examples: ['name'] })),
    price: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Service price. The last two digits are the cents.'),
      v.metadata({ examples: [10] }),
    ),
    type: v.pipe(v.string(), v.description('Service type.'), v.metadata({ examples: ['type'] })),
  }),
)

export type BundleItemsItem = v.InferOutput<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = v.object({
  id: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['6'] })),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Quantity of items of the SKU in the cart.'),
    v.metadata({ examples: [1] }),
  ),
  seller: v.pipe(
    v.string(),
    v.description('ID of the seller registered in VTEX.'),
    v.metadata({ examples: ['01'] }),
  ),
})

export type FulfillmentItem = v.InferOutput<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('Content referring to the customization requested by the customer.'),
      v.metadata({ examples: ['content-example'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Attachment name.'),
      v.metadata({ examples: ['name-example'] }),
    ),
  }),
)

export type ItemAttachment = v.InferOutput<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = v.object({
  clientProfileData: v.optional(
    v.pipe(
      v.object({
        corporateDocument: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Corporate document, if the customer is a legal entity.'),
            v.metadata({ examples: ['12345678000100'] }),
          ),
        ),
        corporateName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Company name, if the customer is a legal entity.'),
            v.metadata({ examples: ['company-name'] }),
          ),
        ),
        corporatePhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Corporate phone number, if the customer is a legal entity.'),
            v.metadata({ examples: ['+551100988887777'] }),
          ),
        ),
        document: v.pipe(
          v.string(),
          v.description('Document number informed by the customer.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        documentType: v.pipe(
          v.string(),
          v.description('Type of the document informed by the customer.'),
          v.metadata({ examples: ['cpf'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description("Customer's email address."),
          v.metadata({ examples: ['customer@examplemail.com'] }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description("Customer's first name."),
          v.metadata({ examples: ['first-name'] }),
        ),
        isCorporate: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description('`true` if the customer is a legal entity.'),
        ),
        lastName: v.pipe(
          v.string(),
          v.description("Customer's last name."),
          v.metadata({ examples: ['last-name'] }),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description("Customer's phone number."),
            v.metadata({ examples: ['+55110988887777'] }),
          ),
        ),
        stateInscription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('State inscription, if the customer is a legal entity.'),
            v.metadata({ examples: ['12345678'] }),
          ),
        ),
        tradeName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Trade name, if the customer is a legal entity.'),
            v.metadata({ examples: ['trade-name'] }),
          ),
        ),
      }),
      v.description("Customer's profile information."),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            attachments: v.pipe(
              v.array(v.any()),
              v.description('Array containing information on attachments.'),
            ),
            bundleItems: v.pipe(
              v.array(BundleItemsItemSchema),
              v.description(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
            ),
            commission: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Comission.'),
              v.metadata({ examples: [0] }),
            ),
            freightCommission: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Freight comission.'),
              v.metadata({ examples: [0] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('SKU ID.'),
              v.metadata({ examples: ['123456789abc'] }),
            ),
            isGift: v.pipe(v.boolean(), v.description('`true` if the item is a gift.')),
            itemsAttachment: v.pipe(
              v.array(ItemAttachmentSchema),
              v.description('Attachments sold with the SKU.'),
            ),
            measurementUnit: v.pipe(
              v.string(),
              v.description('SKU measurement unit.'),
              v.metadata({ examples: ['g'] }),
            ),
            price: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
              ),
              v.metadata({ examples: [2499] }),
            ),
            priceTags: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    identifier: v.pipe(
                      v.string(),
                      v.description('Price tag identifier.'),
                      v.metadata({ examples: ['1234abc-5678b-1234c'] }),
                    ),
                    isPercentual: v.pipe(
                      v.boolean(),
                      v.description('`true` if price tag value is applied through a percentage.'),
                      v.metadata({ examples: [false] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Price tag name.'),
                      v.metadata({ examples: ['discount@name-1234abc-5678b-1234c'] }),
                    ),
                    rawValue: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Price tag value.'),
                      v.metadata({ examples: [-12] }),
                    ),
                    value: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Price tag raw value.'),
                      v.metadata({ examples: [-1200] }),
                    ),
                  }),
                ),
              ),
              v.description(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of the item.'),
              v.metadata({ examples: [1] }),
            ),
            seller: v.pipe(
              v.string(),
              v.description('ID of the seller registered in VTEX.'),
              v.metadata({ examples: ['seller-example'] }),
            ),
            unitMultiplier: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('SKU unit multiplier.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ),
      v.description('Array of objects containing data about each SKU in the cart.'),
    ),
  ),
  marketingData: v.optional(
    v.pipe(
      v.partial(
        v.object({
          utmCampaign: v.pipe(
            v.string(),
            v.description('UTM campaign'),
            v.metadata({ examples: ['Black friday'] }),
          ),
          utmMedium: v.pipe(
            v.string(),
            v.description('UTM medium.'),
            v.metadata({ examples: ['CPC'] }),
          ),
          utmSource: v.pipe(
            v.string(),
            v.description('UTM source.'),
            v.metadata({ examples: ['Facebook'] }),
          ),
          utmiCampaign: v.pipe(
            v.string(),
            v.description('utmi_campaign (internal utm)'),
            v.metadata({ examples: ['utmi_campaign-exmaple'] }),
          ),
          utmiPage: v.pipe(
            v.string(),
            v.description('utmi_page (internal utm)'),
            v.metadata({ examples: ['utmi_page-example'] }),
          ),
          utmiPart: v.pipe(
            v.string(),
            v.description('utmi_part (internal utm)'),
            v.metadata({ examples: ['utmi_part-exmaple'] }),
          ),
        }),
      ),
      v.description(
        'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
      ),
    ),
  ),
  marketplaceOrderId: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifies the order in the marketplace.'),
      v.metadata({ examples: ['1138342255777-01'] }),
    ),
  ),
  marketplacePaymentValue: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
      ),
      v.metadata({ examples: [2499] }),
    ),
  ),
  marketplaceServicesEndpoint: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
      ),
      v.metadata({ examples: ['https://marketplaceservicesendpoint.myvtex.com/'] }),
    ),
  ),
  openTextField: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      v.metadata({ examples: ['open-text-example'] }),
    ),
  ),
  paymentData: v.pipe(
    v.optional(v.nullable(v.object({})), null),
    v.description(
      'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
    ),
  ),
  shippingData: v.optional(
    v.pipe(
      v.partial(
        v.object({
          address: v.pipe(
            v.object({
              addressId: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Address ID.'),
                  v.metadata({ examples: ['Home'] }),
                ),
              ),
              addressType: v.pipe(
                v.string(),
                v.description(
                  'Type of address. For example, `Residential` or `Pickup`, among others.',
                ),
                v.metadata({ examples: ['residential'] }),
              ),
              city: v.pipe(
                v.string(),
                v.description('City of the shipping address.'),
                v.metadata({ examples: ['Rio de Janeiro'] }),
              ),
              complement: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Complement to the shipping address in case it applies.'),
                  v.metadata({ examples: ['3rd floor'] }),
                ),
              ),
              country: v.pipe(
                v.string(),
                v.description('Three letter ISO code of the country of the shipping address.'),
                v.metadata({ examples: ['BRA'] }),
              ),
              geoCoordinates: v.optional(
                v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000'] }))),
                  v.description(
                    'Array with two strings with geocoordinates, first latitude, then longitude.',
                  ),
                ),
              ),
              neighborhood: v.pipe(
                v.string(),
                v.description('Neighborhood of the shipping address.'),
                v.metadata({ examples: ['Botafogo'] }),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'Number of the building, house or apartment in the shipping address.',
                ),
                v.metadata({ examples: ['300'] }),
              ),
              postalCode: v.pipe(
                v.string(),
                v.description('Postal Code.'),
                v.metadata({ examples: ['12345-000'] }),
              ),
              receiverName: v.pipe(
                v.string(),
                v.description('Name of the person who is going to receive the order.'),
                v.metadata({ examples: ['receiver-name'] }),
              ),
              reference: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  ),
                  v.metadata({ examples: ['Grey building'] }),
                ),
              ),
              state: v.pipe(
                v.string(),
                v.description('State of the shipping address.'),
                v.metadata({ examples: ['Rio de Janeiro'] }),
              ),
              street: v.pipe(
                v.string(),
                v.description('Street of the shipping address.'),
                v.metadata({ examples: ['Praia de Botafogo'] }),
              ),
            }),
            v.description('Shipping address.'),
          ),
          logisticsInfo: v.pipe(
            v.array(
              v.object({
                deliveryWindow: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        endDateUtc: v.pipe(
                          v.string(),
                          v.description('Scheduled delivery window end date in UTC.'),
                          v.metadata({ examples: ['2016-04-20T12:00:00+00:00'] }),
                        ),
                        listPrice: v.pipe(
                          v.number(),
                          v.description('Scheduled delivery window list price.'),
                          v.metadata({ examples: [10] }),
                        ),
                        startDateUtc: v.pipe(
                          v.string(),
                          v.description('Scheduled delivery window start date in UTC.'),
                          v.metadata({ examples: ['2016-04-20T08:00:00+00:00'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Scheduled delivery window information, in case it applies to the item.',
                    ),
                  ),
                ),
                itemIndex: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Index of the item in the `items` array, starting from 0.'),
                  v.metadata({ examples: [0] }),
                ),
                lockTTL: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Logistics reservation waiting time.'),
                    v.metadata({ examples: ['8d'] }),
                  ),
                ),
                price: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  ),
                  v.metadata({ examples: [1099] }),
                ),
                selectedSla: v.pipe(
                  v.string(),
                  v.description('Selected shipping option'),
                  v.metadata({ examples: ['Express'] }),
                ),
                shippingEstimate: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Estimated time until delivery for the item.'),
                    v.metadata({ examples: ['7d'] }),
                  ),
                ),
              }),
            ),
            v.description('Array of objects containing logistics information of each item.'),
          ),
          updateStatus: v.pipe(
            v.string(),
            v.description(
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            ),
            v.metadata({ examples: ['updated'] }),
          ),
        }),
      ),
      v.description('Shipping information.'),
    ),
  ),
})

export type OrderPlacement = v.InferOutput<typeof OrderPlacementSchema>

export const SendCategoryMappingToVtexMapperSchema = v.pipe(
  v.looseObject({
    categories: v.pipe(
      v.optional(
        v.array(
          v.object({
            children: v.pipe(
              v.optional(
                v.array(
                  v.object({
                    children: v.pipe(
                      v.optional(v.nullable(v.array(v.any())), []),
                      v.description(
                        'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                      ),
                    ),
                    id: v.pipe(
                      v.optional(v.string(), '1a'),
                      v.description('ID of the child  category in the marketplace.'),
                    ),
                    name: v.pipe(
                      v.optional(v.string(), 'Kitchen'),
                      v.description('Name of the child  category in the marketplace.'),
                    ),
                    specifications: v.pipe(
                      v.optional(
                        v.array(
                          v.pipe(
                            v.object({
                              attributeName: v.pipe(
                                v.optional(v.string(), 'Color'),
                                v.description('Name of the attribute sent as a specification.'),
                              ),
                              attributeValues: v.pipe(
                                v.optional(
                                  v.array(
                                    v.pipe(
                                      v.optional(
                                        v.object({
                                          valueName: v.pipe(
                                            v.optional(v.string(), 'Red'),
                                            v.description('Name of the value'),
                                          ),
                                        }),
                                        { valueName: 'Red' },
                                      ),
                                      v.description(
                                        'Array of the multiple `valueNames` for the attribute specificied.',
                                      ),
                                    ),
                                  ),
                                  [{ valueName: 'Red' }],
                                ),
                                v.description('Values of the atttribute specified.'),
                              ),
                              required: v.pipe(
                                v.optional(v.boolean(), false),
                                v.description(
                                  'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                                ),
                              ),
                            }),
                            v.description('Specifications of children categories.'),
                            v.metadata({
                              examples: [
                                {
                                  attributeName: 'Color',
                                  attributeValues: [{ valueName: 'Red' }],
                                  required: true,
                                },
                              ],
                            }),
                          ),
                        ),
                        [
                          {
                            attributeName: 'Color',
                            attributeValues: [{ valueName: 'Red' }],
                            required: true,
                          },
                        ],
                      ),
                      v.description('Specifications for the Product or SKU'),
                    ),
                  }),
                ),
                [],
              ),
              v.description(
                'Array with children categories in the marketplace, and their information.',
              ),
            ),
            id: v.pipe(
              v.optional(v.string(), '1'),
              v.description('ID of the parent category in the marketplace.'),
            ),
            name: v.pipe(
              v.optional(v.string(), 'Appliances'),
              v.description('Name of the parent category in the marketplace.'),
            ),
          }),
        ),
        [],
      ),
      v.description('Array with Marketplace parent categories and their information.'),
    ),
  }),
  v.check((input) => ['id', 'name'].every((key) => key in input)),
)

export type SendCategoryMappingToVtexMapper = v.InferOutput<
  typeof SendCategoryMappingToVtexMapperSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: v.object({
    affiliateId: v.optional(v.string(), 'MNF'),
    sc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(
    v.looseObject({
      clientProfileData: v.optional(
        v.pipe(
          v.partial(
            v.object({
              corporateDocument: v.pipe(
                v.nullable(v.string()),
                v.description('Corporate document, if the customer is a legal entity.'),
              ),
              corporateName: v.pipe(
                v.nullable(v.string()),
                v.description('Company name, if the customer is a legal entity.'),
              ),
              corporatePhone: v.pipe(
                v.nullable(v.string()),
                v.description('Corporate phone number, if the customer is a legal entity.'),
              ),
              customerClass: v.pipe(v.nullable(v.string()), v.description('Customer class.')),
              document: v.pipe(
                v.string(),
                v.description('Document informed by the customer.'),
                v.metadata({ examples: ['12345678900'] }),
              ),
              documentType: v.pipe(
                v.string(),
                v.description('Type of the document informed by the customer.'),
                v.metadata({ examples: ['cpf'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description('Email address.'),
                v.metadata({ examples: ['clark.kent@example.com'] }),
              ),
              firstName: v.pipe(
                v.string(),
                v.description('First name.'),
                v.metadata({ examples: ['Clark'] }),
              ),
              isCorporate: v.pipe(
                v.boolean(),
                v.description('Indicates whether the customer is a legal entity.'),
              ),
              lastName: v.pipe(
                v.string(),
                v.description('Last name.'),
                v.metadata({ examples: ['Kent'] }),
              ),
              phone: v.pipe(
                v.string(),
                v.description('Phone number.'),
                v.metadata({ examples: ['+552199999999'] }),
              ),
              profileCompleteOnLoading: v.pipe(
                v.boolean(),
                v.description('Indicates whether profile is complete on loading.'),
              ),
              profileErrorOnLoading: v.pipe(
                v.nullable(v.boolean()),
                v.description('Indicates whether profile presents error on loading.'),
              ),
              stateInscription: v.pipe(
                v.nullable(v.string()),
                v.description('State inscription, if the customer is a legal entity.'),
              ),
              tradeName: v.pipe(
                v.nullable(v.string()),
                v.description('Trade name, if the customer is a legal entity.'),
              ),
            }),
          ),
          v.description("Customer's profile information."),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
          ),
          v.metadata({ examples: ['BRA'] }),
        ),
      ),
      geoCoordinates: v.pipe(
        v.optional(
          v.array(v.pipe(v.number(), v.metadata({ examples: [-47.924747467041016] }))),
          [-47.924747467041016, -15.832582473754883],
        ),
        v.description(
          'Array containing two floats with geocoordinates, first longitude, then latitude.',
        ),
      ),
      isCheckedIn: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether order is checked in.'),
      ),
      items: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The SKU ID.'),
                  v.metadata({ examples: ['1'] }),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                seller: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  ),
                  v.metadata({ examples: ['1'] }),
                ),
              }),
            ),
          ),
          v.description(
            'Array containing information about the SKUs inside the cart to be simulated.',
          ),
        ),
      ),
      marketingData: v.optional(
        v.pipe(
          v.object({
            coupon: v.pipe(
              v.optional(v.string(), 'free-shipping'),
              v.description(
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              ),
            ),
            utmCampaign: v.pipe(
              v.optional(v.string(), 'Black friday'),
              v.description('UTM campaign'),
            ),
            utmMedium: v.pipe(v.optional(v.string(), 'CPC'), v.description('UTM medium.')),
            utmSource: v.pipe(v.optional(v.string(), 'Facebook'), v.description('UTM source.')),
            utmiCampaign: v.pipe(
              v.optional(v.string(), 'utmi_campaign-example'),
              v.description('utmi_campaign (internal utm).'),
            ),
            utmiPage: v.pipe(
              v.optional(v.string(), 'utmi_page-example'),
              v.description('utmi_page (internal utm).'),
            ),
            utmiPart: v.pipe(
              v.optional(v.string(), 'utmi_part-example'),
              v.description('utmi_part (internal utm).'),
            ),
          }),
          v.description(
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          ),
        ),
      ),
      postalCode: v.optional(
        v.pipe(v.string(), v.description('Postal code.'), v.metadata({ examples: ['12345-000'] })),
      ),
      selectedSla: v.optional(
        v.pipe(
          v.string(),
          v.description('SLA selected by the customer.'),
          v.metadata({ examples: ['Normal'] }),
        ),
      ),
      storeId: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the store.'))),
    }),
    v.check((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
  ),
  response: v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('Three letter ISO code of the country of the shipping address.'),
      ),
      items: v.pipe(
        v.array(
          v.partial(
            v.object({
              availability: v.pipe(v.string(), v.description('Availability.')),
              id: v.pipe(v.string(), v.description('ID of the item.')),
              listPrice: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('List price in cents.'),
              ),
              measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
              offerings: v.pipe(
                v.array(v.any()),
                v.description('Array containing offering information.'),
              ),
              parentAssemblyBinding: v.pipe(
                v.nullable(v.string()),
                v.description('Parent assembly binding.'),
              ),
              parentItemIndex: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Parent item index.'),
              ),
              price: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price in cents.')),
              priceDefinition: v.pipe(
                v.partial(
                  v.object({
                    calculatedSellingPrice: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description("Item's calculated unitary selling price in cents."),
                    ),
                    sellingPrices: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Rounding quantity, meaning how many items are rounded to this value.',
                              ),
                            ),
                            value: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Value in cents for that specific rounding.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                      ),
                    ),
                    total: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total value for all units of the item in cents.'),
                    ),
                  }),
                ),
                v.description('Price information for all units of a specific item.'),
              ),
              priceTags: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      identifier: v.pipe(v.string(), v.description('Price tag identifier.')),
                      isPercentual: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether price tag value is applied through a percentage.',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('Price tag name.')),
                      owner: v.pipe(
                        v.string(),
                        v.description('Identification of the responsible for the price tag.'),
                      ),
                      rawValue: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Price tag raw value.'),
                      ),
                      value: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Price tag value.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                ),
              ),
              priceValidUntil: v.pipe(v.string(), v.description('Price expiration date and time.')),
              quantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The quantity of the item the cart.'),
              ),
              requestIndex: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Request index information.'),
              ),
              rewardValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Reward value in cents.'),
              ),
              seller: v.pipe(v.string(), v.description('The seller responsible for the SKU.')),
              sellerChain: v.pipe(
                v.array(v.pipe(v.string(), v.description('Seller.'))),
                v.description(
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                ),
              ),
              sellingPrice: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                ),
              ),
              tax: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax value in cents.')),
              unitMultiplier: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unit multiplier.'),
              ),
            }),
          ),
        ),
        v.description('Information on each item in the cart.'),
      ),
      logisticsInfo: v.pipe(
        v.array(
          v.partial(
            v.object({
              addressId: v.pipe(v.nullable(v.string()), v.description('Address ID.')),
              deliveryChannels: v.pipe(
                v.array(
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('Delivery channel ID.')) }),
                  ),
                ),
                v.description('List of available delivery channels.'),
              ),
              itemIndex: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Index of item in items array.'),
              ),
              itemMetadata: v.pipe(
                v.partial(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            assemblyOptions: v.pipe(
                              v.partial(
                                v.object({
                                  composition: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Composition information.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Item ID.')),
                                  inputValues: v.pipe(
                                    v.object({}),
                                    v.description('Input values information.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Item name.')),
                                  required: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether the item is required.'),
                                  ),
                                }),
                              ),
                              v.description('Assembly options information.'),
                            ),
                            id: v.pipe(v.string(), v.description('Item ID.')),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                          }),
                        ),
                      ),
                      v.description(
                        'List of objects containing metadata on each item in the order.',
                      ),
                    ),
                  }),
                ),
                v.description('Item metadata.'),
              ),
              messages: v.pipe(
                v.array(v.any()),
                v.description(
                  'Array containing an object for each message generated by our servers while processing the request.',
                ),
              ),
              pickupPoints: v.pipe(
                v.array(v.any()),
                v.description('Array containing pickup points information.'),
              ),
              purchaseConditions: v.pipe(
                v.partial(
                  v.object({
                    itemPurchaseConditions: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Item ID.')),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                            sellerChain: v.pipe(
                              v.array(v.any()),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            slas: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    availableDeliveryWindows: v.pipe(
                                      v.partial(
                                        v.object({
                                          endDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window ending day and time in UTC.',
                                            ),
                                          ),
                                          lisPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window list price.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window price.'),
                                          ),
                                          startDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window starting day and time in UTC.',
                                            ),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window tax.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'This object contains information about the delivery window available to the shopper.',
                                      ),
                                    ),
                                    deliveryChannel: v.pipe(
                                      v.string(),
                                      v.description('Delivery channel.'),
                                    ),
                                    deliveryIds: v.pipe(
                                      v.array(
                                        v.partial(
                                          v.object({
                                            courierId: v.pipe(
                                              v.string(),
                                              v.description('Courier ID.'),
                                            ),
                                            courierName: v.pipe(
                                              v.string(),
                                              v.description('Courier name.'),
                                            ),
                                            dockId: v.pipe(
                                              v.string(),
                                              v.description('Warehouse ID.'),
                                            ),
                                            quantity: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Quantity.'),
                                            ),
                                            warehouseId: v.pipe(
                                              v.string(),
                                              v.description('Warehouse ID.'),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.description('Information on each delivery ID.'),
                                    ),
                                    deliveryWindow: v.pipe(
                                      v.partial(
                                        v.object({
                                          endDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window ending day and time in UTC.',
                                            ),
                                          ),
                                          lisPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window list price.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window price.'),
                                          ),
                                          startDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window starting day and time in UTC.',
                                            ),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window tax.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                      ),
                                    ),
                                    id: v.pipe(v.string(), v.description('SLA ID.')),
                                    listPrice: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('List price in cents.'),
                                    ),
                                    lockTTL: v.pipe(
                                      v.string(),
                                      v.description('Estimate date of delivery.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('SLA name.')),
                                    pickupDistance: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Pickup point distance.'),
                                    ),
                                    pickupPointId: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Pickup point ID.'),
                                    ),
                                    pickupStoreInfo: v.pipe(
                                      v.partial(
                                        v.object({
                                          additionalInfo: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Additional information.'),
                                          ),
                                          address: v.pipe(
                                            v.nullable(v.object({})),
                                            v.description('Address information.'),
                                          ),
                                          dockId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Corresponding dock ID.'),
                                          ),
                                          friendlyName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Friendly name.'),
                                          ),
                                          isPickupStore: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether it is the pickup store.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Information on the pickup store.'),
                                    ),
                                    polygonName: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Polygon name.'),
                                    ),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price in cents.'),
                                    ),
                                    shippingEstimate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                      ),
                                    ),
                                    shippingEstimateDate: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Shipping estimate date.'),
                                    ),
                                    tax: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Tax in cents.'),
                                    ),
                                    transitTime: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Transit time. For instance, "three business days" is represented as `3bd`.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information on available SLAs.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'List of objects containing purchase condition information on each item in the order.',
                      ),
                    ),
                  }),
                ),
                v.description('Purchase conditions information.'),
              ),
              quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quantity.')),
              selectedDeliveryChannel: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                ),
              ),
              selectedSla: v.pipe(
                v.nullable(v.string()),
                v.description('Selected SLA. For example, `"normal"` or `"express"`.'),
              ),
              shipsTo: v.pipe(
                v.array(v.any()),
                v.description('List of countries that the item may be shipped to.'),
              ),
              slas: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      availableDeliveryWindows: v.pipe(
                        v.partial(
                          v.object({
                            endDateUtc: v.pipe(
                              v.string(),
                              v.description('Delivery window ending day and time in UTC.'),
                            ),
                            lisPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window list price.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window price.'),
                            ),
                            startDateUtc: v.pipe(
                              v.string(),
                              v.description('Delivery window starting day and time in UTC.'),
                            ),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window tax.'),
                            ),
                          }),
                        ),
                        v.description(
                          'This object contains information about the delivery window available to the shopper.',
                        ),
                      ),
                      deliveryChannel: v.pipe(v.string(), v.description('Delivery channel.')),
                      deliveryIds: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              courierId: v.pipe(v.string(), v.description('Courier ID.')),
                              courierName: v.pipe(v.string(), v.description('Courier name.')),
                              dockId: v.pipe(v.string(), v.description('Warehouse ID.')),
                              quantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Quantity.'),
                              ),
                              warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
                            }),
                          ),
                        ),
                        v.description('Information on each delivery ID.'),
                      ),
                      deliveryWindow: v.pipe(
                        v.partial(
                          v.object({
                            endDateUtc: v.pipe(
                              v.string(),
                              v.description('Delivery window ending day and time in UTC.'),
                            ),
                            lisPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window list price.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window price.'),
                            ),
                            startDateUtc: v.pipe(
                              v.string(),
                              v.description('Delivery window starting day and time in UTC.'),
                            ),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Delivery window tax.'),
                            ),
                          }),
                        ),
                        v.description(
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        ),
                      ),
                      id: v.pipe(v.string(), v.description('SLA ID.')),
                      listPrice: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('List price in cents.'),
                      ),
                      lockTTL: v.pipe(v.string(), v.description('Estimate date of delivery.')),
                      name: v.pipe(v.string(), v.description('SLA name.')),
                      pickupDistance: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Pickup point distance.'),
                      ),
                      pickupPointId: v.pipe(
                        v.nullable(v.string()),
                        v.description('Pickup point ID.'),
                      ),
                      pickupStoreInfo: v.pipe(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.nullable(v.string()),
                              v.description('Additional information.'),
                            ),
                            address: v.pipe(
                              v.nullable(v.object({})),
                              v.description('Address information.'),
                            ),
                            dockId: v.pipe(
                              v.nullable(v.string()),
                              v.description('Corresponding dock ID.'),
                            ),
                            friendlyName: v.pipe(
                              v.nullable(v.string()),
                              v.description('Friendly name.'),
                            ),
                            isPickupStore: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether it is the pickup store.'),
                            ),
                          }),
                        ),
                        v.description('Information on the pickup store.'),
                      ),
                      polygonName: v.pipe(v.nullable(v.string()), v.description('Polygon name.')),
                      price: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Price in cents.'),
                      ),
                      shippingEstimate: v.pipe(
                        v.string(),
                        v.description(
                          'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                        ),
                      ),
                      shippingEstimateDate: v.pipe(
                        v.nullable(v.string()),
                        v.description('Shipping estimate date.'),
                      ),
                      tax: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tax in cents.')),
                      transitTime: v.pipe(
                        v.string(),
                        v.description(
                          'Transit time. For instance, "three business days" is represented as `3bd`.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Information on available SLAs.'),
              ),
              subscriptionData: v.pipe(
                v.nullable(v.object({})),
                v.description('Subscription information.'),
              ),
              totals: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Total ID.')),
                      name: v.pipe(v.string(), v.description('Total name.')),
                      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total value.')),
                    }),
                  ),
                ),
                v.description('Information on order totals.'),
              ),
            }),
          ),
        ),
        v.description(
          'Array with logistics information on each item of the `items` array in the `orderForm`.',
        ),
      ),
      marketingData: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        ),
      ),
      paymentData: v.pipe(
        v.partial(
          v.object({
            availableAccounts: v.pipe(v.array(v.any()), v.description('Available accounts.')),
            availableAssociations: v.pipe(v.object({}), v.description('Available associations.')),
            availableTokens: v.pipe(v.array(v.any()), v.description('Available tokens.')),
            giftCardMessages: v.pipe(
              v.array(v.any()),
              v.description('Array of gift card messages.'),
            ),
            giftCards: v.pipe(
              v.array(v.any()),
              v.description('Gift card information, if it applies to the order.'),
            ),
            installmentOptions: v.pipe(
              v.partial(
                v.object({
                  bin: v.pipe(v.nullable(v.string()), v.description('Bin.')),
                  installments: v.pipe(
                    v.partial(
                      v.object({
                        count: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Count information.'),
                        ),
                        hasInterestRate: v.pipe(
                          v.boolean(),
                          v.description('Indicates whether the payment has interest.'),
                        ),
                        interestRate: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Interest rate value.'),
                        ),
                        sellerMerchantInstallments: v.pipe(
                          v.array(v.any()),
                          v.description('Seller merchant installments information.'),
                        ),
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                          ),
                        ),
                        value: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Value of the order without the interest rate. The value is shown without separating cents.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Installments information.'),
                  ),
                  paymentGroupName: v.pipe(v.string(), v.description('Payment group name.')),
                  paymentName: v.pipe(v.string(), v.description('Payment name.')),
                  paymentSystem: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Payment system identification.'),
                  ),
                  value: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total value assigned to this payment.'),
                  ),
                }),
              ),
              v.description('Installment options information.'),
            ),
            paymentSystems: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    availablePayments: v.pipe(
                      v.nullable(v.string()),
                      v.description('Availability of payment.'),
                    ),
                    description: v.pipe(v.string(), v.description('Description.')),
                    displayDocument: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether a document is shown.'),
                    ),
                    dueDate: v.pipe(v.string(), v.description('Payment due date.')),
                    groupName: v.pipe(v.string(), v.description('Payment group name.')),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Payment system ID.'),
                    ),
                    isCustom: v.pipe(v.boolean(), v.description('Indicates whether it is custom.')),
                    name: v.pipe(v.string(), v.description('Payment system name.')),
                    requiresAuthentication: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether a authentication is required.'),
                    ),
                    requiresDocument: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether a document is required.'),
                    ),
                    stringId: v.pipe(v.string(), v.description('String ID.')),
                    template: v.pipe(v.string(), v.description('Template.')),
                    validator: v.pipe(
                      v.nullable(v.object({})),
                      v.description('Payment system validator.'),
                    ),
                  }),
                ),
              ),
              v.description('Information on payment systems.'),
            ),
            payments: v.pipe(v.array(v.any()), v.description('Information on each payment.')),
          }),
        ),
        v.description('Payment data information.'),
      ),
      postalCode: v.pipe(v.nullable(v.string()), v.description('Postal Code.')),
      ratesAndBenefitsData: v.pipe(
        v.partial(
          v.object({
            rateAndBenefitsIdentifiers: v.pipe(
              v.array(v.any()),
              v.description('List with rates and benefits identifiers.'),
            ),
            teaser: v.pipe(
              v.array(v.any()),
              v.description('List with rates and benefits teasers.'),
            ),
          }),
        ),
        v.description('Information on rates and benefits that apply to the order.'),
      ),
      selectableGifts: v.pipe(
        v.array(v.any()),
        v.description('Array containing the data of the item selected as a gift.'),
      ),
    }),
  ),
})

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler =
  defineHandler({
    param: v.object({ id: v.optional(v.string(), '123456789') }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    json: SendCategoryMappingToVtexMapperSchema,
  })

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler =
  defineHandler({
    query: v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['accountName'] })) }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    json: VtexMapperRegistrationSchema,
  })

export const postAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersHandler = defineHandler(
  {
    param: v.object({ accountName: v.optional(v.string(), 'apiexamples') }),
    query: v.object({
      an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
      affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    json: EnqueueNewOrderRequestSchema,
    response: DeliverybysellerSchema,
  },
)

export const putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatusHandler =
  defineHandler({
    param: v.object({ accountName: v.optional(v.string(), 'apiexamples') }),
    query: v.partial(
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) }),
    ),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    json: UpdateOrderStatusRequestSchema,
    response: ApproveorderSchema,
  })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersHandler = defineHandler({
  param: v.object({
    accountName: v.optional(v.string(), 'apiexamples'),
    environment: v.optional(v.string(), 'vtexcommercestable'),
  }),
  query: v.object({
    sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
    affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    clientProfileData: v.pipe(
      v.object({
        corporateDocument: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Corporate document, if the customer is a legal entity.'),
            v.metadata({ examples: ['12345678000100'] }),
          ),
        ),
        corporateName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Company name, if the customer is a legal entity.'),
            v.metadata({ examples: ['company-name'] }),
          ),
        ),
        corporatePhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Corporate phone number, if the customer is a legal entity.'),
            v.metadata({ examples: ['+551100988887777'] }),
          ),
        ),
        document: v.pipe(
          v.string(),
          v.description('Document informed by the customer. Validation depends on the country.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        documentType: v.pipe(
          v.string(),
          v.description('Type of the document informed by the customer.'),
          v.metadata({ examples: ['cpf'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description("Customer's email address."),
          v.metadata({ examples: ['customer@examplemail.com'] }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description("Customer's first name."),
          v.metadata({ examples: ['first-name'] }),
        ),
        isCorporate: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('`true` if the customer is a legal entity.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        lastName: v.pipe(
          v.string(),
          v.description("Customer's last name."),
          v.metadata({ examples: ['last-name'] }),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description("Customer's phone number."),
            v.metadata({ examples: ['+55110988887777'] }),
          ),
        ),
        stateInscription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('State inscription, if the customer is a legal entity.'),
            v.metadata({ examples: ['12345678'] }),
          ),
        ),
        tradeName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Trade name, if the customer is a legal entity.'),
            v.metadata({ examples: ['trade-name'] }),
          ),
        ),
      }),
      v.description("Customer's profile information."),
    ),
    isCreatedAsync: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    items: v.pipe(
      v.array(
        v.pipe(
          v.object({
            attachments: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Array containing information on attachments.'),
              ),
            ),
            bundleItems: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Service identifier.'),
                        v.metadata({ examples: [1034] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Service name.'),
                        v.metadata({ examples: ['name-example'] }),
                      ),
                      price: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Service price. The last two digits are the cents.'),
                        v.metadata({ examples: [199] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('Service type.'),
                        v.metadata({ examples: ['type-example'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Information on services sold along with the SKU. Example: a gift package.',
                ),
              ),
            ),
            commission: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Comission.'),
                v.metadata({ examples: [10] }),
              ),
            ),
            freightCommission: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Freight comission'),
                v.metadata({ examples: [10] }),
              ),
            ),
            id: v.pipe(v.string(), v.description('The SKU ID.'), v.metadata({ examples: ['123'] })),
            isGift: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Indicates whether the order is a gift.'),
            ),
            itemAttachment: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    content: v.pipe(
                      v.string(),
                      v.description(
                        'Content referring to the customization requested by the customer.',
                      ),
                      v.metadata({ examples: ['content-example'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Attachment name.'),
                      v.metadata({ examples: ['name-example'] }),
                    ),
                  }),
                ),
                v.description('Item attachment.'),
              ),
            ),
            measurementUnit: v.optional(
              v.pipe(
                v.string(),
                v.description('SKU measurement unit.'),
                v.metadata({ examples: ['g'] }),
              ),
            ),
            price: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                ),
                v.metadata({ examples: [2499] }),
              ),
            ),
            priceTags: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    identifier: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Price tag identifier.'),
                        v.metadata({ examples: ['1234abc-5678b-1234c'] }),
                      ),
                    ),
                    isPercentual: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('`true` if price tag value is applied through a percentage.'),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Price tag name.'),
                        v.metadata({ examples: ['discount@name-1234abc-5678b-1234c'] }),
                      ),
                    ),
                    rawValue: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Price tag value.'),
                        v.metadata({ examples: [-12] }),
                      ),
                    ),
                    value: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Price tag raw value.'),
                        v.metadata({ examples: [-1200] }),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                ),
              ),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The quantity of items of this specific SKU in the cart to be simulated.',
              ),
              v.metadata({ examples: [1] }),
            ),
            seller: v.pipe(
              v.string(),
              v.description(
                'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
              ),
              v.metadata({ examples: ['1'] }),
            ),
            unitMultiplier: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU unit multiplier.'),
                v.metadata({ examples: [1] }),
              ),
            ),
          }),
          v.metadata({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
        ),
      ),
      v.description("Array of objects containing information on each of the order's items."),
    ),
    marketingData: v.optional(
      v.partial(
        v.object({
          utmCampaign: v.pipe(
            v.string(),
            v.description('UTM campaign'),
            v.metadata({ examples: ['Black friday'] }),
          ),
          utmMedium: v.pipe(
            v.string(),
            v.description('UTM medium.'),
            v.metadata({ examples: ['CPC'] }),
          ),
          utmSource: v.pipe(
            v.string(),
            v.description('UTM source.'),
            v.metadata({ examples: ['Facebook'] }),
          ),
          utmiCampaign: v.pipe(
            v.string(),
            v.description('utmi_campaign (internal utm)'),
            v.metadata({ examples: ['utmi_campaign-exmaple'] }),
          ),
          utmiPage: v.pipe(
            v.string(),
            v.description('utmi_page (internal utm)'),
            v.metadata({ examples: ['utmi_page-example'] }),
          ),
          utmiPart: v.pipe(
            v.string(),
            v.description('utmi_part (internal utm)'),
            v.metadata({ examples: ['utmi_part-exmaple'] }),
          ),
        }),
      ),
    ),
    marketplaceOrderId: v.pipe(
      v.string(),
      v.description('ID of the order in the marketplace.'),
      v.metadata({ examples: ['123456789'] }),
    ),
    marketplacePaymentValue: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Value of the payment made to the marketplace.'),
      v.metadata({ examples: [100] }),
    ),
    marketplaceServicesEndpoint: v.pipe(
      v.string(),
      v.description(
        'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
      ),
      v.metadata({ examples: ['https://exampleseller.marketplaceservices.com'] }),
    ),
    openTextField: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        ),
        v.metadata({ examples: ['open-text-example'] }),
      ),
    ),
    paymentData: v.pipe(
      v.optional(v.nullable(v.object({})), null),
      v.description(
        'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
      ),
    ),
    shippingData: v.pipe(
      v.partial(
        v.object({
          address: v.pipe(
            v.object({
              addressId: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Address ID.'),
                  v.metadata({ examples: ['Home'] }),
                ),
              ),
              addressType: v.pipe(
                v.string(),
                v.description(
                  'Type of address. For example, `Residential` or `Pickup`, among others.',
                ),
                v.metadata({ examples: ['residential'] }),
              ),
              city: v.pipe(
                v.string(),
                v.description('City of the shipping address.'),
                v.metadata({ examples: ['Rio de Janeiro'] }),
              ),
              complement: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Complement to the shipping address in case it applies.'),
                  v.metadata({ examples: ['3rd floor'] }),
                ),
              ),
              country: v.pipe(
                v.string(),
                v.description('Three letter ISO code of the country of the shipping address.'),
                v.metadata({ examples: ['BRA'] }),
              ),
              geoCoordinates: v.optional(
                v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000'] }))),
                  v.description(
                    'Array with two strings with geocoordinates, first latitude, then longitude.',
                  ),
                ),
              ),
              neighborhood: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Neighborhood of the shipping address.'),
                  v.metadata({ examples: ['Botafogo'] }),
                ),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'Number of the building, house or apartment in the shipping address.',
                ),
                v.metadata({ examples: ['300'] }),
              ),
              postalCode: v.pipe(
                v.string(),
                v.description('Postal Code. Validation depends on the country.'),
                v.metadata({ examples: ['12345000'] }),
              ),
              receiverName: v.pipe(
                v.string(),
                v.description('Name of the person who is going to receive the order.'),
                v.metadata({ examples: ['receiver-name'] }),
              ),
              reference: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  ),
                  v.metadata({ examples: ['Grey building'] }),
                ),
              ),
              state: v.pipe(
                v.string(),
                v.description('State of the shipping address.'),
                v.metadata({ examples: ['Rio de Janeiro'] }),
              ),
              street: v.pipe(
                v.string(),
                v.description('Street of the shipping address.'),
                v.metadata({ examples: ['Praia de Botafogo'] }),
              ),
            }),
            v.description('Shipping address.'),
          ),
          logisticsInfo: v.pipe(
            v.array(
              v.object({
                deliveryWindow: v.optional(
                  v.pipe(
                    v.object({
                      endDateUtc: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Delivery window ending day and time in UTC.'),
                          v.metadata({ examples: ['2021-07-13T23:59:59+00:00'] }),
                        ),
                      ),
                      lisPrice: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.description('Delivery window list price.'),
                      ),
                      price: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.description('Delivery window price.'),
                      ),
                      startDateUtc: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Delivery window starting day and time in UTC.'),
                          v.metadata({ examples: ['2021-07-13T00:00:00+00:00'] }),
                        ),
                      ),
                      tax: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.description('Delivery window tax.'),
                      ),
                    }),
                    v.description(
                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    ),
                  ),
                ),
                itemIndex: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Index of the item in the `items` array, starting from 0.'),
                  v.metadata({ examples: [0] }),
                ),
                lockTTL: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Logistics reservation waiting time.'),
                    v.metadata({ examples: ['8d'] }),
                  ),
                ),
                price: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  ),
                  v.metadata({ examples: [1099] }),
                ),
                selectedSla: v.pipe(
                  v.string(),
                  v.description('Selected shipping option'),
                  v.metadata({ examples: ['Express'] }),
                ),
                shippingEstimate: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Estimated time until delivery for the item.'),
                    v.metadata({ examples: ['7d'] }),
                  ),
                ),
              }),
            ),
            v.description('Array of objects containing logistics information of each item.'),
          ),
          updateStatus: v.pipe(
            v.string(),
            v.description(
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            ),
            v.metadata({ examples: ['updated'] }),
          ),
        }),
      ),
      v.description('Shipping information.'),
    ),
  }),
})

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfillHandler =
  defineHandler({
    param: v.object({
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
      orderId: v.optional(v.string(), 'MKP-123'),
    }),
    query: v.object({
      sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
    }),
    header: v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
    json: v.object({
      marketplaceOrderId: v.pipe(
        v.optional(v.string(), '123'),
        v.description(
          'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        ),
      ),
    }),
  })

export const postFulfillmentEndpointPvtOrderFormsSimulationHandler = defineHandler({
  param: v.object({
    fulfillmentEndpoint: v.pipe(
      v.string(),
      v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
    ),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.object({
    country: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        v.metadata({ examples: ['USA'] }),
      ),
    ),
    geoCoordinates: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000000'] }))),
        v.description(
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
        ),
      ),
    ),
    items: v.optional(
      v.pipe(v.array(FulfillmentItemSchema), v.description('Array containing the cart items.')),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
      v.metadata({ examples: ['12345678'] }),
    ),
    sc: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      country: v.pipe(
        v.string(),
        v.description(
          'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
        ),
        v.metadata({ examples: ['BRA'] }),
      ),
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('SKU ID'),
                v.metadata({ examples: ['2000037'] }),
              ),
              listPrice: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                ),
                v.metadata({ examples: [67203] }),
              ),
              measurementUnit: v.pipe(
                v.string(),
                v.description('SKU’s measurement unit.'),
                v.metadata({ examples: ['un'] }),
              ),
              merchantName: v.pipe(
                v.string(),
                v.description(
                  'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                ),
                v.metadata({ examples: ['mySeller1'] }),
              ),
              offerings: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Service ID.'),
                        v.metadata({ examples: ['5'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Service name.'),
                        v.metadata({ examples: ['1 year warranty'] }),
                      ),
                      price: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Service price. The last two digits are the cents.'),
                        v.metadata({ examples: [10000] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('Type of the service.'),
                        v.metadata({ examples: ['Warranty'] }),
                      ),
                    }),
                    v.description(
                      'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                    ),
                  ),
                ),
                v.description(
                  'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                ),
                v.metadata({
                  examples: [
                    [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                  ],
                }),
              ),
              price: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                ),
                v.metadata({ examples: [67203] }),
              ),
              priceTags: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('Promotions applied to the SKU.'),
                    v.metadata({ examples: ['promotion 1'] }),
                  ),
                ),
                v.description('List with the promotions applied to the SKU.'),
              ),
              priceValidUntil: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                ),
                v.metadata({ examples: ['2014-03-01T22:58:28.143'] }),
              ),
              quantity: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.description(
                  'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                ),
                v.metadata({ examples: [1] }),
              ),
              requestIndex: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Position of this item in the original array (request).'),
                v.metadata({ examples: [0] }),
              ),
              seller: v.pipe(
                v.string(),
                v.description(
                  'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                ),
                v.metadata({ examples: ['1'] }),
              ),
              unitMultiplier: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU unit multiplier. The default value is 1.'),
                v.metadata({ examples: [1] }),
              ),
            }),
            v.description('Contains the data about each SKU in the cart.'),
          ),
        ),
        v.description('Contains the data about each SKU in the cart.'),
        v.metadata({
          examples: [
            [
              {
                id: '2000037',
                listPrice: 67203,
                measurementUnit: 'un',
                merchantName: 'mySeller1',
                offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                price: 67203,
                priceTags: [],
                priceValidUntil: '2014-03-01T22:58:28.143',
                quantity: 1,
                requestIndex: 0,
                seller: '1',
                unitMultiplier: 1,
              },
            ],
          ],
        }),
      ),
      logisticsInfo: v.pipe(
        v.array(
          v.pipe(
            v.object({
              deliveryChannels: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                        ),
                        v.metadata({ examples: ['pickup-in-point'] }),
                      ),
                      stockBalance: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Stock balance for the channel type selected in the previous field.',
                        ),
                        v.metadata({ examples: [20] }),
                      ),
                    }),
                    v.description(
                      'Object containing ID and stockbalance of each delivery channel.',
                    ),
                    v.metadata({ examples: [{ id: 'delivery', stockBalance: 179 }] }),
                  ),
                ),
                v.description('Array contains the stock balance for each channel.'),
                v.metadata({
                  examples: [
                    [
                      { id: 'delivery', stockBalance: 179 },
                      { id: 'pickup-in-point', stockBalance: 20 },
                    ],
                  ],
                }),
              ),
              itemIndex: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                ),
                v.metadata({ examples: [0] }),
              ),
              quantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                ),
                v.metadata({ examples: [1] }),
              ),
              shipsTo: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('Array of country codes'),
                    v.metadata({ examples: ['BRA'] }),
                  ),
                ),
                v.description('ISO 3-digit code of the countries to where the SKU is delivered.'),
                v.metadata({ examples: [['BRA', 'BOL']] }),
              ),
              slas: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      availableDeliveryWindows: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              endDateUtc: v.pipe(
                                v.string(),
                                v.description('End date of the delivery window.'),
                                v.metadata({ examples: ['2013-02-04T13:00:00+00:00'] }),
                              ),
                              price: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Extra price for scheduled delivery. The last two digits are the cents.',
                                ),
                                v.metadata({ examples: [0] }),
                              ),
                              startDateUtc: v.pipe(
                                v.string(),
                                v.description('Start date of the delivery window.'),
                                v.metadata({ examples: ['2013-02-04T08:00:00+00:00'] }),
                              ),
                            }),
                            v.description('Object with delivery windows information.'),
                            v.metadata({
                              examples: [
                                {
                                  endDateUtc: '2013-02-04T13:00:00+00:00',
                                  price: 0,
                                  startDateUtc: '2013-02-04T08:00:00+00:00',
                                },
                              ],
                            }),
                          ),
                        ),
                        v.description('Contains the delivery windows available for the SLA.'),
                        v.metadata({
                          examples: [
                            [
                              {
                                endDateUtc: '2013-02-04T13:00:00+00:00',
                                price: 0,
                                startDateUtc: '2013-02-04T08:00:00+00:00',
                              },
                              {
                                endDateUtc: '2014-02-04T13:00:00+00:00',
                                price: 100,
                                startDateUtc: '2014-02-04T08:00:00+00:00',
                              },
                            ],
                          ],
                        }),
                      ),
                      deliveryChannel: v.pipe(
                        v.string(),
                        v.description(
                          'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                        ),
                        v.metadata({ examples: ['pickup-in-point'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Identifier of the delivery method.'),
                        v.metadata({ examples: ['Curbside pickup'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the delivery method.'),
                        v.metadata({ examples: ['Curbside pickup'] }),
                      ),
                      pickupStoreInfo: v.pipe(
                        v.nullable(
                          v.object({
                            additionalInfo: v.pipe(
                              v.string(),
                              v.description(
                                'Description or extra information about the pickup point.',
                              ),
                              v.metadata({ examples: ['Pick up your order at the cashier.'] }),
                            ),
                            address: v.pipe(
                              v.object({
                                addressId: v.pipe(
                                  v.string(),
                                  v.description('Identifies the pickup point.'),
                                  v.metadata({
                                    examples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                  }),
                                ),
                                addressType: v.pipe(
                                  v.string(),
                                  v.description('The possible value is pickup.'),
                                  v.metadata({ examples: ['pickup'] }),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description("Pickup point's city."),
                                  v.metadata({ examples: ['Rio de Janeiro'] }),
                                ),
                                complement: v.pipe(
                                  v.string(),
                                  v.description('Complement of the pickup point address.'),
                                  v.metadata({ examples: ['2nd floor'] }),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description(
                                    '3-digit ISO code of the country where the pickup point is located.',
                                  ),
                                  v.metadata({ examples: ['BRA'] }),
                                ),
                                geoCoordinates: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'Contains the geographic coordinates of the pickup point.',
                                      ),
                                      v.metadata({ examples: [25.401705] }),
                                    ),
                                  ),
                                  v.description(
                                    'Contains the geographic coordinates of the pickup point.',
                                  ),
                                  v.metadata({ examples: [[-49.334934, 25.401705]] }),
                                ),
                                neighborhood: v.pipe(
                                  v.string(),
                                  v.description('Neighborhood where the pickup point is located.'),
                                  v.metadata({ examples: ['Botafogo'] }),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description('Address number of the pickup point.'),
                                  v.metadata({ examples: ['100'] }),
                                ),
                                postalCode: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                  ),
                                  v.metadata({ examples: ['82320-040'] }),
                                ),
                                receiverName: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Name of the person who will receive the product. May be sent as `null`.',
                                  ),
                                  v.metadata({ examples: ['Juliana'] }),
                                ),
                                reference: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('A reference for the pickup point address. '),
                                  v.metadata({ examples: ['Right next to the Unicorn statue.'] }),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description("Pickup point's state."),
                                  v.metadata({ examples: ['RJ'] }),
                                ),
                                street: v.pipe(
                                  v.string(),
                                  v.description('Street where the pickup point is located.'),
                                  v.metadata({ examples: ['Rua Praia de Botafogo'] }),
                                ),
                              }),
                              v.description('Address data of the pickup point.'),
                              v.metadata({
                                examples: [
                                  {
                                    addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                    addressType: 'pickup',
                                    city: 'Curitiba',
                                    complement: 'Loja 10',
                                    country: 'BRA',
                                    geoCoordinates: [49.334934, 25.401705],
                                    neighborhood: 'Santa Felicidade',
                                    number: '100',
                                    postalCode: '82320-040',
                                    receiverName: 'Juliana',
                                    reference: 'Right next to the Unicorn statue.',
                                    state: 'PR',
                                    street: 'Rua Domingos Strapasson',
                                  },
                                ],
                              }),
                            ),
                            friendlyName: v.pipe(
                              v.string(),
                              v.description('Friendly name of the pickup point.'),
                              v.metadata({ examples: ['Store ABC'] }),
                            ),
                            isPickupStore: v.pipe(
                              v.boolean(),
                              v.description('`true` if it is a pickup point.'),
                              v.metadata({ examples: [true] }),
                            ),
                          }),
                        ),
                        v.description(
                          'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                        ),
                        v.metadata({
                          examples: [
                            {
                              additionalInfo: '',
                              address: {
                                addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                addressType: 'pickup',
                                city: 'Curitiba',
                                complement: 'Loja 10',
                                country: 'BRA',
                                geoCoordinates: [49.334934, 25.401705],
                                neighborhood: 'Santa Felicidade',
                                number: '100',
                                postalCode: '82320-040',
                                receiverName: 'Juliana',
                                reference: 'Right next to the Unicorn statue.',
                                state: 'PR',
                                street: 'Rua Domingos Strapasson',
                              },
                              friendlyName: 'Santa Felicidade',
                              isPickupStore: true,
                            },
                          ],
                        }),
                      ),
                      price: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Delivery price. The two last digits are the cents.'),
                        v.metadata({ examples: [846] }),
                      ),
                      shippingEstimate: v.pipe(
                        v.string(),
                        v.description(
                          'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                        ),
                        v.metadata({ examples: ['19bd'] }),
                      ),
                    }),
                    v.description('Object with delivery methods information.'),
                    v.metadata({
                      examples: [
                        {
                          availableDeliveryWindows: [
                            {
                              endDateUtc: '2013-02-04T13:00:00+00:00',
                              price: 0,
                              startDateUtc: '2013-02-04T08:00:00+00:00',
                            },
                          ],
                          deliveryChannel: 'pickup-in-point',
                          id: 'Curbside pickup',
                          name: 'Curbside pickup',
                          pickupStoreInfo: {
                            additionalInfo: '',
                            address: {
                              addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                              addressType: 'pickup',
                              city: 'Curitiba',
                              complement: 'Loja 10',
                              country: 'BRA',
                              geoCoordinates: [49.334934, 25.401705],
                              neighborhood: 'Santa Felicidade',
                              number: '100',
                              postalCode: '82320-040',
                              receiverName: 'Juliana',
                              reference: 'Right next to the Unicorn statue.',
                              state: 'PR',
                              street: 'Rua Domingos Strapasson',
                            },
                            friendlyName: 'Santa Felicidade',
                            isPickupStore: true,
                          },
                          price: 0,
                          shippingEstimate: '0bd',
                        },
                      ],
                    }),
                  ),
                ),
                v.description('Contains the available delivery methods.'),
                v.metadata({
                  examples: [
                    [
                      {
                        availableDeliveryWindows: [
                          {
                            endDateUtc: '2013-02-04T13:00:00+00:00',
                            price: 0,
                            startDateUtc: '2013-02-04T08:00:00+00:00',
                          },
                        ],
                        deliveryChannel: 'pickup-in-point',
                        id: 'Curbside pickup',
                        name: 'Curbside pickup',
                        pickupStoreInfo: {
                          additionalInfo: '',
                          address: {
                            addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                            addressType: 'pickup',
                            city: 'Curitiba',
                            complement: 'Loja 10',
                            country: 'BRA',
                            geoCoordinates: [49.334934, 25.401705],
                            neighborhood: 'Santa Felicidade',
                            number: '100',
                            postalCode: '82320-040',
                            receiverName: 'Juliana',
                            reference: 'Right next to the Unicorn statue.',
                            state: 'PR',
                            street: 'Rua Domingos Strapasson',
                          },
                          friendlyName: 'Santa Felicidade',
                          isPickupStore: true,
                        },
                        price: 0,
                        shippingEstimate: '0bd',
                      },
                    ],
                  ],
                }),
              ),
              stockBalance: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Stock balance of the SKU.'),
                v.metadata({ examples: [199] }),
              ),
            }),
            v.description('An explanation about the purpose of this instance.'),
            v.metadata({
              examples: [
                {
                  deliveryChannels: [
                    { id: 'delivery', stockBalance: 179 },
                    { id: 'pickup-in-point', stockBalance: 20 },
                  ],
                  itemIndex: 0,
                  quantity: 1,
                  shipsTo: ['BRA'],
                  slas: [
                    {
                      availableDeliveryWindows: [
                        {
                          endDateUtc: '2013-02-04T13:00:00+00:00',
                          price: 0,
                          startDateUtc: '2013-02-04T08:00:00+00:00',
                        },
                      ],
                      deliveryChannel: 'pickup-in-point',
                      id: 'Curbside pickup',
                      name: 'Curbside pickup',
                      pickupStoreInfo: {
                        additionalInfo: '',
                        address: {
                          addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                          addressType: 'pickup',
                          city: 'Curitiba',
                          complement: 'Loja 10',
                          country: 'BRA',
                          geoCoordinates: [49.334934, 25.401705],
                          neighborhood: 'Santa Felicidade',
                          number: '100',
                          postalCode: '82320-040',
                          receiverName: null,
                          reference: null,
                          state: 'PR',
                          street: 'Rua Domingos Strapasson',
                        },
                        friendlyName: 'Santa Felicidade',
                        isPickupStore: true,
                      },
                      price: 0,
                      shippingEstimate: '0bd',
                    },
                  ],
                  stockBalance: 199,
                },
              ],
            }),
          ),
        ),
        v.description(
          'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
        ),
        v.metadata({
          examples: [
            [
              {
                deliveryChannels: [
                  { id: 'delivery', stockBalance: 179 },
                  { id: 'pickup-in-point', stockBalance: 20 },
                ],
                itemIndex: 0,
                quantity: 1,
                shipsTo: ['BRA'],
                slas: [
                  {
                    availableDeliveryWindows: [
                      {
                        endDateUtc: '2013-02-04T13:00:00+00:00',
                        price: 0,
                        startDateUtc: '2013-02-04T08:00:00+00:00',
                      },
                    ],
                    deliveryChannel: 'pickup-in-point',
                    id: 'Curbside pickup',
                    name: 'Curbside pickup',
                    pickupStoreInfo: {
                      additionalInfo: '',
                      address: {
                        addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                        addressType: 'pickup',
                        city: 'Curitiba',
                        complement: 'Loja 10',
                        country: 'BRA',
                        geoCoordinates: [49.334934, 25.401705],
                        neighborhood: 'Santa Felicidade',
                        number: '100',
                        postalCode: '82320-040',
                        receiverName: null,
                        reference: null,
                        state: 'PR',
                        street: 'Rua Domingos Strapasson',
                      },
                      friendlyName: 'Santa Felicidade',
                      isPickupStore: true,
                    },
                    price: 0,
                    shippingEstimate: '0bd',
                  },
                ],
                stockBalance: 199,
              },
            ],
          ],
        }),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        v.metadata({ examples: ['80250000'] }),
      ),
    }),
    v.description('Expected response body of fulfillment simulation'),
    v.metadata({
      examples: [
        {
          country: 'BRA',
          items: [
            {
              id: '2000037',
              listPrice: 67203,
              measurementUnit: 'un',
              merchantName: 'mySeller1',
              offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
              price: 67203,
              priceTags: [],
              priceValidUntil: '2014-03-01T22:58:28.143',
              quantity: 1,
              requestIndex: 0,
              seller: '1',
              unitMultiplier: 1,
            },
          ],
          logisticsInfo: [
            {
              deliveryChannels: [
                { id: 'delivery', stockBalance: 179 },
                { id: 'pickup-in-point', stockBalance: 20 },
              ],
              itemIndex: 0,
              quantity: 1,
              shipsTo: ['BRA'],
              slas: [
                {
                  availableDeliveryWindows: [
                    {
                      endDateUtc: '2013-02-04T13:00:00+00:00',
                      price: 0,
                      startDateUtc: '2013-02-04T08:00:00+00:00',
                    },
                  ],
                  deliveryChannel: 'pickup-in-point',
                  id: 'Curbside pickup',
                  name: 'Curbside pickup',
                  pickupStoreInfo: {
                    additionalInfo: '',
                    address: {
                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                      addressType: 'pickup',
                      city: 'Curitiba',
                      complement: 'Loja 10',
                      country: 'BRA',
                      geoCoordinates: [49.334934, 25.401705],
                      neighborhood: 'Santa Felicidade',
                      number: '100',
                      postalCode: '82320-040',
                      receiverName: 'Juliana',
                      reference: 'Next to the unicorn statue',
                      state: 'PR',
                      street: 'Rua Domingos Strapasson',
                    },
                    friendlyName: 'Santa Felicidade',
                    isPickupStore: true,
                  },
                  price: 0,
                  shippingEstimate: '0bd',
                },
              ],
              stockBalance: 199,
            },
          ],
          postalCode: '80250000',
        },
      ],
    }),
  ),
})

export const postFulfillmentEndpointPvtOrdersHandler = defineHandler({
  param: v.object({
    fulfillmentEndpoint: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
    ),
  }),
  header: v.object({
    'content-length': v.pipe(v.string(), v.metadata({ examples: ['2183'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['VTEX key="appKey" token="appToken"'] }),
    ),
    'x-vtex-api-appkey': v.pipe(v.string(), v.metadata({ examples: ['appKey'] })),
    'x-vtex-api-apptoken': v.pipe(v.string(), v.metadata({ examples: ['appToken'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'accept-enconding': v.pipe(v.string(), v.metadata({ examples: ['gzip, deflate'] })),
    'x-vtex-operation-id': v.pipe(
      v.string(),
      v.metadata({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
    ),
    'x-forwarded-proto': v.pipe(v.string(), v.metadata({ examples: ['https'] })),
    'x-forwarded-for': v.pipe(
      v.string(),
      v.metadata({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
    ),
    'x-vtex-cache-client-bypass': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    traceparent: v.pipe(
      v.string(),
      v.metadata({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
    ),
  }),
  json: OrderPlacementSchema,
})

export const postFulfillmentEndpointPvtOrdersOrderIdCancelHandler = defineHandler({
  param: v.object({
    fulfillmentEndpoint: v.pipe(
      v.string(),
      v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
    ),
    orderId: v.optional(v.string(), '1138342255777-01'),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.object({
    marketplaceOrderId: v.pipe(
      v.optional(v.string(), '1138342255777-01'),
      v.description(
        'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      ),
    ),
  }),
})

export const postFulfillmentEndpointPvtOrdersSellerOrderIdFulfillHandler = defineHandler({
  param: v.object({
    fulfillmentEndpoint: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
    ),
    sellerOrderId: v.pipe(v.string(), v.metadata({ examples: ['00-1268540501456-01'] })),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: v.object({
    marketplaceOrderId: v.pipe(
      v.string(),
      v.description(
        'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
      ),
      v.metadata({ examples: ['1138342255777-01'] }),
    ),
  }),
})

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelHandler =
  defineHandler({
    param: v.object({
      marketplaceServicesEndpoint: v.pipe(
        v.string(),
        v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      ),
      marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
    }),
    header: v.object({
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
    json: v.object({
      reason: v.pipe(
        v.string(),
        v.description("Insert here the reason for the order's cancellation."),
        v.metadata({ examples: ['Product is unavailable'] }),
      ),
    }),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceHandler =
  defineHandler({
    param: v.object({
      marketplaceServicesEndpoint: v.pipe(
        v.string(),
        v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      ),
      marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
    }),
    header: v.object({
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
    json: v.object({
      courier: v.optional(
        v.pipe(
          v.string(),
          v.description('Courier, if available on invoice.'),
          v.metadata({ examples: ['courier-example'] }),
        ),
      ),
      invoiceNumber: v.pipe(
        v.string(),
        v.description('Invoice number'),
        v.metadata({ examples: ['NFe-00002'] }),
      ),
      invoiceValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Invoice value.'),
          v.metadata({ examples: [6000] }),
        ),
      ),
      issuanceDate: v.optional(
        v.pipe(
          v.string(),
          v.description('Issuance date.'),
          v.metadata({ examples: ['2021-05-21T10:00:00'] }),
        ),
      ),
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['6'] })),
              price: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Price of the item.'),
                v.metadata({ examples: [5500] }),
              ),
              quantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Quantity of items of the SKU in the cart.'),
                v.metadata({ examples: [1] }),
              ),
            }),
            v.description(''),
          ),
        ),
        v.description('Array containing the order items.'),
      ),
      trackingNumber: v.optional(
        v.pipe(
          v.string(),
          v.description('Tracking number.'),
          v.metadata({ examples: ['12345678abc'] }),
        ),
      ),
      trackingUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('Tracking URL.'),
          v.metadata({ examples: ['https://courier-example.com/tracking'] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
        ),
        v.metadata({ examples: ['Output'] }),
      ),
    }),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberHandler =
  defineHandler({
    param: v.object({
      marketplaceServicesEndpoint: v.pipe(
        v.string(),
        v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      ),
      marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
      invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
    }),
    header: v.object({
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
    json: v.partial(
      v.object({
        courier: v.pipe(
          v.string(),
          v.description('Courier.'),
          v.metadata({ examples: ['courier-example'] }),
        ),
        dispatchedDate: v.pipe(
          v.string(),
          v.description('Date of order dispatch.'),
          v.metadata({ examples: ['2021-06-09'] }),
        ),
        trackingNumber: v.pipe(
          v.string(),
          v.description('Tracking number.'),
          v.metadata({ examples: ['12345678abc'] }),
        ),
        trackingUrl: v.pipe(
          v.string(),
          v.description('Tracking URL.'),
          v.metadata({ examples: ['https://courier-example.com/tracking'] }),
        ),
      }),
    ),
  })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingHandler =
  defineHandler({
    param: v.object({
      marketplaceServicesEndpoint: v.pipe(
        v.string(),
        v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
      ),
      marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
      invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
    }),
    header: v.object({
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
    json: v.object({
      events: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                city: v.pipe(
                  v.string(),
                  v.description('City where the event ocurred.'),
                  v.metadata({ examples: ['Rio de Janeiro'] }),
                ),
                date: v.pipe(
                  v.string(),
                  v.description('Date when event ocurred.'),
                  v.metadata({ examples: ['2021-03-16'] }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('Description of the event.'),
                  v.metadata({ examples: ['Order delivered.'] }),
                ),
                state: v.pipe(
                  v.string(),
                  v.description('State where the event ocurred.'),
                  v.metadata({ examples: ['Rio de Janeiro'] }),
                ),
              }),
            ),
          ),
          v.description('Array containing information on each tracking event received.'),
        ),
      ),
      isDelivered: v.pipe(
        v.boolean(),
        v.description('Indicates if order has been delivered. `false` if it is in transit.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  })
