import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountableSchema,
  AddressSchema,
  AvailableSalesChannelSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  GroupsSchema,
  UpsertMappingRequestSchema,
} from '../components'

const t = initTRPC.create()

export const sellerRegisterRouter = t.router({
  getSellerRegisterPvtSellerLeads: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        isConnected: 'string',
        search: 'string',
        status: 'string',
        orderBy: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellerLeads: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        accountId: type('string').describe("Marketplace's account ID"),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: type('string').describe("Company's legal document code."),
        email: 'string',
        hasAcceptedLegalTerms: type('boolean').describe(
          "Indicates if the seller has accepted the platform's legal terms and conditions.",
        ),
        salesChannel: type('string').describe(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
        sellerAccountName: type('string').describe(
          "Name of the seller's account, part of the url of their VTEX Admin.",
        ),
        sellerEmail: type('string').describe("Seller's contact email;"),
        sellerName: type('string').describe("Seller's store's name."),
        sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(type({ accountName: 'string', environment: 'string', sellerLeadId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerLeadId: 'string',
        accountId: type('string').describe("Marketplace's account ID"),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: type('string').describe("Company's legal document code."),
        email: type('string').describe('email of the admin responsible for the seller.'),
        hasAcceptedLegalTerms: type('boolean').describe(
          "Indicates if the seller has accepted the platform's legal terms and conditions.",
        ),
        salesChannel: type('string').describe(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
        sellerAccountName: type('string').describe(
          "Name of the seller's account, part of the url of their VTEX Admin.",
        ),
        sellerEmail: type('string').describe("Seller's contact email."),
        sellerName: type('string').describe("Seller's store's name."),
        sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(type({ accountName: 'string', environment: 'string', sellerLeadId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdSeller: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        isActive: 'boolean',
        sellerLeadId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatus: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerLeadId: 'string',
        status: type('string').describe(
          "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellers: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        'from?': 'number',
        'to?': 'number',
        'keyword?': 'string',
        'integration?': 'string',
        'group ?': 'string',
        'isActive?': 'boolean',
        'isBetterScope?': 'boolean',
        'isVtex?': 'boolean',
        'sc?': 'string',
        'sellerType?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellers: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        CSCIdentification: type('string').describe('SKU Seller Identification'),
        account: type('string').describe("Seller's account name"),
        allowHybridPayments: type('boolean').describe(
          'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        ),
        availableSalesChannels: type(AvailableSalesChannelSchema)
          .array()
          .describe(
            'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
          ),
        catalogSystemEndpoint: type('string').describe(
          "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
        ),
        channel: type('string').describe("Channel's name."),
        deliveryPolicy: type('string').describe(
          'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        ),
        description: type('string').describe('String describing the seller'),
        email: type('string').describe('email of the admin responsible for the seller.'),
        exchangeReturnPolicy: type('string').describe(
          'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        ),
        fulfillmentEndpoint: type('string').describe(
          "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
        ),
        fulfillmentSellerId: type('string').describe(
          ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
        ),
        'groups?': type(GroupsSchema)
          .array()
          .describe(
            'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
          ),
        id: type('string').describe(
          "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
        ),
        isActive: type('boolean').describe(
          'Whether the seller is active on the marketplace or not.',
        ),
        isBetterScope: type('boolean').describe(
          'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
        ),
        isVtex: type('boolean').describe(
          'Flag determining whether the seller configured is a VTEX store or not.',
        ),
        name: type('string').describe(
          "Name of the seller's store, configured in the seller's environment.",
        ),
        password: type('string | null').describe(
          'User password, if you are using a hub to integrate with the external seller.',
        ),
        salesChannel: type('string').describe(
          "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
        ),
        score: type('number').describe('Score attributed to this seller.'),
        securityPrivacyPolicy: type('string | null').describe(
          ' Text describing the security policy previously agreed between the marketplace and the seller.',
        ),
        sellerCommissionConfiguration: type({}),
        sellerType: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
        ),
        taxCode: type('string').describe(
          'This code is the Identity Number for the legal entity and is linked to information in its base country.',
        ),
        trustPolicy: type('string').describe(
          " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
        ),
        user: type('string | null').describe(
          'Username, if you are using a hub to integrate with the external seller.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      type({ accountName: 'string', environment: 'string', 'sc?': 'string', sellerId: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerId: 'string',
        body: type(
          type({
            operation: type('string').describe(
              'The action being performed, which is always going to be `replace`.',
            ),
            path: type('string').describe(
              "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
            ),
            value: type('boolean').describe(
              'The value that is being updated. Notice that the type will depend on the path that is being updated.',
            ),
          }),
        )
          .array()
          .describe('array of objects'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissions: t.procedure
    .input(type({ accountName: 'string', environment: 'string', sellerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategories: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerId: 'string',
        body: type(BulkUpsertSellerCommissionsRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerId: 'string',
        categoryId: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerId: 'string',
        categoryId: 'string',
        categoryFullPath: type('string | null').describe(
          "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
        ),
        freightCommissionPercentage: type('number').describe(
          'Percentage of the comission applied to the freight in decimals.',
        ),
        productCommissionPercentage: type('number').describe(
          'Percentage of the comission applied to the product in decimals.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        sellerId: 'string',
        categoryId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(type({ accountName: 'string', environment: 'string', an: 'string', sellerId: 'string' }))
    .output(
      type({
        'marketplaceSalesChannel?': type('number.integer').describe(
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        ),
        'sellerChannel?': type('string').describe(
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      type({
        accountName: 'string',
        environment: 'string',
        an: 'string',
        sellerId: 'string',
        body: type(UpsertMappingRequestSchema).array(),
      }),
    )
    .output(
      type({
        'marketplaceSalesChannel?': type('number.integer').describe(
          "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
        ),
        'sellerChannel?': type('string').describe(
          "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
