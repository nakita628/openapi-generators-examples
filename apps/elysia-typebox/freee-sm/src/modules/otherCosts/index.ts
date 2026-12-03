import { Elysia } from 'elysia'
import {
  AuthErrorSchema,
  BusinessSchema,
  EmployeeSchema,
  MemberSchema,
  OtherCostDetailSchema,
  OtherCostMinimalResponseSchema,
  PaginationMetaSchema,
  ProductErrorSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'
import { OtherCostsModel } from './model'

export const otherCosts = new Elysia()
  .model({
    AuthError: AuthErrorSchema,
    Business: BusinessSchema,
    Employee: EmployeeSchema,
    Member: MemberSchema,
    OtherCostDetail: OtherCostDetailSchema,
    OtherCostMinimalResponse: OtherCostMinimalResponseSchema,
    PaginationMeta: PaginationMetaSchema,
    ProductError: ProductErrorSchema,
    WithCompanyId: WithCompanyIdSchema,
  })
  .get('/other_costs', ({ query }) => { throw new Error('Not implemented') }, {
    query: OtherCostsModel.get_other_costsQuery,
    response: {
      200: OtherCostsModel.get_other_costsResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価一覧',
      description:
        '<h2 id="">概要</h2>\n<p>その他原価の一覧を取得します。\n登録されているその他原価情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致するその他原価のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_amount_excluding_tax : 金額(税抜)の絞り込み下限</p>\n</li>\n<li>\n<p>end_amount_excluding_tax : 金額(税抜)の絞り込み上限</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>other_cost_no : その他原価No.</p>\n</li>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_incurred_date : 発生日の絞り込み開始日</p>\n</li>\n<li>\n<p>end_incurred_date : 発生日の絞り込み終了日</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_other_costs',
    },
  })
  .post('/other_costs', ({ body }) => { throw new Error('Not implemented') }, {
    body: OtherCostsModel.create_other_costBody,
    response: {
      201: 'OtherCostMinimalResponse',
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      409: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しいその他原価を登録します。\n案件に紐づくその他原価、または案件に紐づかないその他原価を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>',
      operationId: 'create_other_cost',
    },
  })
  .get('/other_costs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OtherCostsModel.get_other_costParams,
    query: OtherCostsModel.get_other_costQuery,
    response: {
      200: 'OtherCostDetail',
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価の詳細情報を取得します。\n</p>',
      operationId: 'get_other_cost',
    },
  })
  .patch('/other_costs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OtherCostsModel.update_other_costParams,
    body: OtherCostsModel.update_other_costBody,
    response: {
      200: 'OtherCostMinimalResponse',
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      409: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<p>freee会計の取引明細インポートから登録されたその他原価は本APIでは更新できません。該当データを更新しようとした場合はエラーになります。</p>',
      operationId: 'update_other_cost',
    },
  })
  .post('/other_costs/:id/restoration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OtherCostsModel.restore_other_costParams,
    body: 'WithCompanyId',
    response: {
      200: 'OtherCostMinimalResponse',
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      409: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価復元',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの取消済みその他原価を復元します。\n</p>',
      operationId: 'restore_other_cost',
    },
  })
  .post('/other_costs/:id/cancellation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OtherCostsModel.cancel_other_costParams,
    body: 'WithCompanyId',
    response: {
      200: 'OtherCostMinimalResponse',
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      409: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['other_costs'],
      summary: 'その他原価取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を取り消します。\n</p>',
      operationId: 'cancel_other_cost',
    },
  })
