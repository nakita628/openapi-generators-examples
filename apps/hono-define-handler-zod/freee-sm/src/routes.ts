import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmployeeSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '従業員ID', examples: [101] }),
    display_name: z.string().meta({ description: '従業員名', examples: ['田中太郎'] }),
  })
  .meta({ description: '社内担当者' })

export type Employee = z.infer<typeof EmployeeSchema>

export const MemberSchema = z
  .strictObject({
    id: z
      .string()
      .length(26)
      .meta({ description: 'メンバーID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    display_name: z.string().meta({ description: 'メンバー名', examples: ['山田花子'] }),
  })
  .meta({ description: '社内担当者' })

export type Member = z.infer<typeof MemberSchema>

export const PartnerSchema = z.strictObject({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '取引先ID', examples: [1001] }),
  name: z.string().meta({ description: '取引先名', examples: ['株式会社サンプル'] }),
  code: z
    .string()
    .nullable()
    .meta({ description: '取引先コード', examples: ['P-001'] })
    .exactOptional(),
})

export type Partner = z.infer<typeof PartnerSchema>

export const SalesProgressionSchema = z
  .strictObject({
    id: z.string().meta({ description: '受注確度ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: z.string().meta({ description: '受注確度名称', examples: ['B'] }),
  })
  .nullable()
  .meta({ description: '受注確度' })

export type SalesProgression = z.infer<typeof SalesProgressionSchema>

export const BusinessPhaseSchema = z
  .strictObject({
    id: z.string().meta({ description: 'フェーズID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: z.string().meta({ description: 'フェーズ名称', examples: ['引き合い'] }),
  })
  .nullable()
  .meta({ description: '案件フェーズ' })

export type BusinessPhase = z.infer<typeof BusinessPhaseSchema>

export const ReportingSectionSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '部門ID', examples: [67890] }),
    name: z.string().meta({ description: '部門名', examples: ['開発部'] }),
  })
  .nullable()
  .meta({ description: '担当部門' })

export type ReportingSection = z.infer<typeof ReportingSectionSchema>

export const BusinessDigestSchema = z.strictObject({
  id: z.string().meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  name: z.string().meta({ description: '案件名称', examples: ['サンプル案件'] }),
  business_date: z.iso
    .date()
    .nullable()
    .meta({ description: '案件登録日', examples: ['2025-04-01'] })
    .exactOptional(),
  charge_employee: EmployeeSchema.nullable().exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  code: z.string().meta({ description: '案件コード', examples: ['B-0000000003'] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  closed: z.boolean().meta({ description: 'ロック状態', examples: [false] }),
  customer: PartnerSchema.nullable().meta({ description: '顧客' }).exactOptional(),
  sales_progression: SalesProgressionSchema.exactOptional(),
  scheduled_completion_date: z.iso
    .date()
    .nullable()
    .meta({ description: '完了予定日', examples: ['2025-06-30'] })
    .exactOptional(),
  completion_date: z.iso
    .date()
    .nullable()
    .meta({ description: '完了日', examples: ['2025-06-15'] })
    .exactOptional(),
  business_phase: BusinessPhaseSchema.exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
})

export type BusinessDigest = z.infer<typeof BusinessDigestSchema>

export const PaginationMetaSchema = z.strictObject({
  limit_value: z
    .int32()
    .max(2147483647)
    .meta({ description: '現在の1ページあたりの件数', examples: [50] }),
  current_offset: z
    .int32()
    .max(2147483647)
    .meta({ description: '現在のオフセット件数', examples: [0] }),
  next_offset: z
    .int32()
    .max(2147483647)
    .nullable()
    .meta({ description: '次のオフセット（存在しない場合はnull）', examples: [50] })
    .exactOptional(),
  prev_offset: z
    .int32()
    .max(2147483647)
    .nullable()
    .meta({ description: '前のオフセット（存在しない場合はnull）', examples: [0] })
    .exactOptional(),
  total_count: z
    .int32()
    .max(2147483647)
    .meta({ description: '現在のフィルタ条件での総件数', examples: [200] }),
})

export type PaginationMeta = z.infer<typeof PaginationMetaSchema>

export const ProductErrorSchema = z
  .looseObject({
    status_code: z
      .int()
      .min(400)
      .max(599)
      .meta({ description: 'HTTPステータスコード', examples: [404] }),
    errors: z
      .array(
        z.strictObject({
          codes: z
            .array(z.string().meta({ examples: ['company_not_found'] }))
            .max(1)
            .meta({ description: 'エラーコード' }),
          messages: z
            .array(z.string().meta({ examples: ['事業所が見つかりませんでした。'] }))
            .meta({ description: 'エラーメッセージ' }),
        }),
      )
      .max(1)
      .meta({ description: 'エラーの詳細' }),
  })
  .meta({ description: 'エラー' })

export type ProductError = z.infer<typeof ProductErrorSchema>

export const AuthErrorSchema = z
  .strictObject({
    message: z
      .string()
      .meta({ description: 'エラーメッセージ', examples: ['ログインをして下さい'] })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'エラーコード', examples: ['invalid_access_token'] })
      .exactOptional(),
  })
  .meta({ description: '認証エラー' })

export type AuthError = z.infer<typeof AuthErrorSchema>

export const WithCompanyIdSchema = z.strictObject({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '事業所ID', examples: [1] }),
})

export type WithCompanyId = z.infer<typeof WithCompanyIdSchema>

export const ChargeEmployeeIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(0n).max(9223372036854775808n))
  .nullable()
  .meta({
    description:
      '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
    examples: [101],
  })

export type ChargeEmployeeId = z.infer<typeof ChargeEmployeeIdSchema>

export const ChargeMemberIdSchema = z
  .string()
  .length(26)
  .nullable()
  .meta({
    description:
      '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
  })

export type ChargeMemberId = z.infer<typeof ChargeMemberIdSchema>

export const CustomerIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(1n).max(9223372036854775808n))
  .nullable()
  .meta({ description: '顧客の取引先ID', examples: [1001] })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const ReportingSectionIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(1n).max(9223372036854775808n))
  .nullable()
  .meta({ description: '担当部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })

export type ReportingSectionId = z.infer<typeof ReportingSectionIdSchema>

export const InternalMemoSchema = z
  .string()
  .max(2000)
  .nullable()
  .meta({ description: '社内メモ', examples: ['重要案件のため優先対応'] })

export type InternalMemo = z.infer<typeof InternalMemoSchema>

export const BusinessRequestBaseSchema = z.strictObject({
  name: z
    .string()
    .max(100)
    .meta({ description: '案件名称', examples: ['サンプル案件'] })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(50)
    .meta({
      description:
        '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
      examples: ['B-0000000001'],
    })
    .exactOptional(),
  business_date: z.iso
    .date()
    .nullable()
    .meta({ description: '案件登録日', examples: ['2025-04-01'] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  customer_id: CustomerIdSchema.exactOptional(),
  prospect_sales_order: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .default(0n)
    .meta({ description: '受注見込', examples: [6000000] })
    .exactOptional(),
  sales_progression_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '受注確度ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  scheduled_completion_date: z.iso
    .date()
    .nullable()
    .meta({ description: '完了予定日', examples: ['2025-06-30'] })
    .exactOptional(),
  completion_date: z.iso
    .date()
    .nullable()
    .meta({ description: '完了日', examples: ['2025-06-15'] })
    .exactOptional(),
  business_phase_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件フェーズID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  common_business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({
      description:
        '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    })
    .exactOptional(),
  custom_fields: z
    .array(
      z.object({
        definition_id: z
          .string()
          .length(26)
          .meta({ description: 'カスタム項目ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        value: z
          .union([z.string(), z.number()])
          .nullable()
          .meta({ description: 'カスタム項目の値', examples: ['サンプル値'] }),
      }),
    )
    .nullable()
    .meta({
      description: 'カスタム項目',
      examples: [
        [
          { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM', value: 'PJ-123456' },
          { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN', value: 234 },
        ],
      ],
    })
    .exactOptional(),
})

export type BusinessRequestBase = z.infer<typeof BusinessRequestBaseSchema>

export const BusinessMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
})

export type BusinessMinimalResponse = z.infer<typeof BusinessMinimalResponseSchema>

export const CustomFieldPartnerValueSchema = z
  .strictObject({
    type: z.literal('partner').meta({ description: 'マスタ型の種別', examples: ['partner'] }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '取引先ID', examples: [1001] }),
    name: z.string().meta({ description: '取引先名', examples: ['サンプル取引先'] }),
    code: z
      .string()
      .nullable()
      .meta({ description: '取引先コード', examples: ['P-001'] })
      .exactOptional(),
  })
  .meta({ description: '取引先型カスタム項目の値' })

export type CustomFieldPartnerValue = z.infer<typeof CustomFieldPartnerValueSchema>

export const CustomFieldSectionValueSchema = z
  .strictObject({
    type: z.literal('section').meta({ description: 'マスタ型の種別', examples: ['section'] }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '部門ID', examples: [67890] }),
    name: z.string().meta({ description: '部門名', examples: ['サンプル部門'] }),
  })
  .meta({ description: '部門型カスタム項目の値' })

export type CustomFieldSectionValue = z.infer<typeof CustomFieldSectionValueSchema>

export const CustomFieldMasterItemValueSchema = z
  .strictObject({
    type: z
      .literal('master_item')
      .meta({ description: 'マスタ型の種別', examples: ['master_item'] }),
    id: z.string().meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: z.string().meta({ description: '商品名', examples: ['サンプル商品'] }),
    code: z
      .string()
      .nullable()
      .meta({ description: '商品コード', examples: ['I-001'] })
      .exactOptional(),
  })
  .meta({ description: '商品型カスタム項目の値' })

export type CustomFieldMasterItemValue = z.infer<typeof CustomFieldMasterItemValueSchema>

export const CustomFieldMemberValueSchema = z
  .strictObject({
    type: z.literal('member').meta({ description: 'マスタ型の種別', examples: ['member'] }),
    id: z.string().meta({ description: 'メンバーID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: z.string().meta({ description: 'メンバー名', examples: ['サンプルメンバー'] }),
  })
  .meta({ description: 'メンバー型カスタム項目の値' })

export type CustomFieldMemberValue = z.infer<typeof CustomFieldMemberValueSchema>

export const CustomFieldMasterValueSchema = z
  .xor([
    z.intersection(CustomFieldPartnerValueSchema, z.object({ type: z.literal('partner') })),
    z.intersection(CustomFieldSectionValueSchema, z.object({ type: z.literal('section') })),
    z.intersection(CustomFieldMasterItemValueSchema, z.object({ type: z.literal('master_item') })),
    z.intersection(CustomFieldMemberValueSchema, z.object({ type: z.literal('member') })),
  ])
  .meta({ description: 'マスタ型カスタム項目の値' })

export type CustomFieldMasterValue = z.infer<typeof CustomFieldMasterValueSchema>

export const CustomFieldSchema = z
  .strictObject({
    value: z
      .union([z.string(), z.number(), CustomFieldMasterValueSchema])
      .nullable()
      .meta({
        description:
          'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
        examples: ['サンプル値'],
      }),
    definition_id: z
      .string()
      .length(26)
      .meta({ description: 'カスタム項目定義ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    definition_name: z
      .string()
      .meta({ description: 'カスタム項目定義名', examples: ['カスタム項目1'] }),
  })
  .meta({ description: 'カスタム項目' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const BusinessDetailSchema = z.intersection(
  BusinessDigestSchema,
  z.strictObject({
    common_business_id: z
      .string()
      .nullable()
      .meta({ description: '案件マスタID（ULID形式）', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    actual_profit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '粗利(実績)', examples: [1000000] })
      .exactOptional(),
    sales_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '売上合計金額(税抜)', examples: [5000000] })
      .exactOptional(),
    procurement_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '仕入合計金額(税抜)', examples: [3000000] })
      .exactOptional(),
    other_cost_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: 'その他原価実績', examples: [1000000] })
      .exactOptional(),
    prospect_sales_order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '受注見込', examples: [6000000] })
      .exactOptional(),
    prospect_purchase_order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '発注見込', examples: [3500000] })
      .exactOptional(),
    prospect_other_cost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: 'その他費用見込', examples: [1200000] })
      .exactOptional(),
    quotation_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '見積合計金額(税抜)', examples: [5500000] })
      .exactOptional(),
    sales_order_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '受注合計金額(税抜)', examples: [5200000] })
      .exactOptional(),
    delivered_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '納品確定金額(税抜)', examples: [4800000] })
      .exactOptional(),
    bill_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '請求合計金額(税抜)', examples: [4800000] })
      .exactOptional(),
    purchase_order_totals_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '発注合計金額(税抜)', examples: [3200000] })
      .exactOptional(),
    actual_other_cost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: 'その他費用実績', examples: [900000] })
      .exactOptional(),
    prospect_profit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '粗利(見込)', examples: [1300000] })
      .exactOptional(),
    budget_profit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '受発注差額(税抜)', examples: [1500000] })
      .exactOptional(),
    margin_actual_rate_percent: z
      .float32()
      .nullable()
      .meta({ description: '粗利率実績', examples: [20.5] })
      .exactOptional(),
    budget_total_labor_cost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({
        description: '人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
        examples: [2000000],
      })
      .exactOptional(),
    actual_total_labor_cost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({
        description: '人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
        examples: [1800000],
      })
      .exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    custom_fields: z.array(CustomFieldSchema).meta({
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
  }),
)

export type BusinessDetail = z.infer<typeof BusinessDetailSchema>

export const ReportingSectionIdsSchema = z.array(
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ examples: [67890] }),
)

export type ReportingSectionIds = z.infer<typeof ReportingSectionIdsSchema>

export const DatePeriodSchema = z
  .strictObject({
    from: z.iso.date().meta({ description: '開始日', examples: ['2025-04-01'] }),
    to: z.iso.date().meta({ description: '終了日', examples: ['2025-06-30'] }),
  })
  .meta({ description: '発生予定期間' })

export type DatePeriod = z.infer<typeof DatePeriodSchema>

export const BusinessSchema = z
  .strictObject({
    id: z.string().meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    code: z.string().meta({ description: '案件コード', examples: ['B-001'] }),
    name: z.string().meta({ description: '案件名', examples: ['サンプル案件'] }),
    closed: z.boolean().meta({ description: 'ロック状態', examples: [false] }),
  })
  .nullable()
  .meta({ description: '案件' })

export type Business = z.infer<typeof BusinessSchema>

export const CostBudgetBaseSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '原価予算ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  cost_budget_no: z.string().meta({ description: '原価予算No.', examples: ['CB-0001'] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  type: z
    .enum(['procurement', 'external_procurement', 'other_cost'])
    .meta({
      description:
        '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
      examples: ['procurement'],
    }),
  amount_excluding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(-999999999999n).max(999999999999n))
    .meta({ description: '税抜金額', examples: [100000] }),
  date_period: DatePeriodSchema,
  business: BusinessSchema.exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({ description: '備考', examples: ['備考テキスト'] })
    .exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
})

export type CostBudgetBase = z.infer<typeof CostBudgetBaseSchema>

export const MasterItemDetailSchema = z
  .strictObject({
    id: z.string().meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    code: z
      .string()
      .nullable()
      .meta({ description: '商品コード', examples: ['P-001'] })
      .exactOptional(),
    name: z.string().meta({ description: '商品名', examples: ['パンフレットA4'] }),
  })
  .nullable()
  .meta({ description: '商品情報' })

export type MasterItemDetail = z.infer<typeof MasterItemDetailSchema>

export const DealLineTypeDetailSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    name: z.string().meta({ description: '明細取引タイプ名', examples: ['課税売上10%'] }),
  })
  .meta({ description: '明細取引タイプ' })

export type DealLineTypeDetail = z.infer<typeof DealLineTypeDetailSchema>

export const TaxTypeDetailSchema = z
  .strictObject({
    code: z
      .int32()
      .max(2147483647)
      .meta({
        description: '税区分コード<br>※freee会計 APIで参照可能な税区分のコードです',
        examples: [10],
      }),
    name: z.string().meta({ description: '税区分名', examples: ['課税売上10%'] }),
  })
  .nullable()
  .meta({ description: '税区分' })

export type TaxTypeDetail = z.infer<typeof TaxTypeDetailSchema>

export const AccountItemSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '勘定科目ID', examples: [12345] }),
    name: z.string().meta({ description: '勘定科目名', examples: ['仕入高'] }),
  })
  .meta({ description: '勘定科目' })

export type AccountItem = z.infer<typeof AccountItemSchema>

export const MemoTagDetailSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: 'メモタグID', examples: [3001] }),
    name: z.string().meta({ description: 'メモタグ名', examples: ['重要案件'] }),
  })
  .meta({ description: 'メモタグ' })

export type MemoTagDetail = z.infer<typeof MemoTagDetailSchema>

export const ItemTagDetailSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '会計品目タグID', examples: [2001] }),
    name: z.string().meta({ description: '会計品目タグ名', examples: ['印刷物'] }),
  })
  .nullable()
  .meta({ description: '会計品目タグ' })

export type ItemTagDetail = z.infer<typeof ItemTagDetailSchema>

export const SegmentTagSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: 'セグメントタグID', examples: [12345] }),
    name: z.string().meta({ description: 'セグメントタグ名', examples: ['プロジェクトA'] }),
  })
  .nullable()
  .meta({ description: 'セグメントタグ' })

export type SegmentTag = z.infer<typeof SegmentTagSchema>

export const AccountingReportingSectionDetailSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '部門ID', examples: [1001] }),
    name: z.string().meta({ description: '部門名', examples: ['営業部'] }),
  })
  .nullable()
  .meta({ description: '会計計上部門' })

export type AccountingReportingSectionDetail = z.infer<
  typeof AccountingReportingSectionDetailSchema
>

export const ProcurementCostBudgetSchema = z
  .intersection(
    CostBudgetBaseSchema,
    z.strictObject({
      type: z.literal('procurement').exactOptional(),
      supplier: PartnerSchema.nullable().meta({ description: '仕入先' }).exactOptional(),
      payment_partner: PartnerSchema.nullable().meta({ description: '支払先' }).exactOptional(),
      master_item: MasterItemDetailSchema.meta({ description: '商品' }).exactOptional(),
      deal_line_type: DealLineTypeDetailSchema.meta({ description: '明細取引タイプ' }),
      quantity: z.number().meta({ description: '数量', examples: [10] }),
      uom_name: z
        .string()
        .nullable()
        .meta({ description: '単位', examples: ['個'] })
        .exactOptional(),
      unit_price: z
        .number()
        .min(-999999999999)
        .max(999999999999)
        .meta({ description: '単価', examples: [1000] }),
      tax_division: TaxTypeDetailSchema.meta({ description: '税区分' }),
      account_item: AccountItemSchema.meta({ description: '勘定科目' }),
      memo_tags: z
        .array(MemoTagDetailSchema)
        .nullable()
        .meta({ description: 'メモタグ' })
        .exactOptional(),
      item_tag: ItemTagDetailSchema.nullable()
        .meta({ description: '会計品目タグ' })
        .exactOptional(),
      segment_tag_1: SegmentTagSchema.meta({ description: 'セグメントタグ1' }).exactOptional(),
      segment_tag_2: SegmentTagSchema.meta({ description: 'セグメントタグ2' }).exactOptional(),
      segment_tag_3: SegmentTagSchema.meta({ description: 'セグメントタグ3' }).exactOptional(),
      accounting_reporting_section: AccountingReportingSectionDetailSchema.meta({
        description: '会計計上部門',
      }).exactOptional(),
    }),
  )
  .meta({ description: '原価予算 (仕入)' })

export type ProcurementCostBudget = z.infer<typeof ProcurementCostBudgetSchema>

export const BasicCostBudgetSchema = z
  .intersection(
    CostBudgetBaseSchema,
    z.strictObject({ type: z.enum(['external_procurement', 'other_cost']).exactOptional() }),
  )
  .meta({ description: '原価予算 (外部仕入・その他原価)' })

export type BasicCostBudget = z.infer<typeof BasicCostBudgetSchema>

export const CostBudgetDetailSchema = z
  .xor([
    z.intersection(
      BasicCostBudgetSchema,
      z.object({ type: z.enum(['external_procurement', 'other_cost']) }),
    ),
    z.intersection(ProcurementCostBudgetSchema, z.object({ type: z.literal('procurement') })),
  ])
  .meta({ description: '原価予算詳細' })

export type CostBudgetDetail = z.infer<typeof CostBudgetDetailSchema>

export const CostBudgetRequestBaseSchema = z
  .strictObject({
    business_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    period_from_date: z.iso
      .date()
      .meta({ description: '期間開始日', examples: ['2025-04-01'] })
      .exactOptional(),
    period_to_date: z.iso
      .date()
      .meta({ description: '期間終了日', examples: ['2025-06-30'] })
      .exactOptional(),
    memo: z
      .string()
      .nullable()
      .meta({ description: '備考', examples: ['備考テキスト'] })
      .exactOptional(),
    charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
    charge_member_id: ChargeMemberIdSchema.exactOptional(),
    reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '担当部門ID', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: '原価予算リクエスト共通' })

