import { t, type UnwrapSchema } from 'elysia'
import {
  BulkUpsertSellerCommissionsRequestSchema,
  UpsertMappingRequestSchema,
} from '../../components/schemas'

export const SellerRegisterModel = {
  ListSellerLeadsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    isConnected: t.String({ default: '' }),
    search: t.String({ default: 'user email' }),
    status: t.String({ default: 'invited' }),
    orderBy: t.String(),
  }),
  ListSellerLeadsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateSellerLeadQuery: t.Object({
    accountName: t.String({ default: 'apiexample' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  CreateSellerLeadHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  RetrieveSellerLeadParams: t.Object({ sellerLeadId: t.String() }),
  RetrieveSellerLeadQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  RetrieveSellerLeadHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  AcceptSellerLeadParams: t.Object({ sellerLeadId: t.String() }),
  AcceptSellerLeadQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  AcceptSellerLeadHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  RemoveSellerLeadParams: t.Object({ sellerLeadId: t.String() }),
  RemoveSellerLeadQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  RemoveSellerLeadHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateSellerFromSellerLeadParams: t.Object({ sellerLeadId: t.String() }),
  CreateSellerFromSellerLeadQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    isActive: t.Boolean({ default: false }),
  }),
  CreateSellerFromSellerLeadHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  ResendSellerLeadRequestParams: t.Object({ sellerLeadId: t.String() }),
  ResendSellerLeadRequestQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  ResendSellerLeadRequestHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetListSellersQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    from: t.Optional(t.Number({ default: 0 })),
    to: t.Optional(t.Number({ default: 100 })),
    keyword: t.Optional(t.String({ default: 'keyword' })),
    integration: t.Optional(t.String({ default: 'vtex-seller' })),
    'group ': t.Optional(t.String({ default: 'Group' })),
    isActive: t.Optional(t.Boolean({ default: false })),
    isBetterScope: t.Optional(t.Boolean({ default: false })),
    isVtex: t.Optional(t.Boolean({ default: false })),
    sc: t.Optional(t.String({ default: '1' })),
    sellerType: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    sort: t.Optional(t.String({ default: 'id:asc' })),
  }),
  GetListSellersHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  UpsertSellerRequestQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  UpsertSellerRequestHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetRetrieveSellerParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  GetRetrieveSellerQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    sc: t.Optional(t.String({ default: '1' })),
  }),
  GetRetrieveSellerHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  UpdateSellerParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  UpdateSellerQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  UpdateSellerHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  UpdateSellerBody: t.Array(
    t.Object({
      operation: t.String({
        description: 'The action being performed, which is always going to be `replace`.',
        default: 'replace',
      }),
      path: t.String({
        description:
          "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
        default: '/field',
      }),
      value: t.Boolean({
        description:
          'The value that is being updated. Notice that the type will depend on the path that is being updated.',
        default: false,
      }),
    }),
    { title: 'Request body', description: 'array of objects' },
  ),
  ListSellerCommissionsParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  ListSellerCommissionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  ListSellerCommissionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  BulkUpsertSellerCommissionsParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  BulkUpsertSellerCommissionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  BulkUpsertSellerCommissionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  BulkUpsertSellerCommissionsBody: t.Array(BulkUpsertSellerCommissionsRequestSchema, {
    example: [
      {
        categoryFullPath: null,
        categoryId: '6',
        freightCommissionPercentage: 2.43,
        productCommissionPercentage: 9.85,
      },
    ],
    description: '',
  }),
  RetrieveSellerCommissionsParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    categoryId: t.String({ default: '6' }),
  }),
  RetrieveSellerCommissionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  RetrieveSellerCommissionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  UpsertSellerCommissionsParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    categoryId: t.String({ default: '6' }),
  }),
  UpsertSellerCommissionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  UpsertSellerCommissionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  RemoveSellerCommissionsParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    categoryId: t.String({ default: '6' }),
  }),
  RemoveSellerCommissionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  RemoveSellerCommissionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  RetrieveMappingParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  RetrieveMappingQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    an: t.String({ default: 'apiexamples' }),
  }),
  RetrieveMappingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RetrieveMappingResponse200: t.Array(
    t.Object({
      marketplaceSalesChannel: t.Optional(
        t.String({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
          default: '1',
        }),
      ),
      sellerChannel: t.Optional(
        t.String({
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
          default: 'GCB',
        }),
      ),
    }),
    { example: [{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }], title: 'UpsertMapping' },
  ),
  UpsertMappingParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  UpsertMappingQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
    an: t.String({ default: 'apiexamples' }),
  }),
  UpsertMappingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpsertMappingBody: t.Array(UpsertMappingRequestSchema, {
    example: [
      { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
      { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
    ],
  }),
  UpsertMappingResponse200: t.Array(
    t.Object({
      marketplaceSalesChannel: t.Optional(
        t.String({
          description:
            "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
          default: '1',
        }),
      ),
      sellerChannel: t.Optional(
        t.String({
          description:
            "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
          default: 'GCB',
        }),
      ),
    }),
    { example: [{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }], title: 'UpsertMapping' },
  ),
} as const

export type SellerRegisterModel = {
  [k in keyof typeof SellerRegisterModel]: UnwrapSchema<(typeof SellerRegisterModel)[k]>
}
