import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WithCompanyIdSchema,
  OtherCostDetailSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  OtherCostIndexResponseResponse,
  OtherCostCreateResponseResponse,
  OtherCostUpdateResponseResponse,
  OtherCostRestorationResponseResponse,
  OtherCostCancellationResponseResponse,
} from '../components'

export const otherCostsHandler = new Hono()
  .get(
    '/other_costs',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価一覧',
      description:
        '<h2 id="">概要</h2>\n<p>その他原価の一覧を取得します。\n登録されているその他原価情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致するその他原価のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_amount_excluding_tax : 金額(税抜)の絞り込み下限</p>\n</li>\n<li>\n<p>end_amount_excluding_tax : 金額(税抜)の絞り込み上限</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>other_cost_no : その他原価No.</p>\n</li>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_incurred_date : 発生日の絞り込み開始日</p>\n</li>\n<li>\n<p>end_incurred_date : 発生日の絞り込み終了日</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_other_costs',
      responses: {
        '200': OtherCostIndexResponseResponse,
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
        start_amount_excluding_tax: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              maximum: 999999999999,
              minimum: -999999999999,
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
          ),
        ),
        end_amount_excluding_tax: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              maximum: 999999999999,
              minimum: -999999999999,
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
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
        other_cost_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OC-2024-0001'] }))),
        canceled: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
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
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_incurred_date: v.optional(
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
        end_incurred_date: v.optional(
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
  .post(
    '/other_costs',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しいその他原価を登録します。\n案件に紐づくその他原価、または案件に紐づかないその他原価を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>',
      operationId: 'create_other_cost',
      responses: {
        '201': OtherCostCreateResponseResponse,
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
      'json',
      v.intersect([
        WithCompanyIdSchema,
        v.strictObject({
          business_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          amount_excluding_tax: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-999999999999n),
              v.maxValue(999999999999n),
            ),
            v.description('税抜金額'),
            v.metadata({ examples: [10000] }),
          ),
          incurred_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('発生日'),
            v.metadata({ examples: ['2025-04-01'] }),
          ),
          memo: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('メモ'),
              v.metadata({ examples: ['その他原価メモ'] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/other_costs/:id',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価の詳細情報を取得します。\n</p>',
      operationId: 'get_other_cost',
      responses: {
        '200': {
          description: 'その他原価詳細取得のレスポンス',
          content: { 'application/json': { schema: resolver(OtherCostDetailSchema) } },
        },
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
  .patch(
    '/other_costs/:id',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<p>freee会計の取引明細インポートから登録されたその他原価は本APIでは更新できません。該当データを更新しようとした場合はエラーになります。</p>',
      operationId: 'update_other_cost',
      responses: {
        '200': OtherCostUpdateResponseResponse,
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
      'json',
      v.intersect([
        WithCompanyIdSchema,
        v.partial(
          v.strictObject({
            business_id: v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
            amount_excluding_tax: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-999999999999n),
                v.maxValue(999999999999n),
              ),
              v.description('税抜金額'),
              v.metadata({ examples: [10000] }),
            ),
            incurred_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('発生日'),
              v.metadata({ examples: ['2025-04-01'] }),
            ),
            memo: v.pipe(
              v.nullable(v.string()),
              v.description('メモ'),
              v.metadata({ examples: ['その他原価メモ'] }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/restoration',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価復元',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの取消済みその他原価を復元します。\n</p>',
      operationId: 'restore_other_cost',
      responses: {
        '200': OtherCostRestorationResponseResponse,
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
  .post(
    '/other_costs/:id/cancellation',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を取り消します。\n</p>',
      operationId: 'cancel_other_cost',
      responses: {
        '200': OtherCostCancellationResponseResponse,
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
