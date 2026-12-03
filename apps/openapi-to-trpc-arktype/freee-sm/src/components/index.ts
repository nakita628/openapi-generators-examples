import { type } from 'arktype'

export const EmployeeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('従業員ID'),
  display_name: type('string').describe('従業員名'),
  '+': 'reject',
}).describe('社内担当者')

export type EmployeeSchema = typeof EmployeeSchema.infer

export const MemberSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('メンバーID'),
  display_name: type('string').describe('メンバー名'),
  '+': 'reject',
}).describe('社内担当者')

export type MemberSchema = typeof MemberSchema.infer

export const PartnerSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('取引先ID'),
  name: type('string').describe('取引先名'),
  'code?': type('string | null').describe('取引先コード'),
  '+': 'reject',
})

export type PartnerSchema = typeof PartnerSchema.infer

export const SalesProgressionSchema = type(
  type({
    id: type('string').describe('受注確度ID'),
    name: type('string').describe('受注確度名称'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('受注確度')

export type SalesProgressionSchema = typeof SalesProgressionSchema.infer

export const BusinessPhaseSchema = type(
  type({
    id: type('string').describe('フェーズID'),
    name: type('string').describe('フェーズ名称'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('案件フェーズ')

export type BusinessPhaseSchema = typeof BusinessPhaseSchema.infer

export const ReportingSectionSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      )
      .describe('部門ID'),
    name: type('string').describe('部門名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('担当部門')

export type ReportingSectionSchema = typeof ReportingSectionSchema.infer

export const BusinessDigestSchema = type({
  id: type('string').describe('案件ID'),
  name: type('string').describe('案件名称'),
  'business_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('案件登録日'),
  'charge_employee?': type(EmployeeSchema).or('null'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  code: type('string').describe('案件コード'),
  canceled: type('boolean').describe('取消状態'),
  closed: type('boolean').describe('ロック状態'),
  'customer?': type(PartnerSchema).or('null').describe('顧客'),
  'sales_progression?': SalesProgressionSchema,
  'scheduled_completion_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('完了予定日'),
  'completion_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('完了日'),
  'business_phase?': BusinessPhaseSchema,
  'reporting_section?': ReportingSectionSchema,
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  '+': 'reject',
})

export type BusinessDigestSchema = typeof BusinessDigestSchema.infer

export const PaginationMetaSchema = type({
  limit_value: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('現在の1ページあたりの件数'),
  current_offset: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('現在のオフセット件数'),
  'next_offset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647 | null',
  ).describe('次のオフセット（存在しない場合はnull）'),
  'prev_offset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647 | null',
  ).describe('前のオフセット（存在しない場合はnull）'),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('現在のフィルタ条件での総件数'),
  '+': 'reject',
})

export type PaginationMetaSchema = typeof PaginationMetaSchema.infer

export const ProductErrorSchema = type({
  status_code: type('number.integer >= 400 & number.integer <= 599').describe(
    'HTTPステータスコード',
  ),
  errors: type(
    type(
      type({
        codes: type('string[]').and(type('unknown[] <= 1')).describe('エラーコード'),
        messages: type('string[]').describe('エラーメッセージ'),
        '+': 'reject',
      }),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe('エラーの詳細'),
  '+': 'delete',
}).describe('エラー')

export type ProductErrorSchema = typeof ProductErrorSchema.infer

export const AuthErrorSchema = type({
  'message?': type('string').describe('エラーメッセージ'),
  'code?': type('string').describe('エラーコード'),
  '+': 'reject',
}).describe('認証エラー')

export type AuthErrorSchema = typeof AuthErrorSchema.infer

export const WithCompanyIdSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('事業所ID'),
  '+': 'reject',
})

export type WithCompanyIdSchema = typeof WithCompanyIdSchema.infer

export const ChargeEmployeeIdSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
)
  .or('null')
  .describe(
    '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
  )

export type ChargeEmployeeIdSchema = typeof ChargeEmployeeIdSchema.infer

export const ChargeMemberIdSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
  ),
)
  .or('null')
  .describe(
    '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
  )

export type ChargeMemberIdSchema = typeof ChargeMemberIdSchema.infer

export const CustomerIdSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
)
  .or('null')
  .describe('顧客の取引先ID')

export type CustomerIdSchema = typeof CustomerIdSchema.infer

export const ReportingSectionIdSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
)
  .or('null')
  .describe('担当部門ID<br>\n※ 親部門のIDは指定できません')

export type ReportingSectionIdSchema = typeof ReportingSectionIdSchema.infer

export const InternalMemoSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
)
  .or('null')
  .describe('社内メモ')

export type InternalMemoSchema = typeof InternalMemoSchema.infer

export const BusinessRequestBaseSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('案件名称'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
    ),
  'business_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('案件登録日'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'customer_id?': CustomerIdSchema,
  'prospect_sales_order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('受注見込'),
  'sales_progression_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('受注確度ID'),
  'scheduled_completion_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('完了予定日'),
  'completion_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('完了日'),
  'business_phase_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件フェーズID'),
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'common_business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe(
      '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
    ),
  'custom_fields?': type(
    type(
      type({
        definition_id: type('string')
          .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
          .describe('カスタム項目ID'),
        value: type('string | number | null').describe('カスタム項目の値'),
      }),
    ).array(),
  )
    .or('null')
    .describe('カスタム項目'),
  '+': 'reject',
})

export type BusinessRequestBaseSchema = typeof BusinessRequestBaseSchema.infer

export const BusinessMinimalResponseSchema = type({
  id: type('string').describe('案件ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type BusinessMinimalResponseSchema = typeof BusinessMinimalResponseSchema.infer

export const CustomFieldPartnerValueSchema = type({
  type: type("'partner'").describe('マスタ型の種別'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('取引先ID'),
  name: type('string').describe('取引先名'),
  'code?': type('string | null').describe('取引先コード'),
  '+': 'reject',
}).describe('取引先型カスタム項目の値')

export type CustomFieldPartnerValueSchema = typeof CustomFieldPartnerValueSchema.infer

export const CustomFieldSectionValueSchema = type({
  type: type("'section'").describe('マスタ型の種別'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('部門ID'),
  name: type('string').describe('部門名'),
  '+': 'reject',
}).describe('部門型カスタム項目の値')

export type CustomFieldSectionValueSchema = typeof CustomFieldSectionValueSchema.infer

export const CustomFieldMasterItemValueSchema = type({
  type: type("'master_item'").describe('マスタ型の種別'),
  id: type('string').describe('商品ID'),
  name: type('string').describe('商品名'),
  'code?': type('string | null').describe('商品コード'),
  '+': 'reject',
}).describe('商品型カスタム項目の値')

export type CustomFieldMasterItemValueSchema = typeof CustomFieldMasterItemValueSchema.infer

export const CustomFieldMemberValueSchema = type({
  type: type("'member'").describe('マスタ型の種別'),
  id: type('string').describe('メンバーID'),
  name: type('string').describe('メンバー名'),
  '+': 'reject',
}).describe('メンバー型カスタム項目の値')

export type CustomFieldMemberValueSchema = typeof CustomFieldMemberValueSchema.infer

export const CustomFieldMasterValueSchema = type(
  type(
    type(type(CustomFieldPartnerValueSchema).and({ type: "'partner'" })).or(
      type(CustomFieldSectionValueSchema).and({ type: "'section'" }),
    ),
  ).or(type(CustomFieldMasterItemValueSchema).and({ type: "'master_item'" })),
)
  .or(type(CustomFieldMemberValueSchema).and({ type: "'member'" }))
  .describe('マスタ型カスタム項目の値')

export type CustomFieldMasterValueSchema = typeof CustomFieldMasterValueSchema.infer

export const CustomFieldSchema = type({
  value: type(type(type('string').or('number')).or(CustomFieldMasterValueSchema))
    .or('null')
    .describe(
      'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
    ),
  definition_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('カスタム項目定義ID'),
  definition_name: type('string').describe('カスタム項目定義名'),
  '+': 'reject',
}).describe('カスタム項目')

export type CustomFieldSchema = typeof CustomFieldSchema.infer

export const BusinessDetailSchema = type(BusinessDigestSchema).and(
  type({
    'common_business_id?': type('string | null').describe('案件マスタID（ULID形式）'),
    'actual_profit?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('粗利(実績)'),
    'sales_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('売上合計金額(税抜)'),
    'procurement_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('仕入合計金額(税抜)'),
    'other_cost_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('その他原価実績'),
    'prospect_sales_order?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('受注見込'),
    'prospect_purchase_order?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('発注見込'),
    'prospect_other_cost?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('その他費用見込'),
    'quotation_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('見積合計金額(税抜)'),
    'sales_order_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('受注合計金額(税抜)'),
    'delivered_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('納品確定金額(税抜)'),
    'bill_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('請求合計金額(税抜)'),
    'purchase_order_totals_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('発注合計金額(税抜)'),
    'actual_other_cost?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('その他費用実績'),
    'prospect_profit?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('粗利(見込)'),
    'budget_profit?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('受発注差額(税抜)'),
    'margin_actual_rate_percent?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe('粗利率実績'),
    'budget_total_labor_cost?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n'),
    'actual_total_labor_cost?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n'),
    'internal_memo?': InternalMemoSchema,
    custom_fields: type(CustomFieldSchema).array().describe('カスタム項目一覧'),
    '+': 'reject',
  }),
)

export type BusinessDetailSchema = typeof BusinessDetailSchema.infer

export const ReportingSectionIdsSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
).array()

export type ReportingSectionIdsSchema = typeof ReportingSectionIdsSchema.infer

export const DatePeriodSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('開始日'),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('終了日'),
  '+': 'reject',
}).describe('発生予定期間')

export type DatePeriodSchema = typeof DatePeriodSchema.infer

