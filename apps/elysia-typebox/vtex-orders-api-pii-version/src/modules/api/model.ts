import { t, type UnwrapSchema } from 'elysia'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
} from '../../components/schemas'

export const ApiModel = {
  ListOrders2Query: t.Object({ f_hasInputInvoice: t.Optional(t.Boolean({ default: false })) }),
  ListOrders2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  ListOrders2Body: t.Object({
    f_creationDate: t.String({
      example: 'creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]',
      description: 'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
    }),
    page: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Number of the page to be retrieved.',
    }),
    per_page: t.Integer({
      maximum: 9007199254740991,
      example: 15,
      description: 'Number of orders per page.',
    }),
    q: t.Optional(
      t.String({ example: 'Postman Test', description: 'Full-text search for the orders.' }),
    ),
  }),
  GetOrder2Params: t.Object({ orderId: t.String({ example: '70caf3941s6df1' }) }),
  GetOrder2Query: t.Object({ reason: t.Optional(t.String({ example: 'data-validation' })) }),
  GetOrder2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetOrder2Response200: t.Object(
    {
      affiliateId: t.Optional(
        t.String({
          example: 'ABC',
          description: 'Three letter code identifying the marketplace where the order was placed.',
        }),
      ),
      allowCancellation: t.Optional(
        t.Boolean({ description: 'Indicates whether cancelation is allowed for the order.' }),
      ),
      allowEdition: t.Optional(
        t.Boolean({ description: 'Indicates whether edition is allowed for the order.' }),
      ),
      approvedBy: t.Optional(
        t.String({
          example: 'alex@store.com',
          description: 'User that approved the order, in case of manual approval.',
        }),
      ),
      authorizedDate: t.Optional(
        t.String({ description: 'Date in which the order was authorized in UTC.' }),
      ),
      callCenterOperatorData: t.Optional(
        t.Union([t.String({ description: 'Call center operator data.' }), t.Null()]),
      ),
      cancelReason: t.Optional(
        t.String({ example: 'Stock shortage.', description: 'Reason for cancelation.' }),
      ),
      cancelledBy: t.Optional(
        t.String({ example: 'alex@store.com', description: 'User that canceled the order.' }),
      ),
      changesAttachment: t.Optional(ChangesAttachmentSchema),
      clientProfileData: t.Optional(ClientProfileDataSchema),
      commercialConditionData: t.Optional(
        t.Union([t.String({ description: 'Commercial condition data.' }), t.Null()]),
      ),
      creationDate: t.Optional(
        t.String({ example: '2019-01-28T20:09:43+00:00', description: 'Creation date.' }),
      ),
      customData: t.Optional(t.Union([t.String({ description: 'Custom data.' }), t.Null()])),
      emailTracked: t.Optional(
        t.String({ example: 'clark.kent@example.com', description: 'Email tracked.' }),
      ),
      followUpEmail: t.Optional(t.String({ description: 'Follow up email.' })),
      giftRegistryData: t.Optional(
        t.Union([t.String({ description: 'Gift registry data.' }), t.Null()]),
      ),
      hostname: t.Optional(t.String({ description: 'Host name.' })),
      invoiceData: t.Optional(
        t.Union([
          t.Object({}, { description: "Information pertinent to the order's invoice." }),
          t.Null(),
        ]),
      ),
      invoicedDate: t.Optional(
        t.String({ description: 'Date in which the order was invoiced in UTC.' }),
      ),
      isCheckedIn: t.Optional(
        t.Boolean({ description: 'Indicates whether client is checked in.' }),
      ),
      isCompleted: t.Optional(t.Boolean({ description: 'Indicates whether order is completed.' })),
      items: t.Optional(
        t.Array(
          t.Object({
            additionalInfo: t.Optional(
              t.Object(
                {
                  brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                  brandName: t.Optional(t.String({ description: 'Brand name.' })),
                  dimension: t.Optional(t.String({ description: 'Dimension.' })),
                  offeringInfo: t.Optional(t.String({ description: 'Offering information.' })),
                  offeringType: t.Optional(t.String({ description: 'Offering type.' })),
                  offeringTypeId: t.Optional(t.String({ description: 'Offering type ID.' })),
                },
                { description: 'Additional information.' },
              ),
            ),
            attachments: t.Optional(
              t.Array(t.String(), { description: 'Array containing information on attachments.' }),
            ),
            availability: t.Optional(t.String({ description: 'Availability' })),
            bundleItems: t.Optional(
              t.Array(
                t.Object({
                  id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Service identifier.' }),
                  ),
                  name: t.Optional(t.String({ description: 'Name.' })),
                  price: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                  ),
                  type: t.Optional(t.String({ description: 'Type' })),
                }),
                {
                  description:
                    'Information on services sold along with the SKU. Example: a gift package.',
                },
              ),
            ),
            detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
            ean: t.Optional(t.String({ description: 'European Article Number.' })),
            id: t.Optional(t.String({ description: 'ID.' })),
            imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
            isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
            listPrice: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
            ),
            manualPrice: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
            ),
            manualPriceAppliedBy: t.Optional(
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
            ),
            manufacturerCode: t.Optional(t.String({ description: 'Manufacturer code.' })),
            measurementUnit: t.Optional(t.String({ description: 'Measurement unit' })),
            modalType: t.Optional(t.String({ description: 'Modal type.' })),
            name: t.Optional(t.String({ description: 'Name.' })),
            parentAssemblyBinding: t.Optional(
              t.String({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
            ),
            preSaleDate: t.Optional(t.String({ description: 'Presale date.' })),
            price: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
            ),
            priceDefinition: t.Optional(
              t.Object(
                {
                  calculatedSellingPrice: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Calculated selling price in cents.',
                    }),
                  ),
                  sellingPrices: t.Optional(
                    t.Array(
                      t.Object({
                        quantity: t.Optional(
                          t.Integer({ maximum: 9007199254740991, description: 'Quantity.' }),
                        ),
                        value: t.Optional(
                          t.Integer({ maximum: 9007199254740991, description: 'Value in cents.' }),
                        ),
                      }),
                      { description: 'Selling prices.' },
                    ),
                  ),
                  total: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Total in cents.' }),
                  ),
                },
                { description: 'Price information.' },
              ),
            ),
            priceTags: t.Optional(
              t.Array(
                t.Object({
                  identifier: t.Optional(t.String({ description: 'Price tag identifier.' })),
                  isPercentual: t.Optional(
                    t.Boolean({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: t.Optional(t.String({ description: 'Name.' })),
                  rawValue: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Raw value.' }),
                  ),
                  value: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Value.' }),
                  ),
                }),
                {
                  description:
                    'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                },
              ),
            ),
            priceValidUntil: t.Optional(
              t.String({ description: 'Price expiration date and time.' }),
            ),
            productCategories: t.Optional(
              t.Object(
                {
                  '{ID}': t.Optional(
                    t.String({
                      description: 'Product category corresponding to the ID in the field key.',
                    }),
                  ),
                },
                { description: 'Object, where each field is an ID from `productCategoryIds.' },
              ),
            ),
            productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
            productId: t.Optional(t.String({ description: 'Product ID.' })),
            productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
            quantity: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Quantity.' }),
            ),
            refId: t.Optional(t.String({ description: 'Ref ID.' })),
            rewardValue: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
            ),
            seller: t.Optional(t.String({ description: 'Seller.' })),
            sellerChain: t.Optional(
              t.Array(t.String({ description: 'Seller.' }), {
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: t.Optional(t.String({ description: 'SKU name.' })),
            tax: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
            ),
            uniqueId: t.Optional(t.String({ description: "Order's item unique ID." })),
            unitMultiplier: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier' }),
            ),
          }),
          { description: 'Information on each item in the order.' },
        ),
      ),
      lastChange: t.Optional(
        t.String({
          example: '2019-02-06T20:46:11.7010747+00:00',
          description: 'Date of last change.',
        }),
      ),
      lastMessage: t.Optional(t.Union([t.String({ description: 'Last message.' }), t.Null()])),
      marketingData: t.Optional(t.Union([t.String({ description: 'Marketing data.' }), t.Null()])),
      marketplace: t.Optional(MarketplaceSchema),
      marketplaceItems: t.Optional(t.Array(t.String(), { description: 'Marketplace items.' })),
      marketplaceOrderId: t.Optional(
        t.String({
          example: 'ABC-v5195004lux-01',
          description: 'ID of the order in the marketplace.',
        }),
      ),
      marketplaceServicesEndpoint: t.Optional(
        t.String({
          example: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
          description: 'Marketplace endpoint for post purchase communication.',
        }),
      ),
      merchantName: t.Optional(t.String({ example: 'luxstore', description: 'Merchant name.' })),
      openTextField: t.Optional(t.Union([t.String({ description: 'Open text field.' }), t.Null()])),
      orderFormId: t.Optional(
        t.String({ description: 'ID of the shopping cart from which the order was created.' }),
      ),
      orderGroup: t.Optional(t.String({ example: '00', description: 'Order group.' })),
      orderId: t.Optional(t.String({ example: 'v5195004lux-01', description: 'Order ID.' })),
      origin: t.Optional(t.String({ example: 'Marketplace', description: 'Origin.' })),
      packageAttachment: t.Optional(
        t.Object(
          {
            packages: t.Optional(
              t.Array(
                t.Object({
                  cfop: t.Optional(t.String({ description: 'Fiscal operation code.' })),
                  courier: t.Optional(t.String({ description: 'Courier.' })),
                  courierStatus: t.Optional(t.String({ description: 'Courier status.' })),
                  embeddedInvoice: t.Optional(t.String({ description: 'Embedded voice in XML.' })),
                  invoiceKey: t.Optional(t.String({ description: 'Invoice key.' })),
                  invoiceNumber: t.Optional(t.String({ description: 'Invoice number.' })),
                  invoiceUrl: t.Optional(t.String({ description: 'Invoice URL.' })),
                  invoiceValue: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Invoice value in cents.',
                    }),
                  ),
                  issuanceDate: t.Optional(t.String({ description: 'Issuance date.' })),
                  items: t.Optional(
                    t.Array(
                      t.Object({
                        description: t.Optional(t.String({ description: 'Item description.' })),
                        itemIndex: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Item index in reference to the position of the item in the `items` array.',
                          }),
                        ),
                        price: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Item price in cents.',
                          }),
                        ),
                        quantity: t.Optional(
                          t.Integer({ maximum: 9007199254740991, description: 'Item quantity.' }),
                        ),
                        unitMultiplier: t.Optional(
                          t.Number({ description: 'Item unit multiplier.' }),
                        ),
                      }),
                      { description: 'Information on each item in the package.' },
                    ),
                  ),
                  restitutions: t.Optional(
                    t.Object(
                      {
                        refund: t.Optional(
                          t.Object(
                            {
                              items: t.Optional(
                                t.Array(
                                  t.Object({
                                    itemIndex: t.Optional(
                                      t.String({
                                        description:
                                          'Item index corresponding to the position of the item in the main `items` array.',
                                      }),
                                    ),
                                    quantity: t.Optional(
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description: 'Quantity.',
                                      }),
                                    ),
                                  }),
                                  { description: 'Information on items.' },
                                ),
                              ),
                            },
                            { description: 'Information on refunds.' },
                          ),
                        ),
                      },
                      {
                        description:
                          'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                      },
                    ),
                  ),
                  trackingNumber: t.Optional(t.String({ description: 'Tracking number.' })),
                  trackingUrl: t.Optional(t.String({ description: 'Tracking URL.' })),
                  type: t.Optional(
                    t.String({
                      description: 'Invoice type `Output` for sales and `Input` for returns.',
                    }),
                  ),
                  volumes: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Quantity of packages involved in the order.',
                    }),
                  ),
                }),
                { description: 'Information on each package.' },
              ),
            ),
          },
          { example: { packages: [] }, description: 'Package attachment.' },
        ),
      ),
      paymentData: t.Optional(PaymentDataSchema),
      ratesAndBenefitsData: t.Optional(RatesAndBenefitsDataSchema),
      roundingError: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Rounding error in cents.',
        }),
      ),
      salesChannel: t.Optional(t.String({ example: '1', description: 'Sales channel.' })),
      sellerOrderId: t.Optional(
        t.String({ example: '00-v5195004lux-01', description: 'Seller order ID.' }),
      ),
      sellers: t.Optional(
        t.Array(SellerSchema, { description: 'Array with sellers information.' }),
      ),
      sequence: t.Optional(t.String({ example: '502556', description: 'Sequence number.' })),
      shippingData: t.Optional(ShippingDataSchema),
      status: t.Optional(
        t.String({ example: 'invoiced', description: 'Status in the order workflow.' }),
      ),
      statusDescription: t.Optional(
        t.String({
          example: 'Faturado',
          description: 'Status description which is displayed on the Admin panel.',
        }),
      ),
      storePreferencesData: t.Optional(StorePreferencesDataSchema),
      totals: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String({ example: 'Discounts', description: "Order's total ID." })),
            name: t.Optional(
              t.String({ example: 'Discount total.', description: "Order's total name." }),
            ),
            value: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: 199,
                description: "Order's total value.",
              }),
            ),
          }),
          { description: "Information on each of the order's totals." },
        ),
      ),
      value: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 2499,
          description: 'Value in cents.',
        }),
      ),
    },
    {
      example: {
        affiliateId: '',
        allowCancellation: false,
        allowEdition: false,
        approvedBy: null,
        authorizedDate: '2019-01-28T20:33:04+00:00',
        callCenterOperatorData: null,
        cancelReason: null,
        cancelledBy: null,
        changesAttachment: {
          changesData: [
            {
              discountValue: 3290,
              incrementValue: 0,
              itemsAdded: [],
              itemsRemoved: [
                {
                  id: '1234568358',
                  name: 'Bay Max L',
                  price: 3290,
                  quantity: 1,
                  unitMultiplier: null,
                },
              ],
              reason: 'Blah',
              receipt: {
                date: '2019-02-06T20:46:04.4003606+00:00',
                orderId: 'v5195004lux-01',
                receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
              },
            },
          ],
          id: 'changeAttachment',
        },
        clientProfileData: {
          corporateDocument: null,
          corporateName: null,
          corporatePhone: null,
          customerClass: null,
          document: '11047867702',
          documentType: 'cpf',
          email: 'rodrigo.cunha@vtex.com.br',
          firstName: 'Rodrigo',
          id: 'clientProfileData',
          isCorporate: false,
          lastName: 'VTEX',
          phone: '+5521972321094',
          stateInscription: null,
          tradeName: null,
          userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
        },
        commercialConditionData: null,
        creationDate: '2019-01-28T20:09:43.899958+00:00',
        customData: null,
        emailTracked: 'a27499cad31f42b7a771ae34f57c8358@ct.vtex.com.br',
        followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
        giftRegistryData: null,
        hostname: 'luxstore',
        invoiceData: null,
        invoicedDate: null,
        isCheckedIn: false,
        isCompleted: true,
        items: [
          {
            additionalInfo: {
              brandId: '2000023',
              brandName: 'VTEX',
              categoriesIds: '/1/',
              commercialConditionId: '5',
              dimension: { cubicweight: 0.7031, height: 15, length: 15, weight: 15, width: 15 },
              offeringInfo: null,
              offeringType: null,
              offeringTypeId: null,
              productClusterId: '135,142',
            },
            attachments: [],
            bundleItems: [],
            commission: 0,
            components: [],
            detailUrl: '/bay-max-9429485/p',
            ean: null,
            freightCommission: 0,
            id: '1234568358',
            imageUrl:
              'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
            isGift: false,
            itemAttachment: { content: {}, name: null },
            listPrice: 3290,
            lockId: '00-v5195004lux-01',
            manualPrice: null,
            measurementUnit: 'un',
            name: 'Bay Max L',
            offerings: [],
            params: [],
            parentAssemblyBinding: null,
            parentItemIndex: null,
            preSaleDate: null,
            price: 3290,
            priceDefinitions: null,
            priceTags: [],
            priceValidUntil: null,
            productId: '9429485',
            quantity: 1,
            refId: 'BIGHEROBML',
            rewardValue: 0,
            seller: '1',
            sellerSku: '1234568358',
            sellingPrice: 3290,
            shippingPrice: null,
            tax: 0,
            taxCode: null,
            uniqueId: '87F0945396994B349158C7D9C9941442',
            unitMultiplier: 1,
          },
        ],
        lastChange: '2019-02-06T20:46:11.7010747+00:00',
        lastMessage: null,
        marketingData: null,
        marketplace: {
          baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
          isCertified: null,
          name: 'luxstore',
        },
        marketplaceItems: [],
        marketplaceOrderId: '',
        marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
        merchantName: null,
        openTextField: null,
        orderFormId: 'caae7471333e403f959fa5fd66951340',
        orderGroup: null,
        orderId: 'v5195004lux-01',
        origin: 'Marketplace',
        packageAttachment: { packages: [] },
        paymentData: {
          transactions: [
            {
              isActive: true,
              merchantName: 'luxstore',
              payments: [
                {
                  cardHolder: null,
                  cardNumber: null,
                  connectorResponses: {},
                  cvv2: null,
                  dueDate: '2019-02-02',
                  expireMonth: null,
                  expireYear: null,
                  firstDigits: null,
                  giftCardCaption: null,
                  giftCardId: null,
                  giftCardName: null,
                  group: 'bankInvoice',
                  id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                  installments: 1,
                  lastDigits: null,
                  paymentSystem: '6',
                  paymentSystemName: 'Boleto Bancário',
                  redemptionCode: null,
                  referenceValue: 4450,
                  tid: null,
                  url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                  value: 4450,
                },
              ],
              transactionId: '418213DE29634837A63DD693A937A696',
            },
          ],
        },
        ratesAndBenefitsData: { id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] },
        roundingError: 0,
        salesChannel: '1',
        sellerOrderId: '00-v5195004lux-01',
        sellers: [{ id: '1', logo: '', name: 'Loja do Suporte' }],
        sequence: '502556',
        shippingData: {
          address: {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '3',
            country: 'BRA',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '300',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
          },
          id: 'shippingData',
          logisticsInfo: [
            {
              addressId: '-1425945657910',
              deliveryChannel: 'delivery',
              deliveryCompany: 'Todos os CEPS',
              deliveryIds: [
                {
                  courierId: '197a56f',
                  courierName: 'Todos os CEPS',
                  dockId: '1',
                  quantity: 1,
                  warehouseId: '1_1',
                },
              ],
              deliveryWindow: null,
              itemIndex: 0,
              listPrice: 1160,
              lockTTL: '10d',
              pickupStoreInfo: {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
              },
              polygonName: null,
              price: 1160,
              selectedSla: 'Normal',
              sellingPrice: 1160,
              shippingEstimate: '5bd',
              shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
              shipsTo: ['BRA'],
              slas: [
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Normal',
                  name: 'Normal',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: null,
                  price: 1160,
                  shippingEstimate: '5bd',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Expressa',
                  name: 'Expressa',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: null,
                  price: 1160,
                  shippingEstimate: '5bd',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Quebra Kit',
                  name: 'Quebra Kit',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: null,
                  price: 1392,
                  shippingEstimate: '2bd',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Sob Encomenda',
                  name: 'Sob Encomenda',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: null,
                  price: 1392,
                  shippingEstimate: '32bd',
                },
              ],
            },
          ],
          selectedAddresses: [
            {
              addressId: '-1425945657910',
              addressType: 'residential',
              city: 'Rio de Janeiro',
              complement: '10',
              country: 'BRA',
              geoCoordinates: [],
              neighborhood: 'Botafogo',
              number: '518',
              postalCode: '22250-040',
              receiverName: 'Rodrigo Cunha',
              reference: null,
              state: 'RJ',
              street: 'Praia de Botafogo',
            },
          ],
          trackingHints: null,
        },
        status: 'handling',
        statusDescription: 'Preparando Entrega',
        storePreferencesData: {
          countryCode: 'BRA',
          currencyCode: 'BRL',
          currencyFormatInfo: {
            CurrencyDecimalDigits: 2,
            CurrencyDecimalSeparator: ',',
            CurrencyGroupSeparator: '.',
            CurrencyGroupSize: 3,
            StartsWithCurrencySymbol: true,
          },
          currencyLocale: 1046,
          currencySymbol: 'R$',
          timeZone: 'E. South America Standard Time',
        },
        totals: [
          { id: 'Items', name: 'Total dos Itens', value: 3290 },
          { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
          { id: 'Shipping', name: 'Total do Frete', value: 1160 },
          { id: 'Tax', name: 'Total da Taxa', value: 0 },
          { id: 'Change', name: 'Total das mudanças', value: -3290 },
        ],
        value: 1160,
      },
      title: '',
    },
  ),
  StartHandling2Params: t.Object({ orderId: t.String({ example: '70caf3941s6df1' }) }),
  StartHandling2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CancelOrder2Params: t.Object({ orderId: t.String({ example: '70caf3941s6df1' }) }),
  CancelOrder2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CancelOrder2Body: t.Object({
    reason: t.Optional(
      t.String({
        example: 'Unexpected stock shortage',
        description: 'Reason for cancelling the order.',
      }),
    ),
  }),
  CancelOrder2Response200: t.Object(
    {
      date: t.Optional(
        t.String({ description: 'Date and time when the notification was received.' }),
      ),
      orderId: t.Optional(t.String({ description: 'Identification of the order in the seller.' })),
      receipt: t.Optional(
        t.String({ description: 'Protocol code generated by the update. It may be `null`.' }),
      ),
    },
    {
      example: {
        date: '2014-02-07T15:22:56.7612218-02:00',
        orderId: '123543123',
        receipt: '38e0e47da2934847b489216d208cfd91',
      },
    },
  ),
  InvoiceNotification2Params: t.Object({ orderId: t.String({ example: '70caf3941s6df1' }) }),
  InvoiceNotification2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  InvoiceNotification2Response200: t.Object(
    {
      date: t.Optional(
        t.String({ description: 'Date and time when the notification was received.' }),
      ),
      orderId: t.Optional(t.String({ description: 'Identification of the order in the seller.' })),
      receipt: t.Optional(
        t.String({ description: 'Protocol code generated by the update. It may be `null`.' }),
      ),
    },
    {
      example: {
        date: '2014-02-07T15:22:56.7612218-02:00',
        orderId: '123543123',
        receipt: '38e0e47da2934847b489216d208cfd91',
      },
    },
  ),
  SendPaymentNotification2Params: t.Object({
    orderId: t.String({ example: '70caf3941s6df1' }),
    paymentId: t.String({ example: '45hsfg5jkyu1384jdsfgh654sfgj1' }),
  }),
  SendPaymentNotification2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
