import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const EmployeeSchema = Type.Object(
  {
    id: Type.Integer({ maximum: 9223372036854776000, description: '従業員ID', examples: [101] }),
    display_name: Type.String({ description: '従業員名', examples: ['田中太郎'] }),
  },
  { ref: 'Employee', additionalProperties: false, description: '社内担当者' },
)

export type Employee = Static<typeof EmployeeSchema>

export const MemberSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: 'メンバーID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    display_name: Type.String({ description: 'メンバー名', examples: ['山田花子'] }),
  },
  { ref: 'Member', additionalProperties: false, description: '社内担当者' },
)

export type Member = Static<typeof MemberSchema>

export const PartnerSchema = Type.Object(
  {
    id: Type.Integer({ maximum: 9223372036854776000, description: '取引先ID', examples: [1001] }),
    name: Type.String({ description: '取引先名', examples: ['株式会社サンプル'] }),
    code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード', examples: ['P-001'] }), Type.Null()]),
    ),
  },
  { ref: 'Partner', additionalProperties: false },
)

export type Partner = Static<typeof PartnerSchema>

export const SalesProgressionSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: '受注確度ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      name: Type.String({ description: '受注確度名称', examples: ['B'] }),
    },
    { ref: 'SalesProgression', additionalProperties: false, description: '受注確度' },
  ),
  Type.Null(),
])

export type SalesProgression = Static<typeof SalesProgressionSchema>

export const BusinessPhaseSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: 'フェーズID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      name: Type.String({ description: 'フェーズ名称', examples: ['引き合い'] }),
    },
    { ref: 'BusinessPhase', additionalProperties: false, description: '案件フェーズ' },
  ),
  Type.Null(),
])

export type BusinessPhase = Static<typeof BusinessPhaseSchema>

export const ReportingSectionSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer({ maximum: 9223372036854776000, description: '部門ID', examples: [67890] }),
      name: Type.String({ description: '部門名', examples: ['開発部'] }),
    },
    { ref: 'ReportingSection', additionalProperties: false, description: '担当部門' },
  ),
  Type.Null(),
])

export type ReportingSection = Static<typeof ReportingSectionSchema>

export const BusinessDigestSchema = Type.Object(
  {
    id: Type.String({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: '案件名称', examples: ['サンプル案件'] }),
    business_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '案件登録日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    code: Type.String({ description: '案件コード', examples: ['B-0000000003'] }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    closed: Type.Boolean({ description: 'ロック状態', examples: [false] }),
    customer: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    sales_progression: Type.Optional(SalesProgressionSchema),
    scheduled_completion_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '完了予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    completion_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '完了日', examples: ['2025-06-15'] }),
        Type.Null(),
      ]),
    ),
    business_phase: Type.Optional(BusinessPhaseSchema),
    reporting_section: Type.Optional(ReportingSectionSchema),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
  },
  { ref: 'BusinessDigest', additionalProperties: false },
)

export type BusinessDigest = Static<typeof BusinessDigestSchema>

export const PaginationMetaSchema = Type.Object(
  {
    limit_value: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '現在の1ページあたりの件数',
      examples: [50],
    }),
    current_offset: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '現在のオフセット件数',
      examples: [0],
    }),
    next_offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '次のオフセット（存在しない場合はnull）',
          examples: [50],
        }),
        Type.Null(),
      ]),
    ),
    prev_offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '前のオフセット（存在しない場合はnull）',
          examples: [0],
        }),
        Type.Null(),
      ]),
    ),
    total_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '現在のフィルタ条件での総件数',
      examples: [200],
    }),
  },
  { ref: 'PaginationMeta', additionalProperties: false },
)

export type PaginationMeta = Static<typeof PaginationMetaSchema>

export const ProductErrorSchema = Type.Object(
  {
    status_code: Type.Integer({
      minimum: 400,
      maximum: 599,
      description: 'HTTPステータスコード',
      examples: [404],
    }),
    errors: Type.Array(
      Type.Object(
        {
          codes: Type.Array(Type.String({ examples: ['company_not_found'] }), {
            maxItems: 1,
            description: 'エラーコード',
          }),
          messages: Type.Array(Type.String({ examples: ['事業所が見つかりませんでした。'] }), {
            description: 'エラーメッセージ',
          }),
        },
        { additionalProperties: false },
      ),
      { maxItems: 1, description: 'エラーの詳細' },
    ),
  },
  { ref: 'ProductError', description: 'エラー' },
)

export type ProductError = Static<typeof ProductErrorSchema>

export const AuthErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'エラーメッセージ', examples: ['ログインをして下さい'] }),
    ),
    code: Type.Optional(
      Type.String({ description: 'エラーコード', examples: ['invalid_access_token'] }),
    ),
  },
  { ref: 'AuthError', additionalProperties: false, description: '認証エラー' },
)

export type AuthError = Static<typeof AuthErrorSchema>

export const WithCompanyIdSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 9223372036854776000,
      description: '事業所ID',
      examples: [1],
    }),
  },
  { ref: 'WithCompanyId', additionalProperties: false },
)

export type WithCompanyId = Static<typeof WithCompanyIdSchema>

export const ChargeEmployeeIdSchema = Type.Union([
  Type.Integer({
    ref: 'ChargeEmployeeId',
    minimum: 0,
    maximum: 9223372036854776000,
    description:
      '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
    examples: [101],
  }),
  Type.Null(),
])

export type ChargeEmployeeId = Static<typeof ChargeEmployeeIdSchema>

export const ChargeMemberIdSchema = Type.Union([
  Type.String({
    ref: 'ChargeMemberId',
    minLength: 26,
    maxLength: 26,
    description:
      '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
  }),
  Type.Null(),
])

export type ChargeMemberId = Static<typeof ChargeMemberIdSchema>

export const CustomerIdSchema = Type.Union([
  Type.Integer({
    ref: 'CustomerId',
    minimum: 1,
    maximum: 9223372036854776000,
    description: '顧客の取引先ID',
    examples: [1001],
  }),
  Type.Null(),
])

export type CustomerId = Static<typeof CustomerIdSchema>

export const ReportingSectionIdSchema = Type.Union([
  Type.Integer({
    ref: 'ReportingSectionId',
    minimum: 1,
    maximum: 9223372036854776000,
    description: '担当部門ID<br>\n※ 親部門のIDは指定できません',
    examples: [67890],
  }),
  Type.Null(),
])

export type ReportingSectionId = Static<typeof ReportingSectionIdSchema>

export const InternalMemoSchema = Type.Union([
  Type.String({
    ref: 'InternalMemo',
    maxLength: 2000,
    description: '社内メモ',
    examples: ['重要案件のため優先対応'],
  }),
  Type.Null(),
])

export type InternalMemo = Static<typeof InternalMemoSchema>

export const BusinessRequestBaseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 100, description: '案件名称', examples: ['サンプル案件'] }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
        examples: ['B-0000000001'],
      }),
    ),
    business_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '案件登録日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    customer_id: Type.Optional(CustomerIdSchema),
    prospect_sales_order: Type.Optional(
      Type.Integer({
        maximum: 9223372036854776000,
        description: '受注見込',
        examples: [6000000],
        default: 0,
      }),
    ),
    sales_progression_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '受注確度ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    scheduled_completion_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '完了予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    completion_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '完了日', examples: ['2025-06-15'] }),
        Type.Null(),
      ]),
    ),
    business_phase_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '案件フェーズID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    common_business_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description:
            '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    custom_fields: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            definition_id: Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'カスタム項目ID',
              examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            value: Type.Union([
              Type.Union([Type.String(), Type.Number()], {
                description: 'カスタム項目の値',
                examples: ['サンプル値'],
              }),
              Type.Null(),
            ]),
          }),
          {
            description: 'カスタム項目',
            examples: [
              [
                { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM', value: 'PJ-123456' },
                { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN', value: 234 },
              ],
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BusinessRequestBase', additionalProperties: false },
)

export type BusinessRequestBase = Static<typeof BusinessRequestBaseSchema>

export const BusinessMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'BusinessMinimalResponse', additionalProperties: false },
)

export type BusinessMinimalResponse = Static<typeof BusinessMinimalResponseSchema>

export const CustomFieldPartnerValueSchema = Type.Object(
  {
    type: Type.Literal('partner', { description: 'マスタ型の種別', examples: ['partner'] }),
    id: Type.Integer({ description: '取引先ID', examples: [1001] }),
    name: Type.String({ description: '取引先名', examples: ['サンプル取引先'] }),
    code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード', examples: ['P-001'] }), Type.Null()]),
    ),
  },
  {
    ref: 'CustomFieldPartnerValue',
    additionalProperties: false,
    description: '取引先型カスタム項目の値',
  },
)

export type CustomFieldPartnerValue = Static<typeof CustomFieldPartnerValueSchema>

export const CustomFieldSectionValueSchema = Type.Object(
  {
    type: Type.Literal('section', { description: 'マスタ型の種別', examples: ['section'] }),
    id: Type.Integer({ description: '部門ID', examples: [67890] }),
    name: Type.String({ description: '部門名', examples: ['サンプル部門'] }),
  },
  {
    ref: 'CustomFieldSectionValue',
    additionalProperties: false,
    description: '部門型カスタム項目の値',
  },
)

export type CustomFieldSectionValue = Static<typeof CustomFieldSectionValueSchema>

export const CustomFieldMasterItemValueSchema = Type.Object(
  {
    type: Type.Literal('master_item', { description: 'マスタ型の種別', examples: ['master_item'] }),
    id: Type.String({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: '商品名', examples: ['サンプル商品'] }),
    code: Type.Optional(
      Type.Union([Type.String({ description: '商品コード', examples: ['I-001'] }), Type.Null()]),
    ),
  },
  {
    ref: 'CustomFieldMasterItemValue',
    additionalProperties: false,
    description: '商品型カスタム項目の値',
  },
)

export type CustomFieldMasterItemValue = Static<typeof CustomFieldMasterItemValueSchema>

export const CustomFieldMemberValueSchema = Type.Object(
  {
    type: Type.Literal('member', { description: 'マスタ型の種別', examples: ['member'] }),
    id: Type.String({ description: 'メンバーID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: 'メンバー名', examples: ['サンプルメンバー'] }),
  },
  {
    ref: 'CustomFieldMemberValue',
    additionalProperties: false,
    description: 'メンバー型カスタム項目の値',
  },
)

export type CustomFieldMemberValue = Static<typeof CustomFieldMemberValueSchema>

export const CustomFieldMasterValueSchema = Type.Union(
  [
    Type.Intersect([CustomFieldPartnerValueSchema, Type.Object({ type: Type.Literal('partner') })]),
    Type.Intersect([CustomFieldSectionValueSchema, Type.Object({ type: Type.Literal('section') })]),
    Type.Intersect([
      CustomFieldMasterItemValueSchema,
      Type.Object({ type: Type.Literal('master_item') }),
    ]),
    Type.Intersect([CustomFieldMemberValueSchema, Type.Object({ type: Type.Literal('member') })]),
  ],
  { ref: 'CustomFieldMasterValue', description: 'マスタ型カスタム項目の値' },
)

export type CustomFieldMasterValue = Static<typeof CustomFieldMasterValueSchema>

export const CustomFieldSchema = Type.Object(
  {
    value: Type.Union([
      Type.Union([Type.String(), Type.Number(), CustomFieldMasterValueSchema], {
        description:
          'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
        examples: ['サンプル値'],
      }),
      Type.Null(),
    ]),
    definition_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: 'カスタム項目定義ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    definition_name: Type.String({
      description: 'カスタム項目定義名',
      examples: ['カスタム項目1'],
    }),
  },
  { ref: 'CustomField', additionalProperties: false, description: 'カスタム項目' },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const BusinessDetailSchema = Type.Intersect(
  [
    BusinessDigestSchema,
    Type.Object(
      {
        common_business_id: Type.Optional(
          Type.Union([
            Type.String({
              description: '案件マスタID（ULID形式）',
              examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            Type.Null(),
          ]),
        ),
        actual_profit: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '粗利(実績)',
              examples: [1000000],
            }),
            Type.Null(),
          ]),
        ),
        sales_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '売上合計金額(税抜)',
              examples: [5000000],
            }),
            Type.Null(),
          ]),
        ),
        procurement_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '仕入合計金額(税抜)',
              examples: [3000000],
            }),
            Type.Null(),
          ]),
        ),
        other_cost_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: 'その他原価実績',
              examples: [1000000],
            }),
            Type.Null(),
          ]),
        ),
        prospect_sales_order: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '受注見込',
              examples: [6000000],
            }),
            Type.Null(),
          ]),
        ),
        prospect_purchase_order: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '発注見込',
              examples: [3500000],
            }),
            Type.Null(),
          ]),
        ),
        prospect_other_cost: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: 'その他費用見込',
              examples: [1200000],
            }),
            Type.Null(),
          ]),
        ),
        quotation_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '見積合計金額(税抜)',
              examples: [5500000],
            }),
            Type.Null(),
          ]),
        ),
        sales_order_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '受注合計金額(税抜)',
              examples: [5200000],
            }),
            Type.Null(),
          ]),
        ),
        delivered_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '納品確定金額(税抜)',
              examples: [4800000],
            }),
            Type.Null(),
          ]),
        ),
        bill_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '請求合計金額(税抜)',
              examples: [4800000],
            }),
            Type.Null(),
          ]),
        ),
        purchase_order_totals_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '発注合計金額(税抜)',
              examples: [3200000],
            }),
            Type.Null(),
          ]),
        ),
        actual_other_cost: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: 'その他費用実績',
              examples: [900000],
            }),
            Type.Null(),
          ]),
        ),
        prospect_profit: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '粗利(見込)',
              examples: [1300000],
            }),
            Type.Null(),
          ]),
        ),
        budget_profit: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '受発注差額(税抜)',
              examples: [1500000],
            }),
            Type.Null(),
          ]),
        ),
        margin_actual_rate_percent: Type.Optional(
          Type.Union([
            Type.Number({
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
              description: '粗利率実績',
              examples: [20.5],
            }),
            Type.Null(),
          ]),
        ),
        budget_total_labor_cost: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
              examples: [2000000],
            }),
            Type.Null(),
          ]),
        ),
        actual_total_labor_cost: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
              examples: [1800000],
            }),
            Type.Null(),
          ]),
        ),
        internal_memo: Type.Optional(InternalMemoSchema),
        custom_fields: Type.Array(CustomFieldSchema, {
          description: 'カスタム項目一覧',
          examples: [
            [
              {
                value: 'サンプルテキスト',
                definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM',
                definition_name: 'カスタム項目1',
              },
              {
                value: 12345,
                definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN',
                definition_name: 'カスタム項目2',
              },
              {
                value: { type: 'partner', id: 1001, name: 'サンプル取引先', code: 'P-001' },
                definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTO',
                definition_name: '担当取引先',
              },
            ],
          ],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'BusinessDetail' },
)

export type BusinessDetail = Static<typeof BusinessDetailSchema>

export const ReportingSectionIdsSchema = Type.Array(
  Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [67890] }),
  { ref: 'ReportingSectionIds' },
)

export type ReportingSectionIds = Static<typeof ReportingSectionIdsSchema>

export const DatePeriodSchema = Type.Object(
  {
    from: Type.String({ format: 'date', description: '開始日', examples: ['2025-04-01'] }),
    to: Type.String({ format: 'date', description: '終了日', examples: ['2025-06-30'] }),
  },
  { ref: 'DatePeriod', additionalProperties: false, description: '発生予定期間' },
)

export type DatePeriod = Static<typeof DatePeriodSchema>

export const BusinessSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      code: Type.String({ description: '案件コード', examples: ['B-001'] }),
      name: Type.String({ description: '案件名', examples: ['サンプル案件'] }),
      closed: Type.Boolean({ description: 'ロック状態', examples: [false] }),
    },
    { ref: 'Business', additionalProperties: false, description: '案件' },
  ),
  Type.Null(),
])

export type Business = Static<typeof BusinessSchema>

export const CostBudgetBaseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '原価予算ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    cost_budget_no: Type.String({ description: '原価予算No.', examples: ['CB-0001'] }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    type: Type.Union(
      [
        Type.Literal('procurement'),
        Type.Literal('external_procurement'),
        Type.Literal('other_cost'),
      ],
      {
        description:
          '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
        examples: ['procurement'],
      },
    ),
    amount_excluding_tax: Type.Integer({
      minimum: -999999999999,
      maximum: 999999999999,
      description: '税抜金額',
      examples: [100000],
    }),
    date_period: DatePeriodSchema,
    business: Type.Optional(BusinessSchema),
    memo: Type.Optional(
      Type.Union([Type.String({ description: '備考', examples: ['備考テキスト'] }), Type.Null()]),
    ),
    reporting_section: Type.Optional(ReportingSectionSchema),
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'CostBudgetBase', additionalProperties: false },
)

export type CostBudgetBase = Static<typeof CostBudgetBaseSchema>

export const MasterItemDetailSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      code: Type.Optional(
        Type.Union([Type.String({ description: '商品コード', examples: ['P-001'] }), Type.Null()]),
      ),
      name: Type.String({ description: '商品名', examples: ['パンフレットA4'] }),
    },
    { ref: 'MasterItemDetail', additionalProperties: false, description: '商品情報' },
  ),
  Type.Null(),
])

export type MasterItemDetail = Static<typeof MasterItemDetailSchema>

export const DealLineTypeDetailSchema = Type.Object(
  {
    id: Type.String({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: '明細取引タイプ名', examples: ['課税売上10%'] }),
  },
  { ref: 'DealLineTypeDetail', additionalProperties: false, description: '明細取引タイプ' },
)

export type DealLineTypeDetail = Static<typeof DealLineTypeDetailSchema>

export const TaxTypeDetailSchema = Type.Union([
  Type.Object(
    {
      code: Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '税区分コード<br>※freee会計 APIで参照可能な税区分のコードです',
        examples: [10],
      }),
      name: Type.String({ description: '税区分名', examples: ['課税売上10%'] }),
    },
    { ref: 'TaxTypeDetail', additionalProperties: false, description: '税区分' },
  ),
  Type.Null(),
])

