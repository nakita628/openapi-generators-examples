import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApproveorderSchema,
  BundleItemsItemSchema,
  ClientProfileDataSchema,
  CustomDataSchema,
  DeliverybysellerSchema,
  FulfillmentItemSchema,
  InvoiceDataSchema,
  ItemAttachmentSchema,
  ItemSchema,
  ShippingDataSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postAccountNameVtexcommercestableComBrApiOrderIntegrationOrders: t.procedure
    .input(
      type({
        'an?': 'string',
        accountName: 'string',
        affiliateId: 'string',
        allowFranchises: type('boolean').describe(
          'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
        ),
        clientProfileData: ClientProfileDataSchema,
        'connectorEndpoint?': type('string').describe(
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        ),
        'connectorName?': type('string').describe(
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        ),
        'customData?': CustomDataSchema,
        invoiceData: InvoiceDataSchema,
        items: type(ItemSchema).array(),
        marketplaceOrderId: type('string').describe(
          "String that indicates the order's ID in the marketplace.",
        ),
        marketplaceOrderStatus: type('string').describe(
          'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
        ),
        marketplacePaymentValue: type('number.integer').describe(
          'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
        ),
        'pickupAccountName?': type('string').describe(
          'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
        ),
        shippingData: ShippingDataSchema,
      }),
    )
    .output(DeliverybysellerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus: t.procedure
    .input(
      type({
        'an?': 'string',
        accountName: 'string',
        connectorEndpoint: type('string').describe(
          "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
        ),
        connectorName: type('string').describe(
          'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
        ),
        marketplaceOrderId: type('string').describe(
          "String that indicates the order's ID in the marketplace.",
        ),
        marketplaceOrderStatus: type('string').describe(
          'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
        ),
      }),
    )
    .output(ApproveorderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrders: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        'sc?': 'string',
        affiliateId: 'string',
        clientProfileData: type({
          'corporateDocument?': type('string | null').describe(
            'Corporate document, if the customer is a legal entity.',
          ),
          'corporateName?': type('string | null').describe(
            'Company name, if the customer is a legal entity.',
          ),
          'corporatePhone?': type('string | null').describe(
            'Corporate phone number, if the customer is a legal entity.',
          ),
          document: type('string').describe(
            'Document informed by the customer. Validation depends on the country.',
          ),
          documentType: type('string').describe('Type of the document informed by the customer.'),
          email: type('string').describe("Customer's email address."),
          firstName: type('string').describe("Customer's first name."),
          'isCorporate?': type('boolean | null').describe(
            '`true` if the customer is a legal entity.',
          ),
          lastName: type('string').describe("Customer's last name."),
          'phone?': type('string').describe("Customer's phone number."),
          'stateInscription?': type('string | null').describe(
            'State inscription, if the customer is a legal entity.',
          ),
          'tradeName?': type('string | null').describe(
            'Trade name, if the customer is a legal entity.',
          ),
        }).describe("Customer's profile information."),
        'isCreatedAsync?': type('boolean').describe(
          'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
        ),
        items: type(
          type({
            'attachments?': type('string[]').describe(
              'Array containing information on attachments.',
            ),
            'bundleItems?': type(
              type({
                'id?': type('number.integer').describe('Service identifier.'),
                'name?': type('string').describe('Service name.'),
                'price?': type('number.integer').describe(
                  'Service price. The last two digits are the cents.',
                ),
                'type?': type('string').describe('Service type.'),
              }),
            )
              .array()
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
            'commission?': type('number.integer').describe('Comission.'),
            'freightCommission?': type('number.integer').describe('Freight comission'),
            id: type('string').describe('The SKU ID.'),
            'isGift?': type('boolean').describe('Indicates whether the order is a gift.'),
            'itemAttachment?': type({
              'content?': type('string').describe(
                'Content referring to the customization requested by the customer.',
              ),
              'name?': type('string').describe('Attachment name.'),
            }).describe('Item attachment.'),
            'measurementUnit?': type('string').describe('SKU measurement unit.'),
            'price?': type('number.integer').describe(
              'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
            ),
            'priceTags?': type(
              type({
                'identifier?': type('string').describe('Price tag identifier.'),
                'isPercentual?': type('boolean').describe(
                  '`true` if price tag value is applied through a percentage.',
                ),
                'name?': type('string').describe('Price tag name.'),
                'rawValue?': type('number.integer').describe('Price tag value.'),
                'value?': type('number.integer').describe('Price tag raw value.'),
              }),
            )
              .array()
              .describe(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The quantity of items of this specific SKU in the cart to be simulated.',
            ),
            seller: type('string').describe(
              'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
            ),
            'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
          }),
        )
          .array()
          .describe("Array of objects containing information on each of the order's items."),
        'marketingData?': type({
          'utmCampaign?': type('string').describe('UTM campaign'),
          'utmMedium?': type('string').describe('UTM medium.'),
          'utmSource?': type('string').describe('UTM source.'),
          'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
          'utmiPage?': type('string').describe('utmi_page (internal utm)'),
          'utmiPart?': type('string').describe('utmi_part (internal utm)'),
        }),
        marketplaceOrderId: type('string').describe('ID of the order in the marketplace.'),
        marketplacePaymentValue: type('number.integer').describe(
          'Value of the payment made to the marketplace.',
        ),
        marketplaceServicesEndpoint: type('string').describe(
          'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
        ),
        'openTextField?': type('string').describe(
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        ),
        'paymentData?': type(type({}))
          .or('null')
          .describe(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        shippingData: type({
          'address?': type({
            'addressId?': type('string').describe('Address ID.'),
            addressType: type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`, among others.',
            ),
            city: type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address in case it applies.',
            ),
            country: type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('string[]').describe(
              'Array with two strings with geocoordinates, first latitude, then longitude.',
            ),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            number: type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            postalCode: type('string').describe('Postal Code. Validation depends on the country.'),
            receiverName: type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            state: type('string').describe('State of the shipping address.'),
            street: type('string').describe('Street of the shipping address.'),
          }).describe('Shipping address.'),
          'logisticsInfo?': type(
            type({
              'deliveryWindow?': type({
                'endDateUtc?': type('string').describe(
                  'Delivery window ending day and time in UTC.',
                ),
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                'price?': type('number.integer').describe('Delivery window price.'),
                'startDateUtc?': type('string').describe(
                  'Delivery window starting day and time in UTC.',
                ),
                'tax?': type('number.integer').describe('Delivery window tax.'),
              }).describe(
                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
              ),
              itemIndex: type('number.integer').describe(
                'Index of the item in the `items` array, starting from 0.',
              ),
              'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
              price: type('number.integer').describe(
                "Shipping price for the item. Does not account for the whole order's shipping price.",
              ),
              selectedSla: type('string').describe('Selected shipping option'),
              'shippingEstimate?': type('string').describe(
                'Estimated time until delivery for the item.',
              ),
            }),
          )
            .array()
            .describe('Array of objects containing logistics information of each item.'),
          'updateStatus?': type('string').describe(
            'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
          ),
        }).describe('Shipping information.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        orderId: 'string',
        'sc?': 'string',
        affiliateId: 'string',
        'marketplaceOrderId?': type('string').describe(
          'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrderFormsSimulation: t.procedure
    .input(
      type({
        fulfillmentEndpoint: 'string',
        'country?': type('string').describe(
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'geoCoordinates?': type('string[]').describe(
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
        ),
        'items?': type(FulfillmentItemSchema).array().describe('Array containing the cart items.'),
        postalCode: type('string').describe(
          'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'sc?': type('string').describe(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
      }),
    )
    .output(
      type({
        country: type('string').describe(
          'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
        ),
        items: type(
          type({
            id: type('string').describe('SKU ID'),
            listPrice: type('number.integer').describe(
              'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
            ),
            measurementUnit: type('string').describe('SKU’s measurement unit.'),
            merchantName: type('string').describe(
              'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
            ),
            offerings: type(
              type({
                id: type('string').describe('Service ID.'),
                name: type('string').describe('Service name.'),
                price: type('number.integer').describe(
                  'Service price. The last two digits are the cents.',
                ),
                type: type('string').describe('Type of the service.'),
              }).describe(
                'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
              ),
            )
              .array()
              .describe(
                'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
              ),
            price: type('number.integer').describe(
              'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
            ),
            priceTags: type(type('string').describe('Promotions applied to the SKU.'))
              .array()
              .describe('List with the promotions applied to the SKU.'),
            priceValidUntil: type('string | null').describe(
              'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
            ),
            quantity: type('number.integer').describe(
              'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
            ),
            requestIndex: type('number.integer').describe(
              'Position of this item in the original array (request).',
            ),
            seller: type('string').describe(
              'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
            ),
            unitMultiplier: type('number.integer').describe(
              'SKU unit multiplier. The default value is 1.',
            ),
          }).describe('Contains the data about each SKU in the cart.'),
        )
          .array()
          .describe('Contains the data about each SKU in the cart.'),
        logisticsInfo: type(
          type({
            deliveryChannels: type(
              type({
                id: type('string').describe(
                  'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                ),
                stockBalance: type('number.integer').describe(
                  'Stock balance for the channel type selected in the previous field.',
                ),
              }).describe('Object containing ID and stockbalance of each delivery channel.'),
            )
              .array()
              .describe('Array contains the stock balance for each channel.'),
            itemIndex: type('number.integer').describe(
              'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
            ),
            quantity: type('number.integer').describe(
              'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
            ),
            shipsTo: type(type('string').describe('Array of country codes'))
              .array()
              .describe('ISO 3-digit code of the countries to where the SKU is delivered.'),
            slas: type(
              type({
                availableDeliveryWindows: type(
                  type({
                    endDateUtc: type('string').describe('End date of the delivery window.'),
                    price: type('number.integer').describe(
                      'Extra price for scheduled delivery. The last two digits are the cents.',
                    ),
                    startDateUtc: type('string').describe('Start date of the delivery window.'),
                  }).describe('Object with delivery windows information.'),
                )
                  .array()
                  .describe('Contains the delivery windows available for the SLA.'),
                deliveryChannel: type('string').describe(
                  'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                ),
                id: type('string').describe('Identifier of the delivery method.'),
                name: type('string').describe('Name of the delivery method.'),
                pickupStoreInfo: type(
                  type({
                    additionalInfo: type('string').describe(
                      'Description or extra information about the pickup point.',
                    ),
                    address: type({
                      addressId: type('string').describe('Identifies the pickup point.'),
                      addressType: type('string').describe('The possible value is pickup.'),
                      city: type('string').describe("Pickup point's city."),
                      complement: type('string').describe(
                        'Complement of the pickup point address.',
                      ),
                      country: type('string').describe(
                        '3-digit ISO code of the country where the pickup point is located.',
                      ),
                      geoCoordinates: type(
                        type('number').describe(
                          'Contains the geographic coordinates of the pickup point.',
                        ),
                      )
                        .array()
                        .describe('Contains the geographic coordinates of the pickup point.'),
                      neighborhood: type('string').describe(
                        'Neighborhood where the pickup point is located.',
                      ),
                      number: type('string').describe('Address number of the pickup point.'),
                      postalCode: type('string').describe(
                        'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                      ),
                      receiverName: type('string | null').describe(
                        'Name of the person who will receive the product. May be sent as `null`.',
                      ),
                      reference: type('string | null').describe(
                        'A reference for the pickup point address. ',
                      ),
                      state: type('string').describe("Pickup point's state."),
                      street: type('string').describe('Street where the pickup point is located.'),
                    }).describe('Address data of the pickup point.'),
                    friendlyName: type('string').describe('Friendly name of the pickup point.'),
                    isPickupStore: type('boolean').describe('`true` if it is a pickup point.'),
                  }),
                )
                  .or('null')
                  .describe(
                    'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                  ),
                price: type('number.integer').describe(
                  'Delivery price. The two last digits are the cents.',
                ),
                shippingEstimate: type('string').describe(
                  'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                ),
              }).describe('Object with delivery methods information.'),
            )
              .array()
              .describe('Contains the available delivery methods.'),
            stockBalance: type('number.integer').describe('Stock balance of the SKU.'),
          }).describe('An explanation about the purpose of this instance.'),
        )
          .array()
          .describe(
            'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
          ),
        postalCode: type('string').describe(
          'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
      }).describe('Expected response body of fulfillment simulation'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrders: t.procedure
    .input(
      type({
        fulfillmentEndpoint: 'string',
        'clientProfileData?': type({
          'corporateDocument?': type('string | null').describe(
            'Corporate document, if the customer is a legal entity.',
          ),
          'corporateName?': type('string | null').describe(
            'Company name, if the customer is a legal entity.',
          ),
          'corporatePhone?': type('string | null').describe(
            'Corporate phone number, if the customer is a legal entity.',
          ),
          document: type('string').describe('Document number informed by the customer.'),
          documentType: type('string').describe('Type of the document informed by the customer.'),
          email: type('string').describe("Customer's email address."),
          firstName: type('string').describe("Customer's first name."),
          isCorporate: type('boolean | null').describe('`true` if the customer is a legal entity.'),
          lastName: type('string').describe("Customer's last name."),
          'phone?': type('string').describe("Customer's phone number."),
          'stateInscription?': type('string | null').describe(
            'State inscription, if the customer is a legal entity.',
          ),
          'tradeName?': type('string | null').describe(
            'Trade name, if the customer is a legal entity.',
          ),
        }).describe("Customer's profile information."),
        'items?': type(
          type({
            'attachments?': type('unknown[]').describe(
              'Array containing information on attachments.',
            ),
            'bundleItems?': type(BundleItemsItemSchema)
              .array()
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
            'commission?': type('number.integer').describe('Comission.'),
            'freightCommission?': type('number.integer').describe('Freight comission.'),
            'id?': type('string').describe('SKU ID.'),
            'isGift?': type('boolean').describe('`true` if the item is a gift.'),
            'itemsAttachment?': type(ItemAttachmentSchema)
              .array()
              .describe('Attachments sold with the SKU.'),
            'measurementUnit?': type('string').describe('SKU measurement unit.'),
            'price?': type('number.integer').describe(
              'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
            ),
            'priceTags?': type(
              type({
                'identifier?': type('string').describe('Price tag identifier.'),
                'isPercentual?': type('boolean').describe(
                  '`true` if price tag value is applied through a percentage.',
                ),
                'name?': type('string').describe('Price tag name.'),
                'rawValue?': type('number.integer').describe('Price tag value.'),
                'value?': type('number.integer').describe('Price tag raw value.'),
              }),
            )
              .array()
              .describe(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            'quantity?': type('number.integer').describe('Quantity of the item.'),
            'seller?': type('string').describe('ID of the seller registered in VTEX.'),
            'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
          }),
        )
          .array()
          .describe('Array of objects containing data about each SKU in the cart.'),
        'marketingData?': type({
          'utmCampaign?': type('string').describe('UTM campaign'),
          'utmMedium?': type('string').describe('UTM medium.'),
          'utmSource?': type('string').describe('UTM source.'),
          'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
          'utmiPage?': type('string').describe('utmi_page (internal utm)'),
          'utmiPart?': type('string').describe('utmi_part (internal utm)'),
        }).describe(
          'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
        ),
        'marketplaceOrderId?': type('string').describe('Identifies the order in the marketplace.'),
        'marketplacePaymentValue?': type('number.integer').describe(
          'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
        ),
        'marketplaceServicesEndpoint?': type('string').describe(
          'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
        ),
        'openTextField?': type('string').describe(
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        ),
        'paymentData?': type(type({}))
          .or('null')
          .describe(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        'shippingData?': type({
          'address?': type({
            'addressId?': type('string').describe('Address ID.'),
            addressType: type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`, among others.',
            ),
            city: type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address in case it applies.',
            ),
            country: type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('string[]').describe(
              'Array with two strings with geocoordinates, first latitude, then longitude.',
            ),
            neighborhood: type('string').describe('Neighborhood of the shipping address.'),
            number: type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            postalCode: type('string').describe('Postal Code.'),
            receiverName: type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            state: type('string').describe('State of the shipping address.'),
            street: type('string').describe('Street of the shipping address.'),
          }).describe('Shipping address.'),
          'logisticsInfo?': type(
            type({
              'deliveryWindow?': type({
                'endDateUtc?': type('string').describe(
                  'Scheduled delivery window end date in UTC.',
                ),
                'listPrice?': type('number').describe('Scheduled delivery window list price.'),
                'startDateUtc?': type('string').describe(
                  'Scheduled delivery window start date in UTC.',
                ),
              }).describe('Scheduled delivery window information, in case it applies to the item.'),
              itemIndex: type('number.integer').describe(
                'Index of the item in the `items` array, starting from 0.',
              ),
              'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
              price: type('number.integer').describe(
                "Shipping price for the item. Does not account for the whole order's shipping price.",
              ),
              selectedSla: type('string').describe('Selected shipping option'),
              'shippingEstimate?': type('string').describe(
                'Estimated time until delivery for the item.',
              ),
            }),
          )
            .array()
            .describe('Array of objects containing logistics information of each item.'),
          'updateStatus?': type('string').describe(
            'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
          ),
        }).describe('Shipping information.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersOrderIdCancel: t.procedure
    .input(
      type({
        fulfillmentEndpoint: 'string',
        orderId: 'string',
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill: t.procedure
    .input(
      type({
        fulfillmentEndpoint: 'string',
        sellerOrderId: 'string',
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel: t.procedure
    .input(
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        reason: type('string').describe("Insert here the reason for the order's cancellation."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice: t.procedure
    .input(
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        'courier?': type('string').describe('Courier, if available on invoice.'),
        invoiceNumber: type('string').describe('Invoice number'),
        'invoiceValue?': type('number.integer').describe('Invoice value.'),
        'issuanceDate?': type('string').describe('Issuance date.'),
        items: type(
          type({
            id: type('string').describe('SKU ID.'),
            price: type('number.integer').describe('Price of the item.'),
            quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
          }).describe(''),
        )
          .array()
          .describe('Array containing the order items.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
        type: type('string').describe(
          'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
        'courier?': type('string').describe('Courier.'),
        'dispatchedDate?': type('string').describe('Date of order dispatch.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking:
    t.procedure
      .input(
        type({
          marketplaceServicesEndpoint: 'string',
          marketplaceOrderId: 'string',
          invoiceNumber: 'string',
          'events?': type(
            type({
              'city?': type('string').describe('City where the event ocurred.'),
              'date?': type('string').describe('Date when event ocurred.'),
              'description?': type('string').describe('Description of the event.'),
              'state?': type('string').describe('State where the event ocurred.'),
            }),
          )
            .array()
            .describe('Array containing information on each tracking event received.'),
          isDelivered: type('boolean').describe(
            'Indicates if order has been delivered. `false` if it is in transit.',
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