export const BusinessSchema = type(
  type({
    id: type('string').describe('案件ID'),
    code: type('string').describe('案件コード'),
    name: type('string').describe('案件名'),
    closed: type('boolean').describe('ロック状態'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('案件')

export type BusinessSchema = typeof BusinessSchema.infer

export const CostBudgetBaseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('原価予算ID'),
  cost_budget_no: type('string').describe('原価予算No.'),
  canceled: type('boolean').describe('取消状態'),
  type: type("'procurement' | 'external_procurement' | 'other_cost'").describe(
    '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
  ),
  amount_excluding_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe('税抜金額'),
  date_period: DatePeriodSchema,
  'business?': BusinessSchema,
  'memo?': type('string | null').describe('備考'),
  'reporting_section?': ReportingSectionSchema,
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type CostBudgetBaseSchema = typeof CostBudgetBaseSchema.infer

export const MasterItemDetailSchema = type(
  type({
    id: type('string').describe('商品ID'),
    'code?': type('string | null').describe('商品コード'),
    name: type('string').describe('商品名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('商品情報')

export type MasterItemDetailSchema = typeof MasterItemDetailSchema.infer

export const DealLineTypeDetailSchema = type({
  id: type('string').describe('明細取引タイプID'),
  name: type('string').describe('明細取引タイプ名'),
  '+': 'reject',
}).describe('明細取引タイプ')

export type DealLineTypeDetailSchema = typeof DealLineTypeDetailSchema.infer

export const TaxTypeDetailSchema = type(
  type({
    code: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
    ).describe('税区分コード<br>※freee会計 APIで参照可能な税区分のコードです'),
    name: type('string').describe('税区分名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('税区分')

export type TaxTypeDetailSchema = typeof TaxTypeDetailSchema.infer

export const AccountItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('勘定科目ID'),
  name: type('string').describe('勘定科目名'),
  '+': 'reject',
}).describe('勘定科目')

export type AccountItemSchema = typeof AccountItemSchema.infer

export const MemoTagDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('メモタグID'),
  name: type('string').describe('メモタグ名'),
  '+': 'reject',
}).describe('メモタグ')

export type MemoTagDetailSchema = typeof MemoTagDetailSchema.infer

export const ItemTagDetailSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      )
      .describe('会計品目タグID'),
    name: type('string').describe('会計品目タグ名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('会計品目タグ')

export type ItemTagDetailSchema = typeof ItemTagDetailSchema.infer

export const SegmentTagSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      )
      .describe('セグメントタグID'),
    name: type('string').describe('セグメントタグ名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('セグメントタグ')

export type SegmentTagSchema = typeof SegmentTagSchema.infer

export const AccountingReportingSectionDetailSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      )
      .describe('部門ID'),
    name: type('string').describe('部門名'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('会計計上部門')

export type AccountingReportingSectionDetailSchema =
  typeof AccountingReportingSectionDetailSchema.infer

export const ProcurementCostBudgetSchema = type(CostBudgetBaseSchema)
  .and(
    type({
      'type?': "'procurement'",
      'supplier?': type(PartnerSchema).or('null').describe('仕入先'),
      'payment_partner?': type(PartnerSchema).or('null').describe('支払先'),
      'master_item?': MasterItemDetailSchema.describe('商品'),
      deal_line_type: DealLineTypeDetailSchema.describe('明細取引タイプ'),
      quantity: type('number').describe('数量'),
      'uom_name?': type('string | null').describe('単位'),
      unit_price: type('number >= -999999999999 & number <= 999999999999').describe('単価'),
      tax_division: TaxTypeDetailSchema.describe('税区分'),
      account_item: AccountItemSchema.describe('勘定科目'),
      'memo_tags?': type(type(MemoTagDetailSchema).array()).or('null').describe('メモタグ'),
      'item_tag?': type(ItemTagDetailSchema).or('null').describe('会計品目タグ'),
      'segment_tag_1?': SegmentTagSchema.describe('セグメントタグ1'),
      'segment_tag_2?': SegmentTagSchema.describe('セグメントタグ2'),
      'segment_tag_3?': SegmentTagSchema.describe('セグメントタグ3'),
      'accounting_reporting_section?':
        AccountingReportingSectionDetailSchema.describe('会計計上部門'),
      '+': 'reject',
    }),
  )
  .describe('原価予算 (仕入)')

export type ProcurementCostBudgetSchema = typeof ProcurementCostBudgetSchema.infer

export const BasicCostBudgetSchema = type(CostBudgetBaseSchema)
  .and(type({ 'type?': "'external_procurement' | 'other_cost'", '+': 'reject' }))
  .describe('原価予算 (外部仕入・その他原価)')

export type BasicCostBudgetSchema = typeof BasicCostBudgetSchema.infer

export const CostBudgetDetailSchema = type(
  type(BasicCostBudgetSchema).and({ type: "'external_procurement' | 'other_cost'" }),
)
  .or(type(ProcurementCostBudgetSchema).and({ type: "'procurement'" }))
  .describe('原価予算詳細')

export type CostBudgetDetailSchema = typeof CostBudgetDetailSchema.infer

export const CostBudgetRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'period_from_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('期間開始日'),
  'period_to_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('期間終了日'),
  'memo?': type('string | null').describe('備考'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('担当部門ID'),
  '+': 'reject',
}).describe('原価予算リクエスト共通')

export type CostBudgetRequestBaseSchema = typeof CostBudgetRequestBaseSchema.infer

export const ProcurementCostBudgetRequestPropertiesSchema = type({
  'supplier_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('仕入先の取引先ID'),
  'payment_partner_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('支払先の取引先ID'),
  'quantity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-99999999)
    .atMost(99999999)
    .describe('数量'),
  'unit_price?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-999999999999)
    .atMost(999999999999)
    .describe('単価'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  'deal_line_type_id?': type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'memo_tag_ids?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  'segment_tag_1_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ1のID'),
  'segment_tag_2_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ2のID'),
  'segment_tag_3_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ3のID'),
}).describe('原価予算リクエスト 仕入固有プロパティ')

export type ProcurementCostBudgetRequestPropertiesSchema =
  typeof ProcurementCostBudgetRequestPropertiesSchema.infer

export const ProcurementCostBudgetCreateRequestSchema = type(
  type(CostBudgetRequestBaseSchema).and(ProcurementCostBudgetRequestPropertiesSchema),
)
  .and(
    type({
      type: "'procurement'",
      period_from_date: 'unknown',
      period_to_date: 'unknown',
      quantity: 'unknown',
      unit_price: 'unknown',
      deal_line_type_id: 'unknown',
      '+': 'reject',
    }),
  )
  .describe('原価予算登録リクエスト (仕入)')

export type ProcurementCostBudgetCreateRequestSchema =
  typeof ProcurementCostBudgetCreateRequestSchema.infer

export const BasicCostBudgetRequestPropertiesSchema = type({
  'amount_excluding_tax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe('税抜金額'),
  '+': 'reject',
}).describe('原価予算リクエスト 外部仕入・その他原価固有プロパティ')

export type BasicCostBudgetRequestPropertiesSchema =
  typeof BasicCostBudgetRequestPropertiesSchema.infer

export const BasicCostBudgetCreateRequestSchema = type(
  type(CostBudgetRequestBaseSchema).and(BasicCostBudgetRequestPropertiesSchema),
)
  .and(
    type({
      type: "'external_procurement' | 'other_cost'",
      period_from_date: 'unknown',
      period_to_date: 'unknown',
      amount_excluding_tax: 'unknown',
    }),
  )
  .describe('原価予算登録リクエスト (外部仕入・その他原価)')

export type BasicCostBudgetCreateRequestSchema = typeof BasicCostBudgetCreateRequestSchema.infer

export const CostBudgetCreateRequestDetailSchema = type(
  type(BasicCostBudgetCreateRequestSchema).and({ type: "'external_procurement' | 'other_cost'" }),
)
  .or(type(ProcurementCostBudgetCreateRequestSchema).and({ type: "'procurement'" }))
  .describe('原価予算登録リクエスト')

export type CostBudgetCreateRequestDetailSchema = typeof CostBudgetCreateRequestDetailSchema.infer

export const CostBudgetMinimalResponseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('原価予算ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
}).describe('原価予算登録・更新・取消のレスポンス')

export type CostBudgetMinimalResponseSchema = typeof CostBudgetMinimalResponseSchema.infer

export const BusinessPhase2Schema = type({
  id: type('string').describe('ID'),
  name: type('string').describe('名称'),
  '+': 'reject',
})

export type BusinessPhase2Schema = typeof BusinessPhase2Schema.infer

export const SalesProgression2Schema = type({
  id: type('string').describe('ID'),
  name: type('string').describe('名称'),
  '+': 'reject',
})

export type SalesProgression2Schema = typeof SalesProgression2Schema.infer

export const MasterItemSchema = type({
  id: type('string').describe('ID'),
  code: type('string').describe('商品コード'),
  name: type('string').describe('商品名'),
  display_name: type('string').describe('表示名'),
  'uom_name?': type('string | null').describe('単位'),
  'unit_price?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('単価'),
  'tax_code?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647 | null',
  ).describe('税区分'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  memo_tag_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .array()
    .describe('メモタグID'),
  'quantity?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('標準数量'),
  'account_item_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('勘定科目ID'),
  'reduced?': type('boolean | null').describe('軽減税率対象フラグ'),
  '+': 'reject',
})

export type MasterItemSchema = typeof MasterItemSchema.infer

export const DealLineTypeSchema = type({
  id: type('string').describe('ID'),
  'code?': type('string | null').describe('コード'),
  name: type('string').describe('名称'),
  type: type("'sales' | 'procurement'").describe('利用区分'),
  account_item_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('勘定科目ID'),
  tax_code: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('税区分'),
  reduced: type('boolean').describe('軽減税率対象フラグ'),
  is_default: type('boolean').describe('既定フラグ'),
  '+': 'reject',
})

export type DealLineTypeSchema = typeof DealLineTypeSchema.infer

export const Employee2Schema = type({
  id: type('number.integer').describe('ID'),
  'num?': type('string | null').describe('従業員番号'),
  display_name: type('string').describe('表示名'),
  '+': 'reject',
})

export type Employee2Schema = typeof Employee2Schema.infer

export const MasterMemberSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('メンバーID'),
  num: type('string').describe('従業員番号。未設定の場合は空文字。'),
  display_name: type('string').describe(
    '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
  ),
  '+': 'reject',
})

export type MasterMemberSchema = typeof MasterMemberSchema.infer

export const CustomFieldDefinitionBaseSchema = type({
  id: type('string').describe('カスタム項目定義のID'),
  key: type('string').describe('カスタム項目定義のキー'),
  display_name: type('string').describe('表示名'),
  type: type(
    "'text' | 'textarea' | 'amount' | 'quantity' | 'number' | 'date' | 'enum' | 'partner' | 'section' | 'master_item' | 'member'",
  ).describe(
    'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
  ),
  required: type('boolean').describe('必須項目かどうか'),
  'description?': type('string | null').describe('項目の説明'),
  '+': 'reject',
})

export type CustomFieldDefinitionBaseSchema = typeof CustomFieldDefinitionBaseSchema.infer

export const TextCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'text'", '+': 'reject' }),
)

export type TextCustomFieldDefinitionSchema = typeof TextCustomFieldDefinitionSchema.infer

export const TextareaCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'textarea'", '+': 'reject' }),
)

