import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WithCompanyIdSchema,
  QuotationRequestBaseSchema,
  QuotationMinimalResponseSchema,
  QuotationDetailSchema,
  QuotationStatusChangeRequestSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  QuotationIndexResponseResponse,
  QuotationCreateResponseResponse,
  QuotationUpdateResponseResponse,
  QuotationCancellationResponseResponse,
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

export const quotationsHandler = new Hono()
  .get(
    '/quotations',
    describeRoute({
      tags: ['quotations'],
      summary: '見積一覧',
      description:
        '<h2 id="">概要</h2>\n<p>見積の一覧を取得します。\n登録されている見積情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致する見積のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_registered_date : 見積登録日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_registered_date : 見積登録日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_last_updated_date : 見積更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 見積更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_quotation_date : 見積日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_quotation_date : 見積日(絞り込み終了)</p>\n</li>\n<li>\n<p>charge_employee_ids : 社内担当者の従業員ID(複数指定可)</p>\n</li>\n<li>\n<p>charge_member_ids : 社内担当者のメンバーID(複数指定可)</p>\n</li>\n<li>\n<p>customer_ids : 顧客の取引先ID(複数指定可)</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>quotation_no : 見積No.</p>\n</li>\n<li>\n<p>quotation_status : 見積ステータス</p>\n</li>\n<li>\n<p>billing_status : 請求書送付ステータス</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_quotations',
      responses: {
        '200': QuotationIndexResponseResponse,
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
          start_quotation_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_quotation_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-05-01'] }),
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
          'business_ids[]': Type.Optional(
            Type.Array(
              Type.String({
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              }),
            ),
          ),
          quotation_no: Type.Optional(Type.String({ examples: ['Q-2024-0001'] })),
          start_gross_profit_amount_excluding_tax: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['10000'],
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -999999999999,
                  () => 'must be >= -999999999999',
                ),
                (value) => Number(value) <= 999999999999,
                () => 'must be <= 999999999999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end_gross_profit_amount_excluding_tax: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['500000'],
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -999999999999,
                  () => 'must be >= -999999999999',
                ),
                (value) => Number(value) <= 999999999999,
                () => 'must be <= 999999999999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_gross_profit_rate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['10'],
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -99999.999,
                  () => 'must be >= -99999.999',
                ),
                (value) => Number(value) <= 99999.999,
                () => 'must be <= 99999.999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end_gross_profit_rate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['50'],
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -99999.999,
                  () => 'must be >= -99999.999',
                ),
                (value) => Number(value) <= 99999.999,
                () => 'must be <= 99999.999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quotation_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('unanswered'),
                Type.Literal('order_received'),
                Type.Literal('order_lost'),
              ],
              { examples: ['unanswered'] },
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
    '/quotations',
    describeRoute({
      tags: ['quotations'],
      summary: '見積登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しい見積を登録します。\n顧客への見積情報を登録し、見積書の発行や受注への引き継ぎに利用できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>quotation_date : 見積日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>lines : 明細リスト</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 見積タイトル</p>\n</li>\n<li>\n<p>expires_on : 有効期限日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>quotation_template_id : 見積書テンプレートID ※指定しない場合はデフォルトのテンプレートが適用されます。</p>\n</li>\n<li>\n<p>quotation_subject : 見積書件名</p>\n</li>\n<li>\n<p>quotation_note : 見積書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報 ※Web画面とは異なり、顧客マスタからの自動補完は行われません。指定しない場合は全ての項目がnullとして登録されます。</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n</ul>',
      operationId: 'create_quotation',
      responses: {
        '201': QuotationCreateResponseResponse,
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
            { quotation_date: Type.Unknown(), customer_id: Type.Unknown(), lines: Type.Unknown() },
            { additionalProperties: false },
          ),
          QuotationRequestBaseSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotations/:id',
    describeRoute({
      tags: ['quotations'],
      summary: '見積詳細取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積の詳細情報を取得します。\n見積の基本情報に加えて、明細情報や各種ステータスなどの詳細な情報も取得できます。\n</p>',
      operationId: 'get_quotation',
      responses: {
        '200': {
          description: '見積詳細取得のレスポンス',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuotationDetailSchema)) },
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
    '/quotations/:id',
    describeRoute({
      tags: ['quotations'],
      summary: '見積更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積を更新します。\n見積の基本情報を部分的に更新できます。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>internal_subject : 見積タイトル</p>\n</li>\n<li>\n<p>quotation_date : 見積日</p>\n</li>\n<li>\n<p>customer_id : 顧客の取引先ID</p>\n</li>\n<li>\n<p>expires_on : 有効期限日</p>\n</li>\n<li>\n<p>delivery_deadline : 納品期限日</p>\n</li>\n<li>\n<p>delivery_location : 納品場所</p>\n</li>\n<li>\n<p>quotation_template_id : 見積書テンプレートID</p>\n</li>\n<li>\n<p>quotation_subject : 見積書件名</p>\n</li>\n<li>\n<p>quotation_note : 見積書の備考欄に記載する内容</p>\n</li>\n<li>\n<p>recipient_address : 宛先情報（指定した場合、既存の宛先情報は全て削除され、新しい宛先情報に置き換えられます）</p>\n</li>\n<li>\n<p>charge_employee_id : 社内担当者の従業員ID</p>\n</li>\n<li>\n<p>charge_member_id : 社内担当者のメンバーID</p>\n</li>\n<li>\n<p>reporting_section_id : 担当部門ID</p>\n</li>\n<li>\n<p>internal_memo : 社内メモ</p>\n</li>\n<li>\n<p>branch_no : 枝番</p>\n</li>\n<li>\n<p>lines : 明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<p>※recipient_addressを指定した場合、リクエストに含まれない項目はnullとして扱われます。</p>\n<h2 id="_3">注意点</h2>\n<h3>明細行の金額再計算について</h3>\n<p>見積を更新する際、登録後に下記の設定変更が行われていた場合は、明細行の金額が再計算されます。</p>\n<ul>\n<li><p>事業所(自社)の設定が変更された場合：freee会計の「設定」で変更可能な"消費税の経理処理"、"消費税の端数処理"の設定値</p></li>\n<li><p>取引先の設定が変更された場合：freeeの「取引先」で変更可能な"内税/外税"の設定値</p></li>\n</ul>\n<h3>見積書への反映について</h3>\n<p>発行済みの見積書がある場合、見積情報を更新しても見積書の内容には自動で反映されません。見積書の内容を更新するには、再発行が必要です。</p>',
      operationId: 'update_quotation',
      responses: {
        '200': QuotationUpdateResponseResponse,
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
          QuotationRequestBaseSchema,
          Type.Object(
            {
              branch_no: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description: '枝番',
                    examples: [1],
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
  .put(
    '/quotations/:id/quotation_status',
    describeRoute({
      tags: ['quotations'],
      summary: '見積ステータス変更',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDの見積のステータスを変更します。\n見積のステータス（未受注/失注）を更新できます。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>quotation_status : 見積ステータス (未受注: unanswered, 失注: order_lost)</p>\n</li>\n</ul>\n<p>※ステータス変更は取り消されていない見積に対してのみ可能です。</p>\n<p>※受注済（order_received）への変更は本APIでは行えません。受注登録APIで対象の見積を指定して受注登録することで、見積ステータスが自動的に受注済へ更新されます。</p>',
      operationId: 'update_quotation_status',
      responses: {
        '200': {
          description: '見積ステータス変更のレスポンス',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuotationMinimalResponseSchema)),
            },
          },
        },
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
    validator('json', toStandardSchemaV1(QuotationStatusChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotations/:id/cancellation',
    describeRoute({
      tags: ['quotations'],
      summary: '見積取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの見積を取り消します。\n</p>',
      operationId: 'cancel_quotation',
      responses: {
        '200': QuotationCancellationResponseResponse,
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
