import { Elysia, t } from 'elysia'
import {
  DeliverySlipCancelStatusResponseSchema,
  DeliverySlipIndexResponseSchema,
  DeliverySlipIndexResponseDeliverySlipsSchema,
  DeliverySlipRequestSchema,
  DeliverySlipRequestLinesSchema,
  DeliverySlipResponseSchema,
  DeliverySlipResponseDeliverySlipSchema,
  DeliverySlipResponseDeliverySlipLinesSchema,
  DeliverySlipResponseDeliverySlipTemplateSchema,
  DeliverySlipShowResponseSchema,
  DeliverySlipShowResponseDeliverySlipSchema,
  DeliverySlipShowResponseDeliverySlipLinesSchema,
  TemplateIndexResponseSchema,
  TemplateIndexResponseTemplatesSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { DeliverySlipsModel } from './model'

export const deliverySlips = new Elysia()
  .model({
    DeliverySlipCancelStatusResponse: DeliverySlipCancelStatusResponseSchema,
    DeliverySlipIndexResponse: DeliverySlipIndexResponseSchema,
    DeliverySlipIndexResponseDeliverySlips: DeliverySlipIndexResponseDeliverySlipsSchema,
    DeliverySlipRequest: DeliverySlipRequestSchema,
    DeliverySlipRequestLines: DeliverySlipRequestLinesSchema,
    DeliverySlipResponse: DeliverySlipResponseSchema,
    DeliverySlipResponseDeliverySlip: DeliverySlipResponseDeliverySlipSchema,
    DeliverySlipResponseDeliverySlipLines: DeliverySlipResponseDeliverySlipLinesSchema,
    DeliverySlipResponseDeliverySlipTemplate: DeliverySlipResponseDeliverySlipTemplateSchema,
    DeliverySlipShowResponse: DeliverySlipShowResponseSchema,
    DeliverySlipShowResponseDeliverySlip: DeliverySlipShowResponseDeliverySlipSchema,
    DeliverySlipShowResponseDeliverySlipLines: DeliverySlipShowResponseDeliverySlipLinesSchema,
    TemplateIndexResponse: TemplateIndexResponseSchema,
    TemplateIndexResponseTemplates: TemplateIndexResponseTemplatesSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/delivery_slips', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeliverySlipsModel.deliverySlipsIndexQuery,
    response: {
      200: 'DeliverySlipIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '納品書一覧の取得\n',
      description: '納品書の一覧を返します。',
      operationId: 'delivery_slips/index',
    },
  })
  .post('/delivery_slips', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeliverySlipRequest',
    response: {
      201: 'DeliverySlipResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '納品書の作成\n',
      description:
        '納品書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'delivery_slips/create',
    },
  })
  .get('/delivery_slips/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeliverySlipsModel.deliverySlipsTemplatesIndexQuery,
    response: {
      200: 'TemplateIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '使用可能な納品書の帳票テンプレート一覧の取得\n',
      description: '使用可能な納品書の帳票テンプレート一覧を返します。',
      operationId: 'delivery_slips/templates/index',
    },
  })
  .get('/delivery_slips/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeliverySlipsModel.deliverySlipsShowParams,
    query: DeliverySlipsModel.deliverySlipsShowQuery,
    response: {
      200: 'DeliverySlipShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '納品書の取得\n',
      description: '指定されたIDの納品書を返します。',
      operationId: 'delivery_slips/show',
    },
  })
  .put('/delivery_slips/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliverySlipsModel.deliverySlipsUpdateParams,
    body: 'DeliverySlipRequest',
    response: {
      200: 'DeliverySlipResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '納品書の更新\n',
      description:
        '納品書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      operationId: 'delivery_slips/update',
    },
  })
  .put('/delivery_slips/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliverySlipsModel.deliverySlipsCancelParams,
    body: DeliverySlipsModel.deliverySlipsCancelBody,
    response: {
      200: 'DeliverySlipCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '納品書の取消\n',
      description:
        '指定された納品書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      operationId: 'delivery_slips/cancel',
    },
  })
  .put('/delivery_slips/:id/uncancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeliverySlipsModel.deliverySlipsUncancelParams,
    body: DeliverySlipsModel.deliverySlipsUncancelBody,
    response: {
      200: 'DeliverySlipCancelStatusResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DeliverySlips'],
      summary: '取消された納品書の復元\n',
      description: '指定された取消済み納品書を復元します。',
      operationId: 'delivery_slips/uncancel',
    },
  })
