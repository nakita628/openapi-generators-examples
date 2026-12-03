import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WithCompanyIdSchema,
  SalesScheduleUpdateParamsSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  SalesScheduleIndexResponseResponse,
  SalesScheduleShowResponseResponse,
  SalesScheduleShowSeeOtherResponseResponse,
  SalesScheduleDeleteResponseResponse,
  SalesScheduleUpdateResponseResponse,
  SalesScheduleActualizationResponseResponse,
} from '../components'

export const salesSchedulesHandler = new Hono()
  .get(
    '/sales_schedules',
    describeRoute({
      tags: ['sales_schedules'],
      summary: '売上予定一覧',
      description:
        '<h2 id="">概要</h2>\n<p>売上予定の一覧を取得します。\n登録されている売上予定情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する売上予定のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>periodic_sales_id : 定期売上IDで絞込</p>\n</li>\n<li>\n<p>start_scheduled_date : 売上予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_scheduled_date : 売上予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>start_bills_on : 請求予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_bills_on : 請求予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_collects_on : 入金予定日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_collects_on : 入金予定日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>reporting_section_ids : 担当部門ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>start_last_updated_date : 変更日時(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 変更日時(絞り込み終了)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_sales_schedules',
      responses: {
        '200': SalesScheduleIndexResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
        periodic_sales_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(26)),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        start_scheduled_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_scheduled_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        'customer_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [12345],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [12345],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [12345] }),
              ),
            ),
          ),
        ),
        start_bills_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_bills_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        start_collects_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_collects_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [1001],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [1001],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [1001] }),
              ),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                maxLength: 26,
                minLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        'reporting_section_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                examples: [67890],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.metadata({
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 9223372036854776000,
                    examples: [67890],
                  }),
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.metadata({ examples: [67890] }),
              ),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'string',
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-31'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales_schedules/:id',
    describeRoute({
      tags: ['sales_schedules'],
      summary: '売上予定詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの売上予定の詳細情報を取得します。\n指定された売上予定が既に売上として計上済みの場合、303 See Otherを返却し、Locationヘッダーに計上済み売上の詳細取得APIのURLを設定します。\n</p>',
      operationId: 'get_sales_schedule',
      responses: {
        '200': SalesScheduleShowResponseResponse,
        '303': SalesScheduleShowSeeOtherResponseResponse,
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_schedules/:id',
    describeRoute({
      tags: ['sales_schedules'],
      summary: '売上予定削除',
      description: '指定されたIDの売上予定を削除します。',
      operationId: 'delete_sales_schedule',
      responses: {
        '200': SalesScheduleDeleteResponseResponse,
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              examples: [1],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sales_schedules/:id',
    describeRoute({
      tags: ['sales_schedules'],
      summary: '売上予定更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの売上予定を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>subject : 件名</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>scheduled_date : 売上予定日</p>\n</li>\n<li>\n<p>billing_creating_method_type : 請求の管理</p>\n</li>\n<li>\n<p>bills_on : 請求予定日</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>collects_on : 入金予定日</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>',
      operationId: 'update_sales_schedule',
      responses: {
        '200': SalesScheduleUpdateResponseResponse,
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    ),
    validator('json', v.intersect([WithCompanyIdSchema, SalesScheduleUpdateParamsSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales_schedules/:id/actualization',
    describeRoute({
      tags: ['sales_schedules'],
      summary: '売上予定の売上計上',
      description: '指定されたIDの売上予定を売上として計上します。',
      operationId: 'actualize_sales_schedule',
      responses: {
        '201': SalesScheduleActualizationResponseResponse,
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
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    ),
    validator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
