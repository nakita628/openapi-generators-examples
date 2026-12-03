import { t, type UnwrapSchema } from 'elysia'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from '../../components/schemas'

export const V1Model = {
  KeysApi_CurrentParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  KeysApi_CurrentResponse200: t.Union([CurrentKeySchema, t.Null()]),
  KeysApi_CustomParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  KeysApi_ExpiryParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  KeysApi_ExpiryResponse200: t.Union([ExpirySchema, t.Null()]),
  KeysApi_FindParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  KeysApi_FindResponse200: t.Union([KeyViewSchema, t.Null()]),
  ProductsApi_PatchProduct2Body: t.Union([ProductCreateModifySchema, t.Null()]),
  ProductsApi_PatchProductBody: t.Union([ProductCreateModifySchema, t.Null()]),
  ProductsApi_CountBody: t.Union([ApiKeySchema, t.Null()]),
  ProductsApi_CountResponse200: t.Union([CountOfSchema, t.Null()]),
  ProductsApi_FindQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  ProductsApi_FindBody: t.Union([FindCredentialsSchema, t.Null()]),
  ProductsApi_FindResponse200: t.Union([ProductViewSchema, t.Null()]),
  ProductsApi_ListQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  ProductsApi_ListBody: t.Union([ApiKeySchema, t.Null()]),
  ProductsApi_ListResponse200: t.Union([t.Array(ProductViewSchema), t.Null()]),
  ProductsApi_SaveBody: t.Union([ProductCreateModifySchema, t.Null()]),
  ProductsApi_SaveResponse201: t.Union([ProductViewSchema, t.Null()]),
  ProductsApi_DeleteProduct2Params: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  ProductsApi_DeleteProduct2Headers: t.Object({
    'x-api-key': t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  ProductsApi_DeleteProductParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  ProductsApi_DeleteProductHeaders: t.Object({
    'x-api-key': t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  SubscriptionsApi_PutSubscriptionBody: t.Union([SubscriptionCreateModifySchema, t.Null()]),
  SubscriptionsApi_PutSubscription2Body: t.Union([SubscriptionCreateModifySchema, t.Null()]),
  SubscriptionsApi_CountBody: t.Union([ApiCredentialsSchema, t.Null()]),
  SubscriptionsApi_CountResponse200: t.Union([CountOfSchema, t.Null()]),
  SubscriptionsApi_Disable2Body: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_DisableBody: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_Enable2Body: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_EnableBody: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_FindBody: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_FindResponse200: t.Union([SubscriptionViewSchema, t.Null()]),
  SubscriptionsApi_ListQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  SubscriptionsApi_ListBody: t.Union([FindCredentialsSchema, t.Null()]),
  SubscriptionsApi_ListResponse200: t.Union([t.Array(SubscriptionViewSchema), t.Null()]),
  SubscriptionsApi_SaveBody: t.Union([SubscriptionCreateModifySchema, t.Null()]),
  SubscriptionsApi_SaveResponse201: t.Union([KeyViewSchema, t.Null()]),
  SubscriptionsApi_DeleteSubscription2Params: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  SubscriptionsApi_DeleteSubscription2Query: t.Object({
    keep: t
      .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
      .Decode((v) => (v === 'null' ? null : v))
      .Encode((v) => v),
  }),
  SubscriptionsApi_DeleteSubscription2Headers: t.Object({
    'x-api-key': t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  SubscriptionsApi_DeleteSubscriptionParams: t.Object({
    serial: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  SubscriptionsApi_DeleteSubscriptionQuery: t.Object({
    keep: t
      .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
      .Decode((v) => (v === 'null' ? null : v))
      .Encode((v) => v),
  }),
  SubscriptionsApi_DeleteSubscriptionHeaders: t.Object({
    'x-api-key': t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