export type TaxTypeDetail = Static<typeof TaxTypeDetailSchema>

export const AccountItemSchema = Type.Object(
  {
    id: Type.Integer({
      maximum: 9223372036854776000,
      description: '勘定科目ID',
      examples: [12345],
    }),
    name: Type.String({ description: '勘定科目名', examples: ['仕入高'] }),
  },
  { ref: 'AccountItem', additionalProperties: false, description: '勘定科目' },
)

export type AccountItem = Static<typeof AccountItemSchema>

export const MemoTagDetailSchema = Type.Object(
  {
    id: Type.Integer({ maximum: 9223372036854776000, description: 'メモタグID', examples: [3001] }),
    name: Type.String({ description: 'メモタグ名', examples: ['重要案件'] }),
  },
  { ref: 'MemoTagDetail', additionalProperties: false, description: 'メモタグ' },
)

export type MemoTagDetail = Static<typeof MemoTagDetailSchema>

export const ItemTagDetailSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer({
        maximum: 9223372036854776000,
        description: '会計品目タグID',
        examples: [2001],
      }),
      name: Type.String({ description: '会計品目タグ名', examples: ['印刷物'] }),
    },
    { ref: 'ItemTagDetail', additionalProperties: false, description: '会計品目タグ' },
  ),
  Type.Null(),
])

export type ItemTagDetail = Static<typeof ItemTagDetailSchema>

export const SegmentTagSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer({
        maximum: 9223372036854776000,
        description: 'セグメントタグID',
        examples: [12345],
      }),
      name: Type.String({ description: 'セグメントタグ名', examples: ['プロジェクトA'] }),
    },
    { ref: 'SegmentTag', additionalProperties: false, description: 'セグメントタグ' },
  ),
  Type.Null(),
])

export type SegmentTag = Static<typeof SegmentTagSchema>

export const AccountingReportingSectionDetailSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer({ maximum: 9223372036854776000, description: '部門ID', examples: [1001] }),
      name: Type.String({ description: '部門名', examples: ['営業部'] }),
    },
    {
      ref: 'AccountingReportingSectionDetail',
      additionalProperties: false,
      description: '会計計上部門',
    },
  ),
  Type.Null(),
])

export type AccountingReportingSectionDetail = Static<typeof AccountingReportingSectionDetailSchema>

export const ProcurementCostBudgetSchema = Type.Intersect(
  [
    CostBudgetBaseSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('procurement')),
        supplier: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        payment_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        master_item: Type.Optional(MasterItemDetailSchema),
        deal_line_type: DealLineTypeDetailSchema,
        quantity: Type.Number({ description: '数量', examples: [10] }),
        uom_name: Type.Optional(
          Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
        ),
        unit_price: Type.Number({
          minimum: -999999999999,
          maximum: 999999999999,
          description: '単価',
          examples: [1000],
        }),
        tax_division: TaxTypeDetailSchema,
        account_item: AccountItemSchema,
        memo_tags: Type.Optional(
          Type.Union([Type.Array(MemoTagDetailSchema, { description: 'メモタグ' }), Type.Null()]),
        ),
        item_tag: Type.Optional(Type.Union([ItemTagDetailSchema, Type.Null()])),
        segment_tag_1: Type.Optional(SegmentTagSchema),
        segment_tag_2: Type.Optional(SegmentTagSchema),
        segment_tag_3: Type.Optional(SegmentTagSchema),
        accounting_reporting_section: Type.Optional(AccountingReportingSectionDetailSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ProcurementCostBudget', description: '原価予算 (仕入)' },
)

export type ProcurementCostBudget = Static<typeof ProcurementCostBudgetSchema>

export const BasicCostBudgetSchema = Type.Intersect(
  [
    CostBudgetBaseSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([Type.Literal('external_procurement'), Type.Literal('other_cost')]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'BasicCostBudget', description: '原価予算 (外部仕入・その他原価)' },
)

export type BasicCostBudget = Static<typeof BasicCostBudgetSchema>

export const CostBudgetDetailSchema = Type.Union(
  [
    Type.Intersect([
      BasicCostBudgetSchema,
      Type.Object({
        type: Type.Union([Type.Literal('external_procurement'), Type.Literal('other_cost')]),
      }),
    ]),
    Type.Intersect([
      ProcurementCostBudgetSchema,
      Type.Object({ type: Type.Literal('procurement') }),
    ]),
  ],
  { ref: 'CostBudgetDetail', description: '原価予算詳細' },
)

export type CostBudgetDetail = Static<typeof CostBudgetDetailSchema>

export const CostBudgetRequestBaseSchema = Type.Object(
  {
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
    period_from_date: Type.Optional(
      Type.String({ format: 'date', description: '期間開始日', examples: ['2025-04-01'] }),
    ),
    period_to_date: Type.Optional(
      Type.String({ format: 'date', description: '期間終了日', examples: ['2025-06-30'] }),
    ),
    memo: Type.Optional(
      Type.Union([Type.String({ description: '備考', examples: ['備考テキスト'] }), Type.Null()]),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '担当部門ID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CostBudgetRequestBase',
    additionalProperties: false,
    description: '原価予算リクエスト共通',
  },
)

export type CostBudgetRequestBase = Static<typeof CostBudgetRequestBaseSchema>

export const ProcurementCostBudgetRequestPropertiesSchema = Type.Object(
  {
    supplier_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '仕入先の取引先ID',
          examples: [1001],
        }),
        Type.Null(),
      ]),
    ),
    payment_partner_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '支払先の取引先ID',
          examples: [1002],
        }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(
      Type.Number({ minimum: -99999999, maximum: 99999999, description: '数量', examples: [10] }),
    ),
    unit_price: Type.Optional(
      Type.Number({
        minimum: -999999999999,
        maximum: 999999999999,
        description: '単価',
        examples: [10],
      }),
    ),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '単位', examples: ['個'] }),
        Type.Null(),
      ]),
    ),
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    deal_line_type_id: Type.Optional(
      Type.String({
        minLength: 26,
        maxLength: 26,
        description: '明細取引タイプID',
        examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    accounting_reporting_section_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '会計計上部門ID',
          examples: [1],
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
    memo_tag_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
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
  {
    ref: 'ProcurementCostBudgetRequestProperties',
    description: '原価予算リクエスト 仕入固有プロパティ',
  },
)

export type ProcurementCostBudgetRequestProperties = Static<
  typeof ProcurementCostBudgetRequestPropertiesSchema
>

export const ProcurementCostBudgetCreateRequestSchema = Type.Intersect(
  [
    CostBudgetRequestBaseSchema,
    ProcurementCostBudgetRequestPropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('procurement'),
        period_from_date: Type.Unknown(),
        period_to_date: Type.Unknown(),
        quantity: Type.Unknown(),
        unit_price: Type.Unknown(),
        deal_line_type_id: Type.Unknown(),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ProcurementCostBudgetCreateRequest', description: '原価予算登録リクエスト (仕入)' },
)

export type ProcurementCostBudgetCreateRequest = Static<
  typeof ProcurementCostBudgetCreateRequestSchema
>

export const BasicCostBudgetRequestPropertiesSchema = Type.Object(
  {
    amount_excluding_tax: Type.Optional(
      Type.Integer({
        minimum: -999999999999,
        maximum: 999999999999,
        description: '税抜金額',
        examples: [10000],
      }),
    ),
  },
  {
    ref: 'BasicCostBudgetRequestProperties',
    additionalProperties: false,
    description: '原価予算リクエスト 外部仕入・その他原価固有プロパティ',
  },
)

export type BasicCostBudgetRequestProperties = Static<typeof BasicCostBudgetRequestPropertiesSchema>

export const BasicCostBudgetCreateRequestSchema = Type.Intersect(
  [
    CostBudgetRequestBaseSchema,
    BasicCostBudgetRequestPropertiesSchema,
    Type.Object({
      type: Type.Union([Type.Literal('external_procurement'), Type.Literal('other_cost')]),
      period_from_date: Type.Unknown(),
      period_to_date: Type.Unknown(),
      amount_excluding_tax: Type.Unknown(),
    }),
  ],
  {
    ref: 'BasicCostBudgetCreateRequest',
    description: '原価予算登録リクエスト (外部仕入・その他原価)',
  },
)

export type BasicCostBudgetCreateRequest = Static<typeof BasicCostBudgetCreateRequestSchema>

export const CostBudgetCreateRequestDetailSchema = Type.Union(
  [
    Type.Intersect([
      BasicCostBudgetCreateRequestSchema,
      Type.Object({
        type: Type.Union([Type.Literal('external_procurement'), Type.Literal('other_cost')]),
      }),
    ]),
    Type.Intersect([
      ProcurementCostBudgetCreateRequestSchema,
      Type.Object({ type: Type.Literal('procurement') }),
    ]),
  ],
  { ref: 'CostBudgetCreateRequestDetail', description: '原価予算登録リクエスト' },
)

export type CostBudgetCreateRequestDetail = Static<typeof CostBudgetCreateRequestDetailSchema>

export const CostBudgetMinimalResponseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '原価予算ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  {
    ref: 'CostBudgetMinimalResponse',
    additionalProperties: false,
    description: '原価予算登録・更新・取消のレスポンス',
  },
)

export type CostBudgetMinimalResponse = Static<typeof CostBudgetMinimalResponseSchema>

export const BusinessPhase2Schema = Type.Object(
  {
    id: Type.String({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: '名称', examples: ['引き合い'] }),
  },
  { ref: 'BusinessPhase-2', additionalProperties: false },
)

export type BusinessPhase2 = Static<typeof BusinessPhase2Schema>

export const SalesProgression2Schema = Type.Object(
  {
    id: Type.String({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: Type.String({ description: '名称', examples: ['A'] }),
  },
  { ref: 'SalesProgression-2', additionalProperties: false },
)

export type SalesProgression2 = Static<typeof SalesProgression2Schema>

export const MasterItemSchema = Type.Object(
  {
    id: Type.String({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    code: Type.String({ description: '商品コード', examples: ['ITEM-001'] }),
    name: Type.String({ description: '商品名', examples: ['サンプル商品'] }),
    display_name: Type.String({ description: '表示名', examples: ['サンプル商品（表示用）'] }),
    uom_name: Type.Optional(
      Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
          description: '単価',
          examples: [1000],
        }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '税区分',
          examples: [128],
        }),
        Type.Null(),
      ]),
    ),
    item_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          maximum: 9223372036854776000,
          description: '会計品目タグID',
          examples: [2001],
        }),
        Type.Null(),
      ]),
    ),
    memo_tag_ids: Type.Array(Type.Integer({ maximum: 9223372036854776000, examples: [3001] }), {
      description: 'メモタグID',
    }),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
          description: '標準数量',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    account_item_id: Type.Optional(
      Type.Union([
        Type.Integer({
          maximum: 9223372036854776000,
          description: '勘定科目ID',
          examples: [12345],
        }),
        Type.Null(),
      ]),
    ),
    reduced: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '軽減税率対象フラグ', examples: [false] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MasterItem', additionalProperties: false },
)

export type MasterItem = Static<typeof MasterItemSchema>

export const DealLineTypeSchema = Type.Object(
  {
    id: Type.String({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'コード', examples: ['LT-0000000001'] }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: '名称', examples: ['課税売上'] }),
    type: Type.Union([Type.Literal('sales'), Type.Literal('procurement')], {
      description: '利用区分',
      examples: ['sales'],
    }),
    account_item_id: Type.Integer({
      maximum: 9223372036854776000,
      description: '勘定科目ID',
      examples: [12345],
    }),
    tax_code: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '税区分',
      examples: [128],
    }),
    reduced: Type.Boolean({ description: '軽減税率対象フラグ', examples: [false] }),
    is_default: Type.Boolean({ description: '既定フラグ', examples: [false] }),
  },
  { ref: 'DealLineType', additionalProperties: false },
)

export type DealLineType = Static<typeof DealLineTypeSchema>

export const Employee2Schema = Type.Object(
  {
    id: Type.Integer({ description: 'ID', examples: [101] }),
    num: Type.Optional(
      Type.Union([Type.String({ description: '従業員番号', examples: ['A001'] }), Type.Null()]),
    ),
    display_name: Type.String({ description: '表示名', examples: ['山田太郎'] }),
  },
  { ref: 'Employee-2', additionalProperties: false },
)

export type Employee2 = Static<typeof Employee2Schema>

export const MasterMemberSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: 'メンバーID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    num: Type.String({ description: '従業員番号。未設定の場合は空文字。', examples: ['A001'] }),
    display_name: Type.String({
      description:
        '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
      examples: ['山田太郎'],
    }),
  },
  { ref: 'MasterMember', additionalProperties: false },
)

export type MasterMember = Static<typeof MasterMemberSchema>

export const CustomFieldDefinitionBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'カスタム項目定義のID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    key: Type.String({ description: 'カスタム項目定義のキー', examples: ['custom_field_001'] }),
    display_name: Type.String({ description: '表示名', examples: ['プロジェクトコード'] }),
    type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('textarea'),
        Type.Literal('amount'),
        Type.Literal('quantity'),
        Type.Literal('number'),
        Type.Literal('date'),
        Type.Literal('enum'),
        Type.Literal('partner'),
        Type.Literal('section'),
        Type.Literal('master_item'),
        Type.Literal('member'),
      ],
      {
        description:
          'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
        examples: ['text'],
      },
    ),
    required: Type.Boolean({ description: '必須項目かどうか', examples: [false] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: '項目の説明',
          examples: ['プロジェクトを識別するためのコード'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CustomFieldDefinitionBase', additionalProperties: false },
)

export type CustomFieldDefinitionBase = Static<typeof CustomFieldDefinitionBaseSchema>

export const TextCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('text', { examples: ['text'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'TextCustomFieldDefinition' },
)

export type TextCustomFieldDefinition = Static<typeof TextCustomFieldDefinitionSchema>

export const TextareaCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('textarea', { examples: ['textarea'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'TextareaCustomFieldDefinition' },
)

export type TextareaCustomFieldDefinition = Static<typeof TextareaCustomFieldDefinitionSchema>

export const AmountCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('amount', { examples: ['amount'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'AmountCustomFieldDefinition' },
)

export type AmountCustomFieldDefinition = Static<typeof AmountCustomFieldDefinitionSchema>

export const QuantityCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('quantity', { examples: ['quantity'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuantityCustomFieldDefinition' },
)

export type QuantityCustomFieldDefinition = Static<typeof QuantityCustomFieldDefinitionSchema>

export const NumberCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      {
        type: Type.Literal('number', { examples: ['number'] }),
        unit: Type.Optional(
          Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'NumberCustomFieldDefinition' },
)

export type NumberCustomFieldDefinition = Static<typeof NumberCustomFieldDefinitionSchema>

export const DateCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('date', { examples: ['date'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'DateCustomFieldDefinition' },
)

export type DateCustomFieldDefinition = Static<typeof DateCustomFieldDefinitionSchema>

export const EnumCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      {
        type: Type.Literal('enum', { examples: ['enum'] }),
        enumerations: Type.Array(
          Type.Object(
            {
              id: Type.String({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              name: Type.String({ description: '表示名', examples: ['オプション1'] }),
              usable: Type.Boolean({
                description:
                  '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
                examples: [true],
              }),
            },
            { additionalProperties: false },
          ),
          { description: '選択肢' },
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'EnumCustomFieldDefinition' },
)

export type EnumCustomFieldDefinition = Static<typeof EnumCustomFieldDefinitionSchema>

export const PartnerCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('partner', { examples: ['partner'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'PartnerCustomFieldDefinition' },
)

export type PartnerCustomFieldDefinition = Static<typeof PartnerCustomFieldDefinitionSchema>

export const SectionCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('section', { examples: ['section'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SectionCustomFieldDefinition' },
)

export type SectionCustomFieldDefinition = Static<typeof SectionCustomFieldDefinitionSchema>

export const MasterItemCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('master_item', { examples: ['master_item'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'MasterItemCustomFieldDefinition' },
)

export type MasterItemCustomFieldDefinition = Static<typeof MasterItemCustomFieldDefinitionSchema>

export const MemberCustomFieldDefinitionSchema = Type.Intersect(
  [
    CustomFieldDefinitionBaseSchema,
    Type.Object(
      { type: Type.Literal('member', { examples: ['member'] }) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'MemberCustomFieldDefinition' },
)

export type MemberCustomFieldDefinition = Static<typeof MemberCustomFieldDefinitionSchema>

export const CustomFieldDefinitionSchema = Type.Union(
  [
    Type.Intersect([TextCustomFieldDefinitionSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([
      TextareaCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('textarea') }),
    ]),
    Type.Intersect([
      AmountCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('amount') }),
    ]),
    Type.Intersect([
      QuantityCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('quantity') }),
    ]),
    Type.Intersect([
      NumberCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('number') }),
    ]),
    Type.Intersect([DateCustomFieldDefinitionSchema, Type.Object({ type: Type.Literal('date') })]),
    Type.Intersect([EnumCustomFieldDefinitionSchema, Type.Object({ type: Type.Literal('enum') })]),
    Type.Intersect([
      PartnerCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('partner') }),
    ]),
    Type.Intersect([
      SectionCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('section') }),
    ]),
    Type.Intersect([
      MasterItemCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('master_item') }),
    ]),
    Type.Intersect([
      MemberCustomFieldDefinitionSchema,
      Type.Object({ type: Type.Literal('member') }),
    ]),
  ],
  { ref: 'CustomFieldDefinition' },
)

export type CustomFieldDefinition = Static<typeof CustomFieldDefinitionSchema>

export const ProcurementStatusSchema = Type.Union(
  [Type.Literal('not_sold'), Type.Literal('partially_sold'), Type.Literal('sold')],
  {
    ref: 'ProcurementStatus',
    description: '仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
    examples: ['not_sold'],
  },
)

export type ProcurementStatus = Static<typeof ProcurementStatusSchema>

export const PaymentStatusSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('not_settled'),
    Type.Literal('partially_settled'),
    Type.Literal('settled'),
  ],
  {
    ref: 'PaymentStatus',
    description:
      '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
    examples: ['not_settled'],
  },
)

export type PaymentStatus = Static<typeof PaymentStatusSchema>

export const PaymentMethodTypeSchema = Type.Union(
  [Type.Literal('transfer'), Type.Literal('cash'), Type.Literal('bill_payable')],
  {
    ref: 'PaymentMethodType',
    description: '支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)',
    examples: ['transfer'],
  },
)

export type PaymentMethodType = Static<typeof PaymentMethodTypeSchema>

export const AmountSetSchema = Type.Object(
  {
    excluding_tax: Type.Integer({
      minimum: -999999999999,
      maximum: 999999999999,
      description: '税抜金額',
      examples: [100000],
    }),
    tax: Type.Integer({
      minimum: -999999999999,
      maximum: 999999999999,
      description: '税額',
      examples: [10000],
    }),
    including_tax: Type.Integer({
      minimum: -999999999999,
      maximum: 999999999999,
      description: '税込金額',
      examples: [110000],
    }),
  },
  { ref: 'AmountSet', additionalProperties: false, description: '金額セット' },
)

export type AmountSet = Static<typeof AmountSetSchema>

export const PurchaseOrderDigestSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '発注ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    business: Type.Optional(BusinessSchema),
    purchase_order_no: Type.String({ description: '発注No.', examples: ['PO211212-00001'] }),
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
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '発注タイトル',
          examples: ['サンプル案件発注の件'],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_date: Type.String({
      format: 'date',
      description: '発注日',
      examples: ['2025-04-01'],
    }),
    procurements_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '仕入予定日', examples: ['2025-05-01'] }),
        Type.Null(),
      ]),
    ),
    supplier: PartnerSchema,
    is_qualified_invoice_issuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '納品期限日', examples: ['2025-06-01'] }),
        Type.Null(),
      ]),
    ),
    delivery_location: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '納品場所', examples: ['東京都渋谷区'] }),
        Type.Null(),
      ]),
    ),
    purchase_order_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '発注書の備考欄に掲載する内容',
          examples: ['発注書備考'],
        }),
        Type.Null(),
      ]),
    ),
    issued: Type.Boolean({ description: '送付ステータス', examples: [false] }),
    issued_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '送付日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    purchase_order_template: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Integer({
              maximum: 9223372036854776000,
              description: '発注書テンプレートID',
              examples: [10001],
            }),
            name: Type.String({
              description: '発注書テンプレート名称',
              examples: ['デフォルトテンプレート'],
            }),
          },
          { additionalProperties: false, description: '発注書テンプレート' },
        ),
        Type.Null(),
      ]),
    ),
    purchase_order_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '発注書件名',
          examples: ['サンプル案件発注の件'],
        }),
        Type.Null(),
      ]),
    ),
    procurement_status: ProcurementStatusSchema,
    recorded_procurement_amount_excluding_tax: Type.Integer({
      description: '仕入計上済金額(税抜)',
      examples: [50000],
    }),
    remaining_procurement_amount_excluding_tax: Type.Integer({
      description: '仕入残金額(税抜)',
      examples: [50000],
    }),
    payment_status: PaymentStatusSchema,
    payments_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '支払予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner: PartnerSchema,
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
  },
  { ref: 'PurchaseOrderDigest', additionalProperties: false },
)

