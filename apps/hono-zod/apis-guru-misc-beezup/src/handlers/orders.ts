import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({ userName: z.string(), testMode: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/changeOrders/:changeOrderType',
    sValidator('param', z.object({ changeOrderType: z.string() })),
    sValidator(
      'query',
      z.object({ userName: z.string(), testMode: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', ChangeOrderListRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/clearMerchantOrderInfos',
    sValidator('query', z.object({ testMode: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    sValidator('query', z.object({ testMode: z.stringbool().default(false).exactOptional() })),
    sValidator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/harvest',
    sValidator('query', z.object({ storeId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/full',
    sValidator('header', z.object({ 'accept-encoding': z.string() })),
    sValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/v3/list/light', sValidator('json', OrderListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    sValidator(
      'query',
      z.object({
        storeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/status',
    sValidator(
      'query',
      z.object({
        storeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/harvest',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        marketplaceOrderId: z.string().exactOptional(),
        beezUPOrderId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('query', z.object({ testMode: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history/:orderChangeExecutionUUID',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
        orderChangeExecutionUUID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('query', z.object({ testMode: z.stringbool().default(false).exactOptional() })),
    sValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
        changeOrderType: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ userName: z.string(), testMode: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
