import { Elysia, t } from 'elysia'
import {
  ReceiptCancelStatusResponseSchema,
  ReceiptIndexResponseSchema,
  ReceiptIndexResponseReceiptsSchema,
  ReceiptRequestSchema,
  ReceiptRequestLinesSchema,
  ReceiptResponseSchema,
  ReceiptResponseReceiptSchema,
  ReceiptResponseReceiptLinesSchema,
  ReceiptResponseReceiptTemplateSchema,
  ReceiptShowResponseSchema,
  ReceiptShowResponseReceiptSchema,
  ReceiptShowResponseReceiptLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { ReceiptsModel } from './model'

export const receipts = new Elysia()
  .model({
    ReceiptCancelStatusResponse: ReceiptCancelStatusResponseSchema,
    ReceiptIndexResponse: ReceiptIndexResponseSchema,
    ReceiptIndexResponseReceipts: ReceiptIndexResponseReceiptsSchema,
    ReceiptRequest: ReceiptRequestSchema,
    ReceiptRequestLines: ReceiptRequestLinesSchema,
    ReceiptResponse: ReceiptResponseSchema,
    ReceiptResponseReceipt: ReceiptResponseReceiptSchema,
    ReceiptResponseReceiptLines: ReceiptResponseReceiptLinesSchema,
    ReceiptResponseReceiptTemplate: ReceiptResponseReceiptTemplateSchema,
    ReceiptShowResponse: ReceiptShowResponseSchema,
    ReceiptShowResponseReceipt: ReceiptShowResponseReceiptSchema,
    ReceiptShowResponseReceiptLines: ReceiptShowResponseReceiptLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/receipts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReceiptsModel.receiptsIndexQuery,
    response: {
      200: 'ReceiptIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '領収書一覧の取得\n',
      description: '領収書の一覧を返します。',
      operationId: 'receipts/index',
    },
  })
  .post('/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReceiptRequest',
    response: {
      201: 'ReceiptResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '領収書の作成\n',
      description:
        '領収書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'receipts/create',
    },
  })
  .get('/receipts/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReceiptsModel.receiptsTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '使用可能な領収書の帳票テンプレート一覧の取得\n',
      description: '使用可能な領収書の帳票テンプレート一覧を返します。',
      operationId: 'receipts/templates/index',
    },
  })
  .get('/receipts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.receiptsShowParams,
    query: ReceiptsModel.receiptsShowQuery,
    response: {
      200: 'ReceiptShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '領収書の取得\n',
      description: '指定されたIDの領収書を返します。',
      operationId: 'receipts/show',
    },
  })
  .put('/receipts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.receiptsUpdateParams,
    body: 'ReceiptRequest',
    response: {
      200: 'ReceiptResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '領収書の更新\n',
      description:
        '領収書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'receipts/update',
    },
  })
  .put('/receipts/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.receiptsCancelParams,
    body: ReceiptsModel.receiptsCancelBody,
    response: {
      200: 'ReceiptCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '領収書の取消\n',
      description:
        '指定された領収書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      operationId: 'receipts/cancel',
    },
  })
  .put('/receipts/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.receiptsUncancelParams,
    body: ReceiptsModel.receiptsUncancelBody,
    response: {
      200: 'ReceiptCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Receipts'],
      summary: '取消された領収書の復元\n',
      description: '指定された取消済み領収書を復元します。',
      operationId: 'receipts/uncancel',
    },
  })