export type PurchaseOrderDigest = Static<typeof PurchaseOrderDigestSchema>

export const DefaultTitleSchema = Type.Union([
  Type.Union([Type.Literal('none'), Type.Literal('to_person'), Type.Literal('to_organization')], {
    ref: 'DefaultTitle',
    description: '敬称区分 (なし: none, 様: to_person, 御中: to_organization)',
  }),
  Type.Null(),
])

export type DefaultTitle = Static<typeof DefaultTitleSchema>

export const RecipientAddressSchema = Type.Object(
  {
    official_name: Type.Optional(
      Type.Union([
        Type.String({ description: '正式名称', examples: ['株式会社サンプル'] }),
        Type.Null(),
      ]),
    ),
    default_title: Type.Optional(Type.Union([DefaultTitleSchema, Type.Null()])),
    zipcode: Type.Optional(
      Type.Union([Type.String({ description: '郵便番号', examples: ['150-0001'] }), Type.Null()]),
    ),
    prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
          examples: [12],
        }),
        Type.Null(),
      ]),
    ),
    street_name1: Type.Optional(
      Type.Union([
        Type.String({ description: '住所1', examples: ['渋谷区神宮前1-1-1'] }),
        Type.Null(),
      ]),
    ),
    street_name2: Type.Optional(
      Type.Union([
        Type.String({ description: '住所2', examples: ['サンプルビル3F'] }),
        Type.Null(),
      ]),
    ),
    contact_department: Type.Optional(
      Type.Union([Type.String({ description: '連絡先部署', examples: ['営業部'] }), Type.Null()]),
    ),
    contact_name: Type.Optional(
      Type.Union([Type.String({ description: '連絡先名', examples: ['山田太郎'] }), Type.Null()]),
    ),
  },
  { ref: 'RecipientAddress', additionalProperties: false, description: '宛先' },
)

export type RecipientAddress = Static<typeof RecipientAddressSchema>

export const LineTypeSchema = Type.Union([Type.Literal('basic'), Type.Literal('text')], {
  ref: 'LineType',
  description: '明細種別',
})

export type LineType = Static<typeof LineTypeSchema>

export const BasicLineParamsSchema = Type.Object(
  {
    line_type: LineTypeSchema,
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    deal_line_type_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '明細取引タイプID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: '摘要', examples: ['パンフレットデザイン料'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '単位', examples: ['個'] }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Number({
      minimum: -999999999999,
      maximum: 999999999999,
      description: '単価',
      examples: [1000],
    }),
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
    memo_tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
    withholding_enabled: Type.Boolean({
      description: '源泉徴収税対象明細かどうか',
      examples: [false],
    }),
    is_manual_tax_entry: Type.Boolean({
      description: '税の手動入力を行うかどうか',
      examples: [false],
    }),
    tax: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BasicLineParams', additionalProperties: false, description: '通常明細パラメータ' },
)

export type BasicLineParams = Static<typeof BasicLineParamsSchema>

export const TextLineParamsSchema = Type.Object(
  {
    line_type: LineTypeSchema,
    text: Type.String({
      maxLength: 200,
      description: 'テキスト行',
      examples: ['備考：特急料金が含まれます'],
    }),
  },
  { ref: 'TextLineParams', additionalProperties: false, description: 'テキスト明細パラメータ' },
)

export type TextLineParams = Static<typeof TextLineParamsSchema>

export const PurchaseOrderLineParamsSchema = Type.Union(
  [
    Type.Intersect([BasicLineParamsSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'PurchaseOrderLineParams', description: '明細パラメータ' },
)

export type PurchaseOrderLineParams = Static<typeof PurchaseOrderLineParamsSchema>

export const PurchaseOrderRequestBaseSchema = Type.Object(
  {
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
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '発注タイトル',
          examples: ['サンプル案件発注の件'],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_date: Type.Optional(
      Type.String({ format: 'date', description: '発注日', examples: ['2025-04-01'] }),
    ),
    procurements_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '仕入予定日', examples: ['2025-05-01'] }),
        Type.Null(),
      ]),
    ),
    supplier_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '仕入先の取引先ID',
        examples: [1001],
      }),
    ),
    is_qualified_invoice_issuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '納品期限日', examples: ['2025-05-15'] }),
        Type.Null(),
      ]),
    ),
    delivery_location: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '納品場所', examples: ['東京都渋谷区'] }),
        Type.Null(),
      ]),
    ),
    purchase_order_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '発注書の備考欄に記載する内容',
          examples: ['納期厳守でお願いします'],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '発注書テンプレートID',
          examples: [10001],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '発注書件名',
          examples: ['サンプル案件発注の件'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_address: Type.Optional(RecipientAddressSchema),
    payments_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '支払予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    payment_method_type: Type.Optional(PaymentMethodTypeSchema),
    payment_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '支払先の取引先ID',
        examples: [1002],
      }),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(
      Type.Array(PurchaseOrderLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description: '明細リスト',
      }),
    ),
  },
  { ref: 'PurchaseOrderRequestBase', additionalProperties: false },
)

export type PurchaseOrderRequestBase = Static<typeof PurchaseOrderRequestBaseSchema>

export const PurchaseOrderMinimalResponseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '発注ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'PurchaseOrderMinimalResponse', additionalProperties: false },
)

export type PurchaseOrderMinimalResponse = Static<typeof PurchaseOrderMinimalResponseSchema>

export const AmountSetRateSchema = Type.Object(
  {
    rate: Type.Integer({ maximum: 9223372036854776000, description: '税率', examples: [10] }),
    reduced: Type.Boolean({ description: '軽減税率フラグ', examples: [false] }),
    amount_set: AmountSetSchema,
    amount_of_deductible_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '控除可能税額', examples: [5000] }), Type.Null()]),
    ),
  },
  { ref: 'AmountSetRate', additionalProperties: false, description: '税率を含む金額セット' },
)

export type AmountSetRate = Static<typeof AmountSetRateSchema>

export const BasicLineDetailSchema = Type.Object(
  {
    line_no: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '明細行番号',
      examples: [1],
    }),
    line_type: LineTypeSchema,
    master_item: Type.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({ description: '摘要', examples: ['パンフレットデザイン料'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
    ),
    unit_price: Type.Number({ description: '単価', examples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: Type.Optional(TaxTypeDetailSchema),
    accounting_reporting_section: Type.Optional(AccountingReportingSectionDetailSchema),
    item_tag: Type.Optional(ItemTagDetailSchema),
    memo_tags: Type.Optional(
      Type.Union([Type.Array(MemoTagDetailSchema, { description: 'メモタグ' }), Type.Null()]),
    ),
    withholding_enabled: Type.Boolean({
      description: '源泉徴収税対象明細かどうか',
      examples: [false],
    }),
  },
  { ref: 'BasicLineDetail', additionalProperties: false, description: '通常明細詳細' },
)

export type BasicLineDetail = Static<typeof BasicLineDetailSchema>

export const TextLineDetailSchema = Type.Object(
  {
    line_no: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '明細行番号',
      examples: [1],
    }),
    line_type: LineTypeSchema,
    text: Type.String({ description: 'テキスト行', examples: ['備考：特急料金が含まれます'] }),
  },
  { ref: 'TextLineDetail', additionalProperties: false, description: 'テキスト明細詳細' },
)

export type TextLineDetail = Static<typeof TextLineDetailSchema>

export const PurchaseOrderLineDetailSchema = Type.Union(
  [
    Type.Intersect([BasicLineDetailSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'PurchaseOrderLineDetail', description: '明細詳細' },
)

export type PurchaseOrderLineDetail = Static<typeof PurchaseOrderLineDetailSchema>

export const PurchaseOrderDetailSchema = Type.Intersect(
  [
    PurchaseOrderDigestSchema,
    Type.Object(
      {
        amount_set_rates: Type.Array(AmountSetRateSchema),
        recipient_address: RecipientAddressSchema,
        lines: Type.Array(PurchaseOrderLineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'PurchaseOrderDetail', description: '発注詳細' },
)

export type PurchaseOrderDetail = Static<typeof PurchaseOrderDetailSchema>

export const QuotationStatusSchema = Type.Union(
  [Type.Literal('unanswered'), Type.Literal('order_received'), Type.Literal('order_lost')],
  {
    ref: 'QuotationStatus',
    description: '見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)',
    examples: ['unanswered'],
  },
)

export type QuotationStatus = Static<typeof QuotationStatusSchema>

export const DeliveryProgressSchema = Type.Union(
  [Type.Literal('not_delivered'), Type.Literal('partially_delivered'), Type.Literal('delivered')],
  {
    ref: 'DeliveryProgress',
    description:
      '納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)',
    examples: ['not_delivered'],
  },
)

export type DeliveryProgress = Static<typeof DeliveryProgressSchema>

export const DeliveryIssueProgressSchema = Type.Union(
  [Type.Literal('not_issued'), Type.Literal('partially_issued'), Type.Literal('issued')],
  {
    ref: 'DeliveryIssueProgress',
    description:
      '納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)',
    examples: ['not_issued'],
  },
)

export type DeliveryIssueProgress = Static<typeof DeliveryIssueProgressSchema>

export const SalesStatusSchema = Type.Union(
  [Type.Literal('not_sold'), Type.Literal('partially_sold'), Type.Literal('sold')],
  {
    ref: 'SalesStatus',
    description: '売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
    examples: ['not_sold'],
  },
)

export type SalesStatus = Static<typeof SalesStatusSchema>

export const BillingStatusSchema = Type.Union(
  [
    Type.Literal('not_billed'),
    Type.Literal('partially_billed'),
    Type.Literal('billed'),
    Type.Literal('none'),
  ],
  {
    ref: 'BillingStatus',
    description:
      '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
    examples: ['not_billed'],
  },
)

export type BillingStatus = Static<typeof BillingStatusSchema>

export const QuotationDigestSchema = Type.Object(
  {
    id: Type.String({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    quotation_no: Type.String({ description: '見積No.', examples: ['Q211212-00001'] }),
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
    quotation_date: Type.String({
      format: 'date',
      description: '見積日',
      examples: ['2025-04-01'],
    }),
    quotation_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '見積書件名',
          examples: ['サンプル案件見積の件'],
        }),
        Type.Null(),
      ]),
    ),
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '見積タイトル',
          examples: ['サンプル案件見積の件'],
        }),
        Type.Null(),
      ]),
    ),
    expires_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '有効期限日', examples: ['2025-05-01'] }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '納品期限日', examples: ['2025-06-01'] }),
        Type.Null(),
      ]),
    ),
    delivery_location: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '納品場所', examples: ['東京都渋谷区'] }),
        Type.Null(),
      ]),
    ),
    issued: Type.Boolean({ description: '送付ステータス', examples: [false] }),
    issued_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '送付日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    total_amount: Type.Integer({
      maximum: 9223372036854776000,
      description: '源泉徴収税額を除いた合計金額',
      examples: [10000],
    }),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    quotation_status: QuotationStatusSchema,
    delivery_progress: DeliveryProgressSchema,
    delivery_issue_progress: DeliveryIssueProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    customer: PartnerSchema,
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
    business: Type.Optional(BusinessSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    quotation_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '見積書の備考欄に記載する内容',
          examples: ['見積書備考'],
        }),
        Type.Null(),
      ]),
    ),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
  },
  { ref: 'QuotationDigest', additionalProperties: false },
)

export type QuotationDigest = Static<typeof QuotationDigestSchema>

export const QuotationListItemSchema = Type.Intersect(
  [
    QuotationDigestSchema,
    Type.Object(
      {
        gross_profit_amount_excluding_tax: Type.Optional(
          Type.Union([
            Type.Number({
              minimum: -999999999999,
              maximum: 999999999999,
              description:
                '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
              examples: [30000],
            }),
            Type.Null(),
          ]),
        ),
        gross_profit_rate: Type.Optional(
          Type.Union([
            Type.Number({
              minimum: -99999.999,
              maximum: 99999.999,
              description:
                '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
              examples: [30],
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuotationListItem', description: '見積一覧の要素' },
)

export type QuotationListItem = Static<typeof QuotationListItemSchema>

export const QuotationGrossProfitParamsSchema = Type.Union([
  Type.Object(
    {
      cost: Type.Number({
        minimum: 0,
        maximum: 999999999999,
        description: '原価(単価)',
        examples: [700],
      }),
      memo: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: '社内メモ',
            examples: ['仕入先A社の見積による'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'QuotationGrossProfitParams',
      additionalProperties: false,
      description:
        '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
    },
  ),
  Type.Null(),
])

export type QuotationGrossProfitParams = Static<typeof QuotationGrossProfitParamsSchema>

export const QuotationBasicLineParamsSchema = Type.Intersect(
  [
    BasicLineParamsSchema,
    Type.Object(
      { gross_profit: Type.Optional(QuotationGrossProfitParamsSchema) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuotationBasicLineParams', description: '見積通常明細パラメータ' },
)

export type QuotationBasicLineParams = Static<typeof QuotationBasicLineParamsSchema>

export const QuotationLineParamsSchema = Type.Union(
  [
    Type.Intersect([
      QuotationBasicLineParamsSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'QuotationLineParams', description: '明細パラメータ' },
)

export type QuotationLineParams = Static<typeof QuotationLineParamsSchema>

export const QuotationRequestBaseSchema = Type.Object(
  {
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
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '見積タイトル',
          examples: ['サンプル案件見積の件'],
        }),
        Type.Null(),
      ]),
    ),
    quotation_date: Type.Optional(
      Type.String({ format: 'date', description: '見積日', examples: ['2025-04-01'] }),
    ),
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
    ),
    expires_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '有効期限日', examples: ['2025-04-30'] }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '納品期限日', examples: ['2025-05-15'] }),
        Type.Null(),
      ]),
    ),
    delivery_location: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '納品場所', examples: ['東京都渋谷区'] }),
        Type.Null(),
      ]),
    ),
    quotation_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '見積書テンプレートID',
          examples: [10001],
        }),
        Type.Null(),
      ]),
    ),
    quotation_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '見積書件名',
          examples: ['サンプル案件見積の件'],
        }),
        Type.Null(),
      ]),
    ),
    quotation_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '見積書の備考欄に記載する内容',
          examples: ['有効期限内にご回答ください'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_address: Type.Optional(RecipientAddressSchema),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(Type.Array(QuotationLineParamsSchema, { description: '明細リスト' })),
  },
  { ref: 'QuotationRequestBase', additionalProperties: false },
)

export type QuotationRequestBase = Static<typeof QuotationRequestBaseSchema>

