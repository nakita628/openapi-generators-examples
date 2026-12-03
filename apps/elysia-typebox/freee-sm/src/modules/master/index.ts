import { Elysia } from 'elysia'
import {
  AmountCustomFieldDefinitionSchema,
  AuthErrorSchema,
  BusinessPhase2Schema,
  CustomFieldDefinitionSchema,
  CustomFieldDefinitionBaseSchema,
  DateCustomFieldDefinitionSchema,
  DealLineTypeSchema,
  Employee2Schema,
  EnumCustomFieldDefinitionSchema,
  MasterItemSchema,
  MasterItemCustomFieldDefinitionSchema,
  MasterMemberSchema,
  MemberCustomFieldDefinitionSchema,
  NumberCustomFieldDefinitionSchema,
  PartnerCustomFieldDefinitionSchema,
  ProductErrorSchema,
  QuantityCustomFieldDefinitionSchema,
  SalesProgression2Schema,
  SectionCustomFieldDefinitionSchema,
  TextCustomFieldDefinitionSchema,
  TextareaCustomFieldDefinitionSchema,
} from '../../components/schemas'
import { MasterModel } from './model'

export const master = new Elysia()
  .model({
    AmountCustomFieldDefinition: AmountCustomFieldDefinitionSchema,
    AuthError: AuthErrorSchema,
    BusinessPhase2: BusinessPhase2Schema,
    CustomFieldDefinition: CustomFieldDefinitionSchema,
    CustomFieldDefinitionBase: CustomFieldDefinitionBaseSchema,
    DateCustomFieldDefinition: DateCustomFieldDefinitionSchema,
    DealLineType: DealLineTypeSchema,
    Employee2: Employee2Schema,
    EnumCustomFieldDefinition: EnumCustomFieldDefinitionSchema,
    MasterItem: MasterItemSchema,
    MasterItemCustomFieldDefinition: MasterItemCustomFieldDefinitionSchema,
    MasterMember: MasterMemberSchema,
    MemberCustomFieldDefinition: MemberCustomFieldDefinitionSchema,
    NumberCustomFieldDefinition: NumberCustomFieldDefinitionSchema,
    PartnerCustomFieldDefinition: PartnerCustomFieldDefinitionSchema,
    ProductError: ProductErrorSchema,
    QuantityCustomFieldDefinition: QuantityCustomFieldDefinitionSchema,
    SalesProgression2: SalesProgression2Schema,
    SectionCustomFieldDefinition: SectionCustomFieldDefinitionSchema,
    TextCustomFieldDefinition: TextCustomFieldDefinitionSchema,
    TextareaCustomFieldDefinition: TextareaCustomFieldDefinitionSchema,
  })
  .get('/master/business_phases', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_business_phasesQuery,
    response: {
      200: MasterModel.get_master_business_phasesResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '案件フェーズ一覧',
      description:
        '<h2 id="">概要</h2>\n<p>案件フェーズ一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      operationId: 'get_master_business_phases',
    },
  })
  .get('/master/sales_progressions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_sales_progressionsQuery,
    response: {
      200: MasterModel.get_sales_progressionsResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '受注確度一覧',
      description:
        '<h2 id="">概要</h2>\n<p>受注確度情報を取得します。\n使用可能なもののみを返却します。\n</p>',
      operationId: 'get_sales_progressions',
    },
  })
  .get('/master/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_itemsQuery,
    response: {
      200: MasterModel.get_master_itemsResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '商品一覧',
      description:
        '<h2 id="">概要</h2>\n<p>商品情報を取得します。\n使用可能なもののみを返却します。\n</p>',
      operationId: 'get_master_items',
    },
  })
  .get('/master/deal_line_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_deal_line_typesQuery,
    response: {
      200: MasterModel.get_master_deal_line_typesResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '明細取引タイプ一覧',
      description:
        '<h2 id="">概要</h2>\n<p>明細取引タイプ一覧を取得します。\n使用停止中のものはレスポンスに含まれません。\n</p>',
      operationId: 'get_master_deal_line_types',
    },
  })
  .get('/master/employees', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_employeesQuery,
    response: {
      200: MasterModel.get_master_employeesResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '従業員一覧',
      description:
        '<h2 id="">概要</h2>\n<p>従業員一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      operationId: 'get_master_employees',
    },
  })
  .get('/master/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_membersQuery,
    response: {
      200: MasterModel.get_master_membersResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: 'メンバー一覧',
      description:
        '<h2 id="">概要</h2>\n<p>メンバー一覧を取得します。\n使用可能なもののみを返却します。\n</p>',
      operationId: 'get_master_members',
    },
  })
  .get('/master/custom_fields/business/definitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterModel.get_master_custom_fields_business_definitionsQuery,
    response: {
      200: MasterModel.get_master_custom_fields_business_definitionsResponse200,
      400: 'ProductError',
      401: 'AuthError',
      403: 'ProductError',
      404: 'ProductError',
      429: 'ProductError',
      500: 'ProductError',
    },
    detail: {
      tags: ['master'],
      summary: '案件カスタム項目定義一覧',
      description:
        '<h2 id="">概要</h2>\n<p>\nカスタム項目定義の一覧を取得します。\n使用可能なもののみを返却します。\n</p>\n\n<h3>入力形式の一覧</h3>\n<ul>\n  <li><code>text</code>: 一行テキスト</li>\n  <li><code>textarea</code>: 複数行テキスト</li>\n  <li><code>amount</code>: 金額</li>\n  <li><code>quantity</code>: 数量</li>\n  <li><code>number</code>: 数値</li>\n  <li><code>date</code>: 日付</li>\n  <li><code>enum</code>: プルダウン</li>\n  <li><code>partner</code>: 取引先</li>\n  <li><code>section</code>: 部門</li>\n  <li><code>master_item</code>: 商品</li>\n  <li><code>member</code>: メンバー</li>\n</ul>',
      operationId: 'get_master_custom_fields_business_definitions',
    },
  })