export type TextareaCustomFieldDefinitionSchema = typeof TextareaCustomFieldDefinitionSchema.infer

export const AmountCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'amount'", '+': 'reject' }),
)

export type AmountCustomFieldDefinitionSchema = typeof AmountCustomFieldDefinitionSchema.infer

export const QuantityCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'quantity'", '+': 'reject' }),
)

export type QuantityCustomFieldDefinitionSchema = typeof QuantityCustomFieldDefinitionSchema.infer

export const NumberCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'number'", 'unit?': type('string | null').describe('単位'), '+': 'reject' }),
)

export type NumberCustomFieldDefinitionSchema = typeof NumberCustomFieldDefinitionSchema.infer

export const DateCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'date'", '+': 'reject' }),
)

export type DateCustomFieldDefinitionSchema = typeof DateCustomFieldDefinitionSchema.infer

export const EnumCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({
    type: "'enum'",
    enumerations: type(
      type({
        id: type('string').describe('ID'),
        name: type('string').describe('表示名'),
        usable: type('boolean').describe(
          '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
        ),
        '+': 'reject',
      }),
    )
      .array()
      .describe('選択肢'),
    '+': 'reject',
  }),
)

export type EnumCustomFieldDefinitionSchema = typeof EnumCustomFieldDefinitionSchema.infer

export const PartnerCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'partner'", '+': 'reject' }),
)

export type PartnerCustomFieldDefinitionSchema = typeof PartnerCustomFieldDefinitionSchema.infer

export const SectionCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'section'", '+': 'reject' }),
)

export type SectionCustomFieldDefinitionSchema = typeof SectionCustomFieldDefinitionSchema.infer

export const MasterItemCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'master_item'", '+': 'reject' }),
)

export type MasterItemCustomFieldDefinitionSchema =
  typeof MasterItemCustomFieldDefinitionSchema.infer

export const MemberCustomFieldDefinitionSchema = type(CustomFieldDefinitionBaseSchema).and(
  type({ type: "'member'", '+': 'reject' }),
)

export type MemberCustomFieldDefinitionSchema = typeof MemberCustomFieldDefinitionSchema.infer

export const CustomFieldDefinitionSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(TextCustomFieldDefinitionSchema).and({ type: "'text'" })).or(
                    type(TextareaCustomFieldDefinitionSchema).and({ type: "'textarea'" }),
                  ),
                ).or(type(AmountCustomFieldDefinitionSchema).and({ type: "'amount'" })),
              ).or(type(QuantityCustomFieldDefinitionSchema).and({ type: "'quantity'" })),
            ).or(type(NumberCustomFieldDefinitionSchema).and({ type: "'number'" })),
          ).or(type(DateCustomFieldDefinitionSchema).and({ type: "'date'" })),
        ).or(type(EnumCustomFieldDefinitionSchema).and({ type: "'enum'" })),
      ).or(type(PartnerCustomFieldDefinitionSchema).and({ type: "'partner'" })),
    ).or(type(SectionCustomFieldDefinitionSchema).and({ type: "'section'" })),
  ).or(type(MasterItemCustomFieldDefinitionSchema).and({ type: "'master_item'" })),
).or(type(MemberCustomFieldDefinitionSchema).and({ type: "'member'" }))

export type CustomFieldDefinitionSchema = typeof CustomFieldDefinitionSchema.infer

export const ProcurementStatusSchema = type("'not_sold' | 'partially_sold' | 'sold'").describe(
  '仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
)

export type ProcurementStatusSchema = typeof ProcurementStatusSchema.infer

export const PaymentStatusSchema = type(
  "'none' | 'not_settled' | 'partially_settled' | 'settled'",
).describe(
  '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
)

export type PaymentStatusSchema = typeof PaymentStatusSchema.infer

export const PaymentMethodTypeSchema = type("'transfer' | 'cash' | 'bill_payable'").describe(
  '支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)',
)

export type PaymentMethodTypeSchema = typeof PaymentMethodTypeSchema.infer

export const AmountSetSchema = type({
  excluding_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe('税抜金額'),
  tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe('税額'),
  including_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe('税込金額'),
  '+': 'reject',
}).describe('金額セット')

export type AmountSetSchema = typeof AmountSetSchema.infer

export const PurchaseOrderDigestSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('発注ID'),
  canceled: type('boolean').describe('取消状態'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  'business?': BusinessSchema,
  purchase_order_no: type('string').describe('発注No.'),
  'branch_no?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('枝番'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('発注タイトル'),
  purchase_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('発注日'),
  'procurements_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('仕入予定日'),
  supplier: PartnerSchema.describe('仕入先'),
  'is_qualified_invoice_issuer?': type('boolean | null').describe(
    '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
  ),
  'delivery_deadline?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('納品期限日'),
  'delivery_location?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品場所'),
  'purchase_order_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('発注書の備考欄に掲載する内容'),
  issued: type('boolean').describe('送付ステータス'),
  'issued_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('送付日'),
  'purchase_order_template?': type(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('発注書テンプレートID'),
      name: type('string').describe('発注書テンプレート名称'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('発注書テンプレート'),
  'purchase_order_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('発注書件名'),
  procurement_status: ProcurementStatusSchema.describe('仕入ステータス'),
  recorded_procurement_amount_excluding_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('仕入計上済金額(税抜)'),
  remaining_procurement_amount_excluding_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('仕入残金額(税抜)'),
  payment_status: PaymentStatusSchema.describe('支払ステータス'),
  'payments_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('支払予定日'),
  payment_method_type: PaymentMethodTypeSchema.describe('支払方法'),
  payment_partner: PartnerSchema.describe('支払先'),
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'internal_memo?': InternalMemoSchema,
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  '+': 'reject',
})

export type PurchaseOrderDigestSchema = typeof PurchaseOrderDigestSchema.infer

export const DefaultTitleSchema = type("'none' | 'to_person' | 'to_organization' | null").describe(
  '敬称区分 (なし: none, 様: to_person, 御中: to_organization)',
)

export type DefaultTitleSchema = typeof DefaultTitleSchema.infer

export const RecipientAddressSchema = type({
  'official_name?': type('string | null').describe('正式名称'),
  'default_title?': type(DefaultTitleSchema).or('null').describe('敬称'),
  'zipcode?': type('string | null').describe('郵便番号'),
  'prefecture_code?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    ),
  'street_name1?': type('string | null').describe('住所1'),
  'street_name2?': type('string | null').describe('住所2'),
  'contact_department?': type('string | null').describe('連絡先部署'),
  'contact_name?': type('string | null').describe('連絡先名'),
  '+': 'reject',
}).describe('宛先')

export type RecipientAddressSchema = typeof RecipientAddressSchema.infer

export const LineTypeSchema = type("'basic' | 'text'").describe('明細種別')

export type LineTypeSchema = typeof LineTypeSchema.infer

export const BasicLineParamsSchema = type({
  line_type: LineTypeSchema,
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  deal_line_type_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  unit_price: type('number >= -999999999999 & number <= 999999999999').describe('単価'),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'memo_tags?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  withholding_enabled: type('boolean').describe('源泉徴収税対象明細かどうか'),
  is_manual_tax_entry: type('boolean').describe('税の手動入力を行うかどうか'),
  'tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
      .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
  )
    .or('null')
    .describe(
      '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
    ),
  '+': 'reject',
}).describe('通常明細パラメータ')

export type BasicLineParamsSchema = typeof BasicLineParamsSchema.infer

export const TextLineParamsSchema = type({
  line_type: LineTypeSchema,
  text: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('テキスト行'),
  '+': 'reject',
}).describe('テキスト明細パラメータ')

export type TextLineParamsSchema = typeof TextLineParamsSchema.infer

