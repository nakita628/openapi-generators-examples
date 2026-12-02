import { Elysia, t } from 'elysia'
import {
  PaymentNoticeCancelStatusResponseSchema,
  PaymentNoticeIndexResponseSchema,
  PaymentNoticeIndexResponsePaymentNoticesSchema,
  PaymentNoticeRequestSchema,
  PaymentNoticeRequestLinesSchema,
  PaymentNoticeResponseSchema,
  PaymentNoticeResponsePaymentNoticeSchema,
  PaymentNoticeResponsePaymentNoticeLinesSchema,
  PaymentNoticeResponsePaymentNoticeTemplateSchema,
  PaymentNoticeShowResponseSchema,
  PaymentNoticeShowResponsePaymentNoticeSchema,
  PaymentNoticeShowResponsePaymentNoticeLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { PaymentNoticesModel } from './model'

export const paymentNotices = new Elysia()
  .model({
    PaymentNoticeCancelStatusResponse: PaymentNoticeCancelStatusResponseSchema,
    PaymentNoticeIndexResponse: PaymentNoticeIndexResponseSchema,
    PaymentNoticeIndexResponsePaymentNotices: PaymentNoticeIndexResponsePaymentNoticesSchema,
    PaymentNoticeRequest: PaymentNoticeRequestSchema,
    PaymentNoticeRequestLines: PaymentNoticeRequestLinesSchema,
    PaymentNoticeResponse: PaymentNoticeResponseSchema,
    PaymentNoticeResponsePaymentNotice: PaymentNoticeResponsePaymentNoticeSchema,
    PaymentNoticeResponsePaymentNoticeLines: PaymentNoticeResponsePaymentNoticeLinesSchema,
    PaymentNoticeResponsePaymentNoticeTemplate: PaymentNoticeResponsePaymentNoticeTemplateSchema,
    PaymentNoticeShowResponse: PaymentNoticeShowResponseSchema,
    PaymentNoticeShowResponsePaymentNotice: PaymentNoticeShowResponsePaymentNoticeSchema,
    PaymentNoticeShowResponsePaymentNoticeLines: PaymentNoticeShowResponsePaymentNoticeLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/payment_notices', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentNoticesModel.paymentNoticesIndexQuery,
    response: {
      200: 'PaymentNoticeIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '支払通知書一覧の取得\n',
      operationId: 'payment_notices/index',
    },
  })
  .post('/payment_notices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentNoticeRequest',
    response: {
      201: 'PaymentNoticeResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '支払通知書の作成\n',
      description: '支払通知書の作成をします。',
      operationId: 'payment_notices/create',
    },
  })
  .get('/payment_notices/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentNoticesModel.paymentNoticesTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '使用可能な支払通知書の帳票テンプレート一覧の取得\n',
      description: '使用可能な支払通知書の帳票テンプレート一覧を返します。',
      operationId: 'payment_notices/templates/index',
    },
  })
  .get('/payment_notices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PaymentNoticesModel.paymentNoticesShowParams,
    query: PaymentNoticesModel.paymentNoticesShowQuery,
    response: {
      200: 'PaymentNoticeShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '支払通知書の取得\n',
      description: '指定されたIDの支払通知書を返します。',
      operationId: 'payment_notices/show',
    },
  })
  .put('/payment_notices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentNoticesModel.paymentNoticesUpdateParams,
    body: 'PaymentNoticeRequest',
    response: {
      200: 'PaymentNoticeResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '支払通知書の更新\n',
      description: '支払通知書の更新をします。',
      operationId: 'payment_notices/update',
    },
  })
  .put('/payment_notices/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentNoticesModel.paymentNoticesCancelParams,
    body: PaymentNoticesModel.paymentNoticesCancelBody,
    response: {
      200: 'PaymentNoticeCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '支払通知書の取消\n',
      description:
        '指定された支払通知書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      operationId: 'payment_notices/cancel',
    },
  })
  .put('/payment_notices/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentNoticesModel.paymentNoticesUncancelParams,
    body: PaymentNoticesModel.paymentNoticesUncancelBody,
    response: {
      200: 'PaymentNoticeCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PaymentNotices'],
      summary: '取消された支払通知書の復元\n',
      description: '指定された取消済み支払通知書を復元します。',
      operationId: 'payment_notices/uncancel',
    },
  })