export type CostBudgetRequestBase = z.infer<typeof CostBudgetRequestBaseSchema>

export const ProcurementCostBudgetRequestPropertiesSchema = z
  .object({
    supplier_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '仕入先の取引先ID', examples: [1001] })
      .exactOptional(),
    payment_partner_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '支払先の取引先ID', examples: [1002] })
      .exactOptional(),
    quantity: z
      .float32()
      .min(-99999999)
      .max(99999999)
      .meta({ description: '数量', examples: [10] })
      .exactOptional(),
    unit_price: z
      .float32()
      .min(-999999999999)
      .max(999999999999)
      .meta({ description: '単価', examples: [10] })
      .exactOptional(),
    uom_name: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    accounting_reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計計上部門ID', examples: [1] })
      .exactOptional(),
    item_tag_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計品目タグID', examples: [2001] })
      .exactOptional(),
    memo_tag_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [3001] }),
      )
      .nullable()
      .meta({ description: 'メモタグID' })
      .exactOptional(),
    segment_tag_1_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ1のID', examples: [12345] })
      .exactOptional(),
    segment_tag_2_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ2のID', examples: [12345] })
      .exactOptional(),
    segment_tag_3_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ3のID', examples: [12345] })
      .exactOptional(),
  })
  .meta({ description: '原価予算リクエスト 仕入固有プロパティ' })

export type ProcurementCostBudgetRequestProperties = z.infer<
  typeof ProcurementCostBudgetRequestPropertiesSchema
>

export const ProcurementCostBudgetCreateRequestSchema = z
  .intersection(
    z.intersection(CostBudgetRequestBaseSchema, ProcurementCostBudgetRequestPropertiesSchema),
    z
      .strictObject({ type: z.literal('procurement') })
      .refine((val) =>
        ['period_from_date', 'period_to_date', 'quantity', 'unit_price', 'deal_line_type_id'].every(
          (key) => Object.hasOwn(val, key),
        ),
      ),
  )
  .meta({ description: '原価予算登録リクエスト (仕入)' })

export type ProcurementCostBudgetCreateRequest = z.infer<
  typeof ProcurementCostBudgetCreateRequestSchema
>

export const BasicCostBudgetRequestPropertiesSchema = z
  .strictObject({
    amount_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .meta({ description: '税抜金額', examples: [10000] })
      .exactOptional(),
  })
  .meta({ description: '原価予算リクエスト 外部仕入・その他原価固有プロパティ' })

export type BasicCostBudgetRequestProperties = z.infer<
  typeof BasicCostBudgetRequestPropertiesSchema
>

export const BasicCostBudgetCreateRequestSchema = z
  .intersection(
    z.intersection(CostBudgetRequestBaseSchema, BasicCostBudgetRequestPropertiesSchema),
    z
      .looseObject({ type: z.enum(['external_procurement', 'other_cost']) })
      .refine((val) =>
        ['period_from_date', 'period_to_date', 'amount_excluding_tax'].every((key) =>
          Object.hasOwn(val, key),
        ),
      ),
  )
  .meta({ description: '原価予算登録リクエスト (外部仕入・その他原価)' })

export type BasicCostBudgetCreateRequest = z.infer<typeof BasicCostBudgetCreateRequestSchema>

export const CostBudgetCreateRequestDetailSchema = z
  .xor([
    z.intersection(
      BasicCostBudgetCreateRequestSchema,
      z.object({ type: z.enum(['external_procurement', 'other_cost']) }),
    ),
    z.intersection(
      ProcurementCostBudgetCreateRequestSchema,
      z.object({ type: z.literal('procurement') }),
    ),
  ])
  .meta({ description: '原価予算登録リクエスト' })

export type CostBudgetCreateRequestDetail = z.infer<typeof CostBudgetCreateRequestDetailSchema>

export const CostBudgetMinimalResponseSchema = z
  .strictObject({
    id: z
      .string()
      .length(26)
      .meta({ description: '原価予算ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
  })
  .meta({ description: '原価予算登録・更新・取消のレスポンス' })

export type CostBudgetMinimalResponse = z.infer<typeof CostBudgetMinimalResponseSchema>

export const BusinessPhase2Schema = z.strictObject({
  id: z.string().meta({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  name: z.string().meta({ description: '名称', examples: ['引き合い'] }),
})

export type BusinessPhase2 = z.infer<typeof BusinessPhase2Schema>

export const SalesProgression2Schema = z.strictObject({
  id: z.string().meta({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  name: z.string().meta({ description: '名称', examples: ['A'] }),
})

export type SalesProgression2 = z.infer<typeof SalesProgression2Schema>

export const MasterItemSchema = z.strictObject({
  id: z.string().meta({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  code: z.string().meta({ description: '商品コード', examples: ['ITEM-001'] }),
  name: z.string().meta({ description: '商品名', examples: ['サンプル商品'] }),
  display_name: z.string().meta({ description: '表示名', examples: ['サンプル商品（表示用）'] }),
  uom_name: z
    .string()
    .nullable()
    .meta({ description: '単位', examples: ['個'] })
    .exactOptional(),
  unit_price: z
    .float32()
    .nullable()
    .meta({ description: '単価', examples: [1000] })
    .exactOptional(),
  tax_code: z
    .int32()
    .max(2147483647)
    .nullable()
    .meta({ description: '税区分', examples: [128] })
    .exactOptional(),
  item_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .nullable()
    .meta({ description: '会計品目タグID', examples: [2001] })
    .exactOptional(),
  memo_tag_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().max(9223372036854775808n))
        .meta({ examples: [3001] }),
    )
    .meta({ description: 'メモタグID' }),
  quantity: z
    .float32()
    .nullable()
    .meta({ description: '標準数量', examples: [10] })
    .exactOptional(),
  account_item_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .nullable()
    .meta({ description: '勘定科目ID', examples: [12345] })
    .exactOptional(),
  reduced: z
    .boolean()
    .nullable()
    .meta({ description: '軽減税率対象フラグ', examples: [false] })
    .exactOptional(),
})

export type MasterItem = z.infer<typeof MasterItemSchema>

export const DealLineTypeSchema = z.strictObject({
  id: z.string().meta({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  code: z
    .string()
    .nullable()
    .meta({ description: 'コード', examples: ['LT-0000000001'] })
    .exactOptional(),
  name: z.string().meta({ description: '名称', examples: ['課税売上'] }),
  type: z.enum(['sales', 'procurement']).meta({ description: '利用区分', examples: ['sales'] }),
  account_item_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '勘定科目ID', examples: [12345] }),
  tax_code: z
    .int32()
    .max(2147483647)
    .meta({ description: '税区分', examples: [128] }),
  reduced: z.boolean().meta({ description: '軽減税率対象フラグ', examples: [false] }),
  is_default: z.boolean().meta({ description: '既定フラグ', examples: [false] }),
})

export type DealLineType = z.infer<typeof DealLineTypeSchema>

export const Employee2Schema = z.strictObject({
  id: z.int().meta({ description: 'ID', examples: [101] }),
  num: z
    .string()
    .nullable()
    .meta({ description: '従業員番号', examples: ['A001'] })
    .exactOptional(),
  display_name: z.string().meta({ description: '表示名', examples: ['山田太郎'] }),
})

export type Employee2 = z.infer<typeof Employee2Schema>

export const MasterMemberSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: 'メンバーID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  num: z.string().meta({ description: '従業員番号。未設定の場合は空文字。', examples: ['A001'] }),
  display_name: z
    .string()
    .meta({
      description:
        '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
      examples: ['山田太郎'],
    }),
})

export type MasterMember = z.infer<typeof MasterMemberSchema>

export const CustomFieldDefinitionBaseSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'カスタム項目定義のID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  key: z.string().meta({ description: 'カスタム項目定義のキー', examples: ['custom_field_001'] }),
  display_name: z.string().meta({ description: '表示名', examples: ['プロジェクトコード'] }),
  type: z
    .enum([
      'text',
      'textarea',
      'amount',
      'quantity',
      'number',
      'date',
      'enum',
      'partner',
      'section',
      'master_item',
      'member',
    ])
    .meta({
      description:
        'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
      examples: ['text'],
    }),
  required: z.boolean().meta({ description: '必須項目かどうか', examples: [false] }),
  description: z
    .string()
    .nullable()
    .meta({ description: '項目の説明', examples: ['プロジェクトを識別するためのコード'] })
    .exactOptional(),
})

export type CustomFieldDefinitionBase = z.infer<typeof CustomFieldDefinitionBaseSchema>

export const TextCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('text').meta({ examples: ['text'] }) }),
)

export type TextCustomFieldDefinition = z.infer<typeof TextCustomFieldDefinitionSchema>

export const TextareaCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('textarea').meta({ examples: ['textarea'] }) }),
)

export type TextareaCustomFieldDefinition = z.infer<typeof TextareaCustomFieldDefinitionSchema>

export const AmountCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('amount').meta({ examples: ['amount'] }) }),
)

export type AmountCustomFieldDefinition = z.infer<typeof AmountCustomFieldDefinitionSchema>

export const QuantityCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('quantity').meta({ examples: ['quantity'] }) }),
)

export type QuantityCustomFieldDefinition = z.infer<typeof QuantityCustomFieldDefinitionSchema>

export const NumberCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({
    type: z.literal('number').meta({ examples: ['number'] }),
    unit: z
      .string()
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
  }),
)

export type NumberCustomFieldDefinition = z.infer<typeof NumberCustomFieldDefinitionSchema>

export const DateCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('date').meta({ examples: ['date'] }) }),
)

export type DateCustomFieldDefinition = z.infer<typeof DateCustomFieldDefinitionSchema>

export const EnumCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({
    type: z.literal('enum').meta({ examples: ['enum'] }),
    enumerations: z
      .array(
        z.strictObject({
          id: z.string().meta({ description: 'ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          name: z.string().meta({ description: '表示名', examples: ['オプション1'] }),
          usable: z
            .boolean()
            .meta({
              description:
                '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
              examples: [true],
            }),
        }),
      )
      .meta({ description: '選択肢' }),
  }),
)

export type EnumCustomFieldDefinition = z.infer<typeof EnumCustomFieldDefinitionSchema>

export const PartnerCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('partner').meta({ examples: ['partner'] }) }),
)

export type PartnerCustomFieldDefinition = z.infer<typeof PartnerCustomFieldDefinitionSchema>

export const SectionCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('section').meta({ examples: ['section'] }) }),
)

export type SectionCustomFieldDefinition = z.infer<typeof SectionCustomFieldDefinitionSchema>

export const MasterItemCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('master_item').meta({ examples: ['master_item'] }) }),
)

export type MasterItemCustomFieldDefinition = z.infer<typeof MasterItemCustomFieldDefinitionSchema>

export const MemberCustomFieldDefinitionSchema = z.intersection(
  CustomFieldDefinitionBaseSchema,
  z.strictObject({ type: z.literal('member').meta({ examples: ['member'] }) }),
)

export type MemberCustomFieldDefinition = z.infer<typeof MemberCustomFieldDefinitionSchema>

export const CustomFieldDefinitionSchema = z.xor([
  z.intersection(TextCustomFieldDefinitionSchema, z.object({ type: z.literal('text') })),
  z.intersection(TextareaCustomFieldDefinitionSchema, z.object({ type: z.literal('textarea') })),
  z.intersection(AmountCustomFieldDefinitionSchema, z.object({ type: z.literal('amount') })),
  z.intersection(QuantityCustomFieldDefinitionSchema, z.object({ type: z.literal('quantity') })),
  z.intersection(NumberCustomFieldDefinitionSchema, z.object({ type: z.literal('number') })),
  z.intersection(DateCustomFieldDefinitionSchema, z.object({ type: z.literal('date') })),
  z.intersection(EnumCustomFieldDefinitionSchema, z.object({ type: z.literal('enum') })),
  z.intersection(PartnerCustomFieldDefinitionSchema, z.object({ type: z.literal('partner') })),
  z.intersection(SectionCustomFieldDefinitionSchema, z.object({ type: z.literal('section') })),
  z.intersection(
    MasterItemCustomFieldDefinitionSchema,
    z.object({ type: z.literal('master_item') }),
  ),
  z.intersection(MemberCustomFieldDefinitionSchema, z.object({ type: z.literal('member') })),
])

export type CustomFieldDefinition = z.infer<typeof CustomFieldDefinitionSchema>

export const ProcurementStatusSchema = z
  .enum(['not_sold', 'partially_sold', 'sold'])
  .meta({
    description: '仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
    examples: ['not_sold'],
  })

export type ProcurementStatus = z.infer<typeof ProcurementStatusSchema>

export const PaymentStatusSchema = z
  .enum(['none', 'not_settled', 'partially_settled', 'settled'])
  .meta({
    description:
      '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
    examples: ['not_settled'],
  })

export type PaymentStatus = z.infer<typeof PaymentStatusSchema>

export const PaymentMethodTypeSchema = z
  .enum(['transfer', 'cash', 'bill_payable'])
  .meta({
    description: '支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)',
    examples: ['transfer'],
  })

export type PaymentMethodType = z.infer<typeof PaymentMethodTypeSchema>

export const AmountSetSchema = z
  .strictObject({
    excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .meta({ description: '税抜金額', examples: [100000] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .meta({ description: '税額', examples: [10000] }),
    including_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .meta({ description: '税込金額', examples: [110000] }),
  })
  .meta({ description: '金額セット' })

export type AmountSet = z.infer<typeof AmountSetSchema>

export const PurchaseOrderDigestSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '発注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  business: BusinessSchema.exactOptional(),
  purchase_order_no: z.string().meta({ description: '発注No.', examples: ['PO211212-00001'] }),
  branch_no: z
    .int32()
    .nullable()
    .meta({ description: '枝番', examples: [1] })
    .exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '発注タイトル', examples: ['サンプル案件発注の件'] })
    .exactOptional(),
  purchase_order_date: z.iso.date().meta({ description: '発注日', examples: ['2025-04-01'] }),
  procurements_on: z.iso
    .date()
    .nullable()
    .meta({ description: '仕入予定日', examples: ['2025-05-01'] })
    .exactOptional(),
  supplier: PartnerSchema.meta({ description: '仕入先' }),
  is_qualified_invoice_issuer: z
    .boolean()
    .nullable()
    .meta({
      description:
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      examples: [true],
    })
    .exactOptional(),
  delivery_deadline: z.iso
    .date()
    .nullable()
    .meta({ description: '納品期限日', examples: ['2025-06-01'] })
    .exactOptional(),
  delivery_location: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品場所', examples: ['東京都渋谷区'] })
    .exactOptional(),
  purchase_order_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '発注書の備考欄に掲載する内容', examples: ['発注書備考'] })
    .exactOptional(),
  issued: z.boolean().meta({ description: '送付ステータス', examples: [false] }),
  issued_on: z.iso
    .date()
    .nullable()
    .meta({ description: '送付日', examples: ['2025-04-01'] })
    .exactOptional(),
  purchase_order_template: z
    .strictObject({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().max(9223372036854775808n))
        .meta({ description: '発注書テンプレートID', examples: [10001] }),
      name: z
        .string()
        .meta({ description: '発注書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    })
    .nullable()
    .meta({ description: '発注書テンプレート' })
    .exactOptional(),
  purchase_order_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '発注書件名', examples: ['サンプル案件発注の件'] })
    .exactOptional(),
  procurement_status: ProcurementStatusSchema.meta({ description: '仕入ステータス' }),
  recorded_procurement_amount_excluding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '仕入計上済金額(税抜)', examples: [50000] }),
  remaining_procurement_amount_excluding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '仕入残金額(税抜)', examples: [50000] }),
  payment_status: PaymentStatusSchema.meta({ description: '支払ステータス' }),
  payments_on: z.iso
    .date()
    .nullable()
    .meta({ description: '支払予定日', examples: ['2025-06-30'] })
    .exactOptional(),
  payment_method_type: PaymentMethodTypeSchema.meta({ description: '支払方法' }),
  payment_partner: PartnerSchema.meta({ description: '支払先' }),
  charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
})

export type PurchaseOrderDigest = z.infer<typeof PurchaseOrderDigestSchema>

export const DefaultTitleSchema = z
  .enum(['none', 'to_person', 'to_organization'])
  .nullable()
  .meta({ description: '敬称区分 (なし: none, 様: to_person, 御中: to_organization)' })

export type DefaultTitle = z.infer<typeof DefaultTitleSchema>

export const RecipientAddressSchema = z
  .strictObject({
    official_name: z
      .string()
      .nullable()
      .meta({ description: '正式名称', examples: ['株式会社サンプル'] })
      .exactOptional(),
    default_title: DefaultTitleSchema.nullable().meta({ description: '敬称' }).exactOptional(),
    zipcode: z
      .string()
      .nullable()
      .meta({ description: '郵便番号', examples: ['150-0001'] })
      .exactOptional(),
    prefecture_code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
        examples: [12],
      })
      .exactOptional(),
    street_name1: z
      .string()
      .nullable()
      .meta({ description: '住所1', examples: ['渋谷区神宮前1-1-1'] })
      .exactOptional(),
    street_name2: z
      .string()
      .nullable()
      .meta({ description: '住所2', examples: ['サンプルビル3F'] })
      .exactOptional(),
    contact_department: z
      .string()
      .nullable()
      .meta({ description: '連絡先部署', examples: ['営業部'] })
      .exactOptional(),
    contact_name: z
      .string()
      .nullable()
      .meta({ description: '連絡先名', examples: ['山田太郎'] })
      .exactOptional(),
  })
  .meta({ description: '宛先' })

export type RecipientAddress = z.infer<typeof RecipientAddressSchema>

export const LineTypeSchema = z.enum(['basic', 'text']).meta({ description: '明細種別' })

export type LineType = z.infer<typeof LineTypeSchema>

export const BasicLineParamsSchema = z
  .strictObject({
    line_type: LineTypeSchema,
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    description: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: '摘要', examples: ['パンフレットデザイン料'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .max(10)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z
      .number()
      .min(-999999999999)
      .max(999999999999)
      .meta({ description: '単価', examples: [1000] }),
    accounting_reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })
      .exactOptional(),
    item_tag_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計品目タグID', examples: [2001] })
      .exactOptional(),
    memo_tags: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [3001] }),
      )
      .nullable()
      .meta({ description: 'メモタグID' })
      .exactOptional(),
    withholding_enabled: z
      .boolean()
      .meta({ description: '源泉徴収税対象明細かどうか', examples: [false] }),
    is_manual_tax_entry: z
      .boolean()
      .meta({ description: '税の手動入力を行うかどうか', examples: [false] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .nullable()
      .meta({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        examples: [10000],
      })
      .exactOptional(),
  })
  .meta({ description: '通常明細パラメータ' })

export type BasicLineParams = z.infer<typeof BasicLineParamsSchema>

export const TextLineParamsSchema = z
  .strictObject({
    line_type: LineTypeSchema.meta({ examples: ['text'] }),
    text: z
      .string()
      .max(200)
      .meta({ description: 'テキスト行', examples: ['備考：特急料金が含まれます'] }),
  })
  .meta({ description: 'テキスト明細パラメータ' })

export type TextLineParams = z.infer<typeof TextLineParamsSchema>

export const PurchaseOrderLineParamsSchema = z
  .xor([
    z.intersection(BasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type PurchaseOrderLineParams = z.infer<typeof PurchaseOrderLineParamsSchema>

export const PurchaseOrderRequestBaseSchema = z.strictObject({
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '発注タイトル', examples: ['サンプル案件発注の件'] })
    .exactOptional(),
  purchase_order_date: z.iso
    .date()
    .meta({ description: '発注日', examples: ['2025-04-01'] })
    .exactOptional(),
  procurements_on: z.iso
    .date()
    .nullable()
    .meta({ description: '仕入予定日', examples: ['2025-05-01'] })
    .exactOptional(),
  supplier_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '仕入先の取引先ID', examples: [1001] })
    .exactOptional(),
  is_qualified_invoice_issuer: z
    .boolean()
    .nullable()
    .meta({
      description:
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      examples: [true],
    })
    .exactOptional(),
  delivery_deadline: z.iso
    .date()
    .nullable()
    .meta({ description: '納品期限日', examples: ['2025-05-15'] })
    .exactOptional(),
  delivery_location: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品場所', examples: ['東京都渋谷区'] })
    .exactOptional(),
  purchase_order_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '発注書の備考欄に記載する内容', examples: ['納期厳守でお願いします'] })
    .exactOptional(),
  purchase_order_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '発注書テンプレートID', examples: [10001] })
    .exactOptional(),
  purchase_order_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '発注書件名', examples: ['サンプル案件発注の件'] })
    .exactOptional(),
  recipient_address: RecipientAddressSchema.exactOptional(),
  payments_on: z.iso
    .date()
    .nullable()
    .meta({ description: '支払予定日', examples: ['2025-06-30'] })
    .exactOptional(),
  payment_method_type: PaymentMethodTypeSchema.meta({ description: '支払方法' }).exactOptional(),
  payment_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '支払先の取引先ID', examples: [1002] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z
    .array(PurchaseOrderLineParamsSchema)
    .min(1)
    .max(500)
    .meta({ description: '明細リスト' })
    .exactOptional(),
})

