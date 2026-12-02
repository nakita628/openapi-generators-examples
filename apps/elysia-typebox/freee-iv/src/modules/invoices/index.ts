import { Elysia, t } from 'elysia'
import {
  InvoiceCancelStatusResponseSchema,
  InvoiceIndexResponseSchema,
  InvoiceIndexResponseInvoicesSchema,
  InvoiceRequestSchema,
  InvoiceRequestLinesSchema,
  InvoiceResponseSchema,
  InvoiceResponseInvoiceSchema,
  InvoiceResponseInvoiceLinesSchema,
  InvoiceResponseInvoiceTemplateSchema,
  InvoiceShowResponseSchema,
  InvoiceShowResponseInvoiceSchema,
  InvoiceShowResponseInvoiceLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({
    InvoiceCancelStatusResponse: InvoiceCancelStatusResponseSchema,
    InvoiceIndexResponse: InvoiceIndexResponseSchema,
    InvoiceIndexResponseInvoices: InvoiceIndexResponseInvoicesSchema,
    InvoiceRequest: InvoiceRequestSchema,
    InvoiceRequestLines: InvoiceRequestLinesSchema,
    InvoiceResponse: InvoiceResponseSchema,
    InvoiceResponseInvoice: InvoiceResponseInvoiceSchema,
    InvoiceResponseInvoiceLines: InvoiceResponseInvoiceLinesSchema,
    InvoiceResponseInvoiceTemplate: InvoiceResponseInvoiceTemplateSchema,
    InvoiceShowResponse: InvoiceShowResponseSchema,
    InvoiceShowResponseInvoice: InvoiceShowResponseInvoiceSchema,
    InvoiceShowResponseInvoiceLines: InvoiceShowResponseInvoiceLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.invoicesIndexQuery,
    response: {
      200: 'InvoiceIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: { tags: ['Invoices'], summary: '請求書一覧の取得\n', operationId: 'invoices/index' },
  })
  .post('/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InvoiceRequest',
    response: {
      201: 'InvoiceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '請求書の作成\n',
      description:
        '請求書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'invoices/create',
    },
  })
  .get('/invoices/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.invoicesTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '使用可能な請求書の帳票テンプレート一覧の取得\n',
      description: '使用可能な請求書の帳票テンプレート一覧を返します。',
      operationId: 'invoices/templates/index',
    },
  })
  .get('/invoices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.invoicesShowParams,
    query: InvoicesModel.invoicesShowQuery,
    response: {
      200: 'InvoiceShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '請求書の取得\n',
      description: '指定されたIDの請求書を返します。',
      operationId: 'invoices/show',
    },
  })
  .put('/invoices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.invoicesUpdateParams,
    body: 'InvoiceRequest',
    response: {
      200: 'InvoiceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '請求書の更新\n',
      description:
        '請求書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'invoices/update',
    },
  })
  .put('/invoices/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.invoicesCancelParams,
    body: InvoicesModel.invoicesCancelBody,
    response: {
      200: 'InvoiceCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '請求書の取消\n',
      description:
        '指定された請求書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      operationId: 'invoices/cancel',
    },
  })
  .put('/invoices/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.invoicesUncancelParams,
    body: InvoicesModel.invoicesUncancelBody,
    response: {
      200: 'InvoiceCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Invoices'],
      summary: '取消された請求書の復元\n',
      description: '指定された取消済み請求書を復元します。',
      operationId: 'invoices/uncancel',
    },
  })
