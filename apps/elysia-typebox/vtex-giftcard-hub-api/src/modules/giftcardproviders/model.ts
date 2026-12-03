import { t, type UnwrapSchema } from 'elysia'

export const GiftcardprovidersModel = {
  ListAllGiftCardProvidersHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'rest-range': t.Optional(t.String({ default: 'resources=0-49' })),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  CreateUpdateGiftCardProviderbyIDParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
  }),
  CreateUpdateGiftCardProviderbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  DeleteGiftCardProviderbyIDParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
  }),
  DeleteGiftCardProviderbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  CreateGiftCardinGiftCardProviderParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
  }),
  CreateGiftCardinGiftCardProviderHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  GetGiftCardfromGiftCardProviderParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert example here' }),
  }),
  GetGiftCardfromGiftCardProviderHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
    'rest-range': t.String({ default: 'resources=0-49' }),
  }),
  GetGiftCardfromGiftCardProviderbyIDParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
  }),
  GetGiftCardfromGiftCardProviderbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  ListAllGiftCardTransactionsParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
  }),
  ListAllGiftCardTransactionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  CreateGiftCardTransactionParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
  }),
  CreateGiftCardTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  ListAllGiftCardCancellationTransactionsParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  ListAllGiftCardCancellationTransactionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  CreateGiftCardCancellationTransactionParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  CreateGiftCardCancellationTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  ListAllGiftCardSettlementTransactionsParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  ListAllGiftCardSettlementTransactionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  CreateGiftCardSettlementTransactionParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  CreateGiftCardSettlementTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetGiftCardTransactionbyIDParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetGiftCardTransactionbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  GetGiftCardAuthorizationTransactionParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
    giftCardID: t.String({ default: '6' }),
    transactionID: t.String({ default: 'b47690' }),
  }),
  GetGiftCardAuthorizationTransactionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
  GetGiftCardProviderbyIDParams: t.Object({
    giftCardProviderID: t.String({ default: 'insert identifier here' }),
  }),
  GetGiftCardProviderbyIDHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
    'x-vtex-api-appkey': t.String({ default: '{{X-VTEX-API-AppKey}}' }),
    'x-vtex-api-apptoken': t.String({ default: '{{X-VTEX-API-AppToken}}' }),
  }),
} as const

export type GiftcardprovidersModel = {
  [k in keyof typeof GiftcardprovidersModel]: UnwrapSchema<(typeof GiftcardprovidersModel)[k]>
}