export type PurchaseOrderRequestBase = z.infer<typeof PurchaseOrderRequestBaseSchema>

export const PurchaseOrderMinimalResponseSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '発注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type PurchaseOrderMinimalResponse = z.infer<typeof PurchaseOrderMinimalResponseSchema>

export const AmountSetRateSchema = z
  .strictObject({
    rate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '税率', examples: [10] }),
    reduced: z.boolean().meta({ description: '軽減税率フラグ', examples: [false] }),
    amount_set: AmountSetSchema,
    amount_of_deductible_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: '控除可能税額', examples: [5000] })
      .exactOptional(),
  })
  .meta({ description: '税率を含む金額セット' })

export type AmountSetRate = z.infer<typeof AmountSetRateSchema>

export const BasicLineDetailSchema = z
  .strictObject({
    line_no: z
      .int32()
      .max(2147483647)
      .meta({ description: '明細行番号', examples: [1] }),
    line_type: LineTypeSchema,
    master_item: MasterItemDetailSchema.exactOptional(),
    deal_line_type: DealLineTypeDetailSchema,
    description: z
      .string()
      .nullable()
      .meta({ description: '摘要', examples: ['パンフレットデザイン料'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z.number().meta({ description: '単価', examples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: TaxTypeDetailSchema.exactOptional(),
    accounting_reporting_section: AccountingReportingSectionDetailSchema.exactOptional(),
    item_tag: ItemTagDetailSchema.exactOptional(),
    memo_tags: z
      .array(MemoTagDetailSchema)
      .nullable()
      .meta({ description: 'メモタグ' })
      .exactOptional(),
    withholding_enabled: z
      .boolean()
      .meta({ description: '源泉徴収税対象明細かどうか', examples: [false] }),
  })
  .meta({ description: '通常明細詳細' })

export type BasicLineDetail = z.infer<typeof BasicLineDetailSchema>

export const TextLineDetailSchema = z
  .strictObject({
    line_no: z
      .int32()
      .max(2147483647)
      .meta({ description: '明細行番号', examples: [1] }),
    line_type: LineTypeSchema.meta({ examples: ['text'] }),
    text: z.string().meta({ description: 'テキスト行', examples: ['備考：特急料金が含まれます'] }),
  })
  .meta({ description: 'テキスト明細詳細' })

export type TextLineDetail = z.infer<typeof TextLineDetailSchema>

export const PurchaseOrderLineDetailSchema = z
  .xor([
    z.intersection(BasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細詳細' })

export type PurchaseOrderLineDetail = z.infer<typeof PurchaseOrderLineDetailSchema>

export const PurchaseOrderDetailSchema = z
  .intersection(
    PurchaseOrderDigestSchema,
    z.strictObject({
      amount_set_rates: z.array(AmountSetRateSchema),
      recipient_address: RecipientAddressSchema,
      lines: z.array(PurchaseOrderLineDetailSchema).meta({ description: '明細リスト' }),
    }),
  )
  .meta({ description: '発注詳細' })

export type PurchaseOrderDetail = z.infer<typeof PurchaseOrderDetailSchema>

export const QuotationStatusSchema = z
  .enum(['unanswered', 'order_received', 'order_lost'])
  .meta({
    description: '見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)',
    examples: ['unanswered'],
  })

export type QuotationStatus = z.infer<typeof QuotationStatusSchema>

export const DeliveryProgressSchema = z
  .enum(['not_delivered', 'partially_delivered', 'delivered'])
  .meta({
    description:
      '納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)',
    examples: ['not_delivered'],
  })

export type DeliveryProgress = z.infer<typeof DeliveryProgressSchema>

export const DeliveryIssueProgressSchema = z
  .enum(['not_issued', 'partially_issued', 'issued'])
  .meta({
    description:
      '納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)',
    examples: ['not_issued'],
  })

export type DeliveryIssueProgress = z.infer<typeof DeliveryIssueProgressSchema>

export const SalesStatusSchema = z
  .enum(['not_sold', 'partially_sold', 'sold'])
  .meta({
    description: '売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
    examples: ['not_sold'],
  })

export type SalesStatus = z.infer<typeof SalesStatusSchema>

export const BillingStatusSchema = z
  .enum(['not_billed', 'partially_billed', 'billed', 'none'])
  .meta({
    description:
      '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
    examples: ['not_billed'],
  })

export type BillingStatus = z.infer<typeof BillingStatusSchema>

export const QuotationDigestSchema = z.strictObject({
  id: z.string().meta({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  quotation_no: z.string().meta({ description: '見積No.', examples: ['Q211212-00001'] }),
  branch_no: z
    .int32()
    .nullable()
    .meta({ description: '枝番', examples: [1] })
    .exactOptional(),
  quotation_date: z.iso.date().meta({ description: '見積日', examples: ['2025-04-01'] }),
  quotation_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '見積書件名', examples: ['サンプル案件見積の件'] })
    .exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '見積タイトル', examples: ['サンプル案件見積の件'] })
    .exactOptional(),
  expires_on: z.iso
    .date()
    .nullable()
    .meta({ description: '有効期限日', examples: ['2025-05-01'] })
    .exactOptional(),
  delivery_deadline: z.iso
    .date()
    .nullable()
    .meta({ description: '納品期限日', examples: ['2025-06-01'] })
    .exactOptional(),
  delivery_location: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品場所', examples: ['東京都渋谷区'] })
    .exactOptional(),
  issued: z.boolean().meta({ description: '送付ステータス', examples: [false] }),
  issued_on: z.iso
    .date()
    .nullable()
    .meta({ description: '送付日', examples: ['2025-04-01'] })
    .exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  total_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '源泉徴収税額を除いた合計金額', examples: [10000] }),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
  quotation_status: QuotationStatusSchema,
  delivery_progress: DeliveryProgressSchema,
  delivery_issue_progress: DeliveryIssueProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  customer: PartnerSchema.meta({ description: '顧客' }),
  charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  business: BusinessSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  quotation_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '見積書の備考欄に記載する内容', examples: ['見積書備考'] })
    .exactOptional(),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
})

export type QuotationDigest = z.infer<typeof QuotationDigestSchema>

export const QuotationListItemSchema = z
  .intersection(
    QuotationDigestSchema,
    z.strictObject({
      gross_profit_amount_excluding_tax: z
        .number()
        .min(-999999999999)
        .max(999999999999)
        .nullable()
        .meta({
          description:
            '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
          examples: [30000],
        })
        .exactOptional(),
      gross_profit_rate: z
        .number()
        .min(-99999.999)
        .max(99999.999)
        .nullable()
        .meta({
          description:
            '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
          examples: [30],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: '見積一覧の要素' })

export type QuotationListItem = z.infer<typeof QuotationListItemSchema>

export const QuotationGrossProfitParamsSchema = z
  .strictObject({
    cost: z
      .number()
      .min(0)
      .max(999999999999)
      .meta({ description: '原価(単価)', examples: [700] }),
    memo: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: '社内メモ', examples: ['仕入先A社の見積による'] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
  })

export type QuotationGrossProfitParams = z.infer<typeof QuotationGrossProfitParamsSchema>

export const QuotationBasicLineParamsSchema = z
  .intersection(
    BasicLineParamsSchema,
    z.strictObject({ gross_profit: QuotationGrossProfitParamsSchema.exactOptional() }),
  )
  .meta({ description: '見積通常明細パラメータ' })

export type QuotationBasicLineParams = z.infer<typeof QuotationBasicLineParamsSchema>

export const QuotationLineParamsSchema = z
  .xor([
    z.intersection(QuotationBasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type QuotationLineParams = z.infer<typeof QuotationLineParamsSchema>

export const QuotationRequestBaseSchema = z.strictObject({
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '見積タイトル', examples: ['サンプル案件見積の件'] })
    .exactOptional(),
  quotation_date: z.iso
    .date()
    .meta({ description: '見積日', examples: ['2025-04-01'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  expires_on: z.iso
    .date()
    .nullable()
    .meta({ description: '有効期限日', examples: ['2025-04-30'] })
    .exactOptional(),
  delivery_deadline: z.iso
    .date()
    .nullable()
    .meta({ description: '納品期限日', examples: ['2025-05-15'] })
    .exactOptional(),
  delivery_location: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品場所', examples: ['東京都渋谷区'] })
    .exactOptional(),
  quotation_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '見積書テンプレートID', examples: [10001] })
    .exactOptional(),
  quotation_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '見積書件名', examples: ['サンプル案件見積の件'] })
    .exactOptional(),
  quotation_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '見積書の備考欄に記載する内容', examples: ['有効期限内にご回答ください'] })
    .exactOptional(),
  recipient_address: RecipientAddressSchema.exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z.array(QuotationLineParamsSchema).meta({ description: '明細リスト' }).exactOptional(),
})

export type QuotationRequestBase = z.infer<typeof QuotationRequestBaseSchema>

export const QuotationMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type QuotationMinimalResponse = z.infer<typeof QuotationMinimalResponseSchema>

export const QuotationGrossProfitDetailSchema = z
  .strictObject({
    cost: z
      .number()
      .nullable()
      .meta({ description: '原価(単価)', examples: [700] })
      .exactOptional(),
    sales_price: z.number().meta({ description: '売価(単価)', examples: [1000] }),
    memo: z
      .string()
      .nullable()
      .meta({ description: '社内メモ', examples: ['仕入先A社の見積による'] })
      .exactOptional(),
    profit_amount: z.number().meta({ description: '粗利額(単価。売価 − 原価)', examples: [300] }),
    total_cost: z
      .number()
      .nullable()
      .meta({ description: '原価計(原価 × 数量)。原価未入力の場合は null', examples: [70000] })
      .exactOptional(),
    total_price: z.number().meta({ description: '売価計(売価 × 数量)', examples: [100000] }),
    total_gross_profit: z
      .number()
      .meta({ description: '粗利額計(売価計 − 原価計)', examples: [30000] }),
    cost_rate: z
      .number()
      .nullable()
      .meta({
        description: '原価率(%)。売価計・原価計のいずれかが0以下の場合は null',
        examples: [70],
      })
      .exactOptional(),
    profit_rate: z
      .number()
      .nullable()
      .meta({
        description: '粗利率(%)。売価計・原価計のいずれかが0以下の場合は null',
        examples: [30],
      })
      .exactOptional(),
    markup_rate: z
      .number()
      .nullable()
      .meta({
        description: '上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null',
        examples: [42.86],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: '明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります',
  })

export type QuotationGrossProfitDetail = z.infer<typeof QuotationGrossProfitDetailSchema>

export const QuotationBasicLineDetailSchema = z
  .intersection(
    BasicLineDetailSchema,
    z.strictObject({ gross_profit: QuotationGrossProfitDetailSchema.exactOptional() }),
  )
  .meta({ description: '見積通常明細詳細' })

export type QuotationBasicLineDetail = z.infer<typeof QuotationBasicLineDetailSchema>

export const QuotationLineDetailSchema = z
  .xor([
    z.intersection(QuotationBasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細詳細' })

export type QuotationLineDetail = z.infer<typeof QuotationLineDetailSchema>

export const QuotationGrossProfitSummarySchema = z
  .strictObject({
    gross_profit_amount_excluding_tax: z
      .number()
      .meta({ description: '粗利額計(税抜)', examples: [30000] }),
    gross_profit_rate: z
      .number()
      .nullable()
      .meta({
        description: '粗利率(%)。原価計・売価計のいずれかが0以下の場合は null',
        examples: [30],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: '見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null' })

export type QuotationGrossProfitSummary = z.infer<typeof QuotationGrossProfitSummarySchema>

export const QuotationDetailSchema = z.intersection(
  QuotationDigestSchema,
  z.strictObject({
    amount_set_rates: z.array(AmountSetRateSchema),
    quotation_template_name: z
      .string()
      .meta({ description: '見積書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    recipient_address: RecipientAddressSchema,
    lines: z.array(QuotationLineDetailSchema).meta({ description: '明細リスト' }),
    gross_profit_summary: QuotationGrossProfitSummarySchema.exactOptional(),
  }),
)

export type QuotationDetail = z.infer<typeof QuotationDetailSchema>

export const QuotationStatusForUpdateSchema = z
  .enum(['unanswered', 'order_lost'])
  .meta({
    description: '更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)',
    examples: ['unanswered'],
  })

export type QuotationStatusForUpdate = z.infer<typeof QuotationStatusForUpdateSchema>

export const QuotationStatusChangeRequestSchema = z
  .intersection(
    WithCompanyIdSchema,
    z.strictObject({ quotation_status: QuotationStatusForUpdateSchema }),
  )
  .meta({ description: '見積ステータス変更リクエスト' })

export type QuotationStatusChangeRequest = z.infer<typeof QuotationStatusChangeRequestSchema>

export const CollectionStatusSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'])
  .meta({
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
    examples: ['not_settled'],
  })

export type CollectionStatus = z.infer<typeof CollectionStatusSchema>

export const SalesOrderDigestSchema = z.strictObject({
  id: z.string().meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  sales_order_no: z.string().meta({ description: '受注No.', examples: ['S211212-00001'] }),
  sales_order_subject: z
    .string()
    .nullable()
    .meta({ description: '受注タイトル', examples: ['サンプル案件受注の件'] })
    .exactOptional(),
  sales_order_date: z.iso.date().meta({ description: '受注日', examples: ['2025-04-01'] }),
  customer_order_no: z
    .string()
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20250401-001'] })
    .exactOptional(),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  customer: PartnerSchema.meta({ description: '顧客' }),
  sales_on: z.iso
    .date()
    .nullable()
    .meta({ description: '売上予定日', examples: ['2025-04-01'] })
    .exactOptional(),
  delivery_progress: DeliveryProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  business: BusinessSchema.exactOptional(),
  quotation_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  total_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '源泉徴収税額を除いた合計金額', examples: [10000] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
})

export type SalesOrderDigest = z.infer<typeof SalesOrderDigestSchema>

export const BillingCreatingMethodTypeSchema = z
  .enum(['automatically', 'manually'])
  .meta({
    description: '請求作成方法区分 (自動作成: automatically, 手動作成: manually)',
    examples: ['automatically'],
  })

export type BillingCreatingMethodType = z.infer<typeof BillingCreatingMethodTypeSchema>

export const CollectionMethodTypeSchema = z
  .enum(['transfer', 'cash', 'bill_payable', 'direct_debit'])
  .meta({
    description: '入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)',
    examples: ['transfer'],
  })

export type CollectionMethodType = z.infer<typeof CollectionMethodTypeSchema>

export const LineParamsSchema = z
  .xor([
    z.intersection(BasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type LineParams = z.infer<typeof LineParamsSchema>

export const SalesOrderRequestBaseSchema = z.strictObject({
  sales_order_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '受注タイトル', examples: ['サンプル案件パンフレット作成'] })
    .exactOptional(),
  sales_order_date: z.iso
    .date()
    .meta({ description: '受注日', examples: ['2021-12-12'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  sales_on: z.iso
    .date()
    .nullable()
    .meta({ description: '売上予定日', examples: ['2021-12-12'] })
    .exactOptional(),
  deliveries_on: z.iso
    .date()
    .nullable()
    .meta({ description: '納品予定日', examples: ['2021-12-12'] })
    .exactOptional(),
  accepts_on: z.iso
    .date()
    .nullable()
    .meta({ description: '検収予定日', examples: ['2021-12-12'] })
    .exactOptional(),
  delivery_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '納品書テンプレートID', examples: [10001] })
    .exactOptional(),
  delivery_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品書件名', examples: ['サンプル案件パンフレット作成'] })
    .exactOptional(),
  delivery_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '納品書の備考欄に掲載する内容', examples: ['納品時の注意事項'] })
    .exactOptional(),
  billing_creating_method_type: BillingCreatingMethodTypeSchema.exactOptional(),
  bills_on: z.iso
    .date()
    .nullable()
    .meta({ description: '請求予定日', examples: ['2021-12-12'] })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['サンプル案件パンフレット作成'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .nullable()
    .meta({ description: '入金予定日', examples: ['2021-12-12'] })
    .exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  quotation_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '見積ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  lines: z.array(LineParamsSchema).meta({ description: '明細リスト' }).exactOptional(),
})

export type SalesOrderRequestBase = z.infer<typeof SalesOrderRequestBaseSchema>

export const SalesOrderMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type SalesOrderMinimalResponse = z.infer<typeof SalesOrderMinimalResponseSchema>

export const LineDetailSchema = z
  .xor([
    z.intersection(BasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細詳細' })

export type LineDetail = z.infer<typeof LineDetailSchema>

export const SalesOrderDetailSchema = z.intersection(
  SalesOrderDigestSchema,
  z.strictObject({
    amount_set_rates: z.array(AmountSetRateSchema),
    deliveries_on: z.iso
      .date()
      .nullable()
      .meta({ description: '納品予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    accepts_on: z.iso
      .date()
      .nullable()
      .meta({ description: '検収予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    delivery_template_name: z
      .string()
      .meta({ description: '納品書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    delivery_subject: z
      .string()
      .nullable()
      .meta({ description: '納品書件名', examples: ['サンプル案件受注の件'] })
      .exactOptional(),
    delivery_note: z
      .string()
      .nullable()
      .meta({ description: '納品書の備考欄に掲載する内容', examples: ['納品時の注意事項'] })
      .exactOptional(),
    delivered_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '納品済金額(税抜)', examples: [5200000] })
      .exactOptional(),
    remaining_delivered_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '納品残金額(税抜)', examples: [5200000] })
      .exactOptional(),
    sales_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '売上金額(税抜)', examples: [5200000] })
      .exactOptional(),
    remaining_sales_order_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '受注残金額(税抜)', examples: [5200000] })
      .exactOptional(),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    billing_partner: PartnerSchema.meta({ description: '請求先' }),
    invoice_template_name: z
      .string()
      .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    invoice_subject: z
      .string()
      .nullable()
      .meta({ description: '請求書件名', examples: ['サンプル案件受注の件'] })
      .exactOptional(),
    invoice_note: z
      .string()
      .nullable()
      .meta({
        description: '請求書の備考欄に掲載する内容',
        examples: ['お振込期限は月末までとなります'],
      })
      .exactOptional(),
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    collecting_partner: PartnerSchema.meta({ description: '入金元' }),
    collection_method_type: CollectionMethodTypeSchema,
    charge_employee: EmployeeSchema.nullable().exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    lines: z.array(LineDetailSchema).meta({ description: '明細リスト' }),
  }),
)

export type SalesOrderDetail = z.infer<typeof SalesOrderDetailSchema>

export const DeliveryStatusSchema = z
  .enum(['not_delivered', 'delivered'])
  .meta({
    description: '納品ステータス (未納品: not_delivered, 納品済: delivered)',
    examples: ['not_delivered'],
  })

export type DeliveryStatus = z.infer<typeof DeliveryStatusSchema>

export const AcceptanceStatusSchema = z
  .enum(['not_accepted', 'accepted'])
  .meta({
    description: '検収ステータス (未検収: not_accepted, 検収済: accepted)',
    examples: ['not_accepted'],
  })

export type AcceptanceStatus = z.infer<typeof AcceptanceStatusSchema>

export const DeliveryDigestSchema = z.strictObject({
  id: z.string().meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  sales_order_id: z
    .string()
    .nullable()
    .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  delivery_status: DeliveryStatusSchema,
  acceptance_status: AcceptanceStatusSchema,
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
  total_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '源泉徴収税額を除いた合計金額', examples: [10000] }),
  business: BusinessSchema.exactOptional(),
  delivery_no: z.string().meta({ description: '納品No.', examples: ['D211212-00001'] }),
  branch_no: z
    .int32()
    .nullable()
    .meta({ description: '枝番', examples: [1] })
    .exactOptional(),
  internal_subject: z
    .string()
    .nullable()
    .meta({ description: '納品タイトル', examples: ['サンプル案件納品の件'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20250401-001'] })
    .exactOptional(),
  delivery_date: z.iso.date().meta({ description: '納品日', examples: ['2025-04-01'] }),
  acceptance_date: z.iso
    .date()
    .nullable()
    .meta({ description: '検収日', examples: ['2025-04-01'] })
    .exactOptional(),
  customer: PartnerSchema.meta({ description: '顧客' }),
  issued: z.boolean().meta({ description: '送付ステータス', examples: [false] }),
  issued_on: z.iso
    .date()
    .nullable()
    .meta({ description: '送付日', examples: ['2025-04-01'] })
    .exactOptional(),
  subject: z
    .string()
    .nullable()
    .meta({ description: '納品書件名', examples: ['サンプル案件納品の件'] })
    .exactOptional(),
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
})

export type DeliveryDigest = z.infer<typeof DeliveryDigestSchema>

export const DeliveryLineParamsSchema = z
  .xor([
    z.intersection(BasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type DeliveryLineParams = z.infer<typeof DeliveryLineParamsSchema>

export const DeliveryRequestBaseSchema = z.strictObject({
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品タイトル', examples: ['サンプル案件納品の件'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20250401-001'] })
    .exactOptional(),
  delivery_date: z.iso
    .date()
    .meta({ description: '納品日', examples: ['2025-04-01'] })
    .exactOptional(),
  acceptance_date: z.iso
    .date()
    .nullable()
    .meta({ description: '検収日', examples: ['2025-04-01'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  delivery_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({ description: '納品書の備考欄に記載する内容', examples: ['納品時の注意事項'] })
    .exactOptional(),
  delivery_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '納品書テンプレートID', examples: [10001] })
    .exactOptional(),
  subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '納品書件名', examples: ['サンプル案件納品の件'] })
    .exactOptional(),
  recipient_address: RecipientAddressSchema.exactOptional(),
  billing_creating_method_type: BillingCreatingMethodTypeSchema.exactOptional(),
  bills_on: z.iso
    .date()
    .nullable()
    .meta({ description: '請求予定日', examples: ['2025-04-01'] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['サンプル案件納品の件'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .nullable()
    .meta({ description: '入金予定日', examples: ['2025-04-01'] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z.array(DeliveryLineParamsSchema).meta({ description: '明細リスト' }).exactOptional(),
})

export type DeliveryRequestBase = z.infer<typeof DeliveryRequestBaseSchema>

export const DeliveryMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type DeliveryMinimalResponse = z.infer<typeof DeliveryMinimalResponseSchema>

export const DeliveryDetailSchema = z.intersection(
  DeliveryDigestSchema,
  z.strictObject({
    amount_set_rates: z.array(AmountSetRateSchema),
    delivery_note: z
      .string()
      .nullable()
      .meta({ description: '納品書の備考欄に記載する内容', examples: ['納品時の注意事項'] })
      .exactOptional(),
    delivery_template_name: z
      .string()
      .meta({ description: '納品書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    recipient_address: RecipientAddressSchema,
    recorded_sales_amount_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '売上金額(税抜)', examples: [5200000] }),
    remaining_sales_amount_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '売上残金額(税抜)', examples: [5200000] }),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    invoice_template_name: z
      .string()
      .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] }),
    customer: PartnerSchema.nullable().meta({ description: '顧客' }).exactOptional(),
    billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
    invoice_subject: z
      .string()
      .nullable()
      .meta({ description: '請求書件名', examples: ['サンプル案件納品の件'] })
      .exactOptional(),
    invoice_note: z
      .string()
      .nullable()
      .meta({
        description: '請求書の備考欄に掲載する内容',
        examples: ['お振込期限は月末までとなります'],
      })
      .exactOptional(),
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金予定日', examples: ['2025-04-01'] })
      .exactOptional(),
    collection_method_type: CollectionMethodTypeSchema,
    collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
    charge_employee: EmployeeSchema.nullable().exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    lines: z.array(LineDetailSchema).meta({ description: '明細リスト' }),
  }),
)

export type DeliveryDetail = z.infer<typeof DeliveryDetailSchema>

export const DeliveryStatusChangeRequestSchema = z
  .intersection(WithCompanyIdSchema, z.strictObject({ delivery_status: DeliveryStatusSchema }))
  .meta({ description: '納品ステータス変更リクエスト' })

export type DeliveryStatusChangeRequest = z.infer<typeof DeliveryStatusChangeRequestSchema>

export const AcceptanceStatusChangeRequestSchema = z
  .intersection(WithCompanyIdSchema, z.strictObject({ acceptance_status: AcceptanceStatusSchema }))
  .meta({ description: '検収ステータス変更リクエスト' })

export type AcceptanceStatusChangeRequest = z.infer<typeof AcceptanceStatusChangeRequestSchema>

export const BillingCreatingStatusSchema = z
  .enum(['not_created', 'created', 'canceled', 'aka_created', 'none'])
  .meta({
    description:
      '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
    examples: ['not_created'],
  })

export type BillingCreatingStatus = z.infer<typeof BillingCreatingStatusSchema>

export const CollectionMethodTypeWithNoneSchema = z
  .enum(['transfer', 'cash', 'bill_payable', 'direct_debit', 'none'])
  .meta({
    description:
      '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
    examples: ['none'],
  })

export type CollectionMethodTypeWithNone = z.infer<typeof CollectionMethodTypeWithNoneSchema>

export const SaleDigestSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '会計の取引ID', examples: [12345] })
    .exactOptional(),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2024-01-15T10:30:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2024-01-16T14:45:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
  total_amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '源泉徴収税額を除いた合計金額', examples: [10000] }),
  business: BusinessSchema.exactOptional(),
  sales_no: z.string().meta({ description: '売上No.', examples: ['S-2024-0001'] }),
  subject: z
    .string()
    .nullable()
    .meta({ description: '売上タイトル', examples: ['Webシステム開発業務'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['PO-2024-001'] })
    .exactOptional(),
  revenue_recognition_date: z.iso.date().meta({ description: '売上日', examples: ['2024-01-31'] }),
  customer: PartnerSchema.meta({ description: '顧客' }),
  billing_creating_status: BillingCreatingStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  sales_order_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  delivery_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  advance_receipt_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  periodic_sales_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  bills_on: z.iso
    .date()
    .nullable()
    .meta({ description: '請求日', examples: ['2024-02-01'] })
    .exactOptional(),
  invoice_template_name: z
    .string()
    .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] }),
  billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
  invoice_subject: z
    .string()
    .nullable()
    .meta({ description: '請求書件名', examples: ['Webシステム開発業務'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  billing_amount_excluding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '請求金額(税抜)', examples: [5200000] })
    .exactOptional(),
  invoice_no: z
    .string()
    .nullable()
    .meta({ description: '請求書番号', examples: ['INV-2024-0001'] })
    .exactOptional(),
  bill_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '請求ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .nullable()
    .meta({ description: '入金期日', examples: ['2024-02-28'] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeWithNoneSchema,
  collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
  charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  reporting_section: ReportingSectionSchema.nullable().exactOptional(),
  internal_memo: z
    .string()
    .nullable()
    .meta({ description: '社内メモ', examples: ['重要顧客案件'] })
    .exactOptional(),
})

export type SaleDigest = z.infer<typeof SaleDigestSchema>

export const SaleBasicLineParamsSchema = z
  .intersection(
    BasicLineParamsSchema,
    z.strictObject({
      segment_tag_1_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ1のID', examples: [12345] })
        .exactOptional(),
      segment_tag_2_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ2のID', examples: [12345] })
        .exactOptional(),
      segment_tag_3_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ3のID', examples: [12345] })
        .exactOptional(),
    }),
  )
  .meta({ description: '売上通常明細パラメータ' })

export type SaleBasicLineParams = z.infer<typeof SaleBasicLineParamsSchema>

export const LineParams2Schema = z
  .xor([
    z.intersection(SaleBasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type LineParams2 = z.infer<typeof LineParams2Schema>

export const SaleRequestBaseSchema = z.strictObject({
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '売上タイトル', examples: ['サンプル案件売上の件'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
    .exactOptional(),
  revenue_recognition_date: z.iso
    .date()
    .meta({ description: '売上日', examples: ['2021-12-12'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  bills_on: z.iso
    .date()
    .nullable()
    .meta({ description: '請求日', examples: ['2021-12-12'] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['サンプル案件売上の件'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .nullable()
    .meta({ description: '入金期日', examples: ['2021-12-12'] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z.array(LineParams2Schema).meta({ description: '明細リスト' }).exactOptional(),
})

export type SaleRequestBase = z.infer<typeof SaleRequestBaseSchema>

export const SaleMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type SaleMinimalResponse = z.infer<typeof SaleMinimalResponseSchema>

export const SaleBasicLineDetailSchema = z
  .intersection(
    BasicLineDetailSchema,
    z.strictObject({
      is_manual_tax_entry: z
        .boolean()
        .meta({ description: '税の手動入力フラグ', examples: [false] }),
      account_item: AccountItemSchema,
      segment_tag_1: SegmentTagSchema.exactOptional(),
      segment_tag_2: SegmentTagSchema.exactOptional(),
      segment_tag_3: SegmentTagSchema.exactOptional(),
    }),
  )
  .meta({ description: '売上通常明細詳細' })

export type SaleBasicLineDetail = z.infer<typeof SaleBasicLineDetailSchema>

export const SaleLineDetailSchema = z
  .xor([
    z.intersection(SaleBasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '売上明細詳細' })

export type SaleLineDetail = z.infer<typeof SaleLineDetailSchema>

export const SaleDetailSchema = z.intersection(
  SaleDigestSchema,
  z.strictObject({
    sales_order_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    delivery_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    advance_receipt_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    periodic_sales_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '作成元の定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    amount_set_rates: z.array(AmountSetRateSchema),
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求日', examples: ['2024-02-01'] })
      .exactOptional(),
    invoice_template_name: z
      .string()
      .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] })
      .exactOptional(),
    customer: PartnerSchema.nullable().meta({ description: '顧客' }).exactOptional(),
    billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
    invoice_subject: z
      .string()
      .nullable()
      .meta({ description: '請求書件名', examples: ['Webシステム開発業務'] })
      .exactOptional(),
    invoice_note: z
      .string()
      .nullable()
      .meta({
        description: '請求書の備考欄に掲載する内容',
        examples: ['お振込期限は月末までとなります'],
      })
      .exactOptional(),
    billing_amount_excluding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: '請求金額(税抜)', examples: [5200000] })
      .exactOptional(),
    invoice_no: z
      .string()
      .nullable()
      .meta({ description: '請求書番号', examples: ['INV-2024-0001'] })
      .exactOptional(),
    bill_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '請求ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金期日', examples: ['2024-02-28'] })
      .exactOptional(),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
    charge_employee: EmployeeSchema.nullable().exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    lines: z.array(SaleLineDetailSchema).meta({ description: '明細リスト' }),
  }),
)

export type SaleDetail = z.infer<typeof SaleDetailSchema>

export const ManualSettlementStatusSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'none'])
  .meta({
    description:
      '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
    examples: ['settled'],
  })

export type ManualSettlementStatus = z.infer<typeof ManualSettlementStatusSchema>

export const SaleCollectionStatusChangeRequestSchema = z
  .intersection(
    WithCompanyIdSchema,
    z.strictObject({ collection_status: ManualSettlementStatusSchema }),
  )
  .meta({ description: '決済ステータス変更リクエスト' })

export type SaleCollectionStatusChangeRequest = z.infer<
  typeof SaleCollectionStatusChangeRequestSchema
>

export const PeriodicSaleDigestSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  periodic_sales_no: z.string().meta({ description: '定期売上No.', examples: ['PS-2024-0001'] }),
  subject: z
    .string()
    .nullable()
    .meta({ description: '定期売上タイトル', examples: ['Webサイト保守費'] })
    .exactOptional(),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  total_schedule_count: z
    .int32()
    .max(2147483647)
    .nullable()
    .meta({ description: '売上予定の総回数', examples: [12] })
    .exactOptional(),
  recorded_count: z
    .int32()
    .max(2147483647)
    .nullable()
    .meta({ description: '計上済み回数', examples: [3] })
    .exactOptional(),
  advance_receipt_id: z
    .string()
    .length(26)
    .nullable()
    .meta({
      description: '前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    })
    .exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2024-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2024-01-16T14:45:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  customer: PartnerSchema.meta({ description: '顧客' }),
  business: BusinessSchema.exactOptional(),
  charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
  collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
  invoice_note: z
    .string()
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
})

export type PeriodicSaleDigest = z.infer<typeof PeriodicSaleDigestSchema>

export const PeriodicSaleBasicLineParamsSchema = z
  .intersection(
    BasicLineParamsSchema,
    z.strictObject({
      segment_tag_1_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ1のID', examples: [12345] })
        .exactOptional(),
      segment_tag_2_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ2のID', examples: [12345] })
        .exactOptional(),
      segment_tag_3_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ3のID', examples: [12345] })
        .exactOptional(),
    }),
  )
  .meta({ description: '定期売上通常明細パラメータ' })

export type PeriodicSaleBasicLineParams = z.infer<typeof PeriodicSaleBasicLineParamsSchema>

export const PeriodicSaleLineParamsSchema = z
  .xor([
    z.intersection(PeriodicSaleBasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '明細パラメータ' })

export type PeriodicSaleLineParams = z.infer<typeof PeriodicSaleLineParamsSchema>

export const PeriodicSaleRequestBaseSchema = z.strictObject({
  business_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '定期売上タイトル', examples: ['サンプル案件定期売上の件'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
    .exactOptional(),
  recurrence_rule: z
    .strictObject({
      start_date: z.iso.date().meta({ description: '開始日', examples: ['2025-04-01'] }),
      end_date: z.iso.date().meta({ description: '終了日', examples: ['2026-03-31'] }),
      interval: z
        .enum(['1', '2', '3', '6', '12', 'even', 'odd'])
        .meta({
          description:
            '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
          examples: ['1'],
        }),
      day_of_month: z
        .int32()
        .meta({
          description:
            '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          examples: [32],
        }),
    })
    .meta({ description: '繰り返しルール' })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  bills_on_rule: z
    .strictObject({
      cutoff_day: z
        .int32()
        .meta({
          description:
            '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          examples: [32],
        }),
      additional_months: z
        .int32()
        .min(0)
        .max(6)
        .meta({
          description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
          examples: [1],
        }),
      fixed_day: z
        .int32()
        .meta({
          description:
            '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          examples: [32],
        }),
    })
    .nullable()
    .meta({
      description: '請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
    })
    .exactOptional(),
  billing_creating_method_type: BillingCreatingMethodTypeSchema.exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['サンプル案件定期売上の件'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  collects_on_rule: z
    .strictObject({
      cutoff_day: z
        .int32()
        .meta({
          description:
            '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          examples: [32],
        }),
      additional_months: z
        .int32()
        .min(0)
        .max(6)
        .meta({
          description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
          examples: [1],
        }),
      fixed_day: z
        .int32()
        .meta({
          description:
            '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          examples: [32],
        }),
    })
    .nullable()
    .meta({
      description: '入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
    })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z.array(PeriodicSaleLineParamsSchema).meta({ description: '明細リスト' }).exactOptional(),
})

export type PeriodicSaleRequestBase = z.infer<typeof PeriodicSaleRequestBaseSchema>

export const PeriodicSaleMinimalResponseSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
})

export type PeriodicSaleMinimalResponse = z.infer<typeof PeriodicSaleMinimalResponseSchema>

export const ScheduledDateRuleDaySchema = z
  .int32()
  .meta({
    description:
      '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
    examples: [32],
  })

export type ScheduledDateRuleDay = z.infer<typeof ScheduledDateRuleDaySchema>

export const RecurrenceRuleSchema = z
  .strictObject({
    start_date: z.iso.date().meta({ description: '開始日', examples: ['2025-04-01'] }),
    end_date: z.iso.date().meta({ description: '終了日', examples: ['2026-03-31'] }),
    interval: z
      .enum(['1', '2', '3', '6', '12', 'even', 'odd'])
      .meta({
        description:
          '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
        examples: ['1'],
      }),
    day_of_month: ScheduledDateRuleDaySchema.meta({ description: '周期日。32 は末日' }),
  })
  .meta({ description: '繰り返しルール' })

export type RecurrenceRule = z.infer<typeof RecurrenceRuleSchema>

export const PeriodicSaleBasicLineDetailSchema = z
  .intersection(
    BasicLineDetailSchema,
    z.strictObject({
      is_manual_tax_entry: z
        .boolean()
        .meta({ description: '税の手動入力フラグ', examples: [false] }),
      segment_tag_1: SegmentTagSchema.meta({ description: 'セグメントタグ1' }),
      segment_tag_2: SegmentTagSchema.meta({ description: 'セグメントタグ2' }),
      segment_tag_3: SegmentTagSchema.meta({ description: 'セグメントタグ3' }),
    }),
  )
  .meta({ description: '定期売上通常明細詳細' })

export type PeriodicSaleBasicLineDetail = z.infer<typeof PeriodicSaleBasicLineDetailSchema>

export const PeriodicSaleLineDetailSchema = z
  .xor([
    z.intersection(PeriodicSaleBasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '定期売上明細詳細' })

export type PeriodicSaleLineDetail = z.infer<typeof PeriodicSaleLineDetailSchema>

export const BillingCreatingMethodTypeWithNoneSchema = z
  .enum(['automatically', 'manually', 'none'])
  .meta({
    description:
      '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
    examples: ['none'],
  })

export type BillingCreatingMethodTypeWithNone = z.infer<
  typeof BillingCreatingMethodTypeWithNoneSchema
>

export const ScheduledDateRuleSchema = z
  .strictObject({
    cutoff_day: ScheduledDateRuleDaySchema.meta({ description: '締め日。32 は末日' }),
    additional_months: z
      .int32()
      .min(0)
      .max(6)
      .meta({
        description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
        examples: [1],
      }),
    fixed_day: ScheduledDateRuleDaySchema.meta({
      description: '締め日を基準に additional_months か月後の予定日の日。32 は末日',
    }),
  })
  .meta({ description: '予定日ルール' })

export type ScheduledDateRule = z.infer<typeof ScheduledDateRuleSchema>

export const SalesEntrySchema = z
  .strictObject({
    status: z
      .enum(['actual', 'scheduled'])
      .meta({
        description: 'effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）',
        examples: ['scheduled'],
      }),
    sales_schedule_id: z
      .string()
      .length(26)
      .nullable()
      .meta({
        description: '売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）',
        examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      })
      .exactOptional(),
    scheduled_date: z.iso.date().meta({ description: '売上予定日', examples: ['2024-01-31'] }),
    actual_sales_id: z
      .string()
      .length(26)
      .nullable()
      .meta({
        description: '計上された売上ID（未計上時はnull）',
        examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      })
      .exactOptional(),
    actual_sales_revenue_recognition_date: z.iso
      .date()
      .nullable()
      .meta({ description: '計上された売上の計上日（未計上時はnull）', examples: ['2024-01-31'] })
      .exactOptional(),
    amount_set: AmountSetSchema.meta({ description: '金額セット（statusが示す側の値）' }),
    internal_memo: InternalMemoSchema.meta({
      description: '社内メモ（statusが示す側の値）',
    }).exactOptional(),
    registered_by: EmployeeSchema.nullable().meta({ description: '登録者（statusが示す側の値）' }),
    registered_by_member: MemberSchema.nullable()
      .meta({ description: '登録者（statusが示す側の値）' })
      .exactOptional(),
    registered_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: '登録日時（statusが示す側の値）',
        examples: ['2024-01-15T10:30:00+09:00'],
      }),
    last_updated_by: EmployeeSchema.nullable().meta({
      description: '変更者（statusが示す側の値）',
    }),
    last_updated_by_member: MemberSchema.nullable()
      .meta({ description: '変更者（statusが示す側の値）' })
      .exactOptional(),
    last_updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: '変更日時（statusが示す側の値）',
        examples: ['2024-01-16T14:45:00+09:00'],
      }),
  })
  .meta({ description: '売上計上状況' })

export type SalesEntry = z.infer<typeof SalesEntrySchema>

export const SalesScheduleRegistrationStatusSchema = z
  .enum(['none', 'in_progress', 'error'])
  .meta({
    description: '売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)',
    examples: ['none'],
  })

export type SalesScheduleRegistrationStatus = z.infer<typeof SalesScheduleRegistrationStatusSchema>

export const SalesScheduleDigestSchema = z
  .strictObject({
    id: z
      .string()
      .length(26)
      .meta({ description: '売上予定ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    periodic_sales_id: z
      .string()
      .length(26)
      .meta({ description: '定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    advance_receipt_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: '件名', examples: ['Webサイト保守費'] })
      .exactOptional(),
    customer_order_no: z
      .string()
      .nullable()
      .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
      .exactOptional(),
    scheduled_date: z.iso.date().meta({ description: '売上予定日', examples: ['2025-04-30'] }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema.meta({ description: '顧客' }),
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求予定日', examples: ['2025-05-31'] })
      .exactOptional(),
    billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金予定日', examples: ['2025-06-30'] })
      .exactOptional(),
    collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
    charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.nullable()
      .meta({ description: '担当部門' })
      .exactOptional(),
    amount_set: AmountSetSchema.meta({ description: '売上金額' }),
    total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '源泉徴収税額を除いた合計金額', examples: [110000] }),
    amount_of_withholding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: '源泉徴収税額', examples: [10000] })
      .exactOptional(),
    business: BusinessSchema.nullable().meta({ description: '案件' }).exactOptional(),
    registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
    registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
    last_updated_by: EmployeeSchema.nullable().meta({ description: '最新変更者' }),
    last_updated_by_member: MemberSchema.nullable()
      .meta({ description: '最新変更者' })
      .exactOptional(),
    registered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '最終変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
  })
  .meta({ description: '売上予定一覧情報' })

export type SalesScheduleDigest = z.infer<typeof SalesScheduleDigestSchema>

export const SalesScheduleBasicLineDetailSchema = z
  .intersection(
    BasicLineDetailSchema,
    z.strictObject({
      is_manual_tax_entry: z
        .boolean()
        .meta({ description: '税の手動入力フラグ', examples: [false] }),
      account_item: AccountItemSchema,
      segment_tag_1: SegmentTagSchema.exactOptional(),
      segment_tag_2: SegmentTagSchema.exactOptional(),
      segment_tag_3: SegmentTagSchema.exactOptional(),
    }),
  )
  .meta({ description: '売上予定通常明細詳細' })

export type SalesScheduleBasicLineDetail = z.infer<typeof SalesScheduleBasicLineDetailSchema>

export const SalesScheduleLineDetailSchema = z
  .xor([
    z.intersection(SalesScheduleBasicLineDetailSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineDetailSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '売上予定明細詳細' })

export type SalesScheduleLineDetail = z.infer<typeof SalesScheduleLineDetailSchema>

export const SalesScheduleDetailSchema = z
  .strictObject({
    id: z
      .string()
      .length(26)
      .meta({ description: '売上予定ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    periodic_sales_id: z
      .string()
      .length(26)
      .meta({ description: '定期売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    advance_receipt_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: '件名', examples: ['Webサイト保守費'] })
      .exactOptional(),
    customer_order_no: z
      .string()
      .nullable()
      .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
      .exactOptional(),
    scheduled_date: z.iso.date().meta({ description: '売上予定日', examples: ['2025-04-30'] }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema.meta({ description: '顧客' }),
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求予定日', examples: ['2025-05-31'] })
      .exactOptional(),
    invoice_template_name: z
      .string()
      .nullable()
      .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] })
      .exactOptional(),
    billing_partner: PartnerSchema.nullable().meta({ description: '請求先' }).exactOptional(),
    invoice_subject: z
      .string()
      .nullable()
      .meta({ description: '請求書件名', examples: ['サンプル案件売上の件'] })
      .exactOptional(),
    invoice_note: z
      .string()
      .nullable()
      .meta({
        description: '請求書の備考欄に掲載する内容',
        examples: ['お振込期限は月末までとなります'],
      })
      .exactOptional(),
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金予定日', examples: ['2025-06-30'] })
      .exactOptional(),
    collecting_partner: PartnerSchema.nullable().meta({ description: '入金元' }).exactOptional(),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    charge_employee: EmployeeSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    amount_set: AmountSetSchema.meta({ description: '売上金額' }),
    amount_set_rates: z.array(AmountSetRateSchema).meta({ description: '税率を含む金額セット' }),
    total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '源泉徴収税額を除いた合計金額', examples: [110000] }),
    amount_of_withholding_tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: '源泉徴収税額', examples: [10000] })
      .exactOptional(),
    business: BusinessSchema.exactOptional(),
    registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
    registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
    last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
    last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
    registered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
    lines: z.array(SalesScheduleLineDetailSchema).meta({ description: '売上予定明細リスト' }),
  })
  .meta({ description: '売上予定詳細' })

export type SalesScheduleDetail = z.infer<typeof SalesScheduleDetailSchema>

export const SalesScheduleMinimalResponseSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '売上予定ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
})

export type SalesScheduleMinimalResponse = z.infer<typeof SalesScheduleMinimalResponseSchema>

export const SalesScheduleBasicLineParamsSchema = z
  .intersection(
    BasicLineParamsSchema,
    z.strictObject({
      segment_tag_1_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ1のID', examples: [12345] })
        .exactOptional(),
      segment_tag_2_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ2のID', examples: [12345] })
        .exactOptional(),
      segment_tag_3_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ3のID', examples: [12345] })
        .exactOptional(),
    }),
  )
  .meta({ description: '売上予定通常明細パラメータ' })

export type SalesScheduleBasicLineParams = z.infer<typeof SalesScheduleBasicLineParamsSchema>

export const SalesScheduleLineParamsSchema = z
  .xor([
    z.intersection(SalesScheduleBasicLineParamsSchema, z.object({ line_type: z.literal('basic') })),
    z.intersection(TextLineParamsSchema, z.object({ line_type: z.literal('text') })),
  ])
  .meta({ description: '売上予定明細パラメータ' })

export type SalesScheduleLineParams = z.infer<typeof SalesScheduleLineParamsSchema>

export const SalesScheduleUpdateParamsSchema = z.strictObject({
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '件名', examples: ['サンプル案件売上の件'] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
    .exactOptional(),
  scheduled_date: z.iso
    .date()
    .meta({ description: '売上予定日', examples: ['2025-04-30'] })
    .exactOptional(),
  billing_creating_method_type: BillingCreatingMethodTypeSchema.exactOptional(),
  bills_on: z.iso
    .date()
    .nullable()
    .meta({ description: '請求予定日', examples: ['2025-05-31'] })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['サンプル案件売上の件'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .nullable()
    .meta({ description: '入金予定日', examples: ['2025-06-30'] })
    .exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z
    .array(SalesScheduleLineParamsSchema)
    .meta({
      description:
        '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
    })
    .exactOptional(),
})

export type SalesScheduleUpdateParams = z.infer<typeof SalesScheduleUpdateParamsSchema>

export const SalesScheduleActualizationResultSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '売上予定ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  sales_id: z
    .string()
    .length(26)
    .meta({ description: '計上された売上のID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-04-01T09:00:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-04-15T14:30:00+09:00'] }),
})

export type SalesScheduleActualizationResult = z.infer<
  typeof SalesScheduleActualizationResultSchema
>

export const OtherCostDetailSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: 'その他原価ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  other_cost_no: z.string().meta({ description: 'その他原価番号', examples: ['OC-00001'] }),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  amount_excluding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(9223372036854775808n))
    .meta({ description: '税抜金額', examples: [10000] }),
  incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
  memo: z
    .string()
    .nullable()
    .meta({ description: 'メモ', examples: ['その他原価メモ'] })
    .exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
  business: BusinessSchema.exactOptional(),
  deal_line: z
    .strictObject({
      deal_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().max(9223372036854775808n))
        .meta({ description: '会計の取引ID', examples: [1001] }),
      deal_line_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().max(9223372036854775808n))
        .meta({ description: '会計取引明細ID', examples: [2001] }),
    })
    .nullable()
    .meta({ description: '会計連携情報' })
    .exactOptional(),
})

export type OtherCostDetail = z.infer<typeof OtherCostDetailSchema>

export const OtherCostMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: 'その他原価ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type OtherCostMinimalResponse = z.infer<typeof OtherCostMinimalResponseSchema>

export const ProcurementPaymentStatusSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'none'])
  .meta({
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
    examples: ['not_settled'],
  })

export type ProcurementPaymentStatus = z.infer<typeof ProcurementPaymentStatusSchema>

export const ProcurementDigestSchema = z.strictObject({
  id: z.string().meta({ description: '仕入ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '会計の取引ID', examples: [12345] })
    .exactOptional(),
  canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
  registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
  registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
  procurement_no: z.string().meta({ description: '仕入No.', examples: ['P211212-00001'] }),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '仕入タイトル', examples: ['事務用品仕入'] })
    .exactOptional(),
  procurement_date: z.iso.date().meta({ description: '仕入日', examples: ['2025-04-01'] }),
  supplier: PartnerSchema.meta({ description: '仕入先' }),
  is_qualified_invoice_issuer: z
    .boolean()
    .nullable()
    .meta({
      description:
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      examples: [true],
    })
    .exactOptional(),
  payment_status: ProcurementPaymentStatusSchema,
  payments_on: z.iso.date().meta({ description: '支払期日', examples: ['2025-05-31'] }),
  payment_method_type: PaymentMethodTypeSchema,
  payment_partner: PartnerSchema.meta({ description: '支払先' }),
  charge_employee: EmployeeSchema.nullable().exactOptional(),
  charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
  reporting_section: ReportingSectionSchema.exactOptional(),
  business: BusinessSchema.meta({
    description: '案件\n※ 複数の案件が紐づく場合はnullになります',
  }).exactOptional(),
  purchase_order_id: z
    .string()
    .nullable()
    .meta({
      description: '発注ID\n※ 複数の発注が紐づく場合はnullになります',
      examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    })
    .exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '源泉徴収税額', examples: [10000] })
    .exactOptional(),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
  last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
  last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
})

