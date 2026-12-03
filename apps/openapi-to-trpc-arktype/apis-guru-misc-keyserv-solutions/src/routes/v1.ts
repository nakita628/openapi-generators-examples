import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1KeysApiCurrentSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(CurrentKeySchema).or('null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiCustomSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiExpirySerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(ExpirySchema).or('null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiFindSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(KeyViewSchema).or('null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApi: t.procedure.input(type(ProductCreateModifySchema).or('null')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ProductsApi: t.procedure.input(type(ProductCreateModifySchema).or('null')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ProductsApiCount: t.procedure
    .input(type(ApiKeySchema).or('null'))
    .output(type(CountOfSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiFind: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        body: type(FindCredentialsSchema).or('null'),
      }),
    )
    .output(type(ProductViewSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiList: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        body: type(ApiKeySchema).or('null'),
      }),
    )
    .output(type(type(ProductViewSchema).array()).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSave: t.procedure
    .input(type(ProductCreateModifySchema).or('null'))
    .output(type(ProductViewSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsApiSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsApi: t.procedure
    .input(type(SubscriptionCreateModifySchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApi: t.procedure
    .input(type(SubscriptionCreateModifySchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiCount: t.procedure
    .input(type(ApiCredentialsSchema).or('null'))
    .output(type(CountOfSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiDisable: t.procedure
    .input(type(FindCredentialsSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiDisable: t.procedure
    .input(type(FindCredentialsSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiEnable: t.procedure
    .input(type(FindCredentialsSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiEnable: t.procedure
    .input(type(FindCredentialsSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiFind: t.procedure
    .input(type(FindCredentialsSchema).or('null'))
    .output(type(SubscriptionViewSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiList: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        body: type(FindCredentialsSchema).or('null'),
      }),
    )
    .output(type(type(SubscriptionViewSchema).array()).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSave: t.procedure
    .input(type(SubscriptionCreateModifySchema).or('null'))
    .output(type(KeyViewSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        keep: 'boolean | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsApiSerial: t.procedure
    .input(
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        keep: 'boolean | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