export const QuotationMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'QuotationMinimalResponse', additionalProperties: false },
)

export type QuotationMinimalResponse = Static<typeof QuotationMinimalResponseSchema>

export const QuotationGrossProfitDetailSchema = Type.Union([
  Type.Object(
    {
      cost: Type.Optional(
        Type.Union([Type.Number({ description: '原価(単価)', examples: [700] }), Type.Null()]),
      ),
      sales_price: Type.Number({ description: '売価(単価)', examples: [1000] }),
      memo: Type.Optional(
        Type.Union([
          Type.String({ description: '社内メモ', examples: ['仕入先A社の見積による'] }),
          Type.Null(),
        ]),
      ),
      profit_amount: Type.Number({ description: '粗利額(単価。売価 − 原価)', examples: [300] }),
      total_cost: Type.Optional(
        Type.Union([
          Type.Number({
            description: '原価計(原価 × 数量)。原価未入力の場合は null',
            examples: [70000],
          }),
          Type.Null(),
        ]),
      ),
      total_price: Type.Number({ description: '売価計(売価 × 数量)', examples: [100000] }),
      total_gross_profit: Type.Number({
        description: '粗利額計(売価計 − 原価計)',
        examples: [30000],
      }),
      cost_rate: Type.Optional(
        Type.Union([
          Type.Number({
            description: '原価率(%)。売価計・原価計のいずれかが0以下の場合は null',
            examples: [70],
          }),
          Type.Null(),
        ]),
      ),
      profit_rate: Type.Optional(
        Type.Union([
          Type.Number({
            description: '粗利率(%)。売価計・原価計のいずれかが0以下の場合は null',
            examples: [30],
          }),
          Type.Null(),
        ]),
      ),
      markup_rate: Type.Optional(
        Type.Union([
          Type.Number({
            description: '上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null',
            examples: [42.86],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'QuotationGrossProfitDetail',
      additionalProperties: false,
      description: '明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります',
    },
  ),
  Type.Null(),
])

export type QuotationGrossProfitDetail = Static<typeof QuotationGrossProfitDetailSchema>

export const QuotationBasicLineDetailSchema = Type.Intersect(
  [
    BasicLineDetailSchema,
    Type.Object(
      { gross_profit: Type.Optional(QuotationGrossProfitDetailSchema) },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuotationBasicLineDetail', description: '見積通常明細詳細' },
)

export type QuotationBasicLineDetail = Static<typeof QuotationBasicLineDetailSchema>

export const QuotationLineDetailSchema = Type.Union(
  [
    Type.Intersect([
      QuotationBasicLineDetailSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'QuotationLineDetail', description: '明細詳細' },
)

export type QuotationLineDetail = Static<typeof QuotationLineDetailSchema>

export const QuotationGrossProfitSummarySchema = Type.Union([
  Type.Object(
    {
      gross_profit_amount_excluding_tax: Type.Number({
        description: '粗利額計(税抜)',
        examples: [30000],
      }),
      gross_profit_rate: Type.Optional(
        Type.Union([
          Type.Number({
            description: '粗利率(%)。原価計・売価計のいずれかが0以下の場合は null',
            examples: [30],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'QuotationGrossProfitSummary',
      additionalProperties: false,
      description: '見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null',
    },
  ),
  Type.Null(),
])

export type QuotationGrossProfitSummary = Static<typeof QuotationGrossProfitSummarySchema>

export const QuotationDetailSchema = Type.Intersect(
  [
    QuotationDigestSchema,
    Type.Object(
      {
        amount_set_rates: Type.Array(AmountSetRateSchema),
        quotation_template_name: Type.String({
          description: '見積書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        recipient_address: RecipientAddressSchema,
        lines: Type.Array(QuotationLineDetailSchema, { description: '明細リスト' }),
        gross_profit_summary: Type.Optional(QuotationGrossProfitSummarySchema),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuotationDetail' },
)

export type QuotationDetail = Static<typeof QuotationDetailSchema>

export const QuotationStatusForUpdateSchema = Type.Union(
  [Type.Literal('unanswered'), Type.Literal('order_lost')],
  {
    ref: 'QuotationStatusForUpdate',
    description: '更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)',
    examples: ['unanswered'],
  },
)

export type QuotationStatusForUpdate = Static<typeof QuotationStatusForUpdateSchema>

export const QuotationStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object(
      { quotation_status: QuotationStatusForUpdateSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'QuotationStatusChangeRequest', description: '見積ステータス変更リクエスト' },
)

export type QuotationStatusChangeRequest = Static<typeof QuotationStatusChangeRequestSchema>

export const CollectionStatusSchema = Type.Union(
  [
    Type.Literal('not_settled'),
    Type.Literal('partially_settled'),
    Type.Literal('settled'),
    Type.Literal('invalidated'),
    Type.Literal('none'),
  ],
  {
    ref: 'CollectionStatus',
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
    examples: ['not_settled'],
  },
)

export type CollectionStatus = Static<typeof CollectionStatusSchema>

export const SalesOrderDigestSchema = Type.Object(
  {
    id: Type.String({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    sales_order_no: Type.String({ description: '受注No.', examples: ['S211212-00001'] }),
    sales_order_subject: Type.Optional(
      Type.Union([
        Type.String({ description: '受注タイトル', examples: ['サンプル案件受注の件'] }),
        Type.Null(),
      ]),
    ),
    sales_order_date: Type.String({
      format: 'date',
      description: '受注日',
      examples: ['2025-04-01'],
    }),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ description: '顧客注文No.', examples: ['C-PO-20250401-001'] }),
        Type.Null(),
      ]),
    ),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    customer: PartnerSchema,
    sales_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '売上予定日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    delivery_progress: DeliveryProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
    business: Type.Optional(BusinessSchema),
    quotation_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '見積ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Integer({
      maximum: 9223372036854776000,
      description: '源泉徴収税額を除いた合計金額',
      examples: [10000],
    }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
  },
  { ref: 'SalesOrderDigest', additionalProperties: false },
)

export type SalesOrderDigest = Static<typeof SalesOrderDigestSchema>

export const BillingCreatingMethodTypeSchema = Type.Union(
  [Type.Literal('automatically'), Type.Literal('manually')],
  {
    ref: 'BillingCreatingMethodType',
    description: '請求作成方法区分 (自動作成: automatically, 手動作成: manually)',
    examples: ['automatically'],
  },
)

export type BillingCreatingMethodType = Static<typeof BillingCreatingMethodTypeSchema>

export const CollectionMethodTypeSchema = Type.Union(
  [
    Type.Literal('transfer'),
    Type.Literal('cash'),
    Type.Literal('bill_payable'),
    Type.Literal('direct_debit'),
  ],
  {
    ref: 'CollectionMethodType',
    description: '入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)',
    examples: ['transfer'],
  },
)

export type CollectionMethodType = Static<typeof CollectionMethodTypeSchema>

export const LineParamsSchema = Type.Union(
  [
    Type.Intersect([BasicLineParamsSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'LineParams', description: '明細パラメータ' },
)

export type LineParams = Static<typeof LineParamsSchema>

export const SalesOrderRequestBaseSchema = Type.Object(
  {
    sales_order_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '受注タイトル',
          examples: ['サンプル案件パンフレット作成'],
        }),
        Type.Null(),
      ]),
    ),
    sales_order_date: Type.Optional(
      Type.String({ format: 'date', description: '受注日', examples: ['2021-12-12'] }),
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
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
    ),
    sales_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '売上予定日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    deliveries_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '納品予定日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    accepts_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '検収予定日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    delivery_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '納品書テンプレートID',
          examples: [10001],
        }),
        Type.Null(),
      ]),
    ),
    delivery_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '納品書件名',
          examples: ['サンプル案件パンフレット作成'],
        }),
        Type.Null(),
      ]),
    ),
    delivery_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '納品書の備考欄に掲載する内容',
          examples: ['納品時の注意事項'],
        }),
        Type.Null(),
      ]),
    ),
    billing_creating_method_type: Type.Optional(BillingCreatingMethodTypeSchema),
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
        }),
        Type.Null(),
      ]),
    ),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル案件パンフレット作成'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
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
    quotation_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '見積ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    lines: Type.Optional(Type.Array(LineParamsSchema, { description: '明細リスト' })),
  },
  { ref: 'SalesOrderRequestBase', additionalProperties: false },
)

export type SalesOrderRequestBase = Static<typeof SalesOrderRequestBaseSchema>

export const SalesOrderMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'SalesOrderMinimalResponse', additionalProperties: false },
)

export type SalesOrderMinimalResponse = Static<typeof SalesOrderMinimalResponseSchema>

export const LineDetailSchema = Type.Union(
  [
    Type.Intersect([BasicLineDetailSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'LineDetail', description: '明細詳細' },
)

export type LineDetail = Static<typeof LineDetailSchema>

export const SalesOrderDetailSchema = Type.Intersect(
  [
    SalesOrderDigestSchema,
    Type.Object(
      {
        amount_set_rates: Type.Array(AmountSetRateSchema),
        deliveries_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '納品予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        accepts_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '検収予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        delivery_template_name: Type.String({
          description: '納品書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        delivery_subject: Type.Optional(
          Type.Union([
            Type.String({ description: '納品書件名', examples: ['サンプル案件受注の件'] }),
            Type.Null(),
          ]),
        ),
        delivery_note: Type.Optional(
          Type.Union([
            Type.String({
              description: '納品書の備考欄に掲載する内容',
              examples: ['納品時の注意事項'],
            }),
            Type.Null(),
          ]),
        ),
        delivered_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '納品済金額(税抜)',
              examples: [5200000],
            }),
            Type.Null(),
          ]),
        ),
        remaining_delivered_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '納品残金額(税抜)',
              examples: [5200000],
            }),
            Type.Null(),
          ]),
        ),
        sales_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '売上金額(税抜)',
              examples: [5200000],
            }),
            Type.Null(),
          ]),
        ),
        remaining_sales_order_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({
              maximum: 9223372036854776000,
              description: '受注残金額(税抜)',
              examples: [5200000],
            }),
            Type.Null(),
          ]),
        ),
        billing_creating_method_type: BillingCreatingMethodTypeSchema,
        bills_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '請求予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        billing_partner: PartnerSchema,
        invoice_template_name: Type.String({
          description: '請求書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        invoice_subject: Type.Optional(
          Type.Union([
            Type.String({ description: '請求書件名', examples: ['サンプル案件受注の件'] }),
            Type.Null(),
          ]),
        ),
        invoice_note: Type.Optional(
          Type.Union([
            Type.String({
              description: '請求書の備考欄に掲載する内容',
              examples: ['お振込期限は月末までとなります'],
            }),
            Type.Null(),
          ]),
        ),
        collects_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '入金予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        collecting_partner: PartnerSchema,
        collection_method_type: CollectionMethodTypeSchema,
        charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
        charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
        reporting_section: Type.Optional(ReportingSectionSchema),
        internal_memo: Type.Optional(InternalMemoSchema),
        lines: Type.Array(LineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SalesOrderDetail' },
)

export type SalesOrderDetail = Static<typeof SalesOrderDetailSchema>

export const DeliveryStatusSchema = Type.Union(
  [Type.Literal('not_delivered'), Type.Literal('delivered')],
  {
    ref: 'DeliveryStatus',
    description: '納品ステータス (未納品: not_delivered, 納品済: delivered)',
    examples: ['not_delivered'],
  },
)

export type DeliveryStatus = Static<typeof DeliveryStatusSchema>

export const AcceptanceStatusSchema = Type.Union(
  [Type.Literal('not_accepted'), Type.Literal('accepted')],
  {
    ref: 'AcceptanceStatus',
    description: '検収ステータス (未検収: not_accepted, 検収済: accepted)',
    examples: ['not_accepted'],
  },
)

export type AcceptanceStatus = Static<typeof AcceptanceStatusSchema>

export const DeliveryDigestSchema = Type.Object(
  {
    id: Type.String({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    sales_order_id: Type.Optional(
      Type.Union([
        Type.String({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        Type.Null(),
      ]),
    ),
    delivery_status: DeliveryStatusSchema,
    acceptance_status: AcceptanceStatusSchema,
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    total_amount: Type.Integer({
      maximum: 9223372036854776000,
      description: '源泉徴収税額を除いた合計金額',
      examples: [10000],
    }),
    business: Type.Optional(BusinessSchema),
    delivery_no: Type.String({ description: '納品No.', examples: ['D211212-00001'] }),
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
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({ description: '納品タイトル', examples: ['サンプル案件納品の件'] }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ description: '顧客注文No.', examples: ['C-PO-20250401-001'] }),
        Type.Null(),
      ]),
    ),
    delivery_date: Type.String({ format: 'date', description: '納品日', examples: ['2025-04-01'] }),
    acceptance_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '検収日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    customer: PartnerSchema,
    issued: Type.Boolean({ description: '送付ステータス', examples: [false] }),
    issued_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '送付日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: '納品書件名', examples: ['サンプル案件納品の件'] }),
        Type.Null(),
      ]),
    ),
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
  },
  { ref: 'DeliveryDigest', additionalProperties: false },
)

export type DeliveryDigest = Static<typeof DeliveryDigestSchema>

export const DeliveryLineParamsSchema = Type.Union(
  [
    Type.Intersect([BasicLineParamsSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'DeliveryLineParams', description: '明細パラメータ' },
)

export type DeliveryLineParams = Static<typeof DeliveryLineParamsSchema>

export const DeliveryRequestBaseSchema = Type.Object(
  {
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
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '納品タイトル',
          examples: ['サンプル案件納品の件'],
        }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '顧客注文No.',
          examples: ['C-PO-20250401-001'],
        }),
        Type.Null(),
      ]),
    ),
    delivery_date: Type.Optional(
      Type.String({ format: 'date', description: '納品日', examples: ['2025-04-01'] }),
    ),
    acceptance_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '検収日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
    ),
    delivery_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '納品書の備考欄に記載する内容',
          examples: ['納品時の注意事項'],
        }),
        Type.Null(),
      ]),
    ),
    delivery_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '納品書テンプレートID',
          examples: [10001],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '納品書件名',
          examples: ['サンプル案件納品の件'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_address: Type.Optional(RecipientAddressSchema),
    billing_creating_method_type: Type.Optional(BillingCreatingMethodTypeSchema),
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
        }),
        Type.Null(),
      ]),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル案件納品の件'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2025-04-01'] }),
        Type.Null(),
      ]),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(Type.Array(DeliveryLineParamsSchema, { description: '明細リスト' })),
  },
  { ref: 'DeliveryRequestBase', additionalProperties: false },
)

export type DeliveryRequestBase = Static<typeof DeliveryRequestBaseSchema>

export const DeliveryMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'DeliveryMinimalResponse', additionalProperties: false },
)

export type DeliveryMinimalResponse = Static<typeof DeliveryMinimalResponseSchema>

export const DeliveryDetailSchema = Type.Intersect(
  [
    DeliveryDigestSchema,
    Type.Object(
      {
        amount_set_rates: Type.Array(AmountSetRateSchema),
        delivery_note: Type.Optional(
          Type.Union([
            Type.String({
              description: '納品書の備考欄に記載する内容',
              examples: ['納品時の注意事項'],
            }),
            Type.Null(),
          ]),
        ),
        delivery_template_name: Type.String({
          description: '納品書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        recipient_address: RecipientAddressSchema,
        recorded_sales_amount_excluding_tax: Type.Integer({
          description: '売上金額(税抜)',
          examples: [5200000],
        }),
        remaining_sales_amount_excluding_tax: Type.Integer({
          description: '売上残金額(税抜)',
          examples: [5200000],
        }),
        billing_creating_method_type: BillingCreatingMethodTypeSchema,
        bills_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '請求予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        invoice_template_name: Type.String({
          description: '請求書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        customer: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        invoice_subject: Type.Optional(
          Type.Union([
            Type.String({ description: '請求書件名', examples: ['サンプル案件納品の件'] }),
            Type.Null(),
          ]),
        ),
        invoice_note: Type.Optional(
          Type.Union([
            Type.String({
              description: '請求書の備考欄に掲載する内容',
              examples: ['お振込期限は月末までとなります'],
            }),
            Type.Null(),
          ]),
        ),
        collects_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '入金予定日', examples: ['2025-04-01'] }),
            Type.Null(),
          ]),
        ),
        collection_method_type: CollectionMethodTypeSchema,
        collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
        charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
        reporting_section: Type.Optional(ReportingSectionSchema),
        internal_memo: Type.Optional(InternalMemoSchema),
        lines: Type.Array(LineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'DeliveryDetail' },
)

export type DeliveryDetail = Static<typeof DeliveryDetailSchema>

export const DeliveryStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object({ delivery_status: DeliveryStatusSchema }, { additionalProperties: false }),
  ],
  { ref: 'DeliveryStatusChangeRequest', description: '納品ステータス変更リクエスト' },
)

export type DeliveryStatusChangeRequest = Static<typeof DeliveryStatusChangeRequestSchema>

export const AcceptanceStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object({ acceptance_status: AcceptanceStatusSchema }, { additionalProperties: false }),
  ],
  { ref: 'AcceptanceStatusChangeRequest', description: '検収ステータス変更リクエスト' },
)

export type AcceptanceStatusChangeRequest = Static<typeof AcceptanceStatusChangeRequestSchema>

export const BillingCreatingStatusSchema = Type.Union(
  [
    Type.Literal('not_created'),
    Type.Literal('created'),
    Type.Literal('canceled'),
    Type.Literal('aka_created'),
    Type.Literal('none'),
  ],
  {
    ref: 'BillingCreatingStatus',
    description:
      '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
    examples: ['not_created'],
  },
)

export type BillingCreatingStatus = Static<typeof BillingCreatingStatusSchema>

