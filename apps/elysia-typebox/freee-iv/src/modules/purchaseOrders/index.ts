import { Elysia, t } from 'elysia'
import {
  PurchaseOrderCancelStatusResponseSchema,
  PurchaseOrderIndexResponseSchema,
  PurchaseOrderIndexResponsePurchaseOrdersSchema,
  PurchaseOrderRequestSchema,
  PurchaseOrderRequestLinesSchema,
  PurchaseOrderResponseSchema,
  PurchaseOrderResponsePurchaseOrderSchema,
  PurchaseOrderResponsePurchaseOrderLinesSchema,
  PurchaseOrderResponsePurchaseOrderTemplateSchema,
  PurchaseOrderShowResponseSchema,
  PurchaseOrderShowResponsePurchaseOrderSchema,
  PurchaseOrderShowResponsePurchaseOrderLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { PurchaseOrdersModel } from './model'

export const purchaseOrders = new Elysia()
  .model({
    PurchaseOrderCancelStatusResponse: PurchaseOrderCancelStatusResponseSchema,
    PurchaseOrderIndexResponse: PurchaseOrderIndexResponseSchema,
    PurchaseOrderIndexResponsePurchaseOrders: PurchaseOrderIndexResponsePurchaseOrdersSchema,
    PurchaseOrderRequest: PurchaseOrderRequestSchema,
    PurchaseOrderRequestLines: PurchaseOrderRequestLinesSchema,
    PurchaseOrderResponse: PurchaseOrderResponseSchema,
    PurchaseOrderResponsePurchaseOrder: PurchaseOrderResponsePurchaseOrderSchema,
    PurchaseOrderResponsePurchaseOrderLines: PurchaseOrderResponsePurchaseOrderLinesSchema,
    PurchaseOrderResponsePurchaseOrderTemplate: PurchaseOrderResponsePurchaseOrderTemplateSchema,
    PurchaseOrderShowResponse: PurchaseOrderShowResponseSchema,
    PurchaseOrderShowResponsePurchaseOrder: PurchaseOrderShowResponsePurchaseOrderSchema,
    PurchaseOrderShowResponsePurchaseOrderLines: PurchaseOrderShowResponsePurchaseOrderLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/purchase_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: PurchaseOrdersModel.purchaseOrdersIndexQuery,
    response: {
      200: 'PurchaseOrderIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '発注書一覧の取得\n',
      description: '発注書の一覧を返します。',
      operationId: 'purchase_orders/index',
    },
  })
  .post('/purchase_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PurchaseOrderRequest',
    response: {
      201: 'PurchaseOrderResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '発注書の作成\n',
      description:
        '発注書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'purchase_orders/create',
    },
  })
  .get('/purchase_orders/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: PurchaseOrdersModel.purchaseOrdersTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '使用可能な発注書の帳票テンプレート一覧の取得\n',
      description: '使用可能な発注書の帳票テンプレート一覧を返します。',
      operationId: 'purchase_orders/templates/index',
    },
  })
  .get('/purchase_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PurchaseOrdersModel.purchaseOrdersShowParams,
    query: PurchaseOrdersModel.purchaseOrdersShowQuery,
    response: {
      200: 'PurchaseOrderShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '発注書の取得\n',
      description: '指定されたIDの発注書を返します。',
      operationId: 'purchase_orders/show',
    },
  })
  .put('/purchase_orders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PurchaseOrdersModel.purchaseOrdersUpdateParams,
    body: 'PurchaseOrderRequest',
    response: {
      200: 'PurchaseOrderResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '発注書の更新\n',
      description:
        '発注書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'purchase_orders/update',
    },
  })
  .put('/purchase_orders/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PurchaseOrdersModel.purchaseOrdersCancelParams,
    body: PurchaseOrdersModel.purchaseOrdersCancelBody,
    response: {
      200: 'PurchaseOrderCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '発注書の取消\n',
      description:
        '指定された発注書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      operationId: 'purchase_orders/cancel',
    },
  })
  .put('/purchase_orders/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PurchaseOrdersModel.purchaseOrdersUncancelParams,
    body: PurchaseOrdersModel.purchaseOrdersUncancelBody,
    response: {
      200: 'PurchaseOrderCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PurchaseOrders'],
      summary: '取消された発注書の復元\n',
      description: '指定された取消済み発注書を復元します。',
      operationId: 'purchase_orders/uncancel',
    },
  })