export const PurchaseOrderLineParamsSchema = type(
  type(BasicLineParamsSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type PurchaseOrderLineParamsSchema = typeof PurchaseOrderLineParamsSchema.infer

export const PurchaseOrderRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('発注タイトル'),
  'purchase_order_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('発注日'),
  'procurements_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('仕入予定日'),
  'supplier_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('仕入先の取引先ID'),
  'is_qualified_invoice_issuer?': type('boolean | null').describe(
    '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
  ),
  'delivery_deadline?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('納品期限日'),
  'delivery_location?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品場所'),
  'purchase_order_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('発注書の備考欄に記載する内容'),
  'purchase_order_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('発注書テンプレートID'),
  'purchase_order_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('発注書件名'),
  'recipient_address?': RecipientAddressSchema,
  'payments_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('支払予定日'),
  'payment_method_type?': PaymentMethodTypeSchema.describe('支払方法'),
  'payment_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('支払先の取引先ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(type(PurchaseOrderLineParamsSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('明細リスト'),
  '+': 'reject',
})

export type PurchaseOrderRequestBaseSchema = typeof PurchaseOrderRequestBaseSchema.infer

export const PurchaseOrderMinimalResponseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('発注ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type PurchaseOrderMinimalResponseSchema = typeof PurchaseOrderMinimalResponseSchema.infer

export const AmountSetRateSchema = type({
  rate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('税率'),
  reduced: type('boolean').describe('軽減税率フラグ'),
  amount_set: AmountSetSchema,
  'amount_of_deductible_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('控除可能税額'),
  '+': 'reject',
}).describe('税率を含む金額セット')

export type AmountSetRateSchema = typeof AmountSetRateSchema.infer

export const BasicLineDetailSchema = type({
  line_no: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('明細行番号'),
  line_type: LineTypeSchema,
  'master_item?': MasterItemDetailSchema,
  deal_line_type: DealLineTypeDetailSchema,
  'description?': type('string | null').describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type('string | null').describe('単位'),
  unit_price: type('number').describe('単価'),
  amount_set: AmountSetSchema,
  'tax_type?': TaxTypeDetailSchema,
  'accounting_reporting_section?': AccountingReportingSectionDetailSchema,
  'item_tag?': ItemTagDetailSchema,
  'memo_tags?': type(type(MemoTagDetailSchema).array()).or('null').describe('メモタグ'),
  withholding_enabled: type('boolean').describe('源泉徴収税対象明細かどうか'),
  '+': 'reject',
}).describe('通常明細詳細')

export type BasicLineDetailSchema = typeof BasicLineDetailSchema.infer

export const TextLineDetailSchema = type({
  line_no: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('明細行番号'),
  line_type: LineTypeSchema,
  text: type('string').describe('テキスト行'),
  '+': 'reject',
}).describe('テキスト明細詳細')

export type TextLineDetailSchema = typeof TextLineDetailSchema.infer

export const PurchaseOrderLineDetailSchema = type(
  type(BasicLineDetailSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('明細詳細')

export type PurchaseOrderLineDetailSchema = typeof PurchaseOrderLineDetailSchema.infer

export const PurchaseOrderDetailSchema = type(PurchaseOrderDigestSchema)
  .and(
    type({
      amount_set_rates: type(AmountSetRateSchema).array(),
      recipient_address: RecipientAddressSchema,
      lines: type(PurchaseOrderLineDetailSchema).array().describe('明細リスト'),
      '+': 'reject',
    }),
  )
  .describe('発注詳細')

export type PurchaseOrderDetailSchema = typeof PurchaseOrderDetailSchema.infer

export const QuotationStatusSchema = type(
  "'unanswered' | 'order_received' | 'order_lost'",
).describe('見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)')

export type QuotationStatusSchema = typeof QuotationStatusSchema.infer

export const DeliveryProgressSchema = type(
  "'not_delivered' | 'partially_delivered' | 'delivered'",
).describe('納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)')

export type DeliveryProgressSchema = typeof DeliveryProgressSchema.infer

export const DeliveryIssueProgressSchema = type(
  "'not_issued' | 'partially_issued' | 'issued'",
).describe('納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)')

export type DeliveryIssueProgressSchema = typeof DeliveryIssueProgressSchema.infer

export const SalesStatusSchema = type("'not_sold' | 'partially_sold' | 'sold'").describe(
  '売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
)

export type SalesStatusSchema = typeof SalesStatusSchema.infer

export const BillingStatusSchema = type(
  "'not_billed' | 'partially_billed' | 'billed' | 'none'",
).describe(
  '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
)

export type BillingStatusSchema = typeof BillingStatusSchema.infer

export const QuotationDigestSchema = type({
  id: type('string').describe('見積ID'),
  canceled: type('boolean').describe('取消状態'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  quotation_no: type('string').describe('見積No.'),
  'branch_no?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('枝番'),
  quotation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('見積日'),
  'quotation_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('見積書件名'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('見積タイトル'),
  'expires_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('有効期限日'),
  'delivery_deadline?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('納品期限日'),
  'delivery_location?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品場所'),
  issued: type('boolean').describe('送付ステータス'),
  'issued_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('送付日'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  quotation_status: QuotationStatusSchema,
  delivery_progress: DeliveryProgressSchema,
  delivery_issue_progress: DeliveryIssueProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  customer: PartnerSchema.describe('顧客'),
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'business?': BusinessSchema,
  'internal_memo?': InternalMemoSchema,
  'quotation_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('見積書の備考欄に記載する内容'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  '+': 'reject',
})

export type QuotationDigestSchema = typeof QuotationDigestSchema.infer

export const QuotationListItemSchema = type(QuotationDigestSchema)
  .and(
    type({
      'gross_profit_amount_excluding_tax?': type(
        'number >= -999999999999 & number <= 999999999999 | null',
      ).describe(
        '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
      ),
      'gross_profit_rate?': type('number >= -99999.999 & number <= 99999.999 | null').describe(
        '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
      ),
      '+': 'reject',
    }),
  )
  .describe('見積一覧の要素')

export type QuotationListItemSchema = typeof QuotationListItemSchema.infer

export const QuotationGrossProfitParamsSchema = type(
  type({
    cost: type('number >= 0 & number <= 999999999999').describe('原価(単価)'),
    'memo?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('社内メモ'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
  )

export type QuotationGrossProfitParamsSchema = typeof QuotationGrossProfitParamsSchema.infer

export const QuotationBasicLineParamsSchema = type(BasicLineParamsSchema)
  .and(type({ 'gross_profit?': QuotationGrossProfitParamsSchema, '+': 'reject' }))
  .describe('見積通常明細パラメータ')

export type QuotationBasicLineParamsSchema = typeof QuotationBasicLineParamsSchema.infer

export const QuotationLineParamsSchema = type(
  type(QuotationBasicLineParamsSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type QuotationLineParamsSchema = typeof QuotationLineParamsSchema.infer

export const QuotationRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('見積タイトル'),
  'quotation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('見積日'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'expires_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('有効期限日'),
  'delivery_deadline?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('納品期限日'),
  'delivery_location?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品場所'),
  'quotation_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('見積書テンプレートID'),
  'quotation_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('見積書件名'),
  'quotation_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('見積書の備考欄に記載する内容'),
  'recipient_address?': RecipientAddressSchema,
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(QuotationLineParamsSchema).array().describe('明細リスト'),
  '+': 'reject',
})

export type QuotationRequestBaseSchema = typeof QuotationRequestBaseSchema.infer

export const QuotationMinimalResponseSchema = type({
  id: type('string').describe('見積ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type QuotationMinimalResponseSchema = typeof QuotationMinimalResponseSchema.infer

export const QuotationGrossProfitDetailSchema = type(
  type({
    'cost?': type('number | null').describe('原価(単価)'),
    sales_price: type('number').describe('売価(単価)'),
    'memo?': type('string | null').describe('社内メモ'),
    profit_amount: type('number').describe('粗利額(単価。売価 − 原価)'),
    'total_cost?': type('number | null').describe('原価計(原価 × 数量)。原価未入力の場合は null'),
    total_price: type('number').describe('売価計(売価 × 数量)'),
    total_gross_profit: type('number').describe('粗利額計(売価計 − 原価計)'),
    'cost_rate?': type('number | null').describe(
      '原価率(%)。売価計・原価計のいずれかが0以下の場合は null',
    ),
    'profit_rate?': type('number | null').describe(
      '粗利率(%)。売価計・原価計のいずれかが0以下の場合は null',
    ),
    'markup_rate?': type('number | null').describe(
      '上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります')

export type QuotationGrossProfitDetailSchema = typeof QuotationGrossProfitDetailSchema.infer

export const QuotationBasicLineDetailSchema = type(BasicLineDetailSchema)
  .and(type({ 'gross_profit?': QuotationGrossProfitDetailSchema, '+': 'reject' }))
  .describe('見積通常明細詳細')

export type QuotationBasicLineDetailSchema = typeof QuotationBasicLineDetailSchema.infer

export const QuotationLineDetailSchema = type(
  type(QuotationBasicLineDetailSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('明細詳細')

export type QuotationLineDetailSchema = typeof QuotationLineDetailSchema.infer

export const QuotationGrossProfitSummarySchema = type(
  type({
    gross_profit_amount_excluding_tax: type('number').describe('粗利額計(税抜)'),
    'gross_profit_rate?': type('number | null').describe(
      '粗利率(%)。原価計・売価計のいずれかが0以下の場合は null',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null')

export type QuotationGrossProfitSummarySchema = typeof QuotationGrossProfitSummarySchema.infer

export const QuotationDetailSchema = type(QuotationDigestSchema).and(
  type({
    amount_set_rates: type(AmountSetRateSchema).array(),
    quotation_template_name: type('string').describe('見積書テンプレート名称'),
    recipient_address: RecipientAddressSchema,
    lines: type(QuotationLineDetailSchema).array().describe('明細リスト'),
    'gross_profit_summary?': QuotationGrossProfitSummarySchema,
    '+': 'reject',
  }),
)

export type QuotationDetailSchema = typeof QuotationDetailSchema.infer

export const QuotationStatusForUpdateSchema = type("'unanswered' | 'order_lost'").describe(
  '更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)',
)

export type QuotationStatusForUpdateSchema = typeof QuotationStatusForUpdateSchema.infer

export const QuotationStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(type({ quotation_status: QuotationStatusForUpdateSchema, '+': 'reject' }))
  .describe('見積ステータス変更リクエスト')

export type QuotationStatusChangeRequestSchema = typeof QuotationStatusChangeRequestSchema.infer

export const CollectionStatusSchema = type(
  "'not_settled' | 'partially_settled' | 'settled' | 'invalidated' | 'none'",
).describe(
  '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
)

export type CollectionStatusSchema = typeof CollectionStatusSchema.infer

export const SalesOrderDigestSchema = type({
  id: type('string').describe('受注ID'),
  sales_order_no: type('string').describe('受注No.'),
  'sales_order_subject?': type('string | null').describe('受注タイトル'),
  sales_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('受注日'),
  'customer_order_no?': type('string | null').describe('顧客注文No.'),
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  customer: PartnerSchema.describe('顧客'),
  'sales_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('売上予定日'),
  delivery_progress: DeliveryProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  'business?': BusinessSchema,
  'quotation_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('見積ID'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  canceled: type('boolean').describe('取消状態'),
  '+': 'reject',
})

export type SalesOrderDigestSchema = typeof SalesOrderDigestSchema.infer

export const BillingCreatingMethodTypeSchema = type("'automatically' | 'manually'").describe(
  '請求作成方法区分 (自動作成: automatically, 手動作成: manually)',
)

export type BillingCreatingMethodTypeSchema = typeof BillingCreatingMethodTypeSchema.infer

export const CollectionMethodTypeSchema = type(
  "'transfer' | 'cash' | 'bill_payable' | 'direct_debit'",
).describe('入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)')

export type CollectionMethodTypeSchema = typeof CollectionMethodTypeSchema.infer

export const LineParamsSchema = type(type(BasicLineParamsSchema).and({ line_type: "'basic'" }))
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type LineParamsSchema = typeof LineParamsSchema.infer

export const SalesOrderRequestBaseSchema = type({
  'sales_order_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('受注タイトル'),
  'sales_order_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('受注日'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'sales_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('売上予定日'),
  'deliveries_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('納品予定日'),
  'accepts_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('検収予定日'),
  'delivery_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('納品書テンプレートID'),
  'delivery_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品書件名'),
  'delivery_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('納品書の備考欄に掲載する内容'),
  'billing_creating_method_type?': BillingCreatingMethodTypeSchema,
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'quotation_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('見積ID'),
  'lines?': type(LineParamsSchema).array().describe('明細リスト'),
  '+': 'reject',
})

export type SalesOrderRequestBaseSchema = typeof SalesOrderRequestBaseSchema.infer

export const SalesOrderMinimalResponseSchema = type({
  id: type('string').describe('受注ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type SalesOrderMinimalResponseSchema = typeof SalesOrderMinimalResponseSchema.infer

export const LineDetailSchema = type(type(BasicLineDetailSchema).and({ line_type: "'basic'" }))
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('明細詳細')

export type LineDetailSchema = typeof LineDetailSchema.infer

export const SalesOrderDetailSchema = type(SalesOrderDigestSchema).and(
  type({
    amount_set_rates: type(AmountSetRateSchema).array(),
    'deliveries_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('納品予定日'),
    'accepts_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('検収予定日'),
    delivery_template_name: type('string').describe('納品書テンプレート名称'),
    'delivery_subject?': type('string | null').describe('納品書件名'),
    'delivery_note?': type('string | null').describe('納品書の備考欄に掲載する内容'),
    'delivered_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('納品済金額(税抜)'),
    'remaining_delivered_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('納品残金額(税抜)'),
    'sales_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('売上金額(税抜)'),
    'remaining_sales_order_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    )
      .or('null')
      .describe('受注残金額(税抜)'),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    'bills_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('請求予定日'),
    billing_partner: PartnerSchema.describe('請求先'),
    invoice_template_name: type('string').describe('請求書テンプレート名称'),
    'invoice_subject?': type('string | null').describe('請求書件名'),
    'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
    'collects_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('入金予定日'),
    collecting_partner: PartnerSchema.describe('入金元'),
    collection_method_type: CollectionMethodTypeSchema,
    'charge_employee?': type(EmployeeSchema).or('null'),
    'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
    'reporting_section?': ReportingSectionSchema,
    'internal_memo?': InternalMemoSchema,
    lines: type(LineDetailSchema).array().describe('明細リスト'),
    '+': 'reject',
  }),
)

export type SalesOrderDetailSchema = typeof SalesOrderDetailSchema.infer

export const DeliveryStatusSchema = type("'not_delivered' | 'delivered'").describe(
  '納品ステータス (未納品: not_delivered, 納品済: delivered)',
)

export type DeliveryStatusSchema = typeof DeliveryStatusSchema.infer

export const AcceptanceStatusSchema = type("'not_accepted' | 'accepted'").describe(
  '検収ステータス (未検収: not_accepted, 検収済: accepted)',
)

export type AcceptanceStatusSchema = typeof AcceptanceStatusSchema.infer

export const DeliveryDigestSchema = type({
  id: type('string').describe('納品ID'),
  'sales_order_id?': type('string | null').describe('受注ID'),
  delivery_status: DeliveryStatusSchema,
  acceptance_status: AcceptanceStatusSchema,
  canceled: type('boolean').describe('取消状態'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  'business?': BusinessSchema,
  delivery_no: type('string').describe('納品No.'),
  'branch_no?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('枝番'),
  'internal_subject?': type('string | null').describe('納品タイトル'),
  'customer_order_no?': type('string | null').describe('顧客注文No.'),
  delivery_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('納品日'),
  'acceptance_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('検収日'),
  customer: PartnerSchema.describe('顧客'),
  issued: type('boolean').describe('送付ステータス'),
  'issued_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('送付日'),
  'subject?': type('string | null').describe('納品書件名'),
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  '+': 'reject',
})

export type DeliveryDigestSchema = typeof DeliveryDigestSchema.infer

export const DeliveryLineParamsSchema = type(
  type(BasicLineParamsSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type DeliveryLineParamsSchema = typeof DeliveryLineParamsSchema.infer

export const DeliveryRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品タイトル'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'delivery_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('納品日'),
  'acceptance_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('検収日'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'delivery_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('納品書の備考欄に記載する内容'),
  'delivery_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('納品書テンプレートID'),
  'subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('納品書件名'),
  'recipient_address?': RecipientAddressSchema,
  'billing_creating_method_type?': BillingCreatingMethodTypeSchema,
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(DeliveryLineParamsSchema).array().describe('明細リスト'),
  '+': 'reject',
})

export type DeliveryRequestBaseSchema = typeof DeliveryRequestBaseSchema.infer

export const DeliveryMinimalResponseSchema = type({
  id: type('string').describe('納品ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type DeliveryMinimalResponseSchema = typeof DeliveryMinimalResponseSchema.infer

export const DeliveryDetailSchema = type(DeliveryDigestSchema).and(
  type({
    amount_set_rates: type(AmountSetRateSchema).array(),
    'delivery_note?': type('string | null').describe('納品書の備考欄に記載する内容'),
    delivery_template_name: type('string').describe('納品書テンプレート名称'),
    recipient_address: RecipientAddressSchema,
    recorded_sales_amount_excluding_tax: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('売上金額(税抜)'),
    remaining_sales_amount_excluding_tax: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('売上残金額(税抜)'),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    'bills_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('請求予定日'),
    invoice_template_name: type('string').describe('請求書テンプレート名称'),
    'customer?': type(PartnerSchema).or('null').describe('顧客'),
    'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
    'invoice_subject?': type('string | null').describe('請求書件名'),
    'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
    'collects_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('入金予定日'),
    collection_method_type: CollectionMethodTypeSchema,
    'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
    'charge_employee?': type(EmployeeSchema).or('null'),
    'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
    'reporting_section?': ReportingSectionSchema,
    'internal_memo?': InternalMemoSchema,
    lines: type(LineDetailSchema).array().describe('明細リスト'),
    '+': 'reject',
  }),
)

export type DeliveryDetailSchema = typeof DeliveryDetailSchema.infer

export const DeliveryStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(type({ delivery_status: DeliveryStatusSchema, '+': 'reject' }))
  .describe('納品ステータス変更リクエスト')

export type DeliveryStatusChangeRequestSchema = typeof DeliveryStatusChangeRequestSchema.infer

export const AcceptanceStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(type({ acceptance_status: AcceptanceStatusSchema, '+': 'reject' }))
  .describe('検収ステータス変更リクエスト')

export type AcceptanceStatusChangeRequestSchema = typeof AcceptanceStatusChangeRequestSchema.infer

export const BillingCreatingStatusSchema = type(
  "'not_created' | 'created' | 'canceled' | 'aka_created' | 'none'",
).describe(
  '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
)

export type BillingCreatingStatusSchema = typeof BillingCreatingStatusSchema.infer

export const CollectionMethodTypeWithNoneSchema = type(
  "'transfer' | 'cash' | 'bill_payable' | 'direct_debit' | 'none'",
).describe(
  '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
)

export type CollectionMethodTypeWithNoneSchema = typeof CollectionMethodTypeWithNoneSchema.infer

export const SaleDigestSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('売上ID'),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('会計の取引ID'),
  canceled: type('boolean').describe('取消状態'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  'business?': BusinessSchema,
  sales_no: type('string').describe('売上No.'),
  'subject?': type('string | null').describe('売上タイトル'),
  'customer_order_no?': type('string | null').describe('顧客注文No.'),
  revenue_recognition_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上日'),
  customer: PartnerSchema.describe('顧客'),
  billing_creating_status: BillingCreatingStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  'sales_order_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('受注ID'),
  'delivery_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('納品ID'),
  'advance_receipt_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('前受金ID'),
  'periodic_sales_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('定期売上ID'),
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求日'),
  invoice_template_name: type('string').describe('請求書テンプレート名称'),
  'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
  'invoice_subject?': type('string | null').describe('請求書件名'),
  'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
  'billing_amount_excluding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('請求金額(税抜)'),
  'invoice_no?': type('string | null').describe('請求書番号'),
  'bill_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('請求ID'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金期日'),
  collection_method_type: CollectionMethodTypeWithNoneSchema,
  'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': type(ReportingSectionSchema).or('null'),
  'internal_memo?': type('string | null').describe('社内メモ'),
  '+': 'reject',
})

export type SaleDigestSchema = typeof SaleDigestSchema.infer

export const SaleBasicLineParamsSchema = type(BasicLineParamsSchema)
  .and(
    type({
      'segment_tag_1_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ1のID'),
      'segment_tag_2_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ2のID'),
      'segment_tag_3_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ3のID'),
      '+': 'reject',
    }),
  )
  .describe('売上通常明細パラメータ')

export type SaleBasicLineParamsSchema = typeof SaleBasicLineParamsSchema.infer

export const LineParams2Schema = type(type(SaleBasicLineParamsSchema).and({ line_type: "'basic'" }))
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type LineParams2Schema = typeof LineParams2Schema.infer

export const SaleRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('売上タイトル'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'revenue_recognition_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上日'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求日'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金期日'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(LineParams2Schema).array().describe('明細リスト'),
  '+': 'reject',
})

export type SaleRequestBaseSchema = typeof SaleRequestBaseSchema.infer

export const SaleMinimalResponseSchema = type({
  id: type('string').describe('売上ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type SaleMinimalResponseSchema = typeof SaleMinimalResponseSchema.infer

export const SaleBasicLineDetailSchema = type(BasicLineDetailSchema)
  .and(
    type({
      is_manual_tax_entry: type('boolean').describe('税の手動入力フラグ'),
      account_item: AccountItemSchema,
      'segment_tag_1?': SegmentTagSchema,
      'segment_tag_2?': SegmentTagSchema,
      'segment_tag_3?': SegmentTagSchema,
      '+': 'reject',
    }),
  )
  .describe('売上通常明細詳細')

export type SaleBasicLineDetailSchema = typeof SaleBasicLineDetailSchema.infer

export const SaleLineDetailSchema = type(
  type(SaleBasicLineDetailSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('売上明細詳細')

export type SaleLineDetailSchema = typeof SaleLineDetailSchema.infer

export const SaleDetailSchema = type(SaleDigestSchema).and(
  type({
    'sales_order_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    )
      .or('null')
      .describe('受注ID'),
    'delivery_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    )
      .or('null')
      .describe('納品ID'),
    'advance_receipt_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    )
      .or('null')
      .describe('前受金ID'),
    'periodic_sales_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    )
      .or('null')
      .describe('作成元の定期売上ID'),
    amount_set_rates: type(AmountSetRateSchema).array(),
    'bills_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('請求日'),
    'invoice_template_name?': type('string').describe('請求書テンプレート名称'),
    'customer?': type(PartnerSchema).or('null').describe('顧客'),
    'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
    'invoice_subject?': type('string | null').describe('請求書件名'),
    'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
    'billing_amount_excluding_tax?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('請求金額(税抜)'),
    'invoice_no?': type('string | null').describe('請求書番号'),
    'bill_id?': type(
      type('string').narrow(
        (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
      ),
    )
      .or('null')
      .describe('請求ID'),
    'collects_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('入金期日'),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
    'charge_employee?': type(EmployeeSchema).or('null'),
    'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
    'reporting_section?': ReportingSectionSchema,
    'internal_memo?': InternalMemoSchema,
    lines: type(SaleLineDetailSchema).array().describe('明細リスト'),
    '+': 'reject',
  }),
)

export type SaleDetailSchema = typeof SaleDetailSchema.infer

export const ManualSettlementStatusSchema = type(
  "'not_settled' | 'partially_settled' | 'settled' | 'none'",
).describe(
  '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
)

export type ManualSettlementStatusSchema = typeof ManualSettlementStatusSchema.infer

export const SaleCollectionStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(type({ collection_status: ManualSettlementStatusSchema, '+': 'reject' }))
  .describe('決済ステータス変更リクエスト')

export type SaleCollectionStatusChangeRequestSchema =
  typeof SaleCollectionStatusChangeRequestSchema.infer

export const PeriodicSaleDigestSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('定期売上ID'),
  periodic_sales_no: type('string').describe('定期売上No.'),
  'subject?': type('string | null').describe('定期売上タイトル'),
  canceled: type('boolean').describe('取消状態'),
  'total_schedule_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647 | null',
  ).describe('売上予定の総回数'),
  'recorded_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647 | null',
  ).describe('計上済み回数'),
  'advance_receipt_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  customer: PartnerSchema.describe('顧客'),
  'business?': BusinessSchema,
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
  'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
  'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
  'internal_memo?': InternalMemoSchema,
  '+': 'reject',
})

export type PeriodicSaleDigestSchema = typeof PeriodicSaleDigestSchema.infer

export const PeriodicSaleBasicLineParamsSchema = type(BasicLineParamsSchema)
  .and(
    type({
      'segment_tag_1_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ1のID'),
      'segment_tag_2_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ2のID'),
      'segment_tag_3_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ3のID'),
      '+': 'reject',
    }),
  )
  .describe('定期売上通常明細パラメータ')

export type PeriodicSaleBasicLineParamsSchema = typeof PeriodicSaleBasicLineParamsSchema.infer

export const PeriodicSaleLineParamsSchema = type(
  type(PeriodicSaleBasicLineParamsSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('明細パラメータ')

export type PeriodicSaleLineParamsSchema = typeof PeriodicSaleLineParamsSchema.infer

export const PeriodicSaleRequestBaseSchema = type({
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('定期売上タイトル'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'recurrence_rule?': type({
    start_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('開始日'),
    end_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('終了日'),
    interval: type("'1' | '2' | '3' | '6' | '12' | 'even' | 'odd'").describe(
      '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
    ),
    day_of_month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
    ),
    '+': 'reject',
  }).describe('繰り返しルール'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'bills_on_rule?': type(
    type({
      cutoff_day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
      ),
      additional_months: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
      ).describe('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
      fixed_day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須'),
  'billing_creating_method_type?': BillingCreatingMethodTypeSchema,
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'collects_on_rule?': type(
    type({
      cutoff_day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
      ),
      additional_months: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
      ).describe('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
      fixed_day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(PeriodicSaleLineParamsSchema).array().describe('明細リスト'),
  '+': 'reject',
})

export type PeriodicSaleRequestBaseSchema = typeof PeriodicSaleRequestBaseSchema.infer

export const PeriodicSaleMinimalResponseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('定期売上ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type PeriodicSaleMinimalResponseSchema = typeof PeriodicSaleMinimalResponseSchema.infer

export const ScheduledDateRuleDaySchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
)

export type ScheduledDateRuleDaySchema = typeof ScheduledDateRuleDaySchema.infer

export const RecurrenceRuleSchema = type({
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('開始日'),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('終了日'),
  interval: type("'1' | '2' | '3' | '6' | '12' | 'even' | 'odd'").describe(
    '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
  ),
  day_of_month: ScheduledDateRuleDaySchema.describe('周期日。32 は末日'),
  '+': 'reject',
}).describe('繰り返しルール')

export type RecurrenceRuleSchema = typeof RecurrenceRuleSchema.infer

export const PeriodicSaleBasicLineDetailSchema = type(BasicLineDetailSchema)
  .and(
    type({
      is_manual_tax_entry: type('boolean').describe('税の手動入力フラグ'),
      segment_tag_1: SegmentTagSchema.describe('セグメントタグ1'),
      segment_tag_2: SegmentTagSchema.describe('セグメントタグ2'),
      segment_tag_3: SegmentTagSchema.describe('セグメントタグ3'),
      '+': 'reject',
    }),
  )
  .describe('定期売上通常明細詳細')

export type PeriodicSaleBasicLineDetailSchema = typeof PeriodicSaleBasicLineDetailSchema.infer

export const PeriodicSaleLineDetailSchema = type(
  type(PeriodicSaleBasicLineDetailSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('定期売上明細詳細')

export type PeriodicSaleLineDetailSchema = typeof PeriodicSaleLineDetailSchema.infer

export const BillingCreatingMethodTypeWithNoneSchema = type(
  "'automatically' | 'manually' | 'none'",
).describe(
  '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
)

export type BillingCreatingMethodTypeWithNoneSchema =
  typeof BillingCreatingMethodTypeWithNoneSchema.infer

export const ScheduledDateRuleSchema = type({
  cutoff_day: ScheduledDateRuleDaySchema.describe('締め日。32 は末日'),
  additional_months: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
  ).describe('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
  fixed_day: ScheduledDateRuleDaySchema.describe(
    '締め日を基準に additional_months か月後の予定日の日。32 は末日',
  ),
  '+': 'reject',
}).describe('予定日ルール')

export type ScheduledDateRuleSchema = typeof ScheduledDateRuleSchema.infer

export const SalesEntrySchema = type({
  status: type("'actual' | 'scheduled'").describe(
    'effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）',
  ),
  'sales_schedule_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）'),
  scheduled_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上予定日'),
  'actual_sales_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('計上された売上ID（未計上時はnull）'),
  'actual_sales_revenue_recognition_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('計上された売上の計上日（未計上時はnull）'),
  amount_set: AmountSetSchema.describe('金額セット（statusが示す側の値）'),
  'internal_memo?': InternalMemoSchema.describe('社内メモ（statusが示す側の値）'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者（statusが示す側の値）'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者（statusが示す側の値）'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時（statusが示す側の値）'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者（statusが示す側の値）'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者（statusが示す側の値）'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時（statusが示す側の値）'),
  '+': 'reject',
}).describe('売上計上状況')

export type SalesEntrySchema = typeof SalesEntrySchema.infer

export const SalesScheduleRegistrationStatusSchema = type(
  "'none' | 'in_progress' | 'error'",
).describe('売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)')

export type SalesScheduleRegistrationStatusSchema =
  typeof SalesScheduleRegistrationStatusSchema.infer

export const SalesScheduleDigestSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('売上予定ID'),
  periodic_sales_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('定期売上ID'),
  'advance_receipt_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('前受金ID'),
  'subject?': type('string | null').describe('件名'),
  'customer_order_no?': type('string | null').describe('顧客注文No.'),
  scheduled_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上予定日'),
  registration_status: SalesScheduleRegistrationStatusSchema,
  customer: PartnerSchema.describe('顧客'),
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': type(ReportingSectionSchema).or('null').describe('担当部門'),
  amount_set: AmountSetSchema.describe('売上金額'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  'business?': type(BusinessSchema).or('null').describe('案件'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_by: type(EmployeeSchema).or('null').describe('最新変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('最新変更者'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('最終変更日時'),
  '+': 'reject',
}).describe('売上予定一覧情報')

export type SalesScheduleDigestSchema = typeof SalesScheduleDigestSchema.infer

export const SalesScheduleBasicLineDetailSchema = type(BasicLineDetailSchema)
  .and(
    type({
      is_manual_tax_entry: type('boolean').describe('税の手動入力フラグ'),
      account_item: AccountItemSchema,
      'segment_tag_1?': SegmentTagSchema,
      'segment_tag_2?': SegmentTagSchema,
      'segment_tag_3?': SegmentTagSchema,
      '+': 'reject',
    }),
  )
  .describe('売上予定通常明細詳細')

export type SalesScheduleBasicLineDetailSchema = typeof SalesScheduleBasicLineDetailSchema.infer

export const SalesScheduleLineDetailSchema = type(
  type(SalesScheduleBasicLineDetailSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineDetailSchema).and({ line_type: "'text'" }))
  .describe('売上予定明細詳細')

export type SalesScheduleLineDetailSchema = typeof SalesScheduleLineDetailSchema.infer

export const SalesScheduleDetailSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('売上予定ID'),
  periodic_sales_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('定期売上ID'),
  'advance_receipt_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('前受金ID'),
  'subject?': type('string | null').describe('件名'),
  'customer_order_no?': type('string | null').describe('顧客注文No.'),
  scheduled_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上予定日'),
  registration_status: SalesScheduleRegistrationStatusSchema,
  customer: PartnerSchema.describe('顧客'),
  billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  'invoice_template_name?': type('string | null').describe('請求書テンプレート名称'),
  'billing_partner?': type(PartnerSchema).or('null').describe('請求先'),
  'invoice_subject?': type('string | null').describe('請求書件名'),
  'invoice_note?': type('string | null').describe('請求書の備考欄に掲載する内容'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  'collecting_partner?': type(PartnerSchema).or('null').describe('入金元'),
  collection_method_type: CollectionMethodTypeWithNoneSchema,
  'charge_employee?': type(EmployeeSchema).or('null').describe('社内担当者'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'internal_memo?': InternalMemoSchema,
  amount_set: AmountSetSchema.describe('売上金額'),
  amount_set_rates: type(AmountSetRateSchema).array().describe('税率を含む金額セット'),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  'business?': BusinessSchema,
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  lines: type(SalesScheduleLineDetailSchema).array().describe('売上予定明細リスト'),
  '+': 'reject',
}).describe('売上予定詳細')

export type SalesScheduleDetailSchema = typeof SalesScheduleDetailSchema.infer

export const SalesScheduleMinimalResponseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('売上予定ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type SalesScheduleMinimalResponseSchema = typeof SalesScheduleMinimalResponseSchema.infer

export const SalesScheduleBasicLineParamsSchema = type(BasicLineParamsSchema)
  .and(
    type({
      'segment_tag_1_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ1のID'),
      'segment_tag_2_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ2のID'),
      'segment_tag_3_id?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
      )
        .or('null')
        .describe('セグメントタグ3のID'),
      '+': 'reject',
    }),
  )
  .describe('売上予定通常明細パラメータ')

export type SalesScheduleBasicLineParamsSchema = typeof SalesScheduleBasicLineParamsSchema.infer

export const SalesScheduleLineParamsSchema = type(
  type(SalesScheduleBasicLineParamsSchema).and({ line_type: "'basic'" }),
)
  .or(type(TextLineParamsSchema).and({ line_type: "'text'" }))
  .describe('売上予定明細パラメータ')

export type SalesScheduleLineParamsSchema = typeof SalesScheduleLineParamsSchema.infer

export const SalesScheduleUpdateParamsSchema = type({
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('件名'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'scheduled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('売上予定日'),
  'billing_creating_method_type?': BillingCreatingMethodTypeSchema,
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(SalesScheduleLineParamsSchema)
    .array()
    .describe(
      '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
    ),
  '+': 'reject',
})

export type SalesScheduleUpdateParamsSchema = typeof SalesScheduleUpdateParamsSchema.infer

export const SalesScheduleActualizationResultSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('売上予定ID'),
  sales_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('計上された売上のID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type SalesScheduleActualizationResultSchema =
  typeof SalesScheduleActualizationResultSchema.infer

export const OtherCostDetailSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('その他原価ID'),
  other_cost_no: type('string').describe('その他原価番号'),
  canceled: type('boolean').describe('取消状態'),
  amount_excluding_tax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('税抜金額'),
  incurred_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('発生日'),
  'memo?': type('string | null').describe('メモ'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  'business?': BusinessSchema,
  'deal_line?': type(
    type({
      deal_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('会計の取引ID'),
      deal_line_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('会計取引明細ID'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('会計連携情報'),
  '+': 'reject',
})

export type OtherCostDetailSchema = typeof OtherCostDetailSchema.infer

export const OtherCostMinimalResponseSchema = type({
  id: type('string').describe('その他原価ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type OtherCostMinimalResponseSchema = typeof OtherCostMinimalResponseSchema.infer

export const ProcurementPaymentStatusSchema = type(
  "'not_settled' | 'partially_settled' | 'settled' | 'none'",
).describe(
  '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
)

export type ProcurementPaymentStatusSchema = typeof ProcurementPaymentStatusSchema.infer

export const ProcurementDigestSchema = type({
  id: type('string').describe('仕入ID'),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('会計の取引ID'),
  canceled: type('boolean').describe('取消状態'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  procurement_no: type('string').describe('仕入No.'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('仕入タイトル'),
  procurement_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('仕入日'),
  supplier: PartnerSchema.describe('仕入先'),
  'is_qualified_invoice_issuer?': type('boolean | null').describe(
    '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
  ),
  payment_status: ProcurementPaymentStatusSchema,
  payments_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('支払期日'),
  payment_method_type: PaymentMethodTypeSchema,
  payment_partner: PartnerSchema.describe('支払先'),
  'charge_employee?': type(EmployeeSchema).or('null'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'business?': BusinessSchema.describe('案件\n※ 複数の案件が紐づく場合はnullになります'),
  'purchase_order_id?': type('string | null').describe(
    '発注ID\n※ 複数の発注が紐づく場合はnullになります',
  ),
  'internal_memo?': InternalMemoSchema,
  amount_set: AmountSetSchema,
  'amount_of_withholding_tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('源泉徴収税額'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  '+': 'reject',
})

export type ProcurementDigestSchema = typeof ProcurementDigestSchema.infer

export const ProcurementLineParamsSchema = type({
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  deal_line_type_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  unit_price: type('number >= 0 & number <= 999999999999').describe('単価'),
  withholding_enabled: type('boolean').describe('源泉徴収税対象明細かどうか'),
  is_manual_tax_entry: type('boolean').describe('税の手動入力を行うかどうか'),
  'tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
      .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
  )
    .or('null')
    .describe(
      '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
    ),
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'purchase_order_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('発注ID'),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'memo_tags?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  'segment_tag_1_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ1のID'),
  'segment_tag_2_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ2のID'),
  'segment_tag_3_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ3のID'),
  '+': 'reject',
}).describe('明細パラメータ')

export type ProcurementLineParamsSchema = typeof ProcurementLineParamsSchema.infer

export const ProcurementRequestBaseSchema = type({
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('仕入タイトル'),
  'procurement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('仕入日'),
  'supplier_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('仕入先の取引先ID'),
  'is_qualified_invoice_issuer?': type('boolean | null').describe(
    '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
  ),
  'payments_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('支払期日'),
  'payment_method_type?': PaymentMethodTypeSchema,
  'payment_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('支払先の取引先ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(type(ProcurementLineParamsSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('明細リスト'),
  '+': 'reject',
})

export type ProcurementRequestBaseSchema = typeof ProcurementRequestBaseSchema.infer

export const ProcurementMinimalResponseSchema = type({
  id: type('string').describe('仕入ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type ProcurementMinimalResponseSchema = typeof ProcurementMinimalResponseSchema.infer

export const PurchaseOrderRefSchema = type(
  type({
    id: type('string').describe('発注ID'),
    purchase_order_no: type('string').describe('発注No.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('発注参照')

export type PurchaseOrderRefSchema = typeof PurchaseOrderRefSchema.infer

export const ProcurementLineDetailSchema = type({
  line_no: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('明細行番号'),
  'master_item?': MasterItemDetailSchema,
  deal_line_type: DealLineTypeDetailSchema,
  account_item: AccountItemSchema,
  'description?': type('string | null').describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type('string | null').describe('単位'),
  unit_price: type('number').describe('単価'),
  'tax_type?': TaxTypeDetailSchema,
  withholding_enabled: type('boolean').describe('源泉徴収税対象明細かどうか'),
  amount_set: AmountSetSchema,
  'memo_tags?': type(type(MemoTagDetailSchema).array()).or('null').describe('メモタグ'),
  'item_tag?': ItemTagDetailSchema,
  'accounting_reporting_section?': AccountingReportingSectionDetailSchema,
  'segment_tag_1?': SegmentTagSchema,
  'segment_tag_2?': SegmentTagSchema,
  'segment_tag_3?': SegmentTagSchema,
  'business?': BusinessSchema,
  'purchase_order?': PurchaseOrderRefSchema,
  '+': 'reject',
}).describe('明細詳細')

export type ProcurementLineDetailSchema = typeof ProcurementLineDetailSchema.infer

export const ProcurementDetailSchema = type(ProcurementDigestSchema).and(
  type({
    amount_set_rates: type(AmountSetRateSchema).array(),
    lines: type(ProcurementLineDetailSchema).array().describe('明細リスト'),
    '+': 'reject',
  }),
)

export type ProcurementDetailSchema = typeof ProcurementDetailSchema.infer

export const ProcurementUpdateLineParamsSchema = type({
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  deal_line_type_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  unit_price: type('number >= 0 & number <= 999999999999').describe('単価'),
  withholding_enabled: type('boolean').describe('源泉徴収税対象明細かどうか'),
  is_manual_tax_entry: type('boolean').describe('税の手動入力を行うかどうか'),
  'tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
      .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
  )
    .or('null')
    .describe(
      '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
    ),
  'business_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('案件ID'),
  'purchase_order_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe(
      '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
    ),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'memo_tags?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  'segment_tag_1_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ1のID'),
  'segment_tag_2_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ2のID'),
  'segment_tag_3_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ3のID'),
  '+': 'reject',
}).describe('更新用明細パラメータ')

export type ProcurementUpdateLineParamsSchema = typeof ProcurementUpdateLineParamsSchema.infer

export const ProcurementUpdateRequestBodySchema = type({
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('仕入タイトル'),
  'procurement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('仕入日'),
  'supplier_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('仕入先の取引先ID'),
  'is_qualified_invoice_issuer?': type('boolean | null').describe(
    '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
  ),
  'payments_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('支払期日'),
  'payment_method_type?': PaymentMethodTypeSchema,
  'payment_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('支払先の取引先ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'reporting_section_id?': ReportingSectionIdSchema,
  'internal_memo?': InternalMemoSchema,
  'lines?': type(type(ProcurementUpdateLineParamsSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）'),
  '+': 'reject',
}).describe('仕入更新リクエストボディ')

export type ProcurementUpdateRequestBodySchema = typeof ProcurementUpdateRequestBodySchema.infer

export const ProcurementPaymentStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(type({ payment_status: ManualSettlementStatusSchema, '+': 'reject' }))
  .describe('決済ステータス変更リクエスト')

export type ProcurementPaymentStatusChangeRequestSchema =
  typeof ProcurementPaymentStatusChangeRequestSchema.infer

export const AdvanceReceiptDigestSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('前受金ID'),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計の取引ID(null は未連携を示す)'),
  canceled: type('boolean').describe('取消状態'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  registered_by: type(EmployeeSchema).or('null').describe('登録者'),
  'registered_by_member?': type(MemberSchema).or('null').describe('登録者'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  last_updated_by: type(EmployeeSchema).or('null').describe('変更者'),
  'last_updated_by_member?': type(MemberSchema).or('null').describe('変更者'),
  amount_set: AmountSetSchema,
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('源泉徴収税額を除いた合計金額'),
  business: BusinessSchema,
  advance_receipt_no: type('string').describe('前受金No.'),
  advance_receipt_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('前受金発生日'),
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('前受金タイトル'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  customer: PartnerSchema.describe('顧客'),
  'bill_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('請求ID'),
  billing_status: BillingStatusSchema.describe('請求書送付ステータス'),
  billing_partner: PartnerSchema.describe('請求先'),
  'bills_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('請求予定日'),
  is_reduced: type('boolean').describe('前受金が取り崩されているかどうか'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  collecting_partner: PartnerSchema.describe('入金元'),
  collection_method_type: CollectionMethodTypeSchema,
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('入金予定日'),
  collection_status: CollectionStatusSchema.describe('決済ステータス'),
  'charge_employee?': type(EmployeeSchema).or('null'),
  'charge_member?': type(MemberSchema).or('null').describe('社内担当者'),
  'reporting_section?': ReportingSectionSchema,
  'internal_memo?': InternalMemoSchema,
  'sales_order_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('受注ID'),
  consumption_total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('売上計上済金額(取崩済金額)'),
  remaining_total_expense: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('前受金残額(取崩可能額)'),
  '+': 'reject',
}).describe('前受金一覧情報')

export type AdvanceReceiptDigestSchema = typeof AdvanceReceiptDigestSchema.infer

export const AdvanceReceiptBasicLineParamsSchema = type({
  line_type: type("'basic'").describe('明細種別（前受金は basic のみサポート）'),
  deal_line_type_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('摘要'),
  quantity: type('number').describe('数量'),
  unit_price: type('number >= 0 & number <= 999999999999').describe('単価'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  is_manual_tax_entry: type('boolean').describe('税の手動入力を行うかどうか'),
  'tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
      .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
  )
    .or('null')
    .describe(
      '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
    ),
  '+': 'reject',
}).describe('前受金通常明細パラメータ')

export type AdvanceReceiptBasicLineParamsSchema = typeof AdvanceReceiptBasicLineParamsSchema.infer

export const AdvanceReceiptRequestBaseSchema = type({
  'account_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('勘定科目ID'),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
  'advance_receipt_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('前受金発生日'),
  'billing_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求先の取引先ID'),
  'bills_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('請求日'),
  'business_id?': type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('案件ID'),
  'charge_employee_id?': ChargeEmployeeIdSchema,
  'charge_member_id?': ChargeMemberIdSchema,
  'collecting_partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('入金元の取引先ID'),
  'collection_method_type?': CollectionMethodTypeSchema,
  'collects_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('入金期日'),
  'customer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('顧客の取引先ID'),
  'customer_order_no?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('顧客注文No.'),
  'internal_memo?': InternalMemoSchema,
  'internal_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('前受金タイトル'),
  'invoice_note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
    ),
  )
    .or('null')
    .describe('請求書の備考欄に掲載する内容'),
  'invoice_subject?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('請求書件名'),
  'invoice_template_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('請求書テンプレートID'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'lines?': type(type(AdvanceReceiptBasicLineParamsSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('明細リスト'),
  'memo_tags?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  'reporting_section_id?': ReportingSectionIdSchema,
  'sales_order_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('受注ID'),
  'segment_tag_1_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ1のID'),
  'segment_tag_2_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ2のID'),
  'segment_tag_3_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ3のID'),
  '+': 'reject',
})

export type AdvanceReceiptRequestBaseSchema = typeof AdvanceReceiptRequestBaseSchema.infer

export const AdvanceReceiptMinimalResponseSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('前受金ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type AdvanceReceiptMinimalResponseSchema = typeof AdvanceReceiptMinimalResponseSchema.infer

export const ReportTypeEnumSchema = type(
  "'quotation' | 'delivery' | 'invoice' | 'purchase_order'",
).describe(
  '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
)

export type ReportTypeEnumSchema = typeof ReportTypeEnumSchema.infer

export const ReportTypeSchema = type({
  id: ReportTypeEnumSchema.describe('帳票種別区分'),
  name: type('string').describe('表示名'),
  '+': 'reject',
}).describe('帳票種別')

export type ReportTypeSchema = typeof ReportTypeSchema.infer

export const InvoiceTemplateSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('請求書テンプレートID'),
  name: type('string').describe('テンプレート名'),
  'layout_name?': type('string | null').describe('レイアウト名'),
  is_default: type('boolean').describe('デフォルトかどうか'),
  report_type: ReportTypeSchema.describe('帳票種別'),
}).describe('請求書テンプレート')

export type InvoiceTemplateSchema = typeof InvoiceTemplateSchema.infer

export const AdvanceReceiptBasicLineDetailSchema = type({
  line_no: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 2147483647',
  ).describe('明細行番号'),
  line_type: type("'basic'").describe('明細種別（前受金明細は basic のみ）'),
  'master_item?': MasterItemDetailSchema,
  deal_line_type: DealLineTypeDetailSchema,
  'description?': type('string | null').describe('摘要'),
  quantity: type('number').describe('数量'),
  'uom_name?': type('string | null').describe('単位'),
  unit_price: type('number').describe('単価'),
  amount_set: AmountSetSchema,
  'tax_type?': TaxTypeDetailSchema,
  '+': 'reject',
}).describe('前受金通常明細詳細')

export type AdvanceReceiptBasicLineDetailSchema = typeof AdvanceReceiptBasicLineDetailSchema.infer

export const AdvanceReceiptDetailSchema = type(AdvanceReceiptDigestSchema)
  .and(
    type({
      account_item: AccountItemSchema.describe('勘定科目'),
      'item_tag?': ItemTagDetailSchema.describe('会計品目タグ'),
      'memo_tags?': type(type(MemoTagDetailSchema).array()).or('null').describe('メモタグ'),
      'segment_tag_1?': SegmentTagSchema.describe('セグメントタグ1'),
      'segment_tag_2?': SegmentTagSchema.describe('セグメントタグ2'),
      'segment_tag_3?': SegmentTagSchema.describe('セグメントタグ3'),
      invoice_template: InvoiceTemplateSchema,
      lines: type(AdvanceReceiptBasicLineDetailSchema).array().describe('明細リスト'),
      amount_set_rates: type(AmountSetRateSchema).array(),
      '+': 'reject',
    }),
  )
  .describe('前受金詳細情報')

export type AdvanceReceiptDetailSchema = typeof AdvanceReceiptDetailSchema.infer

export const AdvanceReceiptReductionLineParamsSchema = type({
  line_type: type("'basic'").describe('明細種別（売上は basic のみサポート）'),
  deal_line_type_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('明細取引タイプID'),
  'master_item_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  )
    .or('null')
    .describe('商品ID'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe('摘要'),
  quantity: type('number').describe('数量'),
  unit_price: type('number >= 0 & number <= 999999999999').describe('単価'),
  'uom_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('単位'),
  'item_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計品目タグID'),
  'accounting_reporting_section_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
  'memo_tags?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        ),
    ).array(),
  )
    .or('null')
    .describe('メモタグID'),
  is_manual_tax_entry: type('boolean').describe('税の手動入力を行うかどうか'),
  'tax?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
      .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
  )
    .or('null')
    .describe(
      '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
    ),
  'segment_tag_1_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ1のID'),
  'segment_tag_2_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ2のID'),
  'segment_tag_3_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  )
    .or('null')
    .describe('セグメントタグ3のID'),
  '+': 'reject',
}).describe('売上通常明細パラメータ')

export type AdvanceReceiptReductionLineParamsSchema =
  typeof AdvanceReceiptReductionLineParamsSchema.infer

export const AdvanceReceiptReductionResultSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('取崩元の前受金ID'),
  sales_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('登録された売上のID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type AdvanceReceiptReductionResultSchema = typeof AdvanceReceiptReductionResultSchema.infer

export const AdvanceReceiptPeriodicReductionResultSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('取崩元の前受金ID'),
  periodic_sales_id: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('登録された定期取崩売上ID'),
  registered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('登録日時'),
  last_updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('変更日時'),
  '+': 'reject',
})

export type AdvanceReceiptPeriodicReductionResultSchema =
  typeof AdvanceReceiptPeriodicReductionResultSchema.infer

export const AdvanceReceiptCollectionStatusChangeRequestSchema = type(WithCompanyIdSchema)
  .and(
    type({
      collection_status: type("'not_settled' | 'settled' | 'none'").describe(
        '決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)',
      ),
      '+': 'reject',
    }),
  )
  .describe('決済ステータス変更リクエスト')

export type AdvanceReceiptCollectionStatusChangeRequestSchema =
  typeof AdvanceReceiptCollectionStatusChangeRequestSchema.infer