export const CollectionMethodTypeWithNoneSchema = Type.Union(
  [
    Type.Literal('transfer'),
    Type.Literal('cash'),
    Type.Literal('bill_payable'),
    Type.Literal('direct_debit'),
    Type.Literal('none'),
  ],
  {
    ref: 'CollectionMethodTypeWithNone',
    description:
      '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
    examples: ['none'],
  },
)

export type CollectionMethodTypeWithNone = Static<typeof CollectionMethodTypeWithNoneSchema>

export const SaleDigestSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    deal_id: Type.Optional(
      Type.Union([Type.Integer({ description: '会計の取引ID', examples: [12345] }), Type.Null()]),
    ),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2024-01-15T10:30:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2024-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    total_amount: Type.Integer({
      maximum: 9223372036854776000,
      description: '源泉徴収税額を除いた合計金額',
      examples: [10000],
    }),
    business: Type.Optional(BusinessSchema),
    sales_no: Type.String({ description: '売上No.', examples: ['S-2024-0001'] }),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: '売上タイトル', examples: ['Webシステム開発業務'] }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ description: '顧客注文No.', examples: ['PO-2024-001'] }),
        Type.Null(),
      ]),
    ),
    revenue_recognition_date: Type.String({
      format: 'date',
      description: '売上日',
      examples: ['2024-01-31'],
    }),
    customer: PartnerSchema,
    billing_creating_status: BillingCreatingStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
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
    advance_receipt_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '前受金ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    periodic_sales_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '定期売上ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求日', examples: ['2024-02-01'] }),
        Type.Null(),
      ]),
    ),
    invoice_template_name: Type.String({
      description: '請求書テンプレート名称',
      examples: ['デフォルトテンプレート'],
    }),
    billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({ description: '請求書件名', examples: ['Webシステム開発業務'] }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    billing_amount_excluding_tax: Type.Optional(
      Type.Union([
        Type.Integer({ description: '請求金額(税抜)', examples: [5200000] }),
        Type.Null(),
      ]),
    ),
    invoice_no: Type.Optional(
      Type.Union([
        Type.String({ description: '請求書番号', examples: ['INV-2024-0001'] }),
        Type.Null(),
      ]),
    ),
    bill_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '請求ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金期日', examples: ['2024-02-28'] }),
        Type.Null(),
      ]),
    ),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(Type.Union([ReportingSectionSchema, Type.Null()])),
    internal_memo: Type.Optional(
      Type.Union([
        Type.String({ description: '社内メモ', examples: ['重要顧客案件'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SaleDigest', additionalProperties: false },
)

export type SaleDigest = Static<typeof SaleDigestSchema>

export const SaleBasicLineParamsSchema = Type.Intersect(
  [
    BasicLineParamsSchema,
    Type.Object(
      {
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
  ],
  { ref: 'SaleBasicLineParams', description: '売上通常明細パラメータ' },
)

export type SaleBasicLineParams = Static<typeof SaleBasicLineParamsSchema>

export const LineParams2Schema = Type.Union(
  [
    Type.Intersect([SaleBasicLineParamsSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'LineParams-2', description: '明細パラメータ' },
)

export type LineParams2 = Static<typeof LineParams2Schema>

export const SaleRequestBaseSchema = Type.Object(
  {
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
          examples: ['サンプル案件売上の件'],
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
    revenue_recognition_date: Type.Optional(
      Type.String({ format: 'date', description: '売上日', examples: ['2021-12-12'] }),
    ),
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
    ),
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
        }),
        Type.Null(),
      ]),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル案件売上の件'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金期日', examples: ['2021-12-12'] }),
        Type.Null(),
      ]),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(Type.Array(LineParams2Schema, { description: '明細リスト' })),
  },
  { ref: 'SaleRequestBase', additionalProperties: false },
)

export type SaleRequestBase = Static<typeof SaleRequestBaseSchema>

export const SaleMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'SaleMinimalResponse', additionalProperties: false },
)

export type SaleMinimalResponse = Static<typeof SaleMinimalResponseSchema>

export const SaleBasicLineDetailSchema = Type.Intersect(
  [
    BasicLineDetailSchema,
    Type.Object(
      {
        is_manual_tax_entry: Type.Boolean({ description: '税の手動入力フラグ', examples: [false] }),
        account_item: AccountItemSchema,
        segment_tag_1: Type.Optional(SegmentTagSchema),
        segment_tag_2: Type.Optional(SegmentTagSchema),
        segment_tag_3: Type.Optional(SegmentTagSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SaleBasicLineDetail', description: '売上通常明細詳細' },
)

export type SaleBasicLineDetail = Static<typeof SaleBasicLineDetailSchema>

export const SaleLineDetailSchema = Type.Union(
  [
    Type.Intersect([SaleBasicLineDetailSchema, Type.Object({ line_type: Type.Literal('basic') })]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'SaleLineDetail', description: '売上明細詳細' },
)

export type SaleLineDetail = Static<typeof SaleLineDetailSchema>

export const SaleDetailSchema = Type.Intersect(
  [
    SaleDigestSchema,
    Type.Object(
      {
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
        advance_receipt_id: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: '前受金ID',
              examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            Type.Null(),
          ]),
        ),
        periodic_sales_id: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: '作成元の定期売上ID',
              examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            Type.Null(),
          ]),
        ),
        amount_set_rates: Type.Array(AmountSetRateSchema),
        bills_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '請求日', examples: ['2024-02-01'] }),
            Type.Null(),
          ]),
        ),
        invoice_template_name: Type.Optional(
          Type.String({
            description: '請求書テンプレート名称',
            examples: ['デフォルトテンプレート'],
          }),
        ),
        customer: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        invoice_subject: Type.Optional(
          Type.Union([
            Type.String({ description: '請求書件名', examples: ['Webシステム開発業務'] }),
            Type.Null(),
          ]),
        ),
        invoice_note: Type.Optional(
          Type.Union([
            Type.String({
              description: '請求書の備考欄に掲載する内容',
              examples: ['お振込期限は月末までとなります'],
            }),
            Type.Null(),
          ]),
        ),
        billing_amount_excluding_tax: Type.Optional(
          Type.Union([
            Type.Integer({ description: '請求金額(税抜)', examples: [5200000] }),
            Type.Null(),
          ]),
        ),
        invoice_no: Type.Optional(
          Type.Union([
            Type.String({ description: '請求書番号', examples: ['INV-2024-0001'] }),
            Type.Null(),
          ]),
        ),
        bill_id: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: '請求ID',
              examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            Type.Null(),
          ]),
        ),
        collects_on: Type.Optional(
          Type.Union([
            Type.String({ format: 'date', description: '入金期日', examples: ['2024-02-28'] }),
            Type.Null(),
          ]),
        ),
        collection_method_type: CollectionMethodTypeWithNoneSchema,
        collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
        charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
        charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
        reporting_section: Type.Optional(ReportingSectionSchema),
        internal_memo: Type.Optional(InternalMemoSchema),
        lines: Type.Array(SaleLineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SaleDetail' },
)

export type SaleDetail = Static<typeof SaleDetailSchema>

export const ManualSettlementStatusSchema = Type.Union(
  [
    Type.Literal('not_settled'),
    Type.Literal('partially_settled'),
    Type.Literal('settled'),
    Type.Literal('none'),
  ],
  {
    ref: 'ManualSettlementStatus',
    description:
      '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
    examples: ['settled'],
  },
)

export type ManualSettlementStatus = Static<typeof ManualSettlementStatusSchema>

export const SaleCollectionStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object(
      { collection_status: ManualSettlementStatusSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SaleCollectionStatusChangeRequest', description: '決済ステータス変更リクエスト' },
)

export type SaleCollectionStatusChangeRequest = Static<
  typeof SaleCollectionStatusChangeRequestSchema
>

export const PeriodicSaleDigestSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '定期売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    periodic_sales_no: Type.String({ description: '定期売上No.', examples: ['PS-2024-0001'] }),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: '定期売上タイトル', examples: ['Webサイト保守費'] }),
        Type.Null(),
      ]),
    ),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    total_schedule_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '売上予定の総回数',
          examples: [12],
        }),
        Type.Null(),
      ]),
    ),
    recorded_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '計上済み回数',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    advance_receipt_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2024-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2024-01-16T14:45:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    customer: PartnerSchema,
    business: Type.Optional(BusinessSchema),
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
    billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    internal_memo: Type.Optional(InternalMemoSchema),
  },
  { ref: 'PeriodicSaleDigest', additionalProperties: false },
)

export type PeriodicSaleDigest = Static<typeof PeriodicSaleDigestSchema>

export const PeriodicSaleBasicLineParamsSchema = Type.Intersect(
  [
    BasicLineParamsSchema,
    Type.Object(
      {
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
  ],
  { ref: 'PeriodicSaleBasicLineParams', description: '定期売上通常明細パラメータ' },
)

export type PeriodicSaleBasicLineParams = Static<typeof PeriodicSaleBasicLineParamsSchema>

export const PeriodicSaleLineParamsSchema = Type.Union(
  [
    Type.Intersect([
      PeriodicSaleBasicLineParamsSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'PeriodicSaleLineParams', description: '明細パラメータ' },
)

export type PeriodicSaleLineParams = Static<typeof PeriodicSaleLineParamsSchema>

export const PeriodicSaleRequestBaseSchema = Type.Object(
  {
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
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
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
    recurrence_rule: Type.Optional(
      Type.Object(
        {
          start_date: Type.String({
            format: 'date',
            description: '開始日',
            examples: ['2025-04-01'],
          }),
          end_date: Type.String({
            format: 'date',
            description: '終了日',
            examples: ['2026-03-31'],
          }),
          interval: Type.Union(
            [
              Type.Literal('1'),
              Type.Literal('2'),
              Type.Literal('3'),
              Type.Literal('6'),
              Type.Literal('12'),
              Type.Literal('even'),
              Type.Literal('odd'),
            ],
            {
              description:
                '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
              examples: ['1'],
            },
          ),
          day_of_month: Type.Integer({
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            examples: [32],
          }),
        },
        { additionalProperties: false, description: '繰り返しルール' },
      ),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
        }),
        Type.Null(),
      ]),
    ),
    bills_on_rule: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cutoff_day: Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              examples: [32],
            }),
            additional_months: Type.Integer({
              minimum: 0,
              maximum: 6,
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
              examples: [1],
            }),
            fixed_day: Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              examples: [32],
            }),
          },
          {
            additionalProperties: false,
            description:
              '請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
          },
        ),
        Type.Null(),
      ]),
    ),
    billing_creating_method_type: Type.Optional(BillingCreatingMethodTypeSchema),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル案件定期売上の件'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    collects_on_rule: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cutoff_day: Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              examples: [32],
            }),
            additional_months: Type.Integer({
              minimum: 0,
              maximum: 6,
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
              examples: [1],
            }),
            fixed_day: Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              examples: [32],
            }),
          },
          {
            additionalProperties: false,
            description:
              '入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
          },
        ),
        Type.Null(),
      ]),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(Type.Array(PeriodicSaleLineParamsSchema, { description: '明細リスト' })),
  },
  { ref: 'PeriodicSaleRequestBase', additionalProperties: false },
)

export type PeriodicSaleRequestBase = Static<typeof PeriodicSaleRequestBaseSchema>

export const PeriodicSaleMinimalResponseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '定期売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'PeriodicSaleMinimalResponse', additionalProperties: false },
)

export type PeriodicSaleMinimalResponse = Static<typeof PeriodicSaleMinimalResponseSchema>

export const ScheduledDateRuleDaySchema = Type.Integer({
  ref: 'ScheduledDateRuleDay',
  minimum: -2147483648,
  maximum: 2147483647,
  description:
    '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
  examples: [32],
})

export type ScheduledDateRuleDay = Static<typeof ScheduledDateRuleDaySchema>

export const RecurrenceRuleSchema = Type.Object(
  {
    start_date: Type.String({ format: 'date', description: '開始日', examples: ['2025-04-01'] }),
    end_date: Type.String({ format: 'date', description: '終了日', examples: ['2026-03-31'] }),
    interval: Type.Union(
      [
        Type.Literal('1'),
        Type.Literal('2'),
        Type.Literal('3'),
        Type.Literal('6'),
        Type.Literal('12'),
        Type.Literal('even'),
        Type.Literal('odd'),
      ],
      {
        description:
          '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
        examples: ['1'],
      },
    ),
    day_of_month: ScheduledDateRuleDaySchema,
  },
  { ref: 'RecurrenceRule', additionalProperties: false, description: '繰り返しルール' },
)

export type RecurrenceRule = Static<typeof RecurrenceRuleSchema>

export const PeriodicSaleBasicLineDetailSchema = Type.Intersect(
  [
    BasicLineDetailSchema,
    Type.Object(
      {
        is_manual_tax_entry: Type.Boolean({ description: '税の手動入力フラグ', examples: [false] }),
        segment_tag_1: SegmentTagSchema,
        segment_tag_2: SegmentTagSchema,
        segment_tag_3: SegmentTagSchema,
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'PeriodicSaleBasicLineDetail', description: '定期売上通常明細詳細' },
)

export type PeriodicSaleBasicLineDetail = Static<typeof PeriodicSaleBasicLineDetailSchema>

export const PeriodicSaleLineDetailSchema = Type.Union(
  [
    Type.Intersect([
      PeriodicSaleBasicLineDetailSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'PeriodicSaleLineDetail', description: '定期売上明細詳細' },
)

export type PeriodicSaleLineDetail = Static<typeof PeriodicSaleLineDetailSchema>

export const BillingCreatingMethodTypeWithNoneSchema = Type.Union(
  [Type.Literal('automatically'), Type.Literal('manually'), Type.Literal('none')],
  {
    ref: 'BillingCreatingMethodTypeWithNone',
    description:
      '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
    examples: ['none'],
  },
)

export type BillingCreatingMethodTypeWithNone = Static<
  typeof BillingCreatingMethodTypeWithNoneSchema
>

export const ScheduledDateRuleSchema = Type.Object(
  {
    cutoff_day: ScheduledDateRuleDaySchema,
    additional_months: Type.Integer({
      minimum: 0,
      maximum: 6,
      description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
      examples: [1],
    }),
    fixed_day: ScheduledDateRuleDaySchema,
  },
  { ref: 'ScheduledDateRule', additionalProperties: false, description: '予定日ルール' },
)

export type ScheduledDateRule = Static<typeof ScheduledDateRuleSchema>

export const SalesEntrySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('actual'), Type.Literal('scheduled')], {
      description: 'effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）',
      examples: ['scheduled'],
    }),
    sales_schedule_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    scheduled_date: Type.String({
      format: 'date',
      description: '売上予定日',
      examples: ['2024-01-31'],
    }),
    actual_sales_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '計上された売上ID（未計上時はnull）',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    actual_sales_revenue_recognition_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: '計上された売上の計上日（未計上時はnull）',
          examples: ['2024-01-31'],
        }),
        Type.Null(),
      ]),
    ),
    amount_set: AmountSetSchema,
    internal_memo: Type.Optional(InternalMemoSchema),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時（statusが示す側の値）',
      examples: ['2024-01-15T10:30:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時（statusが示す側の値）',
      examples: ['2024-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'SalesEntry', additionalProperties: false, description: '売上計上状況' },
)

export type SalesEntry = Static<typeof SalesEntrySchema>

export const SalesScheduleRegistrationStatusSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('in_progress'), Type.Literal('error')],
  {
    ref: 'SalesScheduleRegistrationStatus',
    description: '売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)',
    examples: ['none'],
  },
)

export type SalesScheduleRegistrationStatus = Static<typeof SalesScheduleRegistrationStatusSchema>

export const SalesScheduleDigestSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '売上予定ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    periodic_sales_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '定期売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    advance_receipt_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '前受金ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: '件名', examples: ['Webサイト保守費'] }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] }),
        Type.Null(),
      ]),
    ),
    scheduled_date: Type.String({
      format: 'date',
      description: '売上予定日',
      examples: ['2025-04-30'],
    }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema,
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2025-05-31'] }),
        Type.Null(),
      ]),
    ),
    billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(Type.Union([ReportingSectionSchema, Type.Null()])),
    amount_set: AmountSetSchema,
    total_amount: Type.Integer({ description: '源泉徴収税額を除いた合計金額', examples: [110000] }),
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    business: Type.Optional(Type.Union([BusinessSchema, Type.Null()])),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '最終変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'SalesScheduleDigest', additionalProperties: false, description: '売上予定一覧情報' },
)

export type SalesScheduleDigest = Static<typeof SalesScheduleDigestSchema>

export const SalesScheduleBasicLineDetailSchema = Type.Intersect(
  [
    BasicLineDetailSchema,
    Type.Object(
      {
        is_manual_tax_entry: Type.Boolean({ description: '税の手動入力フラグ', examples: [false] }),
        account_item: AccountItemSchema,
        segment_tag_1: Type.Optional(SegmentTagSchema),
        segment_tag_2: Type.Optional(SegmentTagSchema),
        segment_tag_3: Type.Optional(SegmentTagSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'SalesScheduleBasicLineDetail', description: '売上予定通常明細詳細' },
)

export type SalesScheduleBasicLineDetail = Static<typeof SalesScheduleBasicLineDetailSchema>

export const SalesScheduleLineDetailSchema = Type.Union(
  [
    Type.Intersect([
      SalesScheduleBasicLineDetailSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineDetailSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'SalesScheduleLineDetail', description: '売上予定明細詳細' },
)

export type SalesScheduleLineDetail = Static<typeof SalesScheduleLineDetailSchema>

export const SalesScheduleDetailSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '売上予定ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    periodic_sales_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '定期売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    advance_receipt_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '前受金ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ description: '件名', examples: ['Webサイト保守費'] }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] }),
        Type.Null(),
      ]),
    ),
    scheduled_date: Type.String({
      format: 'date',
      description: '売上予定日',
      examples: ['2025-04-30'],
    }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema,
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2025-05-31'] }),
        Type.Null(),
      ]),
    ),
    invoice_template_name: Type.Optional(
      Type.Union([
        Type.String({
          description: '請求書テンプレート名称',
          examples: ['デフォルトテンプレート'],
        }),
        Type.Null(),
      ]),
    ),
    billing_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({ description: '請求書件名', examples: ['サンプル案件売上の件'] }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    collecting_partner: Type.Optional(Type.Union([PartnerSchema, Type.Null()])),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_set_rates: Type.Array(AmountSetRateSchema, { description: '税率を含む金額セット' }),
    total_amount: Type.Integer({ description: '源泉徴収税額を除いた合計金額', examples: [110000] }),
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    business: Type.Optional(BusinessSchema),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
    lines: Type.Array(SalesScheduleLineDetailSchema, { description: '売上予定明細リスト' }),
  },
  { ref: 'SalesScheduleDetail', additionalProperties: false, description: '売上予定詳細' },
)