export type ProcurementDigest = z.infer<typeof ProcurementDigestSchema>

export const ProcurementLineParamsSchema = z
  .strictObject({
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    description: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: '摘要', examples: ['事務用品購入'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .max(10)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z
      .number()
      .min(0)
      .max(999999999999)
      .meta({ description: '単価', examples: [1000] }),
    withholding_enabled: z
      .boolean()
      .meta({ description: '源泉徴収税対象明細かどうか', examples: [false] }),
    is_manual_tax_entry: z
      .boolean()
      .meta({ description: '税の手動入力を行うかどうか', examples: [false] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .nullable()
      .meta({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        examples: [10000],
      })
      .exactOptional(),
    business_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    purchase_order_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '発注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    accounting_reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })
      .exactOptional(),
    item_tag_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計品目タグID', examples: [2001] })
      .exactOptional(),
    memo_tags: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [3001] }),
      )
      .nullable()
      .meta({ description: 'メモタグID' })
      .exactOptional(),
    segment_tag_1_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ1のID', examples: [12345] })
      .exactOptional(),
    segment_tag_2_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ2のID', examples: [12346] })
      .exactOptional(),
    segment_tag_3_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ3のID', examples: [12347] })
      .exactOptional(),
  })
  .meta({ description: '明細パラメータ' })

