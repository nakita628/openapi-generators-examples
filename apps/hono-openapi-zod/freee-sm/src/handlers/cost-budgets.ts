import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WithCompanyIdSchema,
  CostBudgetRequestBaseSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
  BasicCostBudgetRequestPropertiesSchema,
  CostBudgetCreateRequestDetailSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  CostBudgetIndexResponseResponse,
  CostBudgetCreateResponseResponse,
  CostBudgetShowResponseResponse,
  CostBudgetUpdateResponseResponse,
  CostBudgetCancelResponseResponse,
} from '../components'

export const costBudgetsHandler = new Hono()
  .get(
    '/cost_budgets',
    describeRoute({
      tags: ['cost_budgets'],
      summary: '原価予算一覧',
      description:
        '<h2 id="">概要</h2>\n<p>原価予算の一覧を取得します。\n登録されている原価予算情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する原価予算のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li><p>type : 原価種別 (procurement, external_procurement, other_cost)</p></li>\n<li><p>start_amount_excluding_tax : 金額(税抜):下限</p></li>\n<li><p>end_amount_excluding_tax : 金額(税抜):上限</p></li>\n<li><p>start_date_period : 発生予定期間:開始日(yyyy-mm-dd)</p></li>\n<li><p>end_date_period : 発生予定期間:終了日(yyyy-mm-dd)</p></li>\n<li><p>master_item_ids : 商品ID(複数指定可)</p></li>\n<li><p>start_quantity : 数量:下限</p></li>\n<li><p>end_quantity : 数量:上限</p></li>\n<li><p>start_unit_price : 単価:下限</p></li>\n<li><p>end_unit_price : 単価:上限</p></li>\n<li><p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p></li>\n<li><p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p></li>\n<li><p>reporting_section_ids : 担当部門ID(複数指定可)</p></li>\n<li><p>supplier_ids : 仕入先の取引先ID(複数指定可)</p></li>\n<li><p>payment_partner_ids : 支払先の取引先ID(複数指定可)</p></li>\n<li><p>accounting_reporting_section_ids : 会計計上部門ID(複数指定可)</p></li>\n<li><p>item_tag_ids : 会計品目タグID(複数指定可)</p></li>\n<li><p>segment_tag_1_ids : セグメントタグ1 ID(複数指定可)</p></li>\n<li><p>segment_tag_2_ids : セグメントタグ2 ID(複数指定可)</p></li>\n<li><p>segment_tag_3_ids : セグメントタグ3 ID(複数指定可)</p></li>\n<li><p>business_ids : 案件ID(複数指定可)</p></li>\n<li><p>cost_budget_no : 原価予算No.</p></li>\n<li><p>start_last_updated_date : 更新日(絞り込み開始)</p></li>\n<li><p>end_last_updated_date : 更新日(絞り込み終了)</p></li>\n<li><p>canceled : 取消状態(デフォルト:false)</p></li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_cost_budgets',
      responses: {
        '200': CostBudgetIndexResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        type: z
          .enum(['procurement', 'external_procurement', 'other_cost'])
          .meta({ examples: ['procurement'] })
          .exactOptional(),
        start_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [1000] })
          .exactOptional(),
        start_date_period: z.iso
          .date()
          .meta({ examples: ['2025-04-01'] })
          .exactOptional(),
        end_date_period: z.iso
          .date()
          .meta({ examples: ['2025-06-30'] })
          .exactOptional(),
        'master_item_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        start_quantity: z.coerce
          .bigint()
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [1] })
          .exactOptional(),
        end_quantity: z.coerce
          .bigint()
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        start_unit_price: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_unit_price: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [10000] })
          .exactOptional(),
        'charge_employee_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1001] }),
            ),
          )
          .exactOptional(),
        'charge_member_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        'reporting_section_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [67890] }),
            ),
          )
          .exactOptional(),
        'supplier_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1001] }),
            ),
          )
          .exactOptional(),
        'payment_partner_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1002] }),
            ),
          )
          .exactOptional(),
        'accounting_reporting_section_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [67890] }),
            ),
          )
          .exactOptional(),
        'item_tag_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [2001] }),
            ),
          )
          .exactOptional(),
        'segment_tag_1_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'segment_tag_2_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'segment_tag_3_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'business_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        cost_budget_no: z
          .string()
          .meta({ examples: ['CB-2024-0001'] })
          .exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        canceled: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cost_budgets',
    describeRoute({
      tags: ['cost_budgets'],
      summary: '原価予算登録',
      description:
        '<h2 id="">概要</h2>\n<p>原価予算を新規登録します。\n<code>type</code> で原価種別を指定してください。<code>procurement</code>（仕入）はリクエストスキーマが異なります。<code>external_procurement</code>（外部仕入）と <code>other_cost</code>（その他原価）は同じリクエストスキーマを使用します。\n</p>\n<h2 id="_2">定義</h2>\n<h3 id="_3">全type共通フィールド</h3>\n<ul>\n<li><p>type (必須) : 原価種別 (procurement: 仕入, external_procurement: 外部仕入, other_cost: その他原価)</p></li>\n<li><p>period_from_date (必須) : 期間開始日</p></li>\n<li><p>period_to_date (必須) : 期間終了日。period_from_date と両方必須。</p></li>\n<li><p>business_id : 案件ID</p></li>\n<li><p>memo : 備考</p></li>\n<li><p>charge_employee_id : 社内担当者ID</p></li>\n<li><p>charge_member_id : 社内担当者のメンバーID</p></li>\n<li><p>reporting_section_id : 担当部門ID</p></li>\n</ul>\n<h3 id="_4">type=procurement 固有フィールド</h3>\n<ul>\n<li><p>quantity (必須) : 数量</p></li>\n<li><p>unit_price (必須) : 単価</p></li>\n<li><p>deal_line_type_id (必須) : 明細取引タイプID</p></li>\n<li><p>supplier_id : 仕入先ID</p></li>\n<li><p>payment_partner_id : 支払先ID</p></li>\n<li><p>uom_name : 単位</p></li>\n<li><p>master_item_id : 商品ID</p></li>\n<li><p>accounting_reporting_section_id : 会計計上部門ID</p></li>\n<li><p>item_tag_id : 会計品目タグID</p></li>\n<li><p>memo_tag_ids : メモタグID（複数指定可）</p></li>\n<li><p>segment_tag_1_id : セグメントタグ1ID</p></li>\n<li><p>segment_tag_2_id : セグメントタグ2ID</p></li>\n<li><p>segment_tag_3_id : セグメントタグ3ID</p></li>\n</ul>\n<h3 id="_5">type=external_procurement / type=other_cost 固有フィールド</h3>\n<ul>\n<li><p>amount_excluding_tax (必須) : 金額(税抜)</p></li>\n</ul>',
      operationId: 'create_cost_budget',
      responses: {
        '201': CostBudgetCreateResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator('json', z.intersection(WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cost_budgets/:id',
    describeRoute({
      tags: ['cost_budgets'],
      summary: '原価予算詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算の詳細情報を取得します。\n</p>',
      operationId: 'get_cost_budget',
      responses: {
        '200': CostBudgetShowResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cost_budgets/:id',
    describeRoute({
      tags: ['cost_budgets'],
      summary: '原価予算更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算を更新します。\n原価種別に応じて使用可能なフィールドが異なります。\n送信したフィールドのみ更新されます。\nなお原価種別を変更することはできません。\n</p>\n<h2 id="_2">定義</h2>\n<h3 id="_3">全type共通フィールド</h3>\n<ul>\n<li><p>period_from_date : 期間開始日。period_to_date と両方同時に送信する必要がある。</p></li>\n<li><p>period_to_date : 期間終了日。period_from_date と両方同時に送信する必要がある。</p></li>\n<li><p>business_id : 案件ID</p></li>\n<li><p>memo : 備考</p></li>\n<li><p>charge_employee_id : 社内担当者ID</p></li>\n<li><p>charge_member_id : 社内担当者のメンバーID</p></li>\n<li><p>reporting_section_id : 担当部門ID</p></li>\n</ul>\n<h3 id="_4">type=procurement 固有フィールド（外部仕入・その他原価では送信不可）</h3>\n<ul>\n<li><p>quantity : 数量</p></li>\n<li><p>unit_price : 単価</p></li>\n<li><p>deal_line_type_id : 明細取引タイプID</p></li>\n<li><p>supplier_id : 仕入先ID</p></li>\n<li><p>payment_partner_id : 支払先ID</p></li>\n<li><p>uom_name : 単位</p></li>\n<li><p>master_item_id : 商品ID</p></li>\n<li><p>accounting_reporting_section_id : 会計計上部門ID</p></li>\n<li><p>item_tag_id : 会計品目タグID</p></li>\n<li><p>memo_tag_ids : メモタグID（複数指定可）</p></li>\n<li><p>segment_tag_1_id : セグメントタグ1ID</p></li>\n<li><p>segment_tag_2_id : セグメントタグ2ID</p></li>\n<li><p>segment_tag_3_id : セグメントタグ3ID</p></li>\n</ul>\n<h3 id="_5">type=external_procurement / type=other_cost 固有フィールド（仕入では送信不可）</h3>\n<ul>\n<li><p>amount_excluding_tax : 金額(税抜)</p></li>\n</ul>',
      operationId: 'update_cost_budget',
      responses: {
        '200': CostBudgetUpdateResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(WithCompanyIdSchema, CostBudgetRequestBaseSchema),
          BasicCostBudgetRequestPropertiesSchema,
        ),
        ProcurementCostBudgetRequestPropertiesSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cost_budgets/:id/cancellation',
    describeRoute({
      tags: ['cost_budgets'],
      summary: '原価予算取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの原価予算を取り消します。\n</p>',
      operationId: 'cancel_cost_budget',
      responses: {
        '200': CostBudgetCancelResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    validator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
