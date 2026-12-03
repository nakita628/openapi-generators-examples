import * as v from 'valibot'

export const ApproveorderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Approveorder' }),
)

export type Approveorder = v.InferOutput<typeof ApproveorderSchema>

export const ClientProfileDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ClientProfileData' }),
)

export type ClientProfileData = v.InferOutput<typeof ClientProfileDataSchema>

export const FieldsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Fields' }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const CustomAppSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CustomApp' }),
)

export type CustomApp = v.InferOutput<typeof CustomAppSchema>

export const CustomDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CustomData' }),
)

export type CustomData = v.InferOutput<typeof CustomDataSchema>

export const DeliveryIdsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeliveryIds' }),
)

export type DeliveryIds = v.InferOutput<typeof DeliveryIdsSchema>

export const DeliverybyfranchisesellerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Deliverybyfranchiseseller' }),
)

export type Deliverybyfranchiseseller = v.InferOutput<typeof DeliverybyfranchisesellerSchema>

export const DeliverybysellerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Deliverybyseller' }),
)

export type Deliverybyseller = v.InferOutput<typeof DeliverybysellerSchema>

export const UserPaymentInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserPaymentInfo' }),
)

export type UserPaymentInfo = v.InferOutput<typeof UserPaymentInfoSchema>

export const InvoiceDataSchema = v.pipe(
  v.pipe(
    v.object({ userPaymentInfo: UserPaymentInfoSchema }),
    v.description("Object with the order's billing data."),
    v.metadata({ examples: [{ userPaymentInfo: { paymentMethods: ['creditCardPaymentGroup'] } }] }),
  ),
  v.metadata({ ref: 'InvoiceData' }),
)

export type InvoiceData = v.InferOutput<typeof InvoiceDataSchema>

export const ItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const LogisticsInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LogisticsInfo' }),
)

export type LogisticsInfo = v.InferOutput<typeof LogisticsInfoSchema>

export const GeoCoordinatesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GeoCoordinates' }),
)

export type GeoCoordinates = v.InferOutput<typeof GeoCoordinatesSchema>

export const SelectedAddressSchema = v.pipe(
  v.pipe(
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
          v.description(
            "String with the address' complement, like building name, or extra number.",
          ),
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
  ),
  v.metadata({ ref: 'SelectedAddress' }),
)

export type SelectedAddress = v.InferOutput<typeof SelectedAddressSchema>

export const ShippingDataSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ShippingData' }),
)

export type ShippingData = v.InferOutput<typeof ShippingDataSchema>

export const EnqueueNewOrderRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EnqueueNewOrderRequest' }),
)

export type EnqueueNewOrderRequest = v.InferOutput<typeof EnqueueNewOrderRequestSchema>

export const PickupInPointSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Pickup-in-point' }),
)

export type PickupInPoint = v.InferOutput<typeof PickupInPointSchema>

export const PickupInPointfranchiseSchema = v.pipe(
  v.pipe(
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
        v.metadata({
          examples: [{ franchiseOrderId: '38475934875', mainOrderId: 'MKP-123456789' }],
        }),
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
  ),
  v.metadata({ ref: 'Pickup-in-pointfranchise' }),
)

export type PickupInPointfranchise = v.InferOutput<typeof PickupInPointfranchiseSchema>

export const UpdateOrderStatusRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateOrderStatusRequest' }),
)

export type UpdateOrderStatusRequest = v.InferOutput<typeof UpdateOrderStatusRequestSchema>

export const VtexMapperRegistrationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VtexMapperRegistration' }),
)

export type VtexMapperRegistration = v.InferOutput<typeof VtexMapperRegistrationSchema>

export const BundleItemsItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'bundleItemsItem' }),
)

export type BundleItemsItem = v.InferOutput<typeof BundleItemsItemSchema>

export const FulfillmentItemSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'fulfillmentItem' }),
)

export type FulfillmentItem = v.InferOutput<typeof FulfillmentItemSchema>

export const ItemAttachmentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'itemAttachment' }),
)

export type ItemAttachment = v.InferOutput<typeof ItemAttachmentSchema>

export const OrderPlacementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'orderPlacement' }),
)

export type OrderPlacement = v.InferOutput<typeof OrderPlacementSchema>

export const SendCategoryMappingToVtexMapperSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sendCategoryMappingToVtexMapper' }),
)

export type SendCategoryMappingToVtexMapper = v.InferOutput<
  typeof SendCategoryMappingToVtexMapperSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
