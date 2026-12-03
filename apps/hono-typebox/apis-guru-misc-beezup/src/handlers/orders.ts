import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ChangeOrderListRequestSchema,
  ChangeOrderListRequestV2Schema,
  ChangeOrderRequestSchema,
  ClearMerchantOrderInfoListRequestSchema,
  OrderListRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
} from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/v3/batches/changeOrders',
    tbValidator(
      'query',
      Type.Object({
        userName: Type.String(),
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/changeOrders/:changeOrderType',
    tbValidator('param', Type.Object({ changeOrderType: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userName: Type.String(),
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ChangeOrderListRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/clearMerchantOrderInfos',
    tbValidator(
      'query',
      Type.Object({
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    tbValidator(
      'query',
      Type.Object({
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/harvest',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/full',
    tbValidator('header', Type.Object({ 'accept-encoding': Type.String() })),
    tbValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/v3/list/light', tbValidator('json', OrderListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    tbValidator('query', Type.Object({ storeIds: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/status',
    tbValidator('query', Type.Object({ storeIds: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/harvest',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        marketplaceOrderId: Type.Optional(Type.String()),
        beezUPOrderId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history/:orderChangeExecutionUUID',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
        orderChangeExecutionUUID: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
        changeOrderType: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        userName: Type.String(),
        testMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
