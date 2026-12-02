import { Elysia, t } from 'elysia'
import {
  QuotationCancelStatusResponseSchema,
  QuotationIndexResponseSchema,
  QuotationIndexResponseQuotationsSchema,
  QuotationRequestSchema,
  QuotationRequestLinesSchema,
  QuotationResponseSchema,
  QuotationResponseQuotationSchema,
  QuotationResponseQuotationLinesSchema,
  QuotationResponseQuotationTemplateSchema,
  QuotationShowResponseSchema,
  QuotationShowResponseQuotationSchema,
  QuotationShowResponseQuotationLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { QuotationsModel } from './model'

export const quotations = new Elysia()
  .model({
    QuotationCancelStatusResponse: QuotationCancelStatusResponseSchema,
    QuotationIndexResponse: QuotationIndexResponseSchema,
    QuotationIndexResponseQuotations: QuotationIndexResponseQuotationsSchema,
    QuotationRequest: QuotationRequestSchema,
    QuotationRequestLines: QuotationRequestLinesSchema,
    QuotationResponse: QuotationResponseSchema,
    QuotationResponseQuotation: QuotationResponseQuotationSchema,
    QuotationResponseQuotationLines: QuotationResponseQuotationLinesSchema,
    QuotationResponseQuotationTemplate: QuotationResponseQuotationTemplateSchema,
    QuotationShowResponse: QuotationShowResponseSchema,
    QuotationShowResponseQuotation: QuotationShowResponseQuotationSchema,
    QuotationShowResponseQuotationLines: QuotationShowResponseQuotationLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/quotations', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuotationsModel.quotationsIndexQuery,
    response: {
      200: 'QuotationIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '見積書一覧の取得\n',
      operationId: 'quotations/index',
    },
  })
  .post('/quotations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuotationRequest',
    response: {
      201: 'QuotationResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '見積書の作成\n',
      description: '見積書の作成をします。',
      operationId: 'quotations/create',
    },
  })
  .get('/quotations/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuotationsModel.quotationsTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '使用可能な見積書の帳票テンプレート一覧の取得\n',
      description: '使用可能な見積書の帳票テンプレート一覧を返します。',
      operationId: 'quotations/templates/index',
    },
  })
  .get('/quotations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QuotationsModel.quotationsShowParams,
    query: QuotationsModel.quotationsShowQuery,
    response: {
      200: 'QuotationShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '見積書の取得\n',
      description: '指定されたIDの見積書を返します。',
      operationId: 'quotations/show',
    },
  })
  .put('/quotations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotationsModel.quotationsUpdateParams,
    body: 'QuotationRequest',
    response: {
      200: 'QuotationResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '見積書の更新\n',
      description: '見積書の更新をします。',
      operationId: 'quotations/update',
    },
  })
  .put('/quotations/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotationsModel.quotationsCancelParams,
    body: QuotationsModel.quotationsCancelBody,
    response: {
      200: 'QuotationCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '見積書の取消\n',
      description: '指定された見積書を取消状態にします。',
      operationId: 'quotations/cancel',
    },
  })
  .put('/quotations/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotationsModel.quotationsUncancelParams,
    body: QuotationsModel.quotationsUncancelBody,
    response: {
      200: 'QuotationCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Quotations'],
      summary: '取消された見積書の復元\n',
      description: '指定された取消済み見積書を復元します。',
      operationId: 'quotations/uncancel',
    },
  })