export type SalesScheduleDetail = Static<typeof SalesScheduleDetailSchema>

export const SalesScheduleMinimalResponseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '売上予定ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'SalesScheduleMinimalResponse', additionalProperties: false },
)

export type SalesScheduleMinimalResponse = Static<typeof SalesScheduleMinimalResponseSchema>

export const SalesScheduleBasicLineParamsSchema = Type.Intersect(
  [
    BasicLineParamsSchema,
    Type.Object(
      {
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
  ],
  { ref: 'SalesScheduleBasicLineParams', description: '売上予定通常明細パラメータ' },
)

export type SalesScheduleBasicLineParams = Static<typeof SalesScheduleBasicLineParamsSchema>

export const SalesScheduleLineParamsSchema = Type.Union(
  [
    Type.Intersect([
      SalesScheduleBasicLineParamsSchema,
      Type.Object({ line_type: Type.Literal('basic') }),
    ]),
    Type.Intersect([TextLineParamsSchema, Type.Object({ line_type: Type.Literal('text') })]),
  ],
  { ref: 'SalesScheduleLineParams', description: '売上予定明細パラメータ' },
)

export type SalesScheduleLineParams = Static<typeof SalesScheduleLineParamsSchema>

export const SalesScheduleUpdateParamsSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '顧客の取引先ID',
        examples: [1001],
      }),
    ),
    subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '件名', examples: ['サンプル案件売上の件'] }),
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
    scheduled_date: Type.Optional(
      Type.String({ format: 'date', description: '売上予定日', examples: ['2025-04-30'] }),
    ),
    billing_creating_method_type: Type.Optional(BillingCreatingMethodTypeSchema),
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2025-05-31'] }),
        Type.Null(),
      ]),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
        }),
        Type.Null(),
      ]),
    ),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル案件売上の件'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2025-06-30'] }),
        Type.Null(),
      ]),
    ),
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(
      Type.Array(SalesScheduleLineParamsSchema, {
        description:
          '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      }),
    ),
  },
  { ref: 'SalesScheduleUpdateParams', additionalProperties: false },
)

export type SalesScheduleUpdateParams = Static<typeof SalesScheduleUpdateParamsSchema>

export const SalesScheduleActualizationResultSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '売上予定ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    sales_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '計上された売上のID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-04-01T09:00:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-04-15T14:30:00+09:00'],
    }),
  },
  { ref: 'SalesScheduleActualizationResult', additionalProperties: false },
)

export type SalesScheduleActualizationResult = Static<typeof SalesScheduleActualizationResultSchema>

export const OtherCostDetailSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: 'その他原価ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    other_cost_no: Type.String({ description: 'その他原価番号', examples: ['OC-00001'] }),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    amount_excluding_tax: Type.Integer({
      maximum: 9223372036854776000,
      description: '税抜金額',
      examples: [10000],
    }),
    incurred_date: Type.String({ format: 'date', description: '発生日', examples: ['2025-04-01'] }),
    memo: Type.Optional(
      Type.Union([Type.String({ description: 'メモ', examples: ['その他原価メモ'] }), Type.Null()]),
    ),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    business: Type.Optional(BusinessSchema),
    deal_line: Type.Optional(
      Type.Union([
        Type.Object(
          {
            deal_id: Type.Integer({
              maximum: 9223372036854776000,
              description: '会計の取引ID',
              examples: [1001],
            }),
            deal_line_id: Type.Integer({
              maximum: 9223372036854776000,
              description: '会計取引明細ID',
              examples: [2001],
            }),
          },
          { additionalProperties: false, description: '会計連携情報' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OtherCostDetail', additionalProperties: false },
)

export type OtherCostDetail = Static<typeof OtherCostDetailSchema>

export const OtherCostMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'その他原価ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'OtherCostMinimalResponse', additionalProperties: false },
)

export type OtherCostMinimalResponse = Static<typeof OtherCostMinimalResponseSchema>

export const ProcurementPaymentStatusSchema = Type.Union(
  [
    Type.Literal('not_settled'),
    Type.Literal('partially_settled'),
    Type.Literal('settled'),
    Type.Literal('none'),
  ],
  {
    ref: 'ProcurementPaymentStatus',
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
    examples: ['not_settled'],
  },
)

export type ProcurementPaymentStatus = Static<typeof ProcurementPaymentStatusSchema>

export const ProcurementDigestSchema = Type.Object(
  {
    id: Type.String({ description: '仕入ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    deal_id: Type.Optional(
      Type.Union([Type.Integer({ description: '会計の取引ID', examples: [12345] }), Type.Null()]),
    ),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    procurement_no: Type.String({ description: '仕入No.', examples: ['P211212-00001'] }),
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '仕入タイトル', examples: ['事務用品仕入'] }),
        Type.Null(),
      ]),
    ),
    procurement_date: Type.String({
      format: 'date',
      description: '仕入日',
      examples: ['2025-04-01'],
    }),
    supplier: PartnerSchema,
    is_qualified_invoice_issuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    payment_status: ProcurementPaymentStatusSchema,
    payments_on: Type.String({ format: 'date', description: '支払期日', examples: ['2025-05-31'] }),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner: PartnerSchema,
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
    business: Type.Optional(BusinessSchema),
    purchase_order_id: Type.Optional(
      Type.Union([
        Type.String({
          description: '発注ID\n※ 複数の発注が紐づく場合はnullになります',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    internal_memo: Type.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Type.Optional(
      Type.Union([Type.Integer({ description: '源泉徴収税額', examples: [10000] }), Type.Null()]),
    ),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
  },
  { ref: 'ProcurementDigest', additionalProperties: false },
)

export type ProcurementDigest = Static<typeof ProcurementDigestSchema>

export const ProcurementLineParamsSchema = Type.Object(
  {
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    deal_line_type_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '明細取引タイプID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: '摘要', examples: ['事務用品購入'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '単位', examples: ['個'] }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Number({
      minimum: 0,
      maximum: 999999999999,
      description: '単価',
      examples: [1000],
    }),
    withholding_enabled: Type.Boolean({
      description: '源泉徴収税対象明細かどうか',
      examples: [false],
    }),
    is_manual_tax_entry: Type.Boolean({
      description: '税の手動入力を行うかどうか',
      examples: [false],
    }),
    tax: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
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
    purchase_order_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '発注ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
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
    memo_tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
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
          examples: [12346],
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
          examples: [12347],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ProcurementLineParams', additionalProperties: false, description: '明細パラメータ' },
)

export type ProcurementLineParams = Static<typeof ProcurementLineParamsSchema>

export const ProcurementRequestBaseSchema = Type.Object(
  {
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '仕入タイトル', examples: ['事務用品仕入'] }),
        Type.Null(),
      ]),
    ),
    procurement_date: Type.Optional(
      Type.String({ format: 'date', description: '仕入日', examples: ['2025-04-01'] }),
    ),
    supplier_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '仕入先の取引先ID',
        examples: [1001],
      }),
    ),
    is_qualified_invoice_issuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    payments_on: Type.Optional(
      Type.String({ format: 'date', description: '支払期日', examples: ['2025-05-31'] }),
    ),
    payment_method_type: Type.Optional(PaymentMethodTypeSchema),
    payment_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '支払先の取引先ID',
        examples: [1002],
      }),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(
      Type.Array(ProcurementLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description: '明細リスト',
      }),
    ),
  },
  { ref: 'ProcurementRequestBase', additionalProperties: false },
)

export type ProcurementRequestBase = Static<typeof ProcurementRequestBaseSchema>

export const ProcurementMinimalResponseSchema = Type.Object(
  {
    id: Type.String({ description: '仕入ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'ProcurementMinimalResponse', additionalProperties: false },
)

export type ProcurementMinimalResponse = Static<typeof ProcurementMinimalResponseSchema>

export const PurchaseOrderRefSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: '発注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      purchase_order_no: Type.String({ description: '発注No.', examples: ['PO211212-00001'] }),
    },
    { ref: 'PurchaseOrderRef', additionalProperties: false, description: '発注参照' },
  ),
  Type.Null(),
])

export type PurchaseOrderRef = Static<typeof PurchaseOrderRefSchema>

export const ProcurementLineDetailSchema = Type.Object(
  {
    line_no: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '明細行番号',
      examples: [1],
    }),
    master_item: Type.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    account_item: AccountItemSchema,
    description: Type.Optional(
      Type.Union([Type.String({ description: '摘要', examples: ['事務用品購入'] }), Type.Null()]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
    ),
    unit_price: Type.Number({ description: '単価', examples: [1000] }),
    tax_type: Type.Optional(TaxTypeDetailSchema),
    withholding_enabled: Type.Boolean({
      description: '源泉徴収税対象明細かどうか',
      examples: [false],
    }),
    amount_set: AmountSetSchema,
    memo_tags: Type.Optional(
      Type.Union([Type.Array(MemoTagDetailSchema, { description: 'メモタグ' }), Type.Null()]),
    ),
    item_tag: Type.Optional(ItemTagDetailSchema),
    accounting_reporting_section: Type.Optional(AccountingReportingSectionDetailSchema),
    segment_tag_1: Type.Optional(SegmentTagSchema),
    segment_tag_2: Type.Optional(SegmentTagSchema),
    segment_tag_3: Type.Optional(SegmentTagSchema),
    business: Type.Optional(BusinessSchema),
    purchase_order: Type.Optional(PurchaseOrderRefSchema),
  },
  { ref: 'ProcurementLineDetail', additionalProperties: false, description: '明細詳細' },
)

export type ProcurementLineDetail = Static<typeof ProcurementLineDetailSchema>

export const ProcurementDetailSchema = Type.Intersect(
  [
    ProcurementDigestSchema,
    Type.Object(
      {
        amount_set_rates: Type.Array(AmountSetRateSchema),
        lines: Type.Array(ProcurementLineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ProcurementDetail' },
)

export type ProcurementDetail = Static<typeof ProcurementDetailSchema>

export const ProcurementUpdateLineParamsSchema = Type.Object(
  {
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    deal_line_type_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '明細取引タイプID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: '摘要', examples: ['事務用品購入'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '単位', examples: ['個'] }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Number({
      minimum: 0,
      maximum: 999999999999,
      description: '単価',
      examples: [1000],
    }),
    withholding_enabled: Type.Boolean({
      description: '源泉徴収税対象明細かどうか',
      examples: [false],
    }),
    is_manual_tax_entry: Type.Boolean({
      description: '税の手動入力を行うかどうか',
      examples: [false],
    }),
    tax: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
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
    purchase_order_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description:
            '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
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
    memo_tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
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
          examples: [12346],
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
          examples: [12347],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ProcurementUpdateLineParams',
    additionalProperties: false,
    description: '更新用明細パラメータ',
  },
)

export type ProcurementUpdateLineParams = Static<typeof ProcurementUpdateLineParamsSchema>

export const ProcurementUpdateRequestBodySchema = Type.Object(
  {
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '仕入タイトル', examples: ['事務用品仕入'] }),
        Type.Null(),
      ]),
    ),
    procurement_date: Type.Optional(
      Type.String({ format: 'date', description: '仕入日', examples: ['2025-04-01'] }),
    ),
    supplier_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '仕入先の取引先ID',
        examples: [1001],
      }),
    ),
    is_qualified_invoice_issuer: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    payments_on: Type.Optional(
      Type.String({ format: 'date', description: '支払期日', examples: ['2025-05-31'] }),
    ),
    payment_method_type: Type.Optional(PaymentMethodTypeSchema),
    payment_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '支払先の取引先ID',
        examples: [1002],
      }),
    ),
    charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
    charge_member_id: Type.Optional(ChargeMemberIdSchema),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
    internal_memo: Type.Optional(InternalMemoSchema),
    lines: Type.Optional(
      Type.Array(ProcurementUpdateLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description:
          '明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      }),
    ),
  },
  {
    ref: 'ProcurementUpdateRequestBody',
    additionalProperties: false,
    description: '仕入更新リクエストボディ',
  },
)

export type ProcurementUpdateRequestBody = Static<typeof ProcurementUpdateRequestBodySchema>

export const ProcurementPaymentStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object({ payment_status: ManualSettlementStatusSchema }, { additionalProperties: false }),
  ],
  { ref: 'ProcurementPaymentStatusChangeRequest', description: '決済ステータス変更リクエスト' },
)

export type ProcurementPaymentStatusChangeRequest = Static<
  typeof ProcurementPaymentStatusChangeRequestSchema
>

export const AdvanceReceiptDigestSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '前受金ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          maximum: 9223372036854776000,
          description: '会計の取引ID(null は未連携を示す)',
          examples: [1001],
        }),
        Type.Null(),
      ]),
    ),
    canceled: Type.Boolean({ description: '取消状態', examples: [false] }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    registered_by: Type.Union([EmployeeSchema, Type.Null()]),
    registered_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
    last_updated_by: Type.Union([EmployeeSchema, Type.Null()]),
    last_updated_by_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    amount_set: AmountSetSchema,
    total_amount: Type.Integer({
      maximum: 9223372036854776000,
      description: '源泉徴収税額を除いた合計金額',
      examples: [100000],
    }),
    business: BusinessSchema,
    advance_receipt_no: Type.String({ description: '前受金No.', examples: ['AR211212-00001'] }),
    advance_receipt_date: Type.String({
      format: 'date',
      description: '前受金発生日',
      examples: ['2025-04-01'],
    }),
    internal_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '前受金タイトル',
          examples: ['サンプル前受金'],
        }),
        Type.Null(),
      ]),
    ),
    customer_order_no: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '顧客注文No.', examples: ['PO-12345'] }),
        Type.Null(),
      ]),
    ),
    customer: PartnerSchema,
    bill_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '請求ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    billing_status: BillingStatusSchema,
    billing_partner: PartnerSchema,
    bills_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '請求予定日', examples: ['2025-04-15'] }),
        Type.Null(),
      ]),
    ),
    is_reduced: Type.Boolean({
      description: '前受金が取り崩されているかどうか',
      examples: [false],
    }),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '請求書件名',
          examples: ['サンプル請求書件名'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['請求書備考テキスト'],
        }),
        Type.Null(),
      ]),
    ),
    collecting_partner: PartnerSchema,
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '入金予定日', examples: ['2025-04-30'] }),
        Type.Null(),
      ]),
    ),
    collection_status: CollectionStatusSchema,
    charge_employee: Type.Optional(Type.Union([EmployeeSchema, Type.Null()])),
    charge_member: Type.Optional(Type.Union([MemberSchema, Type.Null()])),
    reporting_section: Type.Optional(ReportingSectionSchema),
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
    consumption_total_amount: Type.Integer({
      description: '売上計上済金額(取崩済金額)',
      examples: [50000],
    }),
    remaining_total_expense: Type.Integer({
      description: '前受金残額(取崩可能額)',
      examples: [50000],
    }),
  },
  { ref: 'AdvanceReceiptDigest', additionalProperties: false, description: '前受金一覧情報' },
)

export type AdvanceReceiptDigest = Static<typeof AdvanceReceiptDigestSchema>

export const AdvanceReceiptBasicLineParamsSchema = Type.Object(
  {
    line_type: Type.Literal('basic', {
      description: '明細種別（前受金は basic のみサポート）',
      examples: ['basic'],
    }),
    deal_line_type_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '明細取引タイプID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: '摘要', examples: ['前受金明細の摘要'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [1] }),
    unit_price: Type.Number({
      minimum: 0,
      maximum: 999999999999,
      description: '単価',
      examples: [100000],
    }),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '単位', examples: ['個'] }),
        Type.Null(),
      ]),
    ),
    is_manual_tax_entry: Type.Boolean({
      description: '税の手動入力を行うかどうか',
      examples: [false],
    }),
    tax: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AdvanceReceiptBasicLineParams',
    additionalProperties: false,
    description: '前受金通常明細パラメータ',
  },
)

export type AdvanceReceiptBasicLineParams = Static<typeof AdvanceReceiptBasicLineParamsSchema>

export const AdvanceReceiptRequestBaseSchema = Type.Object(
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
      Type.String({ format: 'date', description: '前受金発生日', examples: ['2024-01-31'] }),
    ),
    billing_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '請求先の取引先ID',
        examples: [1002],
      }),
    ),
    bills_on: Type.Optional(
      Type.String({ format: 'date', description: '請求日', examples: ['2024-02-01'] }),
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
    collecting_partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: '入金元の取引先ID',
        examples: [1003],
      }),
    ),
    collection_method_type: Type.Optional(CollectionMethodTypeSchema),
    collects_on: Type.Optional(
      Type.String({ format: 'date', description: '入金期日', examples: ['2024-02-28'] }),
    ),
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
    invoice_note: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4000,
          description: '請求書の備考欄に掲載する内容',
          examples: ['お振込期限は月末までとなります'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_subject: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: '請求書件名', examples: ['前受金請求書件名'] }),
        Type.Null(),
      ]),
    ),
    invoice_template_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '請求書テンプレートID',
          examples: [10002],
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
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
    reporting_section_id: Type.Optional(ReportingSectionIdSchema),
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
  { ref: 'AdvanceReceiptRequestBase', additionalProperties: false },
)

export type AdvanceReceiptRequestBase = Static<typeof AdvanceReceiptRequestBaseSchema>

export const AdvanceReceiptMinimalResponseSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '前受金ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'AdvanceReceiptMinimalResponse', additionalProperties: false },
)

export type AdvanceReceiptMinimalResponse = Static<typeof AdvanceReceiptMinimalResponseSchema>

export const ReportTypeEnumSchema = Type.Union(
  [
    Type.Literal('quotation'),
    Type.Literal('delivery'),
    Type.Literal('invoice'),
    Type.Literal('purchase_order'),
  ],
  {
    ref: 'ReportTypeEnum',
    description:
      '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
    examples: ['invoice'],
  },
)

export type ReportTypeEnum = Static<typeof ReportTypeEnumSchema>

export const ReportTypeSchema = Type.Object(
  { id: ReportTypeEnumSchema, name: Type.String({ description: '表示名', examples: ['請求書'] }) },
  { ref: 'ReportType', additionalProperties: false, description: '帳票種別' },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const InvoiceTemplateSchema = Type.Object(
  {
    id: Type.Integer({
      maximum: 9223372036854776000,
      description: '請求書テンプレートID',
      examples: [1001],
    }),
    name: Type.String({ description: 'テンプレート名', examples: ['デフォルトテンプレート'] }),
    layout_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'レイアウト名', examples: ['standard'] }),
        Type.Null(),
      ]),
    ),
    is_default: Type.Boolean({ description: 'デフォルトかどうか', examples: [true] }),
    report_type: ReportTypeSchema,
  },
  { ref: 'InvoiceTemplate', description: '請求書テンプレート' },
)

export type InvoiceTemplate = Static<typeof InvoiceTemplateSchema>

export const AdvanceReceiptBasicLineDetailSchema = Type.Object(
  {
    line_no: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '明細行番号',
      examples: [1],
    }),
    line_type: Type.Literal('basic', {
      description: '明細種別（前受金明細は basic のみ）',
      examples: ['basic'],
    }),
    master_item: Type.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({ description: '摘要', examples: ['パンフレットデザイン料'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [100] }),
    uom_name: Type.Optional(
      Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
    ),
    unit_price: Type.Number({ description: '単価', examples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: Type.Optional(TaxTypeDetailSchema),
  },
  {
    ref: 'AdvanceReceiptBasicLineDetail',
    additionalProperties: false,
    description: '前受金通常明細詳細',
  },
)

export type AdvanceReceiptBasicLineDetail = Static<typeof AdvanceReceiptBasicLineDetailSchema>

export const AdvanceReceiptDetailSchema = Type.Intersect(
  [
    AdvanceReceiptDigestSchema,
    Type.Object(
      {
        account_item: AccountItemSchema,
        item_tag: Type.Optional(ItemTagDetailSchema),
        memo_tags: Type.Optional(
          Type.Union([Type.Array(MemoTagDetailSchema, { description: 'メモタグ' }), Type.Null()]),
        ),
        segment_tag_1: Type.Optional(SegmentTagSchema),
        segment_tag_2: Type.Optional(SegmentTagSchema),
        segment_tag_3: Type.Optional(SegmentTagSchema),
        invoice_template: InvoiceTemplateSchema,
        lines: Type.Array(AdvanceReceiptBasicLineDetailSchema, { description: '明細リスト' }),
        amount_set_rates: Type.Array(AmountSetRateSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'AdvanceReceiptDetail', description: '前受金詳細情報' },
)

export type AdvanceReceiptDetail = Static<typeof AdvanceReceiptDetailSchema>

export const AdvanceReceiptReductionLineParamsSchema = Type.Object(
  {
    line_type: Type.Literal('basic', {
      description: '明細種別（売上は basic のみサポート）',
      examples: ['basic'],
    }),
    deal_line_type_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '明細取引タイプID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    master_item_id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 26,
          maxLength: 26,
          description: '商品ID',
          examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 200, description: '摘要', examples: ['売上明細の摘要'] }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Number({ description: '数量', examples: [1] }),
    unit_price: Type.Number({
      minimum: 0,
      maximum: 999999999999,
      description: '単価',
      examples: [100000],
    }),
    uom_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '単位', examples: ['個'] }),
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
    memo_tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }), {
          description: 'メモタグID',
        }),
        Type.Null(),
      ]),
    ),
    is_manual_tax_entry: Type.Boolean({
      description: '税の手動入力を行うかどうか',
      examples: [false],
    }),
    tax: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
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
  {
    ref: 'AdvanceReceiptReductionLineParams',
    additionalProperties: false,
    description: '売上通常明細パラメータ',
  },
)

export type AdvanceReceiptReductionLineParams = Static<
  typeof AdvanceReceiptReductionLineParamsSchema
>

export const AdvanceReceiptReductionResultSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '取崩元の前受金ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    sales_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '登録された売上のID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'AdvanceReceiptReductionResult', additionalProperties: false },
)

export type AdvanceReceiptReductionResult = Static<typeof AdvanceReceiptReductionResultSchema>

export const AdvanceReceiptPeriodicReductionResultSchema = Type.Object(
  {
    id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '取崩元の前受金ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    periodic_sales_id: Type.String({
      minLength: 26,
      maxLength: 26,
      description: '登録された定期取崩売上ID',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Type.String({
      format: 'date-time',
      description: '登録日時',
      examples: ['2025-01-15T10:30:00+09:00'],
    }),
    last_updated_at: Type.String({
      format: 'date-time',
      description: '変更日時',
      examples: ['2025-01-16T14:45:00+09:00'],
    }),
  },
  { ref: 'AdvanceReceiptPeriodicReductionResult', additionalProperties: false },
)

export type AdvanceReceiptPeriodicReductionResult = Static<
  typeof AdvanceReceiptPeriodicReductionResultSchema
>

export const AdvanceReceiptCollectionStatusChangeRequestSchema = Type.Intersect(
  [
    WithCompanyIdSchema,
    Type.Object(
      {
        collection_status: Type.Union(
          [Type.Literal('not_settled'), Type.Literal('settled'), Type.Literal('none')],
          {
            description: '決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)',
            examples: ['settled'],
          },
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'AdvanceReceiptCollectionStatusChangeRequest',
    description: '決済ステータス変更リクエスト',
  },
)

export type AdvanceReceiptCollectionStatusChangeRequest = Static<
  typeof AdvanceReceiptCollectionStatusChangeRequestSchema
>

export const CompanyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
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
  ),
)
export const StartBusinessDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date' })),
)
export const EndBusinessDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date' })),
)
export const StartLastUpdatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const SalesProgressionIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const BusinessPhaseIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const ChargeEmployeeIdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const ChargeMemberIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
)
export const CustomerIdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const CodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['B-0000000003'] })),
)
export const CanceledParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const TypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('procurement'),
        Type.Literal('external_procurement'),
        Type.Literal('other_cost'),
      ],
      { examples: ['procurement'] },
    ),
  ),
)
export const StartAmountExcludingTaxParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['100'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -999999999999n,
          () => 'must be >= -999999999999',
        ),
        (value) => BigInt(value) <= 999999999999n,
        () => 'must be <= 999999999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const EndAmountExcludingTaxParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['1000'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -999999999999n,
          () => 'must be >= -999999999999',
        ),
        (value) => BigInt(value) <= 999999999999n,
        () => 'must be <= 999999999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const StartDatePeriodParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-04-01'] })),
)
export const EndDatePeriodParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-06-30'] })),
)
export const MasterItemIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
)
export const StartQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -99999999n,
          () => 'must be >= -99999999',
        ),
        (value) => BigInt(value) <= 99999999n,
        () => 'must be <= 99999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const EndQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['100'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -99999999n,
          () => 'must be >= -99999999',
        ),
        (value) => BigInt(value) <= 99999999n,
        () => 'must be <= 99999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const StartUnitPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['100'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -999999999999n,
          () => 'must be >= -999999999999',
        ),
        (value) => BigInt(value) <= 999999999999n,
        () => 'must be <= 999999999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const EndUnitPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ examples: ['10000'], pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -999999999999n,
          () => 'must be >= -999999999999',
        ),
        (value) => BigInt(value) <= 999999999999n,
        () => 'must be <= 999999999999',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const ReportingSectionIdsParamsSchema = resolver(
  toStandardSchemaV1(ReportingSectionIdsSchema),
)
export const SupplierIdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const PaymentPartnerIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: ['1002'], pattern: '^-?\\d+$' }),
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
)
export const AccountingReportingSectionIdsParamsSchema = resolver(
  toStandardSchemaV1(ReportingSectionIdsSchema),
)
export const ItemTagIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: ['2001'], pattern: '^-?\\d+$' }),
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
)
export const SegmentTag1IdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const SegmentTag2IdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const SegmentTag3IdsParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const BusinessIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
)
export const CostBudgetNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['CB-2024-0001'] })),
)
export const StartLastUpdatedDate2ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDate2ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const PurchaseOrderStartRegisteredDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const PurchaseOrderEndRegisteredDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const PurchaseOrderStartLastUpdatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const PurchaseOrderEndLastUpdatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartPurchaseOrderDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndPurchaseOrderDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const PurchaseOrderNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['PO-2024-0001'] })),
)
export const PaymentStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('none'),
        Type.Literal('not_settled'),
        Type.Literal('partially_settled'),
        Type.Literal('settled'),
      ],
      { examples: ['not_settled'] },
    ),
  ),
)
export const IssuedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ProcurementStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('not_sold'), Type.Literal('partially_sold'), Type.Literal('sold')], {
      examples: ['not_sold'],
    }),
  ),
)
export const StartRegisteredDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndRegisteredDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartLastUpdatedDate3ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDate3ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartQuotationDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndQuotationDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const QuotationNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Q-2024-0001'] })),
)
export const StartGrossProfitAmountExcludingTaxParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const EndGrossProfitAmountExcludingTaxParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const StartGrossProfitRateParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const EndGrossProfitRateParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const QuotationStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [Type.Literal('unanswered'), Type.Literal('order_received'), Type.Literal('order_lost')],
      { examples: ['unanswered'] },
    ),
  ),
)
export const BillingStatusParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const StartSalesOrderDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndSalesOrderDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const SalesOrderNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['SO-2024-0001'] })),
)
export const StartRegisteredDate2ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndRegisteredDate2ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartDeliveryDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndDeliveryDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartAcceptanceDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndAcceptanceDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const DeliveryNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['D-2024-0001'] })),
)
export const DeliveryStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('not_delivered'), Type.Literal('delivered')], {
      examples: ['not_delivered'],
    }),
  ),
)
export const StartRegisteredDate3ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndRegisteredDate3ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const StartLastUpdatedDate4ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndLastUpdatedDate4ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const StartRevenueRecognitionDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndRevenueRecognitionDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const SalesNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['S-2024-0001'] })),
)
export const BillingStatus2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('not_billed'), Type.Literal('billed'), Type.Literal('none')], {
      examples: ['not_billed'],
    }),
  ),
)
export const CollectionStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('not_settled'),
        Type.Literal('partially_settled'),
        Type.Literal('settled'),
        Type.Literal('none'),
      ],
      { examples: ['not_settled'] },
    ),
  ),
)
export const StartRecurrencePeriodParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndRecurrencePeriodParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const StartRecordedCountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ examples: ['0'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
)
export const EndRecordedCountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ examples: ['12'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
)
export const StartTotalScheduleCountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ examples: ['0'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
)
export const EndTotalScheduleCountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ examples: ['12'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
)
export const StartNextSalesOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndNextSalesOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const StartLastRevenueRecognitionDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-01-01'] })),
)
export const EndLastRevenueRecognitionDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2024-12-31'] })),
)
export const PeriodicSalesNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['PS-2024-0001'] })),
)
export const PeriodicSalesIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
)
export const StartScheduledDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndScheduledDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-12-31'] })),
)
export const StartBillsOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndBillsOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-12-31'] })),
)
export const StartCollectsOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndCollectsOnParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-12-31'] })),
)
export const StartLastUpdatedDate5ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDate5ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-12-31'] })),
)
export const OtherCostNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['OC-2024-0001'] })),
)
export const StartRegisteredDate4ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndRegisteredDate4ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartLastUpdatedDate6ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDate6ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartProcurementDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndProcurementDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const BusinessIds2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
)
export const ProcurementNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['PR-2024-0001'] })),
)
export const PaymentStatus2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('not_settled'),
        Type.Literal('partially_settled'),
        Type.Literal('settled'),
        Type.Literal('none'),
      ],
      { examples: ['not_settled'] },
    ),
  ),
)
export const AdvanceReceiptNoParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100, examples: ['AR211212-00001'] })),
)
export const StartAdvanceReceiptDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndAdvanceReceiptDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartRegisteredDate5ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndRegisteredDate5ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const StartLastUpdatedDate7ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-01-01'] })),
)
export const EndLastUpdatedDate7ParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date', examples: ['2025-05-01'] })),
)
export const CollectionStatus2ParamsSchema = resolver(
  toStandardSchemaV1(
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
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.secure.freee.co.jp/public_api/authorize',
      tokenUrl: 'https://accounts.secure.freee.co.jp/public_api/token',
      scopes: { write: 'データの書き込み', read: 'データの読み取り' },
    },
  },
}

export const BusinessCreateRequestRequestBody = {
  description: '案件登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            BusinessRequestBaseSchema,
            Type.Object({}, { additionalProperties: false, required: ['name'] }),
          ]),
        ),
      ),
    },
  },
}
export const BusinessUpdateRequestRequestBody = {
  description: '案件更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Intersect([WithCompanyIdSchema, BusinessRequestBaseSchema])),
      ),
    },
  },
}
export const BusinessCancelRequestRequestBody = {
  description: '案件取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const BusinessCloseRequestRequestBody = {
  description: '案件ロックリクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const BusinessReopenRequestRequestBody = {
  description: '案件ロック解除リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const CostBudgetCreateRequestRequestBody = {
  description: '原価予算登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]),
        ),
      ),
      example: {
        company_id: 1,
        type: 'procurement',
        period_from_date: '2025-04-01',
        period_to_date: '2025-06-30',
        quantity: 10,
        unit_price: 1000,
        deal_line_type_id: '01JPP4FD1CVQWCDSWA90VE1ZTM',
        master_item_id: '01JPP4FD1CVQWCDSWA90VE1ZTM',
        supplier_id: 1001,
        memo: '備考テキスト',
      },
    },
  },
}
export const CostBudgetUpdateRequestRequestBody = {
  description: '原価予算更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            CostBudgetRequestBaseSchema,
            BasicCostBudgetRequestPropertiesSchema,
            ProcurementCostBudgetRequestPropertiesSchema,
          ]),
        ),
      ),
      example: {
        company_id: 1,
        period_from_date: '2025-04-01',
        period_to_date: '2025-06-30',
        quantity: 20,
        unit_price: 1500,
        memo: '更新後の備考',
      },
    },
  },
}
export const CostBudgetCancelRequestRequestBody = {
  description: '原価予算取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const PurchaseOrderCreateRequestRequestBody = {
  description: '発注登録リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
                purchase_order_date: Type.Unknown(),
                supplier_id: Type.Unknown(),
                payment_method_type: Type.Unknown(),
                payment_partner_id: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            PurchaseOrderRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const PurchaseOrderUpdateRequestRequestBody = {
  description: '発注更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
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
            PurchaseOrderRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const PurchaseOrderCancellationRequestRequestBody = {
  description: '発注取消リクエスト',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)) } },
}
export const QuotationCreateRequestRequestBody = {
  description: '見積登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
                quotation_date: Type.Unknown(),
                customer_id: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            QuotationRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const QuotationUpdateRequestRequestBody = {
  description: '見積更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
}
export const QuotationCancellationRequestRequestBody = {
  description: '見積取消リクエスト',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)) } },
}
export const SalesOrderCreateRequestRequestBody = {
  description: '受注登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            SalesOrderRequestBaseSchema,
            Type.Object(
              {},
              {
                additionalProperties: false,
                required: [
                  'sales_order_date',
                  'customer_id',
                  'billing_creating_method_type',
                  'billing_partner_id',
                  'collecting_partner_id',
                  'collection_method_type',
                  'lines',
                ],
              },
            ),
          ]),
        ),
      ),
    },
  },
}
export const SalesOrderUpdateRequestRequestBody = {
  description: '受注更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            SalesOrderRequestBaseSchema,
            Type.Object(
              {
                delivery_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '納品書テンプレートID',
                    examples: [10001],
                  }),
                ),
                invoice_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '請求書テンプレートID',
                    examples: [10002],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
    },
  },
}
export const SalesOrderCancelRequestRequestBody = {
  description: '受注取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const DeliveryCreateRequestRequestBody = {
  description: '納品登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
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
                delivery_date: Type.Unknown(),
                customer_id: Type.Unknown(),
                billing_partner_id: Type.Unknown(),
                billing_creating_method_type: Type.Unknown(),
                collecting_partner_id: Type.Unknown(),
                collection_method_type: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            DeliveryRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const DeliveryUpdateRequestRequestBody = {
  description: '納品更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            DeliveryRequestBaseSchema,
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
    },
  },
}
export const DeliveryCancelRequestRequestBody = {
  description: '納品取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const SaleCreateRequestRequestBody = {
  description: '売上登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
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
                billing_creating_method_type: BillingCreatingMethodTypeSchema,
                revenue_recognition_date: Type.Unknown(),
                customer_id: Type.Unknown(),
                billing_partner_id: Type.Unknown(),
                collecting_partner_id: Type.Unknown(),
                collection_method_type: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            SaleRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const SaleUpdateRequestRequestBody = {
  description: '売上更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            SaleRequestBaseSchema,
            Type.Object(
              {
                invoice_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '請求書テンプレートID',
                    examples: [10002],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
    },
  },
}
export const SaleCancelRequestRequestBody = {
  description: '売上取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const PeriodicSaleCreateRequestRequestBody = {
  description: '定期売上登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
                customer_id: Type.Unknown(),
                recurrence_rule: Type.Unknown(),
                billing_partner_id: Type.Unknown(),
                billing_creating_method_type: Type.Unknown(),
                collecting_partner_id: Type.Unknown(),
                collection_method_type: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            PeriodicSaleRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const PeriodicSaleUpdateRequestRequestBody = {
  description: '定期売上更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            PeriodicSaleRequestBaseSchema,
            Type.Object(
              {
                invoice_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 9223372036854776000,
                    description: '請求書テンプレートID',
                    examples: [10002],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
    },
  },
}
export const PeriodicSaleCancelRequestRequestBody = {
  description: '定期売上取消リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const SalesScheduleUpdateRequestRequestBody = {
  description: '売上予定更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Intersect([WithCompanyIdSchema, SalesScheduleUpdateParamsSchema])),
      ),
    },
  },
}
export const SalesScheduleActualizationRequestRequestBody = {
  description: '売上予定計上リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const OtherCostCreateRequestRequestBody = {
  description: 'その他原価登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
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
                amount_excluding_tax: Type.Integer({
                  minimum: -999999999999,
                  maximum: 999999999999,
                  description: '税抜金額',
                  examples: [10000],
                }),
                incurred_date: Type.String({
                  format: 'date',
                  description: '発生日',
                  examples: ['2025-04-01'],
                }),
                memo: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
                    Type.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
    },
  },
}
export const OtherCostUpdateRequestRequestBody = {
  description: 'その他原価更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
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
                amount_excluding_tax: Type.Optional(
                  Type.Integer({
                    minimum: -999999999999,
                    maximum: 999999999999,
                    description: '税抜金額',
                    examples: [10000],
                  }),
                ),
                incurred_date: Type.Optional(
                  Type.String({ format: 'date', description: '発生日', examples: ['2025-04-01'] }),
                ),
                memo: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
                    Type.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
    },
  },
}
export const OtherCostRestorationRequestRequestBody = {
  description: 'その他原価復元リクエスト',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)) } },
}
export const OtherCostCancellationRequestRequestBody = {
  description: 'その他原価取消リクエスト',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)) } },
}
export const ProcurementCreateRequestRequestBody = {
  description: '仕入登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            WithCompanyIdSchema,
            Type.Object(
              {
                procurement_date: Type.Unknown(),
                supplier_id: Type.Unknown(),
                payments_on: Type.Unknown(),
                payment_method_type: Type.Unknown(),
                payment_partner_id: Type.Unknown(),
                lines: Type.Unknown(),
              },
              { additionalProperties: false },
            ),
            ProcurementRequestBaseSchema,
          ]),
        ),
      ),
    },
  },
}
export const ProcurementUpdateRequestRequestBody = {
  description: '仕入更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([WithCompanyIdSchema, ProcurementUpdateRequestBodySchema]),
        ),
      ),
    },
  },
}
export const ProcurementCancellationRequestRequestBody = {
  description: '仕入取消リクエスト',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)) } },
}
export const AdvanceReceiptCreateRequestRequestBody = {
  description: '前受金登録リクエスト',
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
}
export const AdvanceReceiptUpdateRequestRequestBody = {
  description: '前受金更新リクエスト',
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
}
export const AdvanceReceiptCancelRequestRequestBody = {
  description: '前受金取消リクエスト',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(WithCompanyIdSchema)),
      example: { company_id: 1 },
    },
  },
}
export const AdvanceReceiptReductionRequestRequestBody = {
  description: '前受金取崩（売上登録）リクエスト',
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
}
export const AdvanceReceiptPeriodicReductionRequestRequestBody = {
  description: '前受金取崩（定期売上登録）リクエスト',
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
}

