import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WithCompanyIdSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  ReportingSectionIdSchema,
  InternalMemoSchema,
  RecurrenceRuleSchema,
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptRequestBaseSchema,
  AdvanceReceiptDetailSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptCollectionStatusChangeRequestSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  AdvanceReceiptIndexResponseResponse,
  AdvanceReceiptCreateResponseResponse,
  AdvanceReceiptUpdateResponseResponse,
  AdvanceReceiptCancelResponseResponse,
  AdvanceReceiptReductionResponseResponse,
  AdvanceReceiptPeriodicReductionResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const advanceReceiptsHandler = new Hono()
  .get(
    '/advance_receipts',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金一覧',
      description:
        '<h2 id="">概要</h2>\n<p>前受金の一覧を取得します。\n登録されている前受金情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する前受金のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>advance_receipt_no : 前受金No.</p>\n</li>\n<li>\n<p>start_advance_receipt_date : 前受金発生日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_advance_receipt_date : 前受金発生日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_registered_date : 前受金登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 前受金登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 前受金更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 前受金更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>billing_status : 請求書送付ステータス</p>\n</li>\n<li>\n<p>collection_status : 決済ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_advance_receipts',
      responses: {
        '200': AdvanceReceiptIndexResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 1n,
                () => 'must be >= 1',
              ),
              (value) => BigInt(value) <= 9223372036854775808n,
              () => 'must be <= 9223372036854775808',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
          advance_receipt_no: Type.Optional(
            Type.String({ maxLength: 100, examples: ['AR211212-00001'] }),
          ),
          start_advance_receipt_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_advance_receipt_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-05-01'] }),
          ),
          start_registered_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_registered_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-05-01'] }),
          ),
          start_last_updated_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_last_updated_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-05-01'] }),
          ),
          'customer_ids[]': Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ examples: ['12345'], pattern: '^-?\\d+$' }),
                      (value) => BigInt(value) <= 9223372036854775807n,
                      () => 'must be <= 9223372036854775807',
                    ),
                    (value) => BigInt(value) >= 1n,
                    () => 'must be >= 1',
                  ),
                  (value) => BigInt(value) <= 9223372036854775808n,
                  () => 'must be <= 9223372036854775808',
                ),
              )
                .Decode((value) => BigInt(value))
                .Encode((value) => String(value)),
            ),
          ),
          'charge_employee_ids[]': Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ examples: ['1001'], pattern: '^-?\\d+$' }),
                      (value) => BigInt(value) <= 9223372036854775807n,
                      () => 'must be <= 9223372036854775807',
                    ),
                    (value) => BigInt(value) >= 1n,
                    () => 'must be >= 1',
                  ),
                  (value) => BigInt(value) <= 9223372036854775808n,
                  () => 'must be <= 9223372036854775808',
                ),
              )
                .Decode((value) => BigInt(value))
                .Encode((value) => String(value)),
            ),
          ),
          'charge_member_ids[]': Type.Optional(
            Type.Array(
              Type.String({
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              }),
            ),
          ),
          'business_ids[]': Type.Optional(
            Type.Array(
              Type.String({
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              }),
            ),
          ),
          billing_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('not_billed'),
                Type.Literal('partially_billed'),
                Type.Literal('billed'),
                Type.Literal('none'),
              ],
              { examples: ['not_billed'] },
            ),
          ),
          collection_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('not_settled'),
                Type.Literal('partially_settled'),
                Type.Literal('settled'),
                Type.Literal('invalidated'),
                Type.Literal('none'),
              ],
              { examples: ['not_settled'] },
            ),
          ),
          canceled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい前受金を登録します。\n顧客から受け取った前受金情報を登録し、請求・入金管理に利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>account_item_id : 勘定科目ID</p>\n</li>\n<li>\n<p>advance_receipt_date : 前受金発生日</p>\n</li>\n<li>\n<p>billing_partner_id : 請求先の取引先ID</p>\n</li>\n<li>\n<p>bills_on : 請求日</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>collecting_partner_id : 入金元の取引先ID</p>\n</li>\n<li>\n<p>collection_method_type : 入金方法</p>\n</li>\n<li>\n<p>collects_on : 入金期日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>sales_order_id : 受注ID（受注に紐づける場合）</p>\n</li>\n<li>\n<p>accounting_reporting_section_id : 会計計上部門ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>internal_subject : 前受金タイトル</p>\n</li>\n<li>\n<p>invoice_note : 請求書の備考欄に掲載する内容</p>\n</li>\n<li>\n<p>invoice_subject : 請求書件名</p>\n</li>\n<li>\n<p>invoice_template_id : 請求書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>item_tag_id : 会計品目タグID</p>\n</li>\n<li>\n<p>memo_tags : メモタグID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>segment_tag_1_id : セグメント1のID</p>\n</li>\n<li>\n<p>segment_tag_2_id : セグメント2のID</p>\n</li>\n<li>\n<p>segment_tag_3_id : セグメント3のID</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<h3>案件の必須化について</h3>\n<p>前受金は案件(business_id)に紐づけて登録する必要があります。案件IDの指定は必須です。</p>\n<h3>請求の自動作成について</h3>\n<p>前受金を登録すると、請求情報が自動で作成されます。売上のように請求の管理方式を指定することはできません。</p>',
      operationId: 'create_advance_receipt',
      responses: {
        '201': AdvanceReceiptCreateResponseResponse,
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
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {},
            {
              additionalProperties: false,
              required: [
                'account_item_id',
                'advance_receipt_date',
                'billing_partner_id',
                'bills_on',
                'business_id',
                'collecting_partner_id',
                'collection_method_type',
                'collects_on',
                'customer_id',
                'lines',
              ],
            },
          ),
          AdvanceReceiptRequestBaseSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advance_receipts/:id',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金の詳細情報を取得します。\n前受金の基本情報に加えて、明細、勘定科目、品目タグ、メモタグ、セグメントタグなどの詳細情報も取得できます。\n</p>',
      operationId: 'get_advance_receipt',
      responses: {
        '200': {
          description: '前受金詳細取得のレスポンス',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvanceReceiptDetailSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 1n,
                () => 'must be >= 1',
              ),
              (value) => BigInt(value) <= 9223372036854775808n,
              () => 'must be <= 9223372036854775808',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/advance_receipts/:id',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を更新します。\n前受金の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>account_item_id : 勘定科目ID</p>\n</li>\n<li>\n<p>advance_receipt_date : 前受金発生日</p>\n</li>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n<li>\n<p>accounting_reporting_section_id : 会計計上部門ID</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>customer_order_no : 顧客注文No.</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>internal_subject : 前受金タイトル</p>\n</li>\n<li>\n<p>item_tag_id : 会計品目タグID</p>\n</li>\n<li>\n<p>memo_tags : メモタグID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>segment_tag_1_id : セグメント1のID</p>\n</li>\n<li>\n<p>segment_tag_2_id : セグメント2のID</p>\n</li>\n<li>\n<p>segment_tag_3_id : セグメント3のID</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>前受金を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n<li><p>明細取引タイプが変更された場合：freee販売の「明細取引タイプ」で変更可能な"税区分"、"軽減税率"の設定値</p></li>\n</ul>\n<h3>請求書への反映について</h3>\n<p>発行済みの請求書がある場合、前受金情報を更新すると請求データは更新されますが、請求書の内容には自動で反映されません。請求書の内容を更新するには、再発行が必要です。</p>',
      operationId: 'update_advance_receipt',
      responses: {
        '200': AdvanceReceiptUpdateResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {
              account_item_id: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: '勘定科目ID',
                  examples: [12345],
                }),
              ),
              accounting_reporting_section_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
                    examples: [67890],
                  }),
                  Type.Null(),
                ]),
              ),
              advance_receipt_date: Type.Optional(
                Type.String({
                  format: 'date',
                  description: '前受金発生日',
                  examples: ['2024-01-31'],
                }),
              ),
              business_id: Type.Optional(
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '案件ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
              charge_member_id: Type.Optional(ChargeMemberIdSchema),
              customer_id: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: '顧客の取引先ID',
                  examples: [1001],
                }),
              ),
              customer_order_no: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '顧客注文No.',
                    examples: ['C-PO-20211212-001'],
                  }),
                  Type.Null(),
                ]),
              ),
              internal_memo: Type.Optional(InternalMemoSchema),
              internal_subject: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '前受金タイトル',
                    examples: ['前受金サンプル案件'],
                  }),
                  Type.Null(),
                ]),
              ),
              item_tag_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '会計品目タグID',
                    examples: [2001],
                  }),
                  Type.Null(),
                ]),
              ),
              lines: Type.Optional(
                Type.Array(AdvanceReceiptBasicLineParamsSchema, {
                  minItems: 1,
                  maxItems: 500,
                  description: '明細リスト',
                }),
              ),
              memo_tags: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }),
                    { description: 'メモタグID' },
                  ),
                  Type.Null(),
                ]),
              ),
              reporting_section_id: Type.Optional(ReportingSectionIdSchema),
              segment_tag_1_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: 'セグメントタグ1のID',
                    examples: [12345],
                  }),
                  Type.Null(),
                ]),
              ),
              segment_tag_2_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: 'セグメントタグ2のID',
                    examples: [12345],
                  }),
                  Type.Null(),
                ]),
              ),
              segment_tag_3_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: 'セグメントタグ3のID',
                    examples: [12345],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/cancellation',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り消します。</p>',
      operationId: 'cancel_advance_receipt',
      responses: {
        '200': AdvanceReceiptCancelResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WithCompanyIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/reduction',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金取崩（売上登録）',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り崩して売上を登録します。</p>',
      operationId: 'reduce_advance_receipt',
      responses: {
        '201': AdvanceReceiptReductionResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {
              revenue_recognition_date: Type.String({
                format: 'date',
                description: '売上日',
                examples: ['2024-01-31'],
              }),
              customer_id: Type.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                description: '顧客の取引先ID',
                examples: [1001],
              }),
              business_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '案件ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              subject: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '売上タイトル',
                    examples: ['売上サンプル案件'],
                  }),
                  Type.Null(),
                ]),
              ),
              customer_order_no: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '顧客注文No.',
                    examples: ['C-PO-20211212-001'],
                  }),
                  Type.Null(),
                ]),
              ),
              charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
              charge_member_id: Type.Optional(ChargeMemberIdSchema),
              reporting_section_id: Type.Optional(ReportingSectionIdSchema),
              internal_memo: Type.Optional(InternalMemoSchema),
              sales_order_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '受注ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              delivery_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '納品ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              lines: Type.Array(AdvanceReceiptReductionLineParamsSchema, {
                minItems: 1,
                maxItems: 500,
                description: '明細リスト',
              }),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/periodic_reduction',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '前受金取崩（定期売上登録）',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金を取り崩す定期売上を登録します。繰り返しルールに従って売上予定が作成されます。</p>',
      operationId: 'create_periodic_reduced_sale',
      responses: {
        '200': AdvanceReceiptPeriodicReductionResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {
              customer_id: Type.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                description: '顧客の取引先ID',
                examples: [1001],
              }),
              recurrence_rule: RecurrenceRuleSchema,
              business_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '案件ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              subject: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '定期売上タイトル',
                    examples: ['サンプル案件定期売上の件'],
                  }),
                  Type.Null(),
                ]),
              ),
              customer_order_no: Type.Optional(
                Type.Union([
                  Type.String({
                    maxLength: 100,
                    description: '顧客注文No.',
                    examples: ['C-PO-20211212-001'],
                  }),
                  Type.Null(),
                ]),
              ),
              charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
              charge_member_id: Type.Optional(ChargeMemberIdSchema),
              reporting_section_id: Type.Optional(ReportingSectionIdSchema),
              internal_memo: Type.Optional(InternalMemoSchema),
              lines: Type.Array(AdvanceReceiptReductionLineParamsSchema, {
                minItems: 1,
                description: '明細リスト',
              }),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advance_receipts/:id/collection_status',
    describeRoute({
      tags: ['advance_receipts'],
      summary: '決済ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの前受金の決済ステータスを変更します。</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>collection_status : 決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<p>freee会計と連携している前受金の決済ステータスはfreee会計の決済状況が反映されるため、本APIでは変更できません。該当データを変更しようとした場合はエラーになります。</p>',
      operationId: 'update_advance_receipt_collection_status',
      responses: {
        '200': AdvanceReceiptUpdateResponseResponse,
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvanceReceiptCollectionStatusChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