export type ProcurementLineParams = z.infer<typeof ProcurementLineParamsSchema>

export const ProcurementRequestBaseSchema = z.strictObject({
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '仕入タイトル', examples: ['事務用品仕入'] })
    .exactOptional(),
  procurement_date: z.iso
    .date()
    .meta({ description: '仕入日', examples: ['2025-04-01'] })
    .exactOptional(),
  supplier_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '仕入先の取引先ID', examples: [1001] })
    .exactOptional(),
  is_qualified_invoice_issuer: z
    .boolean()
    .nullable()
    .meta({
      description:
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      examples: [true],
    })
    .exactOptional(),
  payments_on: z.iso
    .date()
    .meta({ description: '支払期日', examples: ['2025-05-31'] })
    .exactOptional(),
  payment_method_type: PaymentMethodTypeSchema.exactOptional(),
  payment_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '支払先の取引先ID', examples: [1002] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  lines: z
    .array(ProcurementLineParamsSchema)
    .min(1)
    .max(500)
    .meta({ description: '明細リスト' })
    .exactOptional(),
})

export type ProcurementRequestBase = z.infer<typeof ProcurementRequestBaseSchema>

export const ProcurementMinimalResponseSchema = z.strictObject({
  id: z.string().meta({ description: '仕入ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type ProcurementMinimalResponse = z.infer<typeof ProcurementMinimalResponseSchema>

export const PurchaseOrderRefSchema = z
  .strictObject({
    id: z.string().meta({ description: '発注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    purchase_order_no: z.string().meta({ description: '発注No.', examples: ['PO211212-00001'] }),
  })
  .nullable()
  .meta({ description: '発注参照' })

export type PurchaseOrderRef = z.infer<typeof PurchaseOrderRefSchema>

export const ProcurementLineDetailSchema = z
  .strictObject({
    line_no: z
      .int32()
      .max(2147483647)
      .meta({ description: '明細行番号', examples: [1] }),
    master_item: MasterItemDetailSchema.exactOptional(),
    deal_line_type: DealLineTypeDetailSchema,
    account_item: AccountItemSchema,
    description: z
      .string()
      .nullable()
      .meta({ description: '摘要', examples: ['事務用品購入'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z.number().meta({ description: '単価', examples: [1000] }),
    tax_type: TaxTypeDetailSchema.exactOptional(),
    withholding_enabled: z
      .boolean()
      .meta({ description: '源泉徴収税対象明細かどうか', examples: [false] }),
    amount_set: AmountSetSchema,
    memo_tags: z
      .array(MemoTagDetailSchema)
      .nullable()
      .meta({ description: 'メモタグ' })
      .exactOptional(),
    item_tag: ItemTagDetailSchema.exactOptional(),
    accounting_reporting_section: AccountingReportingSectionDetailSchema.exactOptional(),
    segment_tag_1: SegmentTagSchema.exactOptional(),
    segment_tag_2: SegmentTagSchema.exactOptional(),
    segment_tag_3: SegmentTagSchema.exactOptional(),
    business: BusinessSchema.exactOptional(),
    purchase_order: PurchaseOrderRefSchema.exactOptional(),
  })
  .meta({ description: '明細詳細' })

export type ProcurementLineDetail = z.infer<typeof ProcurementLineDetailSchema>

export const ProcurementDetailSchema = z.intersection(
  ProcurementDigestSchema,
  z.strictObject({
    amount_set_rates: z.array(AmountSetRateSchema),
    lines: z.array(ProcurementLineDetailSchema).meta({ description: '明細リスト' }),
  }),
)

export type ProcurementDetail = z.infer<typeof ProcurementDetailSchema>

export const ProcurementUpdateLineParamsSchema = z
  .strictObject({
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    description: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: '摘要', examples: ['事務用品購入'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .max(10)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z
      .number()
      .min(0)
      .max(999999999999)
      .meta({ description: '単価', examples: [1000] }),
    withholding_enabled: z
      .boolean()
      .meta({ description: '源泉徴収税対象明細かどうか', examples: [false] }),
    is_manual_tax_entry: z
      .boolean()
      .meta({ description: '税の手動入力を行うかどうか', examples: [false] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .nullable()
      .meta({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        examples: [10000],
      })
      .exactOptional(),
    business_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    purchase_order_id: z
      .string()
      .length(26)
      .nullable()
      .meta({
        description:
          '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
        examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      })
      .exactOptional(),
    accounting_reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })
      .exactOptional(),
    item_tag_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計品目タグID', examples: [2001] })
      .exactOptional(),
    memo_tags: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [3001] }),
      )
      .nullable()
      .meta({ description: 'メモタグID' })
      .exactOptional(),
    segment_tag_1_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ1のID', examples: [12345] })
      .exactOptional(),
    segment_tag_2_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ2のID', examples: [12346] })
      .exactOptional(),
    segment_tag_3_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ3のID', examples: [12347] })
      .exactOptional(),
  })
  .meta({ description: '更新用明細パラメータ' })

export type ProcurementUpdateLineParams = z.infer<typeof ProcurementUpdateLineParamsSchema>

export const ProcurementUpdateRequestBodySchema = z
  .strictObject({
    internal_subject: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: '仕入タイトル', examples: ['事務用品仕入'] })
      .exactOptional(),
    procurement_date: z.iso
      .date()
      .meta({ description: '仕入日', examples: ['2025-04-01'] })
      .exactOptional(),
    supplier_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: '仕入先の取引先ID', examples: [1001] })
      .exactOptional(),
    is_qualified_invoice_issuer: z
      .boolean()
      .nullable()
      .meta({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        examples: [true],
      })
      .exactOptional(),
    payments_on: z.iso
      .date()
      .meta({ description: '支払期日', examples: ['2025-05-31'] })
      .exactOptional(),
    payment_method_type: PaymentMethodTypeSchema.exactOptional(),
    payment_partner_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: '支払先の取引先ID', examples: [1002] })
      .exactOptional(),
    charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
    charge_member_id: ChargeMemberIdSchema.exactOptional(),
    reporting_section_id: ReportingSectionIdSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    lines: z
      .array(ProcurementUpdateLineParamsSchema)
      .min(1)
      .max(500)
      .meta({
        description:
          '明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      })
      .exactOptional(),
  })
  .meta({ description: '仕入更新リクエストボディ' })

export type ProcurementUpdateRequestBody = z.infer<typeof ProcurementUpdateRequestBodySchema>

export const ProcurementPaymentStatusChangeRequestSchema = z
  .intersection(
    WithCompanyIdSchema,
    z.strictObject({ payment_status: ManualSettlementStatusSchema }),
  )
  .meta({ description: '決済ステータス変更リクエスト' })

export type ProcurementPaymentStatusChangeRequest = z.infer<
  typeof ProcurementPaymentStatusChangeRequestSchema
>

export const AdvanceReceiptDigestSchema = z
  .strictObject({
    id: z
      .string()
      .length(26)
      .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    deal_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計の取引ID(null は未連携を示す)', examples: [1001] })
      .exactOptional(),
    canceled: z.boolean().meta({ description: '取消状態', examples: [false] }),
    registered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
    registered_by: EmployeeSchema.nullable().meta({ description: '登録者' }),
    registered_by_member: MemberSchema.nullable().meta({ description: '登録者' }).exactOptional(),
    last_updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: EmployeeSchema.nullable().meta({ description: '変更者' }),
    last_updated_by_member: MemberSchema.nullable().meta({ description: '変更者' }).exactOptional(),
    amount_set: AmountSetSchema,
    total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '源泉徴収税額を除いた合計金額', examples: [100000] }),
    business: BusinessSchema,
    advance_receipt_no: z.string().meta({ description: '前受金No.', examples: ['AR211212-00001'] }),
    advance_receipt_date: z.iso
      .date()
      .meta({ description: '前受金発生日', examples: ['2025-04-01'] }),
    internal_subject: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: '前受金タイトル', examples: ['サンプル前受金'] })
      .exactOptional(),
    customer_order_no: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: '顧客注文No.', examples: ['PO-12345'] })
      .exactOptional(),
    customer: PartnerSchema.meta({ description: '顧客' }),
    bill_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '請求ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    billing_status: BillingStatusSchema.meta({ description: '請求書送付ステータス' }),
    billing_partner: PartnerSchema.meta({ description: '請求先' }),
    bills_on: z.iso
      .date()
      .nullable()
      .meta({ description: '請求予定日', examples: ['2025-04-15'] })
      .exactOptional(),
    is_reduced: z
      .boolean()
      .meta({ description: '前受金が取り崩されているかどうか', examples: [false] }),
    invoice_subject: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: '請求書件名', examples: ['サンプル請求書件名'] })
      .exactOptional(),
    invoice_note: z
      .string()
      .max(4000)
      .nullable()
      .meta({ description: '請求書の備考欄に掲載する内容', examples: ['請求書備考テキスト'] })
      .exactOptional(),
    collecting_partner: PartnerSchema.meta({ description: '入金元' }),
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: z.iso
      .date()
      .nullable()
      .meta({ description: '入金予定日', examples: ['2025-04-30'] })
      .exactOptional(),
    collection_status: CollectionStatusSchema.meta({ description: '決済ステータス' }),
    charge_employee: EmployeeSchema.nullable().exactOptional(),
    charge_member: MemberSchema.nullable().meta({ description: '社内担当者' }).exactOptional(),
    reporting_section: ReportingSectionSchema.exactOptional(),
    internal_memo: InternalMemoSchema.exactOptional(),
    sales_order_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    consumption_total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '売上計上済金額(取崩済金額)', examples: [50000] }),
    remaining_total_expense: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '前受金残額(取崩可能額)', examples: [50000] }),
  })
  .meta({ description: '前受金一覧情報' })

export type AdvanceReceiptDigest = z.infer<typeof AdvanceReceiptDigestSchema>

export const AdvanceReceiptBasicLineParamsSchema = z
  .strictObject({
    line_type: z
      .literal('basic')
      .meta({ description: '明細種別（前受金は basic のみサポート）', examples: ['basic'] }),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    description: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: '摘要', examples: ['前受金明細の摘要'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [1] }),
    unit_price: z
      .number()
      .min(0)
      .max(999999999999)
      .meta({ description: '単価', examples: [100000] }),
    uom_name: z
      .string()
      .max(10)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    is_manual_tax_entry: z
      .boolean()
      .meta({ description: '税の手動入力を行うかどうか', examples: [false] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .nullable()
      .meta({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        examples: [10000],
      })
      .exactOptional(),
  })
  .meta({ description: '前受金通常明細パラメータ' })

export type AdvanceReceiptBasicLineParams = z.infer<typeof AdvanceReceiptBasicLineParamsSchema>

export const AdvanceReceiptRequestBaseSchema = z.strictObject({
  account_item_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '勘定科目ID', examples: [12345] })
    .exactOptional(),
  accounting_reporting_section_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })
    .exactOptional(),
  advance_receipt_date: z.iso
    .date()
    .meta({ description: '前受金発生日', examples: ['2024-01-31'] })
    .exactOptional(),
  billing_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '請求先の取引先ID', examples: [1002] })
    .exactOptional(),
  bills_on: z.iso
    .date()
    .meta({ description: '請求日', examples: ['2024-02-01'] })
    .exactOptional(),
  business_id: z
    .string()
    .length(26)
    .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
  charge_member_id: ChargeMemberIdSchema.exactOptional(),
  collecting_partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '入金元の取引先ID', examples: [1003] })
    .exactOptional(),
  collection_method_type: CollectionMethodTypeSchema.exactOptional(),
  collects_on: z.iso
    .date()
    .meta({ description: '入金期日', examples: ['2024-02-28'] })
    .exactOptional(),
  customer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .meta({ description: '顧客の取引先ID', examples: [1001] })
    .exactOptional(),
  customer_order_no: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
    .exactOptional(),
  internal_memo: InternalMemoSchema.exactOptional(),
  internal_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '前受金タイトル', examples: ['前受金サンプル案件'] })
    .exactOptional(),
  invoice_note: z
    .string()
    .max(4000)
    .nullable()
    .meta({
      description: '請求書の備考欄に掲載する内容',
      examples: ['お振込期限は月末までとなります'],
    })
    .exactOptional(),
  invoice_subject: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '請求書件名', examples: ['前受金請求書件名'] })
    .exactOptional(),
  invoice_template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '請求書テンプレートID', examples: [10002] })
    .exactOptional(),
  item_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: '会計品目タグID', examples: [2001] })
    .exactOptional(),
  lines: z
    .array(AdvanceReceiptBasicLineParamsSchema)
    .min(1)
    .max(500)
    .meta({ description: '明細リスト' })
    .exactOptional(),
  memo_tags: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ examples: [3001] }),
    )
    .nullable()
    .meta({ description: 'メモタグID' })
    .exactOptional(),
  reporting_section_id: ReportingSectionIdSchema.exactOptional(),
  sales_order_id: z
    .string()
    .length(26)
    .nullable()
    .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
    .exactOptional(),
  segment_tag_1_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: 'セグメントタグ1のID', examples: [12345] })
    .exactOptional(),
  segment_tag_2_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: 'セグメントタグ2のID', examples: [12345] })
    .exactOptional(),
  segment_tag_3_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854775808n))
    .nullable()
    .meta({ description: 'セグメントタグ3のID', examples: [12345] })
    .exactOptional(),
})