export const BusinessIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { businesses: Type.Array(BusinessDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const BadRequestErrorResponseResponse = {
  description: 'Bad Request - リクエストパラメータが不正',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 400,
        errors: [{ codes: ['bad_request'], messages: ['リクエストの形式が不正です。'] }],
      },
    },
  },
}
export const UnauthorizedErrorResponseResponse = {
  description: 'Unauthorized - アクセストークンが無効',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AuthErrorSchema)),
      example: { message: 'ログインをして下さい', code: 'invalid_access_token' },
    },
  },
}
export const ForbiddenErrorResponseResponse = {
  description: 'Forbidden - アクセス権限がない',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 403,
        errors: [{ codes: ['forbidden'], messages: ['アクセス権限がありません。'] }],
      },
    },
  },
}
export const NotFoundErrorResponseResponse = {
  description: 'Not Found - リソースが存在しない',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 404,
        errors: [
          { codes: ['not_found'], messages: ['指定されたリソースが見つかりませんでした。'] },
        ],
      },
    },
  },
}
export const TooManyRequestsErrorResponseResponse = {
  description: 'Too Many Requests - リクエスト回数制限を超えた',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 429,
        errors: [
          {
            codes: ['too_many_requests'],
            messages: [
              'リクエスト回数制限を超えました。しばらく時間をおいてから再度お試しください。',
            ],
          },
        ],
      },
    },
  },
}
export const InternalServerErrorResponseResponse = {
  description: 'Internal Server Error - システム内で予期しないエラーが発生',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 500,
        errors: [
          { codes: ['internal_server_error'], messages: ['システムエラーが発生しました。'] },
        ],
      },
    },
  },
}
export const BusinessCreateResponseResponse = {
  description: '案件登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BusinessMinimalResponseSchema)) },
  },
}
export const ConflictErrorResponseResponse = {
  description: 'Conflict - リソースの競合',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ProductErrorSchema)),
      example: {
        status_code: 409,
        errors: [{ codes: ['conflict'], messages: ['リソースが競合しています。'] }],
      },
    },
  },
}
export const BusinessShowResponseResponse = {
  description: '案件詳細取得のレスポンス',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BusinessDetailSchema)) } },
}
export const BusinessUpdateResponseResponse = {
  description: '案件更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BusinessMinimalResponseSchema)) },
  },
}
export const BusinessCancelResponseResponse = {
  description: '案件取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BusinessMinimalResponseSchema)) },
  },
}
export const BusinessCloseResponseResponse = {
  description: '案件ロックのレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BusinessMinimalResponseSchema)) },
  },
}
export const BusinessReopenResponseResponse = {
  description: '案件ロック解除のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BusinessMinimalResponseSchema)) },
  },
}
export const CostBudgetIndexResponseResponse = {
  description: '原価予算一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { cost_budgets: Type.Array(CostBudgetDetailSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const CostBudgetCreateResponseResponse = {
  description: '原価予算登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CostBudgetMinimalResponseSchema)) },
  },
}
export const CostBudgetShowResponseResponse = {
  description: '原価予算詳細取得のレスポンス',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CostBudgetDetailSchema)) } },
}
export const CostBudgetUpdateResponseResponse = {
  description: '原価予算更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CostBudgetMinimalResponseSchema)) },
  },
}
export const CostBudgetCancelResponseResponse = {
  description: '原価予算取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CostBudgetMinimalResponseSchema)) },
  },
}
export const BusinessPhasesIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { business_phases: Type.Array(BusinessPhase2Schema) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const SalesProgressionIndexResponseResponse = {
  description: '営業進捗一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { sales_progressions: Type.Array(SalesProgression2Schema) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const ItemsIndexResponseResponse = {
  description: '商品一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ items: Type.Array(MasterItemSchema) }, { additionalProperties: false }),
        ),
      ),
    },
  },
}
export const DealLineTypesIndexResponseResponse = {
  description: '明細取引タイプ一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { deal_line_types: Type.Array(DealLineTypeSchema) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const EmployeesIndexResponseResponse = {
  description: '従業員一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ employees: Type.Array(Employee2Schema) }, { additionalProperties: false }),
        ),
      ),
    },
  },
}
export const MembersIndexResponseResponse = {
  description: 'メンバー一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ members: Type.Array(MasterMemberSchema) }, { additionalProperties: false }),
        ),
      ),
    },
  },
}
export const CustomFieldDefinitionsIndexResponseResponse = {
  description: 'カスタム項目定義一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { custom_field_definitions: Type.Array(CustomFieldDefinitionSchema) },
            { additionalProperties: false },
          ),
        ),
      ),
      example: {
        custom_field_definitions: [
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            key: 'custom_field_001',
            display_name: 'プロジェクトコード',
            type: 'text',
            required: false,
            description: 'プロジェクトを識別するためのコード',
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTN',
            key: 'custom_field_002',
            display_name: '詳細説明',
            type: 'textarea',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTO',
            key: 'custom_field_003',
            display_name: '契約金額',
            type: 'amount',
            required: true,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTP',
            key: 'custom_field_004',
            display_name: '数量',
            type: 'quantity',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTQ',
            key: 'custom_field_005',
            display_name: '重要度',
            type: 'number',
            required: false,
            description: null,
            unit: '点',
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTR',
            key: 'custom_field_006',
            display_name: '契約開始日',
            type: 'date',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTS',
            key: 'custom_field_007',
            display_name: '優先度',
            type: 'enum',
            required: false,
            description: null,
            enumerations: [
              { id: '01JPP4FD1CVQWCDSWA90VE1ZTT', name: '高', usable: true },
              { id: '01JPP4FD1CVQWCDSWA90VE1ZTU', name: '中', usable: true },
              { id: '01JPP4FD1CVQWCDSWA90VE1ZTV', name: '低', usable: false },
            ],
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTW',
            key: 'custom_field_008',
            display_name: '担当取引先',
            type: 'partner',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTX',
            key: 'custom_field_009',
            display_name: '担当メンバー',
            type: 'member',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTY',
            key: 'custom_field_010',
            display_name: '担当部門',
            type: 'section',
            required: false,
            description: null,
          },
          {
            id: '01JPP4FD1CVQWCDSWA90VE1ZTZ',
            key: 'custom_field_011',
            display_name: '関連商品',
            type: 'master_item',
            required: false,
            description: null,
          },
        ],
      },
    },
  },
}
export const PurchaseOrderIndexResponseResponse = {
  description: '発注一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { purchase_orders: Type.Array(PurchaseOrderDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const PurchaseOrderCreateResponseResponse = {
  description: '発注登録のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PurchaseOrderMinimalResponseSchema)),
    },
  },
}
export const PurchaseOrderUpdateResponseResponse = {
  description: '発注更新のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PurchaseOrderMinimalResponseSchema)),
    },
  },
}
export const PurchaseOrderCancellationResponseResponse = {
  description: '発注取消のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PurchaseOrderMinimalResponseSchema)),
    },
  },
}
export const QuotationIndexResponseResponse = {
  description: '見積一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { quotations: Type.Array(QuotationListItemSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const QuotationCreateResponseResponse = {
  description: '見積登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(QuotationMinimalResponseSchema)) },
  },
}
export const QuotationUpdateResponseResponse = {
  description: '見積更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(QuotationMinimalResponseSchema)) },
  },
}
export const QuotationCancellationResponseResponse = {
  description: '見積取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(QuotationMinimalResponseSchema)) },
  },
}
export const SalesOrderIndexResponseResponse = {
  description: '受注一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { sales_orders: Type.Array(SalesOrderDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const SalesOrderCreateResponseResponse = {
  description: '受注登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SalesOrderMinimalResponseSchema)) },
  },
}
export const SalesOrderUpdateResponseResponse = {
  description: '受注更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SalesOrderMinimalResponseSchema)) },
  },
}
export const SalesOrderCancelResponseResponse = {
  description: '受注取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SalesOrderMinimalResponseSchema)) },
  },
}
export const DeliveryIndexResponseResponse = {
  description: '納品一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { deliveries: Type.Array(DeliveryDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const DeliveryCreateResponseResponse = {
  description: '納品登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeliveryMinimalResponseSchema)) },
  },
}
export const DeliveryUpdateResponseResponse = {
  description: '納品更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeliveryMinimalResponseSchema)) },
  },
}
export const DeliveryCancelResponseResponse = {
  description: '納品取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeliveryMinimalResponseSchema)) },
  },
}
export const SalesIndexResponseResponse = {
  description: '売上一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { sales: Type.Array(SaleDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const SaleCreateResponseResponse = {
  description: '売上登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SaleMinimalResponseSchema)) },
  },
}
export const SaleUpdateResponseResponse = {
  description: '売上更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SaleMinimalResponseSchema)) },
  },
}
export const SaleCancelResponseResponse = {
  description: '売上取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SaleMinimalResponseSchema)) },
  },
}
export const PeriodicSaleListResponseResponse = {
  description: '定期売上一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { periodic_sales: Type.Array(PeriodicSaleDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const PeriodicSaleCreateResponseResponse = {
  description: '定期売上登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PeriodicSaleMinimalResponseSchema)) },
  },
}
export const PeriodicSaleShowResponseResponse = {
  description: '定期売上詳細取得のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            PeriodicSaleDigestSchema,
            Type.Object({
              total_amount_set: AmountSetSchema,
              each_amount_set: AmountSetSchema,
              each_amount_set_rates: Type.Array(AmountSetRateSchema, {
                description: '定期売上単体の税率',
              }),
              customer_order_no: Type.Union([
                Type.String({ description: '顧客注文No.', examples: ['PO-2025-001'] }),
                Type.Null(),
              ]),
              recurrence_rule: RecurrenceRuleSchema,
              next_sales_on: Type.Union([
                Type.String({
                  format: 'date',
                  description: '次回売上予定日',
                  examples: ['2025-05-31'],
                }),
                Type.Null(),
              ]),
              lines: Type.Array(PeriodicSaleLineDetailSchema, {
                description: '定期売上明細リスト',
              }),
              billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
              bills_on_rule: Type.Union([ScheduledDateRuleSchema, Type.Null()]),
              invoice_template_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '請求書テンプレート名称',
                    examples: ['デフォルトテンプレート'],
                  }),
                  Type.Null(),
                ]),
              ),
              invoice_subject: Type.Optional(
                Type.Union([
                  Type.String({ description: '請求書件名', examples: ['月額保守費用'] }),
                  Type.Null(),
                ]),
              ),
              collects_on_rule: Type.Union([ScheduledDateRuleSchema, Type.Null()]),
              collection_method_type: CollectionMethodTypeWithNoneSchema,
            }),
          ]),
        ),
      ),
    },
  },
}
export const PeriodicSaleUpdateResponseResponse = {
  description: '定期売上更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PeriodicSaleMinimalResponseSchema)) },
  },
}
export const SalesEntryListResponseResponse = {
  description: '売上計上状況一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { sales_entries: Type.Array(SalesEntrySchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const PeriodicSaleCancelResponseResponse = {
  description: '定期売上取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PeriodicSaleMinimalResponseSchema)) },
  },
}
export const SalesScheduleIndexResponseResponse = {
  description: '売上予定一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              sales_schedules: Type.Array(SalesScheduleDigestSchema, {
                description: '売上予定一覧',
              }),
              meta: PaginationMetaSchema,
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const SalesScheduleShowResponseResponse = {
  description: '売上予定詳細取得のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SalesScheduleDetailSchema)) },
  },
}
export const SalesScheduleShowSeeOtherResponseResponse = {
  description:
    '売上予定は既に計上されています。Locationヘッダーに計上された売上の詳細情報APIのURLが含まれます。',
  headers: {
    Location: {
      required: true,
      description: '計上された売上詳細取得APIのURL',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'uri' }))),
    },
  },
}
export const SalesScheduleDeleteResponseResponse = {
  description: '売上予定削除のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SalesScheduleMinimalResponseSchema)),
    },
  },
}
export const SalesScheduleUpdateResponseResponse = {
  description: '売上予定更新のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SalesScheduleMinimalResponseSchema)),
    },
  },
}
export const SalesScheduleActualizationResponseResponse = {
  description: '売上予定計上のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(SalesScheduleActualizationResultSchema)),
    },
  },
}
export const OtherCostIndexResponseResponse = {
  description: 'その他原価一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { other_costs: Type.Array(OtherCostDetailSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const OtherCostCreateResponseResponse = {
  description: 'その他原価登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OtherCostMinimalResponseSchema)) },
  },
}
export const OtherCostUpdateResponseResponse = {
  description: 'その他原価更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OtherCostMinimalResponseSchema)) },
  },
}
export const OtherCostRestorationResponseResponse = {
  description: 'その他原価復元のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OtherCostMinimalResponseSchema)) },
  },
}
export const OtherCostCancellationResponseResponse = {
  description: 'その他原価取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OtherCostMinimalResponseSchema)) },
  },
}
export const ProcurementIndexResponseResponse = {
  description: '仕入一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { procurements: Type.Array(ProcurementDigestSchema), meta: PaginationMetaSchema },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const ProcurementCreateResponseResponse = {
  description: '仕入登録のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ProcurementMinimalResponseSchema)) },
  },
}
export const ProcurementUpdateResponseResponse = {
  description: '仕入更新のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ProcurementMinimalResponseSchema)) },
  },
}
export const ProcurementCancellationResponseResponse = {
  description: '仕入取消のレスポンス',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ProcurementMinimalResponseSchema)) },
  },
}
export const AdvanceReceiptIndexResponseResponse = {
  description: '前受金一覧のレスポンス',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              advance_receipts: Type.Array(AdvanceReceiptDigestSchema, {
                description: '前受金一覧',
              }),
              meta: PaginationMetaSchema,
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const AdvanceReceiptCreateResponseResponse = {
  description: '前受金登録のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema)),
    },
  },
}
export const AdvanceReceiptUpdateResponseResponse = {
  description: '前受金更新のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema)),
    },
  },
}
export const AdvanceReceiptCancelResponseResponse = {
  description: '前受金取消のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema)),
    },
  },
}
export const AdvanceReceiptReductionResponseResponse = {
  description: '前受金取崩のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AdvanceReceiptReductionResultSchema)),
    },
  },
}
export const AdvanceReceiptPeriodicReductionResponseResponse = {
  description: '前受金取崩（定期売上登録）のレスポンス',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AdvanceReceiptPeriodicReductionResultSchema)),
    },
  },
}
