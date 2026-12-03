import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ).annotate({ jsonSchemaExamples: [1] }),
          advance_receipt_no: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['AR211212-00001'] }),
          ),
          start_advance_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          ),
          end_advance_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
          ),
          start_registered_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          ),
          end_registered_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
          ),
          start_last_updated_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          ),
          end_last_updated_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
          ),
          'customer_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                  ).annotate({ jsonSchemaExamples: [12345] }),
                ),
              ),
            ),
          ),
          'charge_employee_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                  ).annotate({ jsonSchemaExamples: [1001] }),
                ),
              ),
            ),
          ),
          'charge_member_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
                ),
              ),
            ),
          ),
          'business_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
                ),
              ),
            ),
          ),
          billing_status: Schema.optionalKey(
            Schema.Literals(['not_billed', 'partially_billed', 'billed', 'none']).annotate({
              jsonSchemaExamples: ['not_billed'],
            }),
          ),
          collection_status: Schema.optionalKey(
            Schema.Literals([
              'not_settled',
              'partially_settled',
              'settled',
              'invalidated',
              'none',
            ]).annotate({ jsonSchemaExamples: ['not_settled'] }),
          ),
          canceled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              [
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
              ].every((key) => Object.hasOwn(input, key)),
            ),
            Schema.makeFilter((input) => Object.keys(input).length === 0),
          )
          const M2 = AdvanceReceiptRequestBaseSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
              schema: resolver(Schema.toStandardSchemaV1(AdvanceReceiptDetailSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ).annotate({ jsonSchemaExamples: [1] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              account_item_id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                  )
                  .annotate({ description: '勘定科目ID', jsonSchemaExamples: [12345] }),
              ),
              accounting_reporting_section_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                    ),
                ).annotate({
                  description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
                  jsonSchemaExamples: [67890],
                }),
              ),
              advance_receipt_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: '前受金発生日', jsonSchemaExamples: ['2024-01-31'] }),
              ),
              business_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 26, {
                    expected: 'a string of 26 characters',
                  }),
                ).annotate({
                  description: '案件ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
              charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
              customer_id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                  )
                  .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
              ),
              customer_order_no: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '顧客注文No.',
                  jsonSchemaExamples: ['C-PO-20211212-001'],
                }),
              ),
              internal_memo: Schema.optionalKey(InternalMemoSchema),
              internal_subject: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '前受金タイトル',
                  jsonSchemaExamples: ['前受金サンプル案件'],
                }),
              ),
              item_tag_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                    ),
                ).annotate({ description: '会計品目タグID', jsonSchemaExamples: [2001] }),
              ),
              lines: Schema.optionalKey(
                Schema.Array(AdvanceReceiptBasicLineParamsSchema)
                  .check(Schema.isMinLength(1), Schema.isMaxLength(500))
                  .annotate({ description: '明細リスト' }),
              ),
              memo_tags: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Array(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(1n),
                        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                      )
                      .annotate({ jsonSchemaExamples: [3001] }),
                  ),
                ).annotate({ description: 'メモタグID' }),
              ),
              reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
              segment_tag_1_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                    ),
                ).annotate({ description: 'セグメントタグ1のID', jsonSchemaExamples: [12345] }),
              ),
              segment_tag_2_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                    ),
                ).annotate({ description: 'セグメントタグ2のID', jsonSchemaExamples: [12345] }),
              ),
              segment_tag_3_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                    ),
                ).annotate({ description: 'セグメントタグ3のID', jsonSchemaExamples: [12345] }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'account_item_id',
                  'accounting_reporting_section_id',
                  'advance_receipt_date',
                  'business_id',
                  'charge_employee_id',
                  'charge_member_id',
                  'customer_id',
                  'customer_order_no',
                  'internal_memo',
                  'internal_subject',
                  'item_tag_id',
                  'lines',
                  'memo_tags',
                  'reporting_section_id',
                  'segment_tag_1_id',
                  'segment_tag_2_id',
                  'segment_tag_3_id',
                ].includes(key),
              ),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WithCompanyIdSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              revenue_recognition_date: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: '売上日', jsonSchemaExamples: ['2024-01-31'] }),
              customer_id: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                )
                .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
              business_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '案件ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              subject: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '売上タイトル',
                  jsonSchemaExamples: ['売上サンプル案件'],
                }),
              ),
              customer_order_no: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '顧客注文No.',
                  jsonSchemaExamples: ['C-PO-20211212-001'],
                }),
              ),
              charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
              charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
              reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
              internal_memo: Schema.optionalKey(InternalMemoSchema),
              sales_order_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '受注ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              delivery_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '納品ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              lines: Schema.Array(AdvanceReceiptReductionLineParamsSchema)
                .check(Schema.isMinLength(1), Schema.isMaxLength(500))
                .annotate({ description: '明細リスト' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'revenue_recognition_date',
                  'customer_id',
                  'business_id',
                  'subject',
                  'customer_order_no',
                  'charge_employee_id',
                  'charge_member_id',
                  'reporting_section_id',
                  'internal_memo',
                  'sales_order_id',
                  'delivery_id',
                  'lines',
                ].includes(key),
              ),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              customer_id: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                )
                .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
              recurrence_rule: RecurrenceRuleSchema,
              business_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '案件ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              subject: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '定期売上タイトル',
                  jsonSchemaExamples: ['サンプル案件定期売上の件'],
                }),
              ),
              customer_order_no: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ),
                ).annotate({
                  description: '顧客注文No.',
                  jsonSchemaExamples: ['C-PO-20211212-001'],
                }),
              ),
              charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
              charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
              reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
              internal_memo: Schema.optionalKey(InternalMemoSchema),
              lines: Schema.Array(AdvanceReceiptReductionLineParamsSchema)
                .check(Schema.isMinLength(1))
                .annotate({ description: '明細リスト' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'customer_id',
                  'recurrence_rule',
                  'business_id',
                  'subject',
                  'customer_order_no',
                  'charge_employee_id',
                  'charge_member_id',
                  'reporting_section_id',
                  'internal_memo',
                  'lines',
                ].includes(key),
              ),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdvanceReceiptCollectionStatusChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
