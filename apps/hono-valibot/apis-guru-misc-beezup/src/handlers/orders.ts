import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/changeOrders/:changeOrderType',
    sValidator('param', v.object({ changeOrderType: v.string() })),
    sValidator(
      'query',
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ChangeOrderListRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/clearMerchantOrderInfos',
    sValidator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    sValidator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/harvest',
    sValidator('query', v.partial(v.object({ storeId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/full',
    sValidator('header', v.object({ 'accept-encoding': v.string() })),
    sValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/v3/list/light', sValidator('json', OrderListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    sValidator(
      'query',
      v.partial(
        v.object({
          storeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/status',
    sValidator(
      'query',
      v.partial(
        v.object({
          storeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/harvest',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ marketplaceOrderId: v.string(), beezUPOrderId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history/:orderChangeExecutionUUID',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        orderChangeExecutionUUID: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    sValidator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        changeOrderType: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
