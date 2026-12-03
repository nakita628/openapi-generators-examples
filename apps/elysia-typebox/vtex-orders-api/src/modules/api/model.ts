import { t, type UnwrapSchema } from 'elysia'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  GetfeedorderstatusSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
} from '../../components/schemas'

export const ApiModel = {
  GetWindowToChangeSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateWindowToChangeSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateWindowToChangeSellerBody: t.Object({
    waitingTime: t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
    }),
  }),
  StatusCompletedHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  StatusInProgressHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetfeedorderstatusQuery: t.Object({ maxLot: t.String({ default: '{{maxLot}}' }) }),
  GetfeedorderstatusHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  ListOrdersQuery: t.Object({
    orderBy: t.Optional(t.String({ default: 'v502556llux-01,asc' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
    f_creationDate: t.String({
      default: 'creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]',
    }),
    f_hasInputInvoice: t.Optional(t.Boolean({ default: false })),
    q: t.Optional(
      t.String({
        default:
          '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
      }),
    ),
    utc: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -2000 }),
    ),
    f_shippingEstimate: t.Optional(t.String({ default: '0.days' })),
    f_invoicedDate: t.Optional(
      t.String({ default: 'invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]' }),
    ),
    f_authorizedDate: t.Optional(
      t.String({ default: 'creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]' }),
    ),
    f_UtmSource: t.Optional(t.String({ default: 'christmas_campaign' })),
    f_sellerNames: t.Optional(t.String({ default: 'SellerName' })),
    f_callCenterOperatorName: t.Optional(t.String({ default: 'Operator%20Name' })),
    f_salesChannel: t.Optional(t.String({ default: 'Main' })),
    salesChannelId: t.Optional(t.String({ default: '1' })),
    f_affiliateId: t.Optional(t.String({ default: 'WLM' })),
    f_status: t.Optional(t.String({ default: 'ready-for-handling' })),
    incompleteOrders: t.Optional(t.Boolean({ default: true })),
    f_paymentNames: t.Optional(t.String({ default: 'Visa' })),
    f_RnB: t.Optional(t.String({ default: 'Free+Shipping' })),
    searchField: t.Optional(
      t.String({
        default:
          "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
      }),
    ),
    f_isInstore: t.Optional(t.Boolean({ default: true })),
  }),
  ListOrdersHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetOrderParams: t.Object({ orderId: t.String({ example: '1172452900788-01 or seq501456' }) }),
  GetOrderHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetOrderResponse200: t.Object(
    {
      affiliateId: t.Optional(
        t.String({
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
        t.Union([
          t.String({ description: 'User that approved the order, in case of manual approval.' }),
          t.Null(),
        ]),
      ),
      authorizedDate: t.Optional(
        t.String({ description: 'Date in which the order was authorized in UTC.' }),
      ),
      callCenterOperatorData: t.Optional(t.Union([t.String(), t.Null()])),
      cancelReason: t.Optional(
        t.Union([t.String({ description: 'Reason for cancelation.' }), t.Null()]),
      ),
      cancelledBy: t.Optional(
        t.Union([t.String({ description: 'User that canceled the order.' }), t.Null()]),
      ),
      changesAttachment: t.Optional(ChangesAttachmentSchema),
      clientProfileData: t.Optional(ClientProfileDataSchema),
      commercialConditionData: t.Optional(t.Union([t.String(), t.Null()])),
      creationDate: t.Optional(t.Union([t.String({ description: 'Creation date.' }), t.Null()])),
      customData: t.Optional(t.Union([t.String(), t.Null()])),
      emailTracked: t.Optional(t.String({ description: 'Email tracked.' })),
      followUpEmail: t.Optional(t.String()),
      giftRegistryData: t.Optional(t.Union([t.String(), t.Null()])),
      hostname: t.Optional(t.String()),
      invoiceData: t.Optional(
        t.Union([
          t.Object({}, { description: "Information pertinent to the order's invoice." }),
          t.Null(),
        ]),
      ),
      invoicedDate: t.Optional(
        t.Union([
          t.String({ description: 'Date in which the order was invoiced in UTC.' }),
          t.Null(),
        ]),
      ),
      isCheckedIn: t.Optional(
        t.Boolean({ description: 'Indicates whether client is checked in.' }),
      ),
      isCompleted: t.Optional(t.Boolean()),
      items: t.Optional(
        t.Array(
          t.Object({
            additionalInfo: t.Optional(
              t.Object(
                {
                  brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                  brandName: t.Optional(t.String({ description: 'Brand name.' })),
                  dimension: t.Optional(
                    t.Object(
                      {
                        cubicweight: t.Optional(
                          t.Number({ description: "The item's cubic weight." }),
                        ),
                        height: t.Optional(t.Number({ description: "The item's height." })),
                        length: t.Optional(t.Number({ description: "The item's length." })),
                        weight: t.Optional(t.Number({ description: "The item's weight." })),
                        width: t.Optional(t.Number({ description: "The item's width." })),
                      },
                      { description: 'Dimension of the item.' },
                    ),
                  ),
                  offeringInfo: t.Optional(
                    t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                  ),
                  offeringType: t.Optional(
                    t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                  ),
                  offeringTypeId: t.Optional(
                    t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                  ),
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
            ean: t.Optional(
              t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
            ),
            id: t.Optional(t.String({ description: 'ID.' })),
            imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
            isGift: t.Optional(
              t.Union([t.Boolean({ description: 'Indicates whether item is a gift.' }), t.Null()]),
            ),
            listPrice: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
                t.Null(),
              ]),
            ),
            manualPrice: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
                t.Null(),
              ]),
            ),
            manualPriceAppliedBy: t.Optional(
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
            ),
            manufacturerCode: t.Optional(t.String({ description: 'Manufacturer code.' })),
            measurementUnit: t.Optional(t.String({ description: 'Measurement unit' })),
            modalType: t.Optional(t.String({ description: 'Modal type.' })),
            name: t.Optional(t.String({ description: 'Name.' })),
            parentAssemblyBinding: t.Optional(
              t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
            ),
            parentItemIndex: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
                t.Null(),
              ]),
            ),
            preSaleDate: t.Optional(
              t.Union([t.String({ description: 'Presale date.' }), t.Null()]),
            ),
            price: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                t.Null(),
              ]),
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
              t.Union([t.String({ description: 'Price expiration date and time.' }), t.Null()]),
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
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
                t.Null(),
              ]),
            ),
            seller: t.Optional(t.String({ description: 'Seller.' })),
            sellerChain: t.Optional(
              t.Array(t.String({ description: 'Seller.' }), {
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                }),
                t.Null(),
              ]),
            ),
            skuName: t.Optional(t.String({ description: 'SKU name.' })),
            tax: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
                t.Null(),
              ]),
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
        t.Union([t.String({ description: 'Date of last change.' }), t.Null()]),
      ),
      lastMessage: t.Optional(t.Union([t.String(), t.Null()])),
      marketingData: t.Optional(t.Union([t.String(), t.Null()])),
      marketplace: t.Optional(MarketplaceSchema),
      marketplaceItems: t.Optional(t.Array(t.String(), { description: 'Marketplace items.' })),
      marketplaceOrderId: t.Optional(
        t.Union([t.String({ description: 'ID of the order in the marketplace.' }), t.Null()]),
      ),
      marketplaceServicesEndpoint: t.Optional(
        t.Union([
          t.String({ description: 'Marketplace endpoint for post purchase communication.' }),
          t.Null(),
        ]),
      ),
      merchantName: t.Optional(t.Union([t.String({ description: 'Merchant name.' }), t.Null()])),
      openTextField: t.Optional(t.Union([t.String(), t.Null()])),
      orderFormId: t.Optional(t.String()),
      orderGroup: t.Optional(t.Union([t.String({ description: 'Order group.' }), t.Null()])),
      orderId: t.Optional(t.String({ description: 'Order ID.' })),
      origin: t.Optional(t.Union([t.String({ description: 'Origin.' }), t.Null()])),
      packageAttachment: t.Optional(
        t.Object(
          {
            packages: t.Optional(
              t.Array(
                t.Object({
                  cfop: t.Optional(t.String({ description: 'Fiscal operation code.' })),
                  courier: t.Optional(
                    t.String({
                      description: 'The name of the carrier responsible for delivering the order.',
                    }),
                  ),
                  courierStatus: t.Optional(t.String({ description: 'Courier status.' })),
                  embeddedInvoice: t.Optional(t.String({ description: 'Embedded voice in XML.' })),
                  invoiceKey: t.Optional(t.String({ description: 'Invoice key.' })),
                  invoiceNumber: t.Optional(
                    t.String({ description: 'Number that identifies the invoice.' }),
                  ),
                  invoiceUrl: t.Optional(
                    t.Union([t.String({ description: 'Invoice URL.' }), t.Null()]),
                  ),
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
                        description: t.Optional(t.String({ description: 'Description.' })),
                        itemIndex: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Item index in reference to the position of the item in the `items` array.',
                          }),
                        ),
                        price: t.Optional(
                          t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                        ),
                        quantity: t.Optional(
                          t.Integer({ maximum: 9007199254740991, description: 'Quantity.' }),
                        ),
                        unitMultiplier: t.Optional(t.Number({ description: 'Unit multiplier.' })),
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
                  trackingNumber: t.Optional(
                    t.String({
                      description:
                        'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                    }),
                  ),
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
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      salesChannel: t.Optional(t.Union([t.String({ description: 'Sales channel.' }), t.Null()])),
      sellerOrderId: t.Optional(t.Union([t.String({ description: 'Seller order ID.' }), t.Null()])),
      sellers: t.Optional(t.Array(SellerSchema, { description: '' })),
      sequence: t.Optional(t.Union([t.String({ description: 'Sequence number.' }), t.Null()])),
      shippingData: t.Optional(ShippingDataSchema),
      status: t.Optional(t.String({ description: 'Status in the order workflow.' })),
      statusDescription: t.Optional(
        t.String({
          description: '`Deprecated`. Status description which is displayed on the Admin panel.',
        }),
      ),
      storePreferencesData: t.Optional(StorePreferencesDataSchema),
      totals: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: "Order's total ID." })),
            name: t.Optional(t.String({ description: "Order's total name." })),
            value: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: "Order's total value.",
              }),
            ),
          }),
          { description: "Information on each of the order's totals." },
        ),
      ),
      value: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Value in cents.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      example: {
        affiliateId: '',
        allowCancellation: false,
        allowEdition: false,
        approvedBy: "Person's name",
        authorizedDate: '2019-01-28T20:33:04+00:00',
        callCenterOperatorData: null,
        cancelReason: 'Explanation for cancellation',
        cancelledBy: "Person's name",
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
            assemblies: [],
            attachmentOfferings: [
              {
                name: 'vtex.subscription.weekly',
                required: false,
                schema: {
                  'vtex.subscription.key.frequency': {
                    Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                    MaximumNumberOfCharacters: 7,
                  },
                },
              },
            ],
            attachments: [],
            bundleItems: [],
            callCenterOperator: 'callCenterOp5473869',
            commission: 0,
            components: [],
            costPrice: 52,
            detailUrl: '/bay-max-9429485/p',
            ean: '21394871239',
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
            priceDefinitions: {
              calculatedSellingPrice: 99,
              sellingPrices: [{ quantity: 1, value: 99 }],
              total: 99,
            },
            priceTags: [],
            priceValidUntil: null,
            productId: '9429485',
            quantity: 1,
            refId: 'BIGHEROBML',
            rewardValue: 0,
            seller: '1',
            sellerSku: '1234568358',
            sellingPrice: 3290,
            serialNumbers: '3',
            shippingPrice: null,
            tax: 0,
            taxCode: null,
            uniqueId: '87F0945396994B349158C7D9C9941442',
            unitMultiplier: 1,
          },
        ],
        lastChange: '2019-02-06T20:46:11.7010747+00:00',
        lastMessage: null,
        marketingData: 'marketing data',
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
                  accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                  bankIssuedInvoiceBarCodeNumber: '325349573975945245345439573421443986734065',
                  bankIssuedInvoiceBarCodeType: 'i25',
                  bankIssuedInvoiceIdentificationNumber:
                    '23797770100000019003099260100022107500729050',
                  bankIssuedInvoiceIdentificationNumberFormatted:
                    '32534.95739 75945.24534 54395.734214 5',
                  billingAddress: {},
                  cardHolder: null,
                  cardNumber: null,
                  connectorResponses: {
                    Message: 'logMessage',
                    ReturnCode: '200',
                    Tid: '94857956',
                    authId: '857956',
                  },
                  cvv2: null,
                  dueDate: '2019-02-02',
                  expireMonth: null,
                  expireYear: null,
                  firstDigits: null,
                  giftCardAsDiscount: false,
                  giftCardCaption: null,
                  giftCardId: null,
                  giftCardName: null,
                  giftCardProvider: 'presentCard',
                  group: 'bankInvoice',
                  id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                  installments: 1,
                  koinUrl: 'koinURL',
                  lastDigits: null,
                  parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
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
        sellers: [
          {
            fulfillmentEndpoint:
              'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
            id: '1',
            logo: 'https://sellersLogo/images.png',
            name: 'Loja do Suporte',
          },
        ],
        sequence: '502556',
        shippingData: {
          address: {
            addressId: '-1425945657910',
            addressType: 'residential',
            city: 'Rio de Janeiro',
            complement: '3',
            country: 'BRA',
            entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
            geoCoordinates: [],
            neighborhood: 'Botafogo',
            number: '300',
            postalCode: '22250-040',
            receiverName: 'Rodrigo Cunha',
            reference: null,
            state: 'RJ',
            street: 'Praia de Botafogo',
            versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
          },
          id: 'shippingData',
          logisticsInfo: [
            {
              addressId: '-1425945657910',
              deliveryChannel: 'delivery',
              deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
              deliveryCompany: 'Todos os CEPS',
              deliveryIds: [
                {
                  accountCarrierName: 'recorrenciaqa',
                  courierId: '197a56f',
                  courierName: 'Todos os CEPS',
                  dockId: '1',
                  kitItemDetails: [],
                  quantity: 1,
                  warehouseId: '1_1',
                },
              ],
              deliveryWindow: null,
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              itemIndex: 0,
              listPrice: 1160,
              lockTTL: '10d',
              pickupPointId: '1_VTEX-RJ',
              pickupStoreInfo: {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
              },
              polygonName: 'region86',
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
                  lockTTL: '12d',
                  name: 'Normal',
                  pickupDistance: 0,
                  pickupPointId: 'store45',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region45',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Expressa',
                  lockTTL: '12d',
                  name: 'Expressa',
                  pickupDistance: 0,
                  pickupPointId: 'store45',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region45',
                  price: 1160,
                  shippingEstimate: '5bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Quebra Kit',
                  lockTTL: '12d',
                  name: 'Quebra Kit',
                  pickupDistance: 0,
                  pickupPointId: 'store45',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region45',
                  price: 1392,
                  shippingEstimate: '2bd',
                  transitTime: '3d',
                },
                {
                  deliveryChannel: 'delivery',
                  deliveryWindow: null,
                  id: 'Sob Encomenda',
                  lockTTL: '12d',
                  name: 'Sob Encomenda',
                  pickupDistance: 0,
                  pickupPointId: 'store45',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                  },
                  polygonName: 'region45',
                  price: 1392,
                  shippingEstimate: '32bd',
                  transitTime: '3d',
                },
              ],
              transitTime: '3d',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
            },
          ],
          selectedAddresses: [
            {
              addressId: '-1425945657910',
              addressType: 'residential',
              city: 'Rio de Janeiro',
              complement: '10',
              country: 'BRA',
              entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
              geoCoordinates: [],
              neighborhood: 'Botafogo',
              number: '518',
              postalCode: '22250-040',
              receiverName: 'Rodrigo Cunha',
              reference: null,
              state: 'RJ',
              street: 'Praia de Botafogo',
              versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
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
  CancelOrderParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  CancelOrderHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CancelOrderBody: t.Object({
    reason: t.Optional(
      t.String({
        description: 'Reason for cancelling the order.',
        default: 'Unexpected stock shortage',
      }),
    ),
  }),
  CancelOrderResponse200: t.Object(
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
  RegisterChangeParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  RegisterChangeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetConversationParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  GetConversationQuery: t.Object({ reason: t.Optional(t.String({ example: 'data-validation' })) }),
  GetConversationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  AddLogParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  AddLogHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InvoiceNotificationParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  InvoiceNotificationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  InvoiceNotificationResponse200: t.Object(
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
  UpdatepartialinvoiceSendTrackingNumberParams: t.Object({
    orderId: t.String({ example: '1172452900788-01' }),
    invoiceNumber: t.String({ example: '000030711' }),
  }),
  UpdatepartialinvoiceSendTrackingNumberHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateTrackingStatusParams: t.Object({
    orderId: t.String({ example: '1172452900788-01' }),
    invoiceNumber: t.String({ example: '000030711' }),
  }),
  UpdateTrackingStatusHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetPaymenttransactionParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  GetPaymenttransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  SendPaymentNotificationParams: t.Object({
    orderId: t.String({ example: '1172452900788-01' }),
    paymentId: t.String({ example: 'F5C1A4E20D3B4E07B7E871F5B5BC9F91' }),
  }),
  SendPaymentNotificationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  StartHandlingParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  StartHandlingHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  StartHandlingResponse401: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.String({
                example: 'OMS003',
                title: 'code',
                description: 'Error code in the Order Management System',
              }),
            ),
            exception: t.Optional(
              t.Union([
                t.String({ example: null, title: 'exception', description: 'Exception' }),
                t.Null(),
              ]),
            ),
            message: t.Optional(
              t.String({
                example: 'Acesso não autorizado',
                title: 'message',
                description: 'Error message',
              }),
            ),
          },
          { title: 'error', description: 'Object containing the error information' },
        ),
      ),
    },
    {
      example: { error: { code: '1', exception: null, message: 'Acesso não autorizado' } },
      description: 'Root object',
    },
  ),
  StartHandlingResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.String({
                example: 'OMS003',
                title: 'code',
                description: 'Error code in the Order Management System',
              }),
            ),
            exception: t.Optional(
              t.Union([
                t.String({ example: null, title: 'exception', description: 'Exception' }),
                t.Null(),
              ]),
            ),
            message: t.Optional(
              t.String({
                example: 'Order status should be ready-for-handling to perform this action',
                title: 'message',
                description: 'Error message',
              }),
            ),
          },
          { title: 'error', description: 'Object containing the error information' },
        ),
      ),
    },
    {
      example: {
        error: {
          code: 'OMS003',
          exception: null,
          message: 'Order status should be ready-for-handling to perform this action',
        },
      },
      description: 'Root object',
    },
  ),
  UserorderslistQuery: t.Object({
    clientEmail: t.String({ example: 'customer@mail.com' }),
    page: t.String({ example: '15' }),
    per_page: t.String({ example: '15' }),
  }),
  UserorderslistHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UserorderdetailsParams: t.Object({ orderId: t.String({ example: '1172452900788-01' }) }),
  UserorderdetailsQuery: t.Object({ clientEmail: t.String({ example: 'customer@mail.com' }) }),
  UserorderdetailsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  TestJSONataExpressionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  Getfeedorderstatus1Query: t.Object({ maxlot: t.String({ default: '{{maxLot}}' }) }),
  Getfeedorderstatus1Headers: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  Getfeedorderstatus1Response200: t.Array(GetfeedorderstatusSchema),
  CommititemfeedorderstatusHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetFeedConfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetFeedConfigurationResponse200: t.Object(
    {
      approximateAgeOfOldestMessageInSeconds: t.Optional(
        t.Number({
          description: 'Aproximate age of the oldest message in the feed, measured in seconds.',
        }),
      ),
      filter: t.Optional(
        t.Object(
          {
            disableSingleFire: t.Optional(
              t.Boolean({
                description:
                  'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
              }),
            ),
            expression: t.Optional(
              t.String({
                description:
                  'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
              }),
            ),
            status: t.Optional(
              t.Array(t.String({ description: 'Order status to be filtered in the feed.' }), {
                description:
                  'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
              }),
            ),
            type: t.Optional(
              t.String({
                description:
                  'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
              }),
            ),
          },
          { description: 'Information on how orders are filtered to show on the feed.' },
        ),
      ),
      quantity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
        }),
      ),
      queue: t.Optional(
        t.Object(
          {
            MessageRetentionPeriodInSeconds: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
              }),
            ),
            visibilityTimeoutInSeconds: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
              }),
            ),
          },
          { description: 'Information that define the functioning of the queue.' },
        ),
      ),
    },
    {
      example: {
        filter: {
          disableSingleFire: false,
          expression: 'status = "payment-pending"',
          type: 'FromOrders',
        },
        queue: { messageRetentionPeriodInSeconds: 345600, visibilityTimeoutInSeconds: 240 },
      },
    },
  ),
  FeedConfigurationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  FeedConfigurationDeleteHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetHookConfigurationQuery: t.Object({
    clientEmail: t.Optional(t.String({ example: 'customer@mail.com' })),
    page: t.Optional(t.String({ example: '10' })),
    per_page: t.Optional(t.String({ example: '15' })),
  }),
  GetHookConfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  HookConfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteHookConfigurationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
