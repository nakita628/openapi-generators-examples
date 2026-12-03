import { t, type UnwrapSchema } from 'elysia'
import { Response3Schema, Response6Schema, Response7Schema } from '../../components/schemas'

export const GiftcardsModel = {
  CreateGiftCardHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  GetGiftCardusingJSONHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'rest-range': t.Optional(t.String({ default: 'giftcard=0-49' })),
  }),
  GetGiftCardbyIDParams: t.Object({ giftCardID: t.String({ default: '2' }) }),
  GetGiftCardbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetGiftCardTransactionsParams: t.Object({ giftCardID: t.String({ default: '2' }) }),
  GetGiftCardTransactionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetGiftCardTransactionsResponse200: t.Array(Response3Schema),
  CreateGiftCardTransactionParams: t.Object({ giftCardID: t.String({ default: '7' }) }),
  CreateGiftCardTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetGiftCardTransactionbyIDParams: t.Object({
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetGiftCardTransactionbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetTransactionAuthorizationsParams: t.Object({
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetTransactionAuthorizationsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetTransactionCancellationsParams: t.Object({
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetTransactionCancellationsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetTransactionCancellationsResponse200: t.Array(Response7Schema),
  CancelGiftCardTransactionParams: t.Object({
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b476900c' }),
  }),
  CancelGiftCardTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetTransactionSettlementsParams: t.Object({
    giftCardID: t.String({ default: '7' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetTransactionSettlementsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetTransactionSettlementsResponse200: t.Array(Response6Schema),
  SettleGiftCardTransactionParams: t.Object({
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  SettleGiftCardTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
} as const

export type GiftcardsModel = {
  [k in keyof typeof GiftcardsModel]: UnwrapSchema<(typeof GiftcardsModel)[k]>
}