export type AdvanceReceiptRequestBase = z.infer<typeof AdvanceReceiptRequestBaseSchema>

export const AdvanceReceiptMinimalResponseSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type AdvanceReceiptMinimalResponse = z.infer<typeof AdvanceReceiptMinimalResponseSchema>

export const ReportTypeEnumSchema = z
  .enum(['quotation', 'delivery', 'invoice', 'purchase_order'])
  .meta({
    description:
      '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
    examples: ['invoice'],
  })

export type ReportTypeEnum = z.infer<typeof ReportTypeEnumSchema>

export const ReportTypeSchema = z
  .strictObject({
    id: ReportTypeEnumSchema.meta({ description: '帳票種別区分' }),
    name: z.string().meta({ description: '表示名', examples: ['請求書'] }),
  })
  .meta({ description: '帳票種別' })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const InvoiceTemplateSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(9223372036854775808n))
      .meta({ description: '請求書テンプレートID', examples: [1001] }),
    name: z.string().meta({ description: 'テンプレート名', examples: ['デフォルトテンプレート'] }),
    layout_name: z
      .string()
      .nullable()
      .meta({ description: 'レイアウト名', examples: ['standard'] })
      .exactOptional(),
    is_default: z.boolean().meta({ description: 'デフォルトかどうか', examples: [true] }),
    report_type: ReportTypeSchema.meta({ description: '帳票種別' }),
  })
  .meta({ description: '請求書テンプレート' })

export type InvoiceTemplate = z.infer<typeof InvoiceTemplateSchema>

export const AdvanceReceiptBasicLineDetailSchema = z
  .strictObject({
    line_no: z
      .int32()
      .max(2147483647)
      .meta({ description: '明細行番号', examples: [1] }),
    line_type: z
      .literal('basic')
      .meta({ description: '明細種別（前受金明細は basic のみ）', examples: ['basic'] }),
    master_item: MasterItemDetailSchema.exactOptional(),
    deal_line_type: DealLineTypeDetailSchema,
    description: z
      .string()
      .nullable()
      .meta({ description: '摘要', examples: ['パンフレットデザイン料'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [100] }),
    uom_name: z
      .string()
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    unit_price: z.number().meta({ description: '単価', examples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: TaxTypeDetailSchema.exactOptional(),
  })
  .meta({ description: '前受金通常明細詳細' })

export type AdvanceReceiptBasicLineDetail = z.infer<typeof AdvanceReceiptBasicLineDetailSchema>

export const AdvanceReceiptDetailSchema = z
  .intersection(
    AdvanceReceiptDigestSchema,
    z.strictObject({
      account_item: AccountItemSchema.meta({ description: '勘定科目' }),
      item_tag: ItemTagDetailSchema.meta({ description: '会計品目タグ' }).exactOptional(),
      memo_tags: z
        .array(MemoTagDetailSchema)
        .nullable()
        .meta({ description: 'メモタグ' })
        .exactOptional(),
      segment_tag_1: SegmentTagSchema.meta({ description: 'セグメントタグ1' }).exactOptional(),
      segment_tag_2: SegmentTagSchema.meta({ description: 'セグメントタグ2' }).exactOptional(),
      segment_tag_3: SegmentTagSchema.meta({ description: 'セグメントタグ3' }).exactOptional(),
      invoice_template: InvoiceTemplateSchema,
      lines: z.array(AdvanceReceiptBasicLineDetailSchema).meta({ description: '明細リスト' }),
      amount_set_rates: z.array(AmountSetRateSchema),
    }),
  )
  .meta({ description: '前受金詳細情報' })

export type AdvanceReceiptDetail = z.infer<typeof AdvanceReceiptDetailSchema>

export const AdvanceReceiptReductionLineParamsSchema = z
  .strictObject({
    line_type: z
      .literal('basic')
      .meta({ description: '明細種別（売上は basic のみサポート）', examples: ['basic'] }),
    deal_line_type_id: z
      .string()
      .length(26)
      .meta({ description: '明細取引タイプID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    master_item_id: z
      .string()
      .length(26)
      .nullable()
      .meta({ description: '商品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    description: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: '摘要', examples: ['売上明細の摘要'] })
      .exactOptional(),
    quantity: z.number().meta({ description: '数量', examples: [1] }),
    unit_price: z
      .number()
      .min(0)
      .max(999999999999)
      .meta({ description: '単価', examples: [100000] }),
    uom_name: z
      .string()
      .max(10)
      .nullable()
      .meta({ description: '単位', examples: ['個'] })
      .exactOptional(),
    item_tag_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計品目タグID', examples: [2001] })
      .exactOptional(),
    accounting_reporting_section_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません', examples: [67890] })
      .exactOptional(),
    memo_tags: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [3001] }),
      )
      .nullable()
      .meta({ description: 'メモタグID' })
      .exactOptional(),
    is_manual_tax_entry: z
      .boolean()
      .meta({ description: '税の手動入力を行うかどうか', examples: [false] }),
    tax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .nullable()
      .meta({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        examples: [10000],
      })
      .exactOptional(),
    segment_tag_1_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ1のID', examples: [12345] })
      .exactOptional(),
    segment_tag_2_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ2のID', examples: [12345] })
      .exactOptional(),
    segment_tag_3_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .nullable()
      .meta({ description: 'セグメントタグ3のID', examples: [12345] })
      .exactOptional(),
  })
  .meta({ description: '売上通常明細パラメータ' })

export type AdvanceReceiptReductionLineParams = z.infer<
  typeof AdvanceReceiptReductionLineParamsSchema
>

export const AdvanceReceiptReductionResultSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '取崩元の前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  sales_id: z
    .string()
    .length(26)
    .meta({ description: '登録された売上のID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type AdvanceReceiptReductionResult = z.infer<typeof AdvanceReceiptReductionResultSchema>

export const AdvanceReceiptPeriodicReductionResultSchema = z.strictObject({
  id: z
    .string()
    .length(26)
    .meta({ description: '取崩元の前受金ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  periodic_sales_id: z
    .string()
    .length(26)
    .meta({ description: '登録された定期取崩売上ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  registered_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '登録日時', examples: ['2025-01-15T10:30:00+09:00'] }),
  last_updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '変更日時', examples: ['2025-01-16T14:45:00+09:00'] }),
})

export type AdvanceReceiptPeriodicReductionResult = z.infer<
  typeof AdvanceReceiptPeriodicReductionResultSchema
>

export const AdvanceReceiptCollectionStatusChangeRequestSchema = z
  .intersection(
    WithCompanyIdSchema,
    z.strictObject({
      collection_status: z
        .enum(['not_settled', 'settled', 'none'])
        .meta({
          description: '決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)',
          examples: ['settled'],
        }),
    }),
  )
  .meta({ description: '決済ステータス変更リクエスト' })

export type AdvanceReceiptCollectionStatusChangeRequest = z.infer<
  typeof AdvanceReceiptCollectionStatusChangeRequestSchema
>

export const CompanyIdParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(1n).max(9223372036854775808n))
  .meta({ examples: [1] })
export const StartBusinessDateParamsSchema = z.iso.date()
export const EndBusinessDateParamsSchema = z.iso.date()
export const StartLastUpdatedDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const SalesProgressionIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
  ),
)
export const BusinessPhaseIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
  ),
)
export const ChargeEmployeeIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1001] }),
  ),
)
export const ChargeMemberIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
)
export const CustomerIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [12345] }),
  ),
)
export const CodeParamsSchema = z.string().meta({ examples: ['B-0000000003'] })
export const CanceledParamsSchema = z.stringbool().default(false)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(20)
export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(2147483647),
  )
  .default(0)
export const TypeParamsSchema = z
  .enum(['procurement', 'external_procurement', 'other_cost'])
  .meta({ examples: ['procurement'] })
export const StartAmountExcludingTaxParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-999999999999n).max(999999999999n))
  .meta({ examples: [100] })
export const EndAmountExcludingTaxParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-999999999999n).max(999999999999n))
  .meta({ examples: [1000] })
export const StartDatePeriodParamsSchema = z.iso.date().meta({ examples: ['2025-04-01'] })
export const EndDatePeriodParamsSchema = z.iso.date().meta({ examples: ['2025-06-30'] })
export const MasterItemIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
)
export const StartQuantityParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-99999999n).max(99999999n))
  .meta({ examples: [1] })
export const EndQuantityParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-99999999n).max(99999999n))
  .meta({ examples: [100] })
export const StartUnitPriceParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-999999999999n).max(999999999999n))
  .meta({ examples: [100] })
export const EndUnitPriceParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(-999999999999n).max(999999999999n))
  .meta({ examples: [10000] })
export const ReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const SupplierIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1001] }),
  ),
)
export const PaymentPartnerIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1002] }),
  ),
)
export const AccountingReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const ItemTagIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [2001] }),
  ),
)
export const SegmentTag1IdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [12345] }),
  ),
)
export const SegmentTag2IdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [12345] }),
  ),
)
export const SegmentTag3IdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [12345] }),
  ),
)
export const BusinessIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
)
export const CostBudgetNoParamsSchema = z.string().meta({ examples: ['CB-2024-0001'] })
export const StartLastUpdatedDate2ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDate2ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const PurchaseOrderStartRegisteredDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2025-01-01'] })
export const PurchaseOrderEndRegisteredDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2025-05-01'] })
export const PurchaseOrderStartLastUpdatedDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2025-01-01'] })
export const PurchaseOrderEndLastUpdatedDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2025-05-01'] })
export const StartPurchaseOrderDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndPurchaseOrderDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const PurchaseOrderNoParamsSchema = z.string().meta({ examples: ['PO-2024-0001'] })
export const PaymentStatusParamsSchema = z
  .enum(['none', 'not_settled', 'partially_settled', 'settled'])
  .meta({ examples: ['not_settled'] })
export const IssuedParamsSchema = z.stringbool()
export const ProcurementStatusParamsSchema = z
  .enum(['not_sold', 'partially_sold', 'sold'])
  .meta({ examples: ['not_sold'] })
export const StartRegisteredDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndRegisteredDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartLastUpdatedDate3ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDate3ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartQuotationDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndQuotationDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const QuotationNoParamsSchema = z.string().meta({ examples: ['Q-2024-0001'] })
export const StartGrossProfitAmountExcludingTaxParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(-999999999999).max(999999999999),
  )
  .meta({ examples: [10000] })
export const EndGrossProfitAmountExcludingTaxParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(-999999999999).max(999999999999),
  )
  .meta({ examples: [500000] })
export const StartGrossProfitRateParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(-99999.999).max(99999.999),
  )
  .meta({ examples: [10] })
export const EndGrossProfitRateParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(-99999.999).max(99999.999),
  )
  .meta({ examples: [50] })
export const QuotationStatusParamsSchema = z
  .enum(['unanswered', 'order_received', 'order_lost'])
  .meta({ examples: ['unanswered'] })
export const BillingStatusParamsSchema = z
  .enum(['not_billed', 'partially_billed', 'billed', 'none'])
  .meta({ examples: ['not_billed'] })
export const StartSalesOrderDateParamsSchema = z.iso.date().meta({ examples: ['2024-01-01'] })
export const EndSalesOrderDateParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const SalesOrderNoParamsSchema = z.string().meta({ examples: ['SO-2024-0001'] })
export const StartRegisteredDate2ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndRegisteredDate2ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartDeliveryDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndDeliveryDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartAcceptanceDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndAcceptanceDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const DeliveryNoParamsSchema = z.string().meta({ examples: ['D-2024-0001'] })
export const DeliveryStatusParamsSchema = z
  .enum(['not_delivered', 'delivered'])
  .meta({ examples: ['not_delivered'] })
export const StartRegisteredDate3ParamsSchema = z.iso.date().meta({ examples: ['2024-01-01'] })
export const EndRegisteredDate3ParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const StartLastUpdatedDate4ParamsSchema = z.iso.date().meta({ examples: ['2024-01-01'] })
export const EndLastUpdatedDate4ParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const StartRevenueRecognitionDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2024-01-01'] })
export const EndRevenueRecognitionDateParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const SalesNoParamsSchema = z.string().meta({ examples: ['S-2024-0001'] })
export const BillingStatus2ParamsSchema = z
  .enum(['not_billed', 'billed', 'none'])
  .meta({ examples: ['not_billed'] })
export const CollectionStatusParamsSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'none'])
  .meta({ examples: ['not_settled'] })
export const StartRecurrencePeriodParamsSchema = z.iso.date().meta({ examples: ['2024-01-01'] })
export const EndRecurrencePeriodParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const StartRecordedCountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(2147483647),
  )
  .meta({ examples: [0] })
export const EndRecordedCountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(2147483647),
  )
  .meta({ examples: [12] })
export const StartTotalScheduleCountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(2147483647),
  )
  .meta({ examples: [0] })
export const EndTotalScheduleCountParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(2147483647),
  )
  .meta({ examples: [12] })
export const StartNextSalesOnParamsSchema = z.iso.date().meta({ examples: ['2024-01-01'] })
export const EndNextSalesOnParamsSchema = z.iso.date().meta({ examples: ['2024-12-31'] })
export const StartLastRevenueRecognitionDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2024-01-01'] })
export const EndLastRevenueRecognitionDateParamsSchema = z.iso
  .date()
  .meta({ examples: ['2024-12-31'] })
export const PeriodicSalesNoParamsSchema = z.string().meta({ examples: ['PS-2024-0001'] })
export const PeriodicSalesIdParamsSchema = z
  .string()
  .length(26)
  .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
export const StartScheduledDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndScheduledDateParamsSchema = z.iso.date().meta({ examples: ['2025-12-31'] })
export const StartBillsOnParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndBillsOnParamsSchema = z.iso.date().meta({ examples: ['2025-12-31'] })
export const StartCollectsOnParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndCollectsOnParamsSchema = z.iso.date().meta({ examples: ['2025-12-31'] })
export const StartLastUpdatedDate5ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDate5ParamsSchema = z.iso.date().meta({ examples: ['2025-12-31'] })
export const OtherCostNoParamsSchema = z.string().meta({ examples: ['OC-2024-0001'] })
export const StartRegisteredDate4ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndRegisteredDate4ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartLastUpdatedDate6ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDate6ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartProcurementDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndProcurementDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const BusinessIds2ParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
)
export const ProcurementNoParamsSchema = z.string().meta({ examples: ['PR-2024-0001'] })
export const PaymentStatus2ParamsSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'none'])
  .meta({ examples: ['not_settled'] })
export const AdvanceReceiptNoParamsSchema = z
  .string()
  .max(100)
  .meta({ examples: ['AR211212-00001'] })
export const StartAdvanceReceiptDateParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndAdvanceReceiptDateParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartRegisteredDate5ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndRegisteredDate5ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const StartLastUpdatedDate7ParamsSchema = z.iso.date().meta({ examples: ['2025-01-01'] })
export const EndLastUpdatedDate7ParamsSchema = z.iso.date().meta({ examples: ['2025-05-01'] })
export const CollectionStatus2ParamsSchema = z
  .enum(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'])
  .meta({ examples: ['not_settled'] })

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
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, BusinessRequestBaseSchema),
        z.strictObject({}).refine((val) => ['name'].every((key) => Object.hasOwn(val, key))),
      ),
    },
  },
}
export const BusinessUpdateRequestRequestBody = {
  description: '案件更新リクエスト',
  content: {
    'application/json': { schema: z.intersection(WithCompanyIdSchema, BusinessRequestBaseSchema) },
  },
}
export const BusinessCancelRequestRequestBody = {
  description: '案件取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const BusinessCloseRequestRequestBody = {
  description: '案件ロックリクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const BusinessReopenRequestRequestBody = {
  description: '案件ロック解除リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const CostBudgetCreateRequestRequestBody = {
  description: '原価予算登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema),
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
      schema: z.intersection(
        z.intersection(
          z.intersection(WithCompanyIdSchema, CostBudgetRequestBaseSchema),
          BasicCostBudgetRequestPropertiesSchema,
        ),
        ProcurementCostBudgetRequestPropertiesSchema,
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
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const PurchaseOrderCreateRequestRequestBody = {
  description: '発注登録リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              [
                'purchase_order_date',
                'supplier_id',
                'payment_method_type',
                'payment_partner_id',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        PurchaseOrderRequestBaseSchema,
      ),
    },
  },
}
export const PurchaseOrderUpdateRequestRequestBody = {
  description: '発注更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z.strictObject({
            branch_no: z
              .int32()
              .nullable()
              .meta({ description: '枝番', examples: [1] })
              .exactOptional(),
          }),
        ),
        PurchaseOrderRequestBaseSchema,
      ),
    },
  },
}
export const PurchaseOrderCancellationRequestRequestBody = {
  description: '発注取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema } },
}
export const QuotationCreateRequestRequestBody = {
  description: '見積登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        QuotationRequestBaseSchema,
      ),
    },
  },
}
export const QuotationUpdateRequestRequestBody = {
  description: '見積更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, QuotationRequestBaseSchema),
        z.strictObject({
          branch_no: z
            .int32()
            .nullable()
            .meta({ description: '枝番', examples: [1] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const QuotationCancellationRequestRequestBody = {
  description: '見積取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema } },
}
export const SalesOrderCreateRequestRequestBody = {
  description: '受注登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
        z
          .strictObject({})
          .refine((val) =>
            [
              'sales_order_date',
              'customer_id',
              'billing_creating_method_type',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(val, key)),
          ),
      ),
    },
  },
}
export const SalesOrderUpdateRequestRequestBody = {
  description: '受注更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
        z.strictObject({
          delivery_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '納品書テンプレートID', examples: [10001] })
            .exactOptional(),
          invoice_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '請求書テンプレートID', examples: [10002] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const SalesOrderCancelRequestRequestBody = {
  description: '受注取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const DeliveryCreateRequestRequestBody = {
  description: '納品登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({
              sales_order_id: z
                .string()
                .length(26)
                .nullable()
                .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
                .exactOptional(),
            })
            .refine((val) =>
              [
                'delivery_date',
                'customer_id',
                'billing_partner_id',
                'billing_creating_method_type',
                'collecting_partner_id',
                'collection_method_type',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        DeliveryRequestBaseSchema,
      ),
    },
  },
}
export const DeliveryUpdateRequestRequestBody = {
  description: '納品更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, DeliveryRequestBaseSchema),
        z.strictObject({
          branch_no: z
            .int32()
            .nullable()
            .meta({ description: '枝番', examples: [1] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const DeliveryCancelRequestRequestBody = {
  description: '納品取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const SaleCreateRequestRequestBody = {
  description: '売上登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({
              sales_order_id: z
                .string()
                .length(26)
                .nullable()
                .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
                .exactOptional(),
              delivery_id: z
                .string()
                .length(26)
                .nullable()
                .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
                .exactOptional(),
              billing_creating_method_type: BillingCreatingMethodTypeSchema,
            })
            .refine((val) =>
              [
                'revenue_recognition_date',
                'customer_id',
                'billing_partner_id',
                'collecting_partner_id',
                'collection_method_type',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        SaleRequestBaseSchema,
      ),
    },
  },
}
export const SaleUpdateRequestRequestBody = {
  description: '売上更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, SaleRequestBaseSchema),
        z.strictObject({
          invoice_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '請求書テンプレートID', examples: [10002] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const SaleCancelRequestRequestBody = {
  description: '売上取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const PeriodicSaleCreateRequestRequestBody = {
  description: '定期売上登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              [
                'customer_id',
                'recurrence_rule',
                'billing_partner_id',
                'billing_creating_method_type',
                'collecting_partner_id',
                'collection_method_type',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        PeriodicSaleRequestBaseSchema,
      ),
    },
  },
}
export const PeriodicSaleUpdateRequestRequestBody = {
  description: '定期売上更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(WithCompanyIdSchema, PeriodicSaleRequestBaseSchema),
        z.strictObject({
          invoice_template_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '請求書テンプレートID', examples: [10002] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const PeriodicSaleCancelRequestRequestBody = {
  description: '定期売上取消リクエスト',
  required: true,
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const SalesScheduleUpdateRequestRequestBody = {
  description: '売上予定更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: z.intersection(WithCompanyIdSchema, SalesScheduleUpdateParamsSchema),
    },
  },
}
export const SalesScheduleActualizationRequestRequestBody = {
  description: '売上予定計上リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const OtherCostCreateRequestRequestBody = {
  description: 'その他原価登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          amount_excluding_tax: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-999999999999n).max(999999999999n))
            .meta({ description: '税抜金額', examples: [10000] }),
          incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
          memo: z
            .string()
            .nullable()
            .meta({ description: 'メモ', examples: ['その他原価メモ'] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const OtherCostUpdateRequestRequestBody = {
  description: 'その他原価更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          amount_excluding_tax: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-999999999999n).max(999999999999n))
            .meta({ description: '税抜金額', examples: [10000] })
            .exactOptional(),
          incurred_date: z.iso
            .date()
            .meta({ description: '発生日', examples: ['2025-04-01'] })
            .exactOptional(),
          memo: z
            .string()
            .nullable()
            .meta({ description: 'メモ', examples: ['その他原価メモ'] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const OtherCostRestorationRequestRequestBody = {
  description: 'その他原価復元リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema } },
}
export const OtherCostCancellationRequestRequestBody = {
  description: 'その他原価取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema } },
}
export const ProcurementCreateRequestRequestBody = {
  description: '仕入登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
              [
                'procurement_date',
                'supplier_id',
                'payments_on',
                'payment_method_type',
                'payment_partner_id',
                'lines',
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        ProcurementRequestBaseSchema,
      ),
    },
  },
}
export const ProcurementUpdateRequestRequestBody = {
  description: '仕入更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(WithCompanyIdSchema, ProcurementUpdateRequestBodySchema),
    },
  },
}
export const ProcurementCancellationRequestRequestBody = {
  description: '仕入取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema } },
}
export const AdvanceReceiptCreateRequestRequestBody = {
  description: '前受金登録リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          WithCompanyIdSchema,
          z
            .strictObject({})
            .refine((val) =>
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
              ].every((key) => Object.hasOwn(val, key)),
            ),
        ),
        AdvanceReceiptRequestBaseSchema,
      ),
    },
  },
}
export const AdvanceReceiptUpdateRequestRequestBody = {
  description: '前受金更新リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          account_item_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '勘定科目ID', examples: [12345] })
            .exactOptional(),
          accounting_reporting_section_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .nullable()
            .meta({
              description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
              examples: [67890],
            })
            .exactOptional(),
          advance_receipt_date: z.iso
            .date()
            .meta({ description: '前受金発生日', examples: ['2024-01-31'] })
            .exactOptional(),
          business_id: z
            .string()
            .length(26)
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
          charge_member_id: ChargeMemberIdSchema.exactOptional(),
          customer_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '顧客の取引先ID', examples: [1001] })
            .exactOptional(),
          customer_order_no: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
            .exactOptional(),
          internal_memo: InternalMemoSchema.exactOptional(),
          internal_subject: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '前受金タイトル', examples: ['前受金サンプル案件'] })
            .exactOptional(),
          item_tag_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .nullable()
            .meta({ description: '会計品目タグID', examples: [2001] })
            .exactOptional(),
          lines: z
            .array(AdvanceReceiptBasicLineParamsSchema)
            .min(1)
            .max(500)
            .meta({ description: '明細リスト' })
            .exactOptional(),
          memo_tags: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [3001] }),
            )
            .nullable()
            .meta({ description: 'メモタグID' })
            .exactOptional(),
          reporting_section_id: ReportingSectionIdSchema.exactOptional(),
          segment_tag_1_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .nullable()
            .meta({ description: 'セグメントタグ1のID', examples: [12345] })
            .exactOptional(),
          segment_tag_2_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .nullable()
            .meta({ description: 'セグメントタグ2のID', examples: [12345] })
            .exactOptional(),
          segment_tag_3_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .nullable()
            .meta({ description: 'セグメントタグ3のID', examples: [12345] })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const AdvanceReceiptCancelRequestRequestBody = {
  description: '前受金取消リクエスト',
  content: { 'application/json': { schema: WithCompanyIdSchema, example: { company_id: 1 } } },
}
export const AdvanceReceiptReductionRequestRequestBody = {
  description: '前受金取崩（売上登録）リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          revenue_recognition_date: z.iso
            .date()
            .meta({ description: '売上日', examples: ['2024-01-31'] }),
          customer_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '顧客の取引先ID', examples: [1001] }),
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          subject: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '売上タイトル', examples: ['売上サンプル案件'] })
            .exactOptional(),
          customer_order_no: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
            .exactOptional(),
          charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
          charge_member_id: ChargeMemberIdSchema.exactOptional(),
          reporting_section_id: ReportingSectionIdSchema.exactOptional(),
          internal_memo: InternalMemoSchema.exactOptional(),
          sales_order_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          delivery_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          lines: z
            .array(AdvanceReceiptReductionLineParamsSchema)
            .min(1)
            .max(500)
            .meta({ description: '明細リスト' }),
        }),
      ),
    },
  },
}
export const AdvanceReceiptPeriodicReductionRequestRequestBody = {
  description: '前受金取崩（定期売上登録）リクエスト',
  content: {
    'application/json': {
      schema: z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          customer_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ description: '顧客の取引先ID', examples: [1001] }),
          recurrence_rule: RecurrenceRuleSchema,
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          subject: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '定期売上タイトル', examples: ['サンプル案件定期売上の件'] })
            .exactOptional(),
          customer_order_no: z
            .string()
            .max(100)
            .nullable()
            .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
            .exactOptional(),
          charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
          charge_member_id: ChargeMemberIdSchema.exactOptional(),
          reporting_section_id: ReportingSectionIdSchema.exactOptional(),
          internal_memo: InternalMemoSchema.exactOptional(),
          lines: z
            .array(AdvanceReceiptReductionLineParamsSchema)
            .min(1)
            .meta({ description: '明細リスト' }),
        }),
      ),
    },
  },
}

export const BusinessIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        businesses: z.array(BusinessDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const BadRequestErrorResponseResponse = {
  description: 'Bad Request - リクエストパラメータが不正',
  content: {
    'application/json': {
      schema: ProductErrorSchema,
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
      schema: AuthErrorSchema,
      example: { message: 'ログインをして下さい', code: 'invalid_access_token' },
    },
  },
}
export const ForbiddenErrorResponseResponse = {
  description: 'Forbidden - アクセス権限がない',
  content: {
    'application/json': {
      schema: ProductErrorSchema,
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
      schema: ProductErrorSchema,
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
      schema: ProductErrorSchema,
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
      schema: ProductErrorSchema,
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
  content: { 'application/json': { schema: BusinessMinimalResponseSchema } },
}
export const ConflictErrorResponseResponse = {
  description: 'Conflict - リソースの競合',
  content: {
    'application/json': {
      schema: ProductErrorSchema,
      example: {
        status_code: 409,
        errors: [{ codes: ['conflict'], messages: ['リソースが競合しています。'] }],
      },
    },
  },
}
export const BusinessShowResponseResponse = {
  description: '案件詳細取得のレスポンス',
  content: { 'application/json': { schema: BusinessDetailSchema } },
}
export const BusinessUpdateResponseResponse = {
  description: '案件更新のレスポンス',
  content: { 'application/json': { schema: BusinessMinimalResponseSchema } },
}
export const BusinessCancelResponseResponse = {
  description: '案件取消のレスポンス',
  content: { 'application/json': { schema: BusinessMinimalResponseSchema } },
}
export const BusinessCloseResponseResponse = {
  description: '案件ロックのレスポンス',
  content: { 'application/json': { schema: BusinessMinimalResponseSchema } },
}
export const BusinessReopenResponseResponse = {
  description: '案件ロック解除のレスポンス',
  content: { 'application/json': { schema: BusinessMinimalResponseSchema } },
}
export const CostBudgetIndexResponseResponse = {
  description: '原価予算一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        cost_budgets: z.array(CostBudgetDetailSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const CostBudgetCreateResponseResponse = {
  description: '原価予算登録のレスポンス',
  content: { 'application/json': { schema: CostBudgetMinimalResponseSchema } },
}
export const CostBudgetShowResponseResponse = {
  description: '原価予算詳細取得のレスポンス',
  content: { 'application/json': { schema: CostBudgetDetailSchema } },
}
export const CostBudgetUpdateResponseResponse = {
  description: '原価予算更新のレスポンス',
  content: { 'application/json': { schema: CostBudgetMinimalResponseSchema } },
}
export const CostBudgetCancelResponseResponse = {
  description: '原価予算取消のレスポンス',
  content: { 'application/json': { schema: CostBudgetMinimalResponseSchema } },
}
export const BusinessPhasesIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({ business_phases: z.array(BusinessPhase2Schema) }),
    },
  },
}
export const SalesProgressionIndexResponseResponse = {
  description: '営業進捗一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({ sales_progressions: z.array(SalesProgression2Schema) }),
    },
  },
}
export const ItemsIndexResponseResponse = {
  description: '商品一覧のレスポンス',
  content: { 'application/json': { schema: z.strictObject({ items: z.array(MasterItemSchema) }) } },
}
export const DealLineTypesIndexResponseResponse = {
  description: '明細取引タイプ一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({ deal_line_types: z.array(DealLineTypeSchema) }),
    },
  },
}
export const EmployeesIndexResponseResponse = {
  description: '従業員一覧のレスポンス',
  content: {
    'application/json': { schema: z.strictObject({ employees: z.array(Employee2Schema) }) },
  },
}
export const MembersIndexResponseResponse = {
  description: 'メンバー一覧のレスポンス',
  content: {
    'application/json': { schema: z.strictObject({ members: z.array(MasterMemberSchema) }) },
  },
}
export const CustomFieldDefinitionsIndexResponseResponse = {
  description: 'カスタム項目定義一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({ custom_field_definitions: z.array(CustomFieldDefinitionSchema) }),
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
      schema: z.strictObject({
        purchase_orders: z.array(PurchaseOrderDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const PurchaseOrderCreateResponseResponse = {
  description: '発注登録のレスポンス',
  content: { 'application/json': { schema: PurchaseOrderMinimalResponseSchema } },
}
export const PurchaseOrderUpdateResponseResponse = {
  description: '発注更新のレスポンス',
  content: { 'application/json': { schema: PurchaseOrderMinimalResponseSchema } },
}
export const PurchaseOrderCancellationResponseResponse = {
  description: '発注取消のレスポンス',
  content: { 'application/json': { schema: PurchaseOrderMinimalResponseSchema } },
}
export const QuotationIndexResponseResponse = {
  description: '見積一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        quotations: z.array(QuotationListItemSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const QuotationCreateResponseResponse = {
  description: '見積登録のレスポンス',
  content: { 'application/json': { schema: QuotationMinimalResponseSchema } },
}
export const QuotationUpdateResponseResponse = {
  description: '見積更新のレスポンス',
  content: { 'application/json': { schema: QuotationMinimalResponseSchema } },
}
export const QuotationCancellationResponseResponse = {
  description: '見積取消のレスポンス',
  content: { 'application/json': { schema: QuotationMinimalResponseSchema } },
}
export const SalesOrderIndexResponseResponse = {
  description: '受注一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        sales_orders: z.array(SalesOrderDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const SalesOrderCreateResponseResponse = {
  description: '受注登録のレスポンス',
  content: { 'application/json': { schema: SalesOrderMinimalResponseSchema } },
}
export const SalesOrderUpdateResponseResponse = {
  description: '受注更新のレスポンス',
  content: { 'application/json': { schema: SalesOrderMinimalResponseSchema } },
}
export const SalesOrderCancelResponseResponse = {
  description: '受注取消のレスポンス',
  content: { 'application/json': { schema: SalesOrderMinimalResponseSchema } },
}
export const DeliveryIndexResponseResponse = {
  description: '納品一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        deliveries: z.array(DeliveryDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const DeliveryCreateResponseResponse = {
  description: '納品登録のレスポンス',
  content: { 'application/json': { schema: DeliveryMinimalResponseSchema } },
}
export const DeliveryUpdateResponseResponse = {
  description: '納品更新のレスポンス',
  content: { 'application/json': { schema: DeliveryMinimalResponseSchema } },
}
export const DeliveryCancelResponseResponse = {
  description: '納品取消のレスポンス',
  content: { 'application/json': { schema: DeliveryMinimalResponseSchema } },
}
export const SalesIndexResponseResponse = {
  description: '売上一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({ sales: z.array(SaleDigestSchema), meta: PaginationMetaSchema }),
    },
  },
}
export const SaleCreateResponseResponse = {
  description: '売上登録のレスポンス',
  content: { 'application/json': { schema: SaleMinimalResponseSchema } },
}
export const SaleUpdateResponseResponse = {
  description: '売上更新のレスポンス',
  content: { 'application/json': { schema: SaleMinimalResponseSchema } },
}
export const SaleCancelResponseResponse = {
  description: '売上取消のレスポンス',
  content: { 'application/json': { schema: SaleMinimalResponseSchema } },
}
export const PeriodicSaleListResponseResponse = {
  description: '定期売上一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        periodic_sales: z.array(PeriodicSaleDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const PeriodicSaleCreateResponseResponse = {
  description: '定期売上登録のレスポンス',
  content: { 'application/json': { schema: PeriodicSaleMinimalResponseSchema } },
}
export const PeriodicSaleShowResponseResponse = {
  description: '定期売上詳細取得のレスポンス',
  content: {
    'application/json': {
      schema: z.intersection(
        PeriodicSaleDigestSchema,
        z.object({
          total_amount_set: AmountSetSchema,
          each_amount_set: AmountSetSchema.meta({ description: '定期売上額（単体）' }),
          each_amount_set_rates: z
            .array(AmountSetRateSchema)
            .meta({ description: '定期売上単体の税率' }),
          customer_order_no: z
            .string()
            .nullable()
            .meta({ description: '顧客注文No.', examples: ['PO-2025-001'] }),
          recurrence_rule: RecurrenceRuleSchema,
          next_sales_on: z.iso
            .date()
            .nullable()
            .meta({ description: '次回売上予定日', examples: ['2025-05-31'] }),
          lines: z.array(PeriodicSaleLineDetailSchema).meta({ description: '定期売上明細リスト' }),
          billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
          bills_on_rule: ScheduledDateRuleSchema.nullable(),
          invoice_template_name: z
            .string()
            .nullable()
            .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] })
            .exactOptional(),
          invoice_subject: z
            .string()
            .nullable()
            .meta({ description: '請求書件名', examples: ['月額保守費用'] })
            .exactOptional(),
          collects_on_rule: ScheduledDateRuleSchema.nullable(),
          collection_method_type: CollectionMethodTypeWithNoneSchema,
        }),
      ),
    },
  },
}
export const PeriodicSaleUpdateResponseResponse = {
  description: '定期売上更新のレスポンス',
  content: { 'application/json': { schema: PeriodicSaleMinimalResponseSchema } },
}
export const SalesEntryListResponseResponse = {
  description: '売上計上状況一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        sales_entries: z.array(SalesEntrySchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const PeriodicSaleCancelResponseResponse = {
  description: '定期売上取消のレスポンス',
  content: { 'application/json': { schema: PeriodicSaleMinimalResponseSchema } },
}
export const SalesScheduleIndexResponseResponse = {
  description: '売上予定一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        sales_schedules: z.array(SalesScheduleDigestSchema).meta({ description: '売上予定一覧' }),
        meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
      }),
    },
  },
}
export const SalesScheduleShowResponseResponse = {
  description: '売上予定詳細取得のレスポンス',
  content: { 'application/json': { schema: SalesScheduleDetailSchema } },
}
export const SalesScheduleShowSeeOtherResponseResponse = {
  description:
    '売上予定は既に計上されています。Locationヘッダーに計上された売上の詳細情報APIのURLが含まれます。',
  headers: {
    Location: { required: true, description: '計上された売上詳細取得APIのURL', schema: z.url() },
  },
}
export const SalesScheduleDeleteResponseResponse = {
  description: '売上予定削除のレスポンス',
  content: { 'application/json': { schema: SalesScheduleMinimalResponseSchema } },
}
export const SalesScheduleUpdateResponseResponse = {
  description: '売上予定更新のレスポンス',
  content: { 'application/json': { schema: SalesScheduleMinimalResponseSchema } },
}
export const SalesScheduleActualizationResponseResponse = {
  description: '売上予定計上のレスポンス',
  content: { 'application/json': { schema: SalesScheduleActualizationResultSchema } },
}
export const OtherCostIndexResponseResponse = {
  description: 'その他原価一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        other_costs: z.array(OtherCostDetailSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const OtherCostCreateResponseResponse = {
  description: 'その他原価登録のレスポンス',
  content: { 'application/json': { schema: OtherCostMinimalResponseSchema } },
}
export const OtherCostUpdateResponseResponse = {
  description: 'その他原価更新のレスポンス',
  content: { 'application/json': { schema: OtherCostMinimalResponseSchema } },
}
export const OtherCostRestorationResponseResponse = {
  description: 'その他原価復元のレスポンス',
  content: { 'application/json': { schema: OtherCostMinimalResponseSchema } },
}
export const OtherCostCancellationResponseResponse = {
  description: 'その他原価取消のレスポンス',
  content: { 'application/json': { schema: OtherCostMinimalResponseSchema } },
}
export const ProcurementIndexResponseResponse = {
  description: '仕入一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        procurements: z.array(ProcurementDigestSchema),
        meta: PaginationMetaSchema,
      }),
    },
  },
}
export const ProcurementCreateResponseResponse = {
  description: '仕入登録のレスポンス',
  content: { 'application/json': { schema: ProcurementMinimalResponseSchema } },
}
export const ProcurementUpdateResponseResponse = {
  description: '仕入更新のレスポンス',
  content: { 'application/json': { schema: ProcurementMinimalResponseSchema } },
}
export const ProcurementCancellationResponseResponse = {
  description: '仕入取消のレスポンス',
  content: { 'application/json': { schema: ProcurementMinimalResponseSchema } },
}
export const AdvanceReceiptIndexResponseResponse = {
  description: '前受金一覧のレスポンス',
  content: {
    'application/json': {
      schema: z.strictObject({
        advance_receipts: z.array(AdvanceReceiptDigestSchema).meta({ description: '前受金一覧' }),
        meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
      }),
    },
  },
}
export const AdvanceReceiptCreateResponseResponse = {
  description: '前受金登録のレスポンス',
  content: { 'application/json': { schema: AdvanceReceiptMinimalResponseSchema } },
}
export const AdvanceReceiptUpdateResponseResponse = {
  description: '前受金更新のレスポンス',
  content: { 'application/json': { schema: AdvanceReceiptMinimalResponseSchema } },
}
export const AdvanceReceiptCancelResponseResponse = {
  description: '前受金取消のレスポンス',
  content: { 'application/json': { schema: AdvanceReceiptMinimalResponseSchema } },
}
export const AdvanceReceiptReductionResponseResponse = {
  description: '前受金取崩のレスポンス',
  content: { 'application/json': { schema: AdvanceReceiptReductionResultSchema } },
}
export const AdvanceReceiptPeriodicReductionResponseResponse = {
  description: '前受金取崩（定期売上登録）のレスポンス',
  content: { 'application/json': { schema: AdvanceReceiptPeriodicReductionResultSchema } },
}

export const getBusinessesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_business_date: z.iso.date().exactOptional(),
    end_business_date: z.iso.date().exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    'sales_progression_ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .length(26)
            .meta({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
        ),
      )
      .exactOptional(),
    'business_phase_ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .length(26)
            .meta({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
        ),
      )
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
    'customer_ids[]': z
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
    code: z
      .string()
      .meta({ examples: ['B-0000000003'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    businesses: z.array(BusinessDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postBusinessesHandler = defineHandler({
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, BusinessRequestBaseSchema),
    z.strictObject({}).refine((val) => ['name'].every((key) => Object.hasOwn(val, key))),
  ),
  response: BusinessMinimalResponseSchema,
})

export const getBusinessesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: BusinessDetailSchema,
})

export const patchBusinessesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(WithCompanyIdSchema, BusinessRequestBaseSchema),
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdCloseHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdReopenHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const getCostBudgetsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    cost_budgets: z.array(CostBudgetDetailSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postCostBudgetsHandler = defineHandler({
  json: z.intersection(WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema),
  response: CostBudgetMinimalResponseSchema,
})

export const getCostBudgetsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: CostBudgetDetailSchema,
})

export const patchCostBudgetsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(
      z.intersection(WithCompanyIdSchema, CostBudgetRequestBaseSchema),
      BasicCostBudgetRequestPropertiesSchema,
    ),
    ProcurementCostBudgetRequestPropertiesSchema,
  ),
  response: CostBudgetMinimalResponseSchema,
})

export const postCostBudgetsIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: CostBudgetMinimalResponseSchema,
})

export const getMasterBusinessPhasesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: z.strictObject({ business_phases: z.array(BusinessPhase2Schema) }),
})

export const getMasterSalesProgressionsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: z.strictObject({ sales_progressions: z.array(SalesProgression2Schema) }),
})

export const getMasterItemsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    type: z.enum(['sales', 'procurement']),
  }),
  response: z.strictObject({ items: z.array(MasterItemSchema) }),
})

export const getMasterDealLineTypesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    type: z.enum(['sales', 'procurement']),
  }),
  response: z.strictObject({ deal_line_types: z.array(DealLineTypeSchema) }),
})

export const getMasterEmployeesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.strictObject({ employees: z.array(Employee2Schema) }),
})

export const getMasterMembersHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.strictObject({ members: z.array(MasterMemberSchema) }),
})

export const getMasterCustomFieldsBusinessDefinitionsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: z.strictObject({ custom_field_definitions: z.array(CustomFieldDefinitionSchema) }),
})

export const getPurchaseOrdersHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_purchase_order_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_purchase_order_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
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
    purchase_order_no: z
      .string()
      .meta({ examples: ['PO-2024-0001'] })
      .exactOptional(),
    payment_status: z
      .enum(['none', 'not_settled', 'partially_settled', 'settled'])
      .meta({ examples: ['not_settled'] })
      .exactOptional(),
    issued: z.stringbool().exactOptional(),
    procurement_status: z
      .enum(['not_sold', 'partially_sold', 'sold'])
      .meta({ examples: ['not_sold'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    purchase_orders: z.array(PurchaseOrderDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPurchaseOrdersHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({})
        .refine((val) =>
          [
            'purchase_order_date',
            'supplier_id',
            'payment_method_type',
            'payment_partner_id',
            'lines',
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    PurchaseOrderRequestBaseSchema,
  ),
  response: PurchaseOrderMinimalResponseSchema,
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: PurchaseOrderDetailSchema,
})

export const patchPurchaseOrdersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z.strictObject({
        branch_no: z
          .int32()
          .nullable()
          .meta({ description: '枝番', examples: [1] })
          .exactOptional(),
      }),
    ),
    PurchaseOrderRequestBaseSchema,
  ),
  response: PurchaseOrderMinimalResponseSchema,
})

export const postPurchaseOrdersIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: PurchaseOrderMinimalResponseSchema,
})

export const getQuotationsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_quotation_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_quotation_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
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
    'customer_ids[]': z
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
    quotation_no: z
      .string()
      .meta({ examples: ['Q-2024-0001'] })
      .exactOptional(),
    start_gross_profit_amount_excluding_tax: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-999999999999).max(999999999999),
      )
      .meta({ examples: [10000] })
      .exactOptional(),
    end_gross_profit_amount_excluding_tax: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-999999999999).max(999999999999),
      )
      .meta({ examples: [500000] })
      .exactOptional(),
    start_gross_profit_rate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-99999.999).max(99999.999),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    end_gross_profit_rate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-99999.999).max(99999.999),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    quotation_status: z
      .enum(['unanswered', 'order_received', 'order_lost'])
      .meta({ examples: ['unanswered'] })
      .exactOptional(),
    billing_status: z
      .enum(['not_billed', 'partially_billed', 'billed', 'none'])
      .meta({ examples: ['not_billed'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    quotations: z.array(QuotationListItemSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postQuotationsHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({})
        .refine((val) =>
          ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    QuotationRequestBaseSchema,
  ),
  response: QuotationMinimalResponseSchema,
})

export const getQuotationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: QuotationDetailSchema,
})

export const patchQuotationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, QuotationRequestBaseSchema),
    z.strictObject({
      branch_no: z
        .int32()
        .nullable()
        .meta({ description: '枝番', examples: [1] })
        .exactOptional(),
    }),
  ),
  response: QuotationMinimalResponseSchema,
})

export const putQuotationsIdQuotationStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: QuotationStatusChangeRequestSchema,
  response: QuotationMinimalResponseSchema,
})

export const postQuotationsIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: QuotationMinimalResponseSchema,
})

export const getSalesOrdersHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_sales_order_date: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_sales_order_date: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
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
    'customer_ids[]': z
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
    sales_order_no: z
      .string()
      .meta({ examples: ['SO-2024-0001'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    sales_orders: z.array(SalesOrderDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postSalesOrdersHandler = defineHandler({
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
    z
      .strictObject({})
      .refine((val) =>
        [
          'sales_order_date',
          'customer_id',
          'billing_creating_method_type',
          'billing_partner_id',
          'collecting_partner_id',
          'collection_method_type',
          'lines',
        ].every((key) => Object.hasOwn(val, key)),
      ),
  ),
  response: SalesOrderMinimalResponseSchema,
})

export const getSalesOrdersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: SalesOrderDetailSchema,
})

export const patchSalesOrdersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, SalesOrderRequestBaseSchema),
    z.strictObject({
      delivery_template_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '納品書テンプレートID', examples: [10001] })
        .exactOptional(),
      invoice_template_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '請求書テンプレートID', examples: [10002] })
        .exactOptional(),
    }),
  ),
  response: SalesOrderMinimalResponseSchema,
})

export const postSalesOrdersIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: SalesOrderMinimalResponseSchema,
})

export const getDeliveriesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_delivery_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_delivery_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_acceptance_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_acceptance_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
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
    'customer_ids[]': z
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
    delivery_no: z
      .string()
      .meta({ examples: ['D-2024-0001'] })
      .exactOptional(),
    delivery_status: z
      .enum(['not_delivered', 'delivered'])
      .meta({ examples: ['not_delivered'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    deliveries: z.array(DeliveryDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postDeliveriesHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({
          sales_order_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
        })
        .refine((val) =>
          [
            'delivery_date',
            'customer_id',
            'billing_partner_id',
            'billing_creating_method_type',
            'collecting_partner_id',
            'collection_method_type',
            'lines',
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    DeliveryRequestBaseSchema,
  ),
  response: DeliveryMinimalResponseSchema,
})

export const getDeliveriesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: DeliveryDetailSchema,
})

export const patchDeliveriesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, DeliveryRequestBaseSchema),
    z.strictObject({
      branch_no: z
        .int32()
        .nullable()
        .meta({ description: '枝番', examples: [1] })
        .exactOptional(),
    }),
  ),
  response: DeliveryMinimalResponseSchema,
})

export const postDeliveriesIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: DeliveryMinimalResponseSchema,
})

export const putDeliveriesIdDeliveryStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: DeliveryStatusChangeRequestSchema,
  response: DeliveryMinimalResponseSchema,
})

export const putDeliveriesIdAcceptanceStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: AcceptanceStatusChangeRequestSchema,
  response: DeliveryMinimalResponseSchema,
})

export const getSalesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
      .exactOptional(),
    start_revenue_recognition_date: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_revenue_recognition_date: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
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
    'customer_ids[]': z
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
    sales_no: z
      .string()
      .meta({ examples: ['S-2024-0001'] })
      .exactOptional(),
    billing_status: z
      .enum(['not_billed', 'billed', 'none'])
      .meta({ examples: ['not_billed'] })
      .exactOptional(),
    collection_status: z
      .enum(['not_settled', 'partially_settled', 'settled', 'none'])
      .meta({ examples: ['not_settled'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({ sales: z.array(SaleDigestSchema), meta: PaginationMetaSchema }),
})

export const postSalesHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({
          sales_order_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          delivery_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          billing_creating_method_type: BillingCreatingMethodTypeSchema,
        })
        .refine((val) =>
          [
            'revenue_recognition_date',
            'customer_id',
            'billing_partner_id',
            'collecting_partner_id',
            'collection_method_type',
            'lines',
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    SaleRequestBaseSchema,
  ),
  response: SaleMinimalResponseSchema,
})

export const getSalesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: SaleDetailSchema,
})

export const patchSalesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, SaleRequestBaseSchema),
    z.strictObject({
      invoice_template_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '請求書テンプレートID', examples: [10002] })
        .exactOptional(),
    }),
  ),
  response: SaleMinimalResponseSchema,
})

export const postSalesIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: SaleMinimalResponseSchema,
})

export const putSalesIdCollectionStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: SaleCollectionStatusChangeRequestSchema,
  response: SaleMinimalResponseSchema,
})

export const getPeriodicSalesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    canceled: z.stringbool().default(false).exactOptional(),
    start_recurrence_period: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_recurrence_period: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
      .exactOptional(),
    start_recorded_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    end_recorded_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ examples: [12] })
      .exactOptional(),
    start_total_schedule_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    end_total_schedule_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ examples: [12] })
      .exactOptional(),
    start_next_sales_on: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_next_sales_on: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
      .exactOptional(),
    start_last_revenue_recognition_date: z.iso
      .date()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    end_last_revenue_recognition_date: z.iso
      .date()
      .meta({ examples: ['2024-12-31'] })
      .exactOptional(),
    'customer_ids[]': z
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
    periodic_sales_no: z
      .string()
      .meta({ examples: ['PS-2024-0001'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    periodic_sales: z.array(PeriodicSaleDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPeriodicSalesHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({})
        .refine((val) =>
          [
            'customer_id',
            'recurrence_rule',
            'billing_partner_id',
            'billing_creating_method_type',
            'collecting_partner_id',
            'collection_method_type',
            'lines',
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    PeriodicSaleRequestBaseSchema,
  ),
  response: PeriodicSaleMinimalResponseSchema,
})

export const getPeriodicSalesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: z.intersection(
    PeriodicSaleDigestSchema,
    z.object({
      total_amount_set: AmountSetSchema,
      each_amount_set: AmountSetSchema.meta({ description: '定期売上額（単体）' }),
      each_amount_set_rates: z
        .array(AmountSetRateSchema)
        .meta({ description: '定期売上単体の税率' }),
      customer_order_no: z
        .string()
        .nullable()
        .meta({ description: '顧客注文No.', examples: ['PO-2025-001'] }),
      recurrence_rule: RecurrenceRuleSchema,
      next_sales_on: z.iso
        .date()
        .nullable()
        .meta({ description: '次回売上予定日', examples: ['2025-05-31'] }),
      lines: z.array(PeriodicSaleLineDetailSchema).meta({ description: '定期売上明細リスト' }),
      billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
      bills_on_rule: ScheduledDateRuleSchema.nullable(),
      invoice_template_name: z
        .string()
        .nullable()
        .meta({ description: '請求書テンプレート名称', examples: ['デフォルトテンプレート'] })
        .exactOptional(),
      invoice_subject: z
        .string()
        .nullable()
        .meta({ description: '請求書件名', examples: ['月額保守費用'] })
        .exactOptional(),
      collects_on_rule: ScheduledDateRuleSchema.nullable(),
      collection_method_type: CollectionMethodTypeWithNoneSchema,
    }),
  ),
})

export const patchPeriodicSalesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    z.intersection(WithCompanyIdSchema, PeriodicSaleRequestBaseSchema),
    z.strictObject({
      invoice_template_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '請求書テンプレートID', examples: [10002] })
        .exactOptional(),
    }),
  ),
  response: PeriodicSaleMinimalResponseSchema,
})

export const getPeriodicSalesIdSalesEntriesHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    sales_entries: z.array(SalesEntrySchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPeriodicSalesIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: PeriodicSaleMinimalResponseSchema,
})

export const getSalesSchedulesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    periodic_sales_id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
      .exactOptional(),
    start_scheduled_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_scheduled_date: z.iso
      .date()
      .meta({ examples: ['2025-12-31'] })
      .exactOptional(),
    'customer_ids[]': z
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
    start_bills_on: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_bills_on: z.iso
      .date()
      .meta({ examples: ['2025-12-31'] })
      .exactOptional(),
    start_collects_on: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_collects_on: z.iso
      .date()
      .meta({ examples: ['2025-12-31'] })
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
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-12-31'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    sales_schedules: z.array(SalesScheduleDigestSchema).meta({ description: '売上予定一覧' }),
    meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
  }),
})

export const getSalesSchedulesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: SalesScheduleDetailSchema,
})

export const deleteSalesSchedulesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: SalesScheduleMinimalResponseSchema,
})

export const patchSalesSchedulesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(WithCompanyIdSchema, SalesScheduleUpdateParamsSchema),
  response: SalesScheduleMinimalResponseSchema,
})

export const postSalesSchedulesIdActualizationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: SalesScheduleActualizationResultSchema,
})

export const getOtherCostsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_amount_excluding_tax: z.coerce
      .bigint()
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
      .exactOptional(),
    end_amount_excluding_tax: z.coerce
      .bigint()
      .pipe(z.int64().min(-999999999999n).max(999999999999n))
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
    other_cost_no: z
      .string()
      .meta({ examples: ['OC-2024-0001'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_incurred_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_incurred_date: z.iso
      .date()
      .meta({ examples: ['2025-12-31'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    other_costs: z.array(OtherCostDetailSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postOtherCostsHandler = defineHandler({
  json: z.intersection(
    WithCompanyIdSchema,
    z.strictObject({
      business_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      amount_excluding_tax: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(-999999999999n).max(999999999999n))
        .meta({ description: '税抜金額', examples: [10000] }),
      incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
      memo: z
        .string()
        .nullable()
        .meta({ description: 'メモ', examples: ['その他原価メモ'] })
        .exactOptional(),
    }),
  ),
  response: OtherCostMinimalResponseSchema,
})

export const getOtherCostsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: OtherCostDetailSchema,
})

export const patchOtherCostsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    WithCompanyIdSchema,
    z.strictObject({
      business_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      amount_excluding_tax: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(-999999999999n).max(999999999999n))
        .meta({ description: '税抜金額', examples: [10000] })
        .exactOptional(),
      incurred_date: z.iso
        .date()
        .meta({ description: '発生日', examples: ['2025-04-01'] })
        .exactOptional(),
      memo: z
        .string()
        .nullable()
        .meta({ description: 'メモ', examples: ['その他原価メモ'] })
        .exactOptional(),
    }),
  ),
  response: OtherCostMinimalResponseSchema,
})

export const postOtherCostsIdRestorationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: OtherCostMinimalResponseSchema,
})

export const postOtherCostsIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: OtherCostMinimalResponseSchema,
})

export const getProcurementsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_procurement_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_procurement_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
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
    procurement_no: z
      .string()
      .meta({ examples: ['PR-2024-0001'] })
      .exactOptional(),
    payment_status: z
      .enum(['not_settled', 'partially_settled', 'settled', 'none'])
      .meta({ examples: ['not_settled'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    procurements: z.array(ProcurementDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postProcurementsHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({})
        .refine((val) =>
          [
            'procurement_date',
            'supplier_id',
            'payments_on',
            'payment_method_type',
            'payment_partner_id',
            'lines',
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    ProcurementRequestBaseSchema,
  ),
  response: ProcurementMinimalResponseSchema,
})

export const getProcurementsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: ProcurementDetailSchema,
})

export const patchProcurementsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(WithCompanyIdSchema, ProcurementUpdateRequestBodySchema),
  response: ProcurementMinimalResponseSchema,
})

export const postProcurementsIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: ProcurementMinimalResponseSchema,
})

export const putProcurementsIdPaymentStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: ProcurementPaymentStatusChangeRequestSchema,
  response: ProcurementMinimalResponseSchema,
})

export const getAdvanceReceiptsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
    advance_receipt_no: z
      .string()
      .max(100)
      .meta({ examples: ['AR211212-00001'] })
      .exactOptional(),
    start_advance_receipt_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_advance_receipt_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_registered_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    start_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-01-01'] })
      .exactOptional(),
    end_last_updated_date: z.iso
      .date()
      .meta({ examples: ['2025-05-01'] })
      .exactOptional(),
    'customer_ids[]': z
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
    billing_status: z
      .enum(['not_billed', 'partially_billed', 'billed', 'none'])
      .meta({ examples: ['not_billed'] })
      .exactOptional(),
    collection_status: z
      .enum(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'])
      .meta({ examples: ['not_settled'] })
      .exactOptional(),
    canceled: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.strictObject({
    advance_receipts: z.array(AdvanceReceiptDigestSchema).meta({ description: '前受金一覧' }),
    meta: PaginationMetaSchema.meta({ description: 'ページネーション情報' }),
  }),
})

export const postAdvanceReceiptsHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      WithCompanyIdSchema,
      z
        .strictObject({})
        .refine((val) =>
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
          ].every((key) => Object.hasOwn(val, key)),
        ),
    ),
    AdvanceReceiptRequestBaseSchema,
  ),
  response: AdvanceReceiptMinimalResponseSchema,
})

export const getAdvanceReceiptsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  query: z.object({
    company_id: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ examples: [1] }),
  }),
  response: AdvanceReceiptDetailSchema,
})

export const patchAdvanceReceiptsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    WithCompanyIdSchema,
    z.strictObject({
      account_item_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '勘定科目ID', examples: [12345] })
        .exactOptional(),
      accounting_reporting_section_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
          examples: [67890],
        })
        .exactOptional(),
      advance_receipt_date: z.iso
        .date()
        .meta({ description: '前受金発生日', examples: ['2024-01-31'] })
        .exactOptional(),
      business_id: z
        .string()
        .length(26)
        .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
      charge_member_id: ChargeMemberIdSchema.exactOptional(),
      customer_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '顧客の取引先ID', examples: [1001] })
        .exactOptional(),
      customer_order_no: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
        .exactOptional(),
      internal_memo: InternalMemoSchema.exactOptional(),
      internal_subject: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '前受金タイトル', examples: ['前受金サンプル案件'] })
        .exactOptional(),
      item_tag_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: '会計品目タグID', examples: [2001] })
        .exactOptional(),
      lines: z
        .array(AdvanceReceiptBasicLineParamsSchema)
        .min(1)
        .max(500)
        .meta({ description: '明細リスト' })
        .exactOptional(),
      memo_tags: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(9223372036854775808n))
            .meta({ examples: [3001] }),
        )
        .nullable()
        .meta({ description: 'メモタグID' })
        .exactOptional(),
      reporting_section_id: ReportingSectionIdSchema.exactOptional(),
      segment_tag_1_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ1のID', examples: [12345] })
        .exactOptional(),
      segment_tag_2_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ2のID', examples: [12345] })
        .exactOptional(),
      segment_tag_3_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .nullable()
        .meta({ description: 'セグメントタグ3のID', examples: [12345] })
        .exactOptional(),
    }),
  ),
  response: AdvanceReceiptMinimalResponseSchema,
})

export const postAdvanceReceiptsIdCancellationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: WithCompanyIdSchema,
  response: AdvanceReceiptMinimalResponseSchema,
})

export const postAdvanceReceiptsIdReductionHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    WithCompanyIdSchema,
    z.strictObject({
      revenue_recognition_date: z.iso
        .date()
        .meta({ description: '売上日', examples: ['2024-01-31'] }),
      customer_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '顧客の取引先ID', examples: [1001] }),
      business_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      subject: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '売上タイトル', examples: ['売上サンプル案件'] })
        .exactOptional(),
      customer_order_no: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
        .exactOptional(),
      charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
      charge_member_id: ChargeMemberIdSchema.exactOptional(),
      reporting_section_id: ReportingSectionIdSchema.exactOptional(),
      internal_memo: InternalMemoSchema.exactOptional(),
      sales_order_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '受注ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      delivery_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '納品ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      lines: z
        .array(AdvanceReceiptReductionLineParamsSchema)
        .min(1)
        .max(500)
        .meta({ description: '明細リスト' }),
    }),
  ),
  response: AdvanceReceiptReductionResultSchema,
})

export const postAdvanceReceiptsIdPeriodicReductionHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: z.intersection(
    WithCompanyIdSchema,
    z.strictObject({
      customer_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9223372036854775808n))
        .meta({ description: '顧客の取引先ID', examples: [1001] }),
      recurrence_rule: RecurrenceRuleSchema,
      business_id: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
        .exactOptional(),
      subject: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '定期売上タイトル', examples: ['サンプル案件定期売上の件'] })
        .exactOptional(),
      customer_order_no: z
        .string()
        .max(100)
        .nullable()
        .meta({ description: '顧客注文No.', examples: ['C-PO-20211212-001'] })
        .exactOptional(),
      charge_employee_id: ChargeEmployeeIdSchema.exactOptional(),
      charge_member_id: ChargeMemberIdSchema.exactOptional(),
      reporting_section_id: ReportingSectionIdSchema.exactOptional(),
      internal_memo: InternalMemoSchema.exactOptional(),
      lines: z
        .array(AdvanceReceiptReductionLineParamsSchema)
        .min(1)
        .meta({ description: '明細リスト' }),
    }),
  ),
  response: AdvanceReceiptPeriodicReductionResultSchema,
})

export const putAdvanceReceiptsIdCollectionStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .length(26)
      .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  }),
  json: AdvanceReceiptCollectionStatusChangeRequestSchema,
  response: AdvanceReceiptMinimalResponseSchema,
})
