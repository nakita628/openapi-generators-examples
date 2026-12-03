import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmployeeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('従業員ID'),
      v.metadata({ examples: [101] }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('従業員名'),
      v.metadata({ examples: ['田中太郎'] }),
    ),
  }),
  v.description('社内担当者'),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const MemberSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('メンバーID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('メンバー名'),
      v.metadata({ examples: ['山田花子'] }),
    ),
  }),
  v.description('社内担当者'),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const PartnerSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('取引先ID'),
    v.metadata({ examples: [1001] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('取引先名'),
    v.metadata({ examples: ['株式会社サンプル'] }),
  ),
  code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('取引先コード'),
      v.metadata({ examples: ['P-001'] }),
    ),
  ),
})

export type Partner = v.InferOutput<typeof PartnerSchema>

export const SalesProgressionSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('受注確度ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      name: v.pipe(v.string(), v.description('受注確度名称'), v.metadata({ examples: ['B'] })),
    }),
  ),
  v.description('受注確度'),
)

export type SalesProgression = v.InferOutput<typeof SalesProgressionSchema>

export const BusinessPhaseSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('フェーズID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('フェーズ名称'),
        v.metadata({ examples: ['引き合い'] }),
      ),
    }),
  ),
  v.description('案件フェーズ'),
)

export type BusinessPhase = v.InferOutput<typeof BusinessPhaseSchema>

export const ReportingSectionSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('部門ID'),
        v.metadata({ examples: [67890] }),
      ),
      name: v.pipe(v.string(), v.description('部門名'), v.metadata({ examples: ['開発部'] })),
    }),
  ),
  v.description('担当部門'),
)

export type ReportingSection = v.InferOutput<typeof ReportingSectionSchema>

export const BusinessDigestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('案件ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  name: v.pipe(v.string(), v.description('案件名称'), v.metadata({ examples: ['サンプル案件'] })),
  business_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('案件登録日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  charge_employee: v.optional(v.nullable(EmployeeSchema)),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  code: v.pipe(v.string(), v.description('案件コード'), v.metadata({ examples: ['B-0000000003'] })),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  closed: v.pipe(v.boolean(), v.description('ロック状態'), v.metadata({ examples: [false] })),
  customer: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('顧客'))),
  sales_progression: v.optional(SalesProgressionSchema),
  scheduled_completion_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('完了予定日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
  ),
  completion_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('完了日'),
      v.metadata({ examples: ['2025-06-15'] }),
    ),
  ),
  business_phase: v.optional(BusinessPhaseSchema),
  reporting_section: v.optional(ReportingSectionSchema),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
})

export type BusinessDigest = v.InferOutput<typeof BusinessDigestSchema>

export const PaginationMetaSchema = v.strictObject({
  limit_value: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.maxValue(2147483647),
    ),
    v.description('現在の1ページあたりの件数'),
    v.metadata({ examples: [50] }),
  ),
  current_offset: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.maxValue(2147483647),
    ),
    v.description('現在のオフセット件数'),
    v.metadata({ examples: [0] }),
  ),
  next_offset: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
      ),
      v.description('次のオフセット（存在しない場合はnull）'),
      v.metadata({ examples: [50] }),
    ),
  ),
  prev_offset: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
      ),
      v.description('前のオフセット（存在しない場合はnull）'),
      v.metadata({ examples: [0] }),
    ),
  ),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.maxValue(2147483647),
    ),
    v.description('現在のフィルタ条件での総件数'),
    v.metadata({ examples: [200] }),
  ),
})

export type PaginationMeta = v.InferOutput<typeof PaginationMetaSchema>

export const ProductErrorSchema = v.pipe(
  v.looseObject({
    status_code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
      v.description('HTTPステータスコード'),
      v.metadata({ examples: [404] }),
    ),
    errors: v.pipe(
      v.pipe(
        v.array(
          v.strictObject({
            codes: v.pipe(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['company_not_found'] }))),
                v.maxLength(1),
              ),
              v.description('エラーコード'),
            ),
            messages: v.pipe(
              v.array(
                v.pipe(v.string(), v.metadata({ examples: ['事業所が見つかりませんでした。'] })),
              ),
              v.description('エラーメッセージ'),
            ),
          }),
        ),
        v.maxLength(1),
      ),
      v.description('エラーの詳細'),
    ),
  }),
  v.description('エラー'),
)

export type ProductError = v.InferOutput<typeof ProductErrorSchema>

export const AuthErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      message: v.pipe(
        v.string(),
        v.description('エラーメッセージ'),
        v.metadata({ examples: ['ログインをして下さい'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('エラーコード'),
        v.metadata({ examples: ['invalid_access_token'] }),
      ),
    }),
  ),
  v.description('認証エラー'),
)

export type AuthError = v.InferOutput<typeof AuthErrorSchema>

export const WithCompanyIdSchema = v.strictObject({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
})

export type WithCompanyId = v.InferOutput<typeof WithCompanyIdSchema>

export const ChargeEmployeeIdSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(9223372036854775808n),
    ),
  ),
  v.description(
    '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
  ),
  v.metadata({ examples: [101] }),
)

export type ChargeEmployeeId = v.InferOutput<typeof ChargeEmployeeIdSchema>

export const ChargeMemberIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.codePoints(26))),
  v.description(
    '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
  ),
  v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
)

export type ChargeMemberId = v.InferOutput<typeof ChargeMemberIdSchema>

export const CustomerIdSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
  ),
  v.description('顧客の取引先ID'),
  v.metadata({ examples: [1001] }),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const ReportingSectionIdSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
  ),
  v.description('担当部門ID<br>\n※ 親部門のIDは指定できません'),
  v.metadata({ examples: [67890] }),
)

export type ReportingSectionId = v.InferOutput<typeof ReportingSectionIdSchema>

export const InternalMemoSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
  v.description('社内メモ'),
  v.metadata({ examples: ['重要案件のため優先対応'] }),
)

export type InternalMemo = v.InferOutput<typeof InternalMemoSchema>

export const BusinessRequestBaseSchema = v.strictObject({
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('案件名称'),
      v.metadata({ examples: ['サンプル案件'] }),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
      ),
      v.metadata({ examples: ['B-0000000001'] }),
    ),
  ),
  business_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('案件登録日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  charge_employee_id: v.optional(ChargeEmployeeIdSchema),
  charge_member_id: v.optional(ChargeMemberIdSchema),
  customer_id: v.optional(CustomerIdSchema),
  prospect_sales_order: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      0n,
    ),
    v.description('受注見込'),
    v.metadata({ examples: [6000000] }),
  ),
  sales_progression_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('受注確度ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  scheduled_completion_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('完了予定日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
  ),
  completion_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('完了日'),
      v.metadata({ examples: ['2025-06-15'] }),
    ),
  ),
  business_phase_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件フェーズID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  reporting_section_id: v.optional(ReportingSectionIdSchema),
  internal_memo: v.optional(InternalMemoSchema),
  common_business_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description(
        '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
      ),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.object({
            definition_id: v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.description('カスタム項目ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
            value: v.pipe(
              v.nullable(v.union([v.string(), v.number()])),
              v.description('カスタム項目の値'),
              v.metadata({ examples: ['サンプル値'] }),
            ),
          }),
        ),
      ),
      v.description('カスタム項目'),
      v.metadata({
        examples: [
          [
            { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM', value: 'PJ-123456' },
            { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN', value: 234 },
          ],
        ],
      }),
    ),
  ),
})

export type BusinessRequestBase = v.InferOutput<typeof BusinessRequestBaseSchema>

export const BusinessMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('案件ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
})

export type BusinessMinimalResponse = v.InferOutput<typeof BusinessMinimalResponseSchema>

export const CustomFieldPartnerValueSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('partner'),
      v.description('マスタ型の種別'),
      v.metadata({ examples: ['partner'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('取引先名'),
      v.metadata({ examples: ['サンプル取引先'] }),
    ),
    code: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('取引先コード'),
        v.metadata({ examples: ['P-001'] }),
      ),
    ),
  }),
  v.description('取引先型カスタム項目の値'),
)

export type CustomFieldPartnerValue = v.InferOutput<typeof CustomFieldPartnerValueSchema>

export const CustomFieldSectionValueSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('section'),
      v.description('マスタ型の種別'),
      v.metadata({ examples: ['section'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('部門ID'),
      v.metadata({ examples: [67890] }),
    ),
    name: v.pipe(v.string(), v.description('部門名'), v.metadata({ examples: ['サンプル部門'] })),
  }),
  v.description('部門型カスタム項目の値'),
)

export type CustomFieldSectionValue = v.InferOutput<typeof CustomFieldSectionValueSchema>

export const CustomFieldMasterItemValueSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('master_item'),
      v.description('マスタ型の種別'),
      v.metadata({ examples: ['master_item'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('商品ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    name: v.pipe(v.string(), v.description('商品名'), v.metadata({ examples: ['サンプル商品'] })),
    code: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('商品コード'),
        v.metadata({ examples: ['I-001'] }),
      ),
    ),
  }),
  v.description('商品型カスタム項目の値'),
)

export type CustomFieldMasterItemValue = v.InferOutput<typeof CustomFieldMasterItemValueSchema>

export const CustomFieldMemberValueSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('member'),
      v.description('マスタ型の種別'),
      v.metadata({ examples: ['member'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('メンバーID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('メンバー名'),
      v.metadata({ examples: ['サンプルメンバー'] }),
    ),
  }),
  v.description('メンバー型カスタム項目の値'),
)

export type CustomFieldMemberValue = v.InferOutput<typeof CustomFieldMemberValueSchema>

export const CustomFieldMasterValueSchema = v.pipe(
  v.union([
    v.intersect([CustomFieldPartnerValueSchema, v.object({ type: v.literal('partner') })]),
    v.intersect([CustomFieldSectionValueSchema, v.object({ type: v.literal('section') })]),
    v.intersect([CustomFieldMasterItemValueSchema, v.object({ type: v.literal('master_item') })]),
    v.intersect([CustomFieldMemberValueSchema, v.object({ type: v.literal('member') })]),
  ]),
  v.description('マスタ型カスタム項目の値'),
)

export type CustomFieldMasterValue = v.InferOutput<typeof CustomFieldMasterValueSchema>

export const CustomFieldSchema = v.pipe(
  v.strictObject({
    value: v.pipe(
      v.nullable(v.union([v.string(), v.number(), CustomFieldMasterValueSchema])),
      v.description(
        'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
      ),
      v.metadata({ examples: ['サンプル値'] }),
    ),
    definition_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('カスタム項目定義ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    definition_name: v.pipe(
      v.string(),
      v.description('カスタム項目定義名'),
      v.metadata({ examples: ['カスタム項目1'] }),
    ),
  }),
  v.description('カスタム項目'),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const BusinessDetailSchema = v.intersect([
  BusinessDigestSchema,
  v.strictObject({
    common_business_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('案件マスタID（ULID形式）'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    actual_profit: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('粗利(実績)'),
        v.metadata({ examples: [1000000] }),
      ),
    ),
    sales_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('売上合計金額(税抜)'),
        v.metadata({ examples: [5000000] }),
      ),
    ),
    procurement_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('仕入合計金額(税抜)'),
        v.metadata({ examples: [3000000] }),
      ),
    ),
    other_cost_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('その他原価実績'),
        v.metadata({ examples: [1000000] }),
      ),
    ),
    prospect_sales_order: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('受注見込'),
        v.metadata({ examples: [6000000] }),
      ),
    ),
    prospect_purchase_order: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('発注見込'),
        v.metadata({ examples: [3500000] }),
      ),
    ),
    prospect_other_cost: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('その他費用見込'),
        v.metadata({ examples: [1200000] }),
      ),
    ),
    quotation_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('見積合計金額(税抜)'),
        v.metadata({ examples: [5500000] }),
      ),
    ),
    sales_order_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('受注合計金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    delivered_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('納品確定金額(税抜)'),
        v.metadata({ examples: [4800000] }),
      ),
    ),
    bill_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('請求合計金額(税抜)'),
        v.metadata({ examples: [4800000] }),
      ),
    ),
    purchase_order_totals_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('発注合計金額(税抜)'),
        v.metadata({ examples: [3200000] }),
      ),
    ),
    actual_other_cost: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('その他費用実績'),
        v.metadata({ examples: [900000] }),
      ),
    ),
    prospect_profit: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('粗利(見込)'),
        v.metadata({ examples: [1300000] }),
      ),
    ),
    budget_profit: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('受発注差額(税抜)'),
        v.metadata({ examples: [1500000] }),
      ),
    ),
    margin_actual_rate_percent: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('粗利率実績'),
        v.metadata({ examples: [20.5] }),
      ),
    ),
    budget_total_labor_cost: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n'),
        v.metadata({ examples: [2000000] }),
      ),
    ),
    actual_total_labor_cost: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n'),
        v.metadata({ examples: [1800000] }),
      ),
    ),
    internal_memo: v.optional(InternalMemoSchema),
    custom_fields: v.pipe(
      v.array(CustomFieldSchema),
      v.description('カスタム項目一覧'),
      v.metadata({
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
    ),
  }),
])

export type BusinessDetail = v.InferOutput<typeof BusinessDetailSchema>

export const ReportingSectionIdsSchema = v.array(
  v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
    v.metadata({ examples: [67890] }),
  ),
)

export type ReportingSectionIds = v.InferOutput<typeof ReportingSectionIdsSchema>

export const DatePeriodSchema = v.pipe(
  v.strictObject({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('開始日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('終了日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
  }),
  v.description('発生予定期間'),
)

export type DatePeriod = v.InferOutput<typeof DatePeriodSchema>

export const BusinessSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('案件ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      code: v.pipe(v.string(), v.description('案件コード'), v.metadata({ examples: ['B-001'] })),
      name: v.pipe(v.string(), v.description('案件名'), v.metadata({ examples: ['サンプル案件'] })),
      closed: v.pipe(v.boolean(), v.description('ロック状態'), v.metadata({ examples: [false] })),
    }),
  ),
  v.description('案件'),
)

export type Business = v.InferOutput<typeof BusinessSchema>

export const CostBudgetBaseSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('原価予算ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  cost_budget_no: v.pipe(
    v.string(),
    v.description('原価予算No.'),
    v.metadata({ examples: ['CB-0001'] }),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  type: v.pipe(
    v.picklist(['procurement', 'external_procurement', 'other_cost']),
    v.description(
      '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
    ),
    v.metadata({ examples: ['procurement'] }),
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
    v.metadata({ examples: [100000] }),
  ),
  date_period: DatePeriodSchema,
  business: v.optional(BusinessSchema),
  memo: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('備考'),
      v.metadata({ examples: ['備考テキスト'] }),
    ),
  ),
  reporting_section: v.optional(ReportingSectionSchema),
  charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
})

export type CostBudgetBase = v.InferOutput<typeof CostBudgetBaseSchema>

export const MasterItemDetailSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      code: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('商品コード'),
          v.metadata({ examples: ['P-001'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('商品名'),
        v.metadata({ examples: ['パンフレットA4'] }),
      ),
    }),
  ),
  v.description('商品情報'),
)

export type MasterItemDetail = v.InferOutput<typeof MasterItemDetailSchema>

export const DealLineTypeDetailSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('明細取引タイプ名'),
      v.metadata({ examples: ['課税売上10%'] }),
    ),
  }),
  v.description('明細取引タイプ'),
)

export type DealLineTypeDetail = v.InferOutput<typeof DealLineTypeDetailSchema>

export const TaxTypeDetailSchema = v.pipe(
  v.nullable(
    v.strictObject({
      code: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
        v.description('税区分コード<br>※freee会計 APIで参照可能な税区分のコードです'),
        v.metadata({ examples: [10] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('税区分名'),
        v.metadata({ examples: ['課税売上10%'] }),
      ),
    }),
  ),
  v.description('税区分'),
)

export type TaxTypeDetail = v.InferOutput<typeof TaxTypeDetailSchema>

export const AccountItemSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('勘定科目ID'),
      v.metadata({ examples: [12345] }),
    ),
    name: v.pipe(v.string(), v.description('勘定科目名'), v.metadata({ examples: ['仕入高'] })),
  }),
  v.description('勘定科目'),
)

export type AccountItem = v.InferOutput<typeof AccountItemSchema>

export const MemoTagDetailSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('メモタグID'),
      v.metadata({ examples: [3001] }),
    ),
    name: v.pipe(v.string(), v.description('メモタグ名'), v.metadata({ examples: ['重要案件'] })),
  }),
  v.description('メモタグ'),
)

export type MemoTagDetail = v.InferOutput<typeof MemoTagDetailSchema>

export const ItemTagDetailSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('会計品目タグ名'),
        v.metadata({ examples: ['印刷物'] }),
      ),
    }),
  ),
  v.description('会計品目タグ'),
)

export type ItemTagDetail = v.InferOutput<typeof ItemTagDetailSchema>

export const SegmentTagSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('セグメントタグID'),
        v.metadata({ examples: [12345] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('セグメントタグ名'),
        v.metadata({ examples: ['プロジェクトA'] }),
      ),
    }),
  ),
  v.description('セグメントタグ'),
)

export type SegmentTag = v.InferOutput<typeof SegmentTagSchema>

export const AccountingReportingSectionDetailSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('部門ID'),
        v.metadata({ examples: [1001] }),
      ),
      name: v.pipe(v.string(), v.description('部門名'), v.metadata({ examples: ['営業部'] })),
    }),
  ),
  v.description('会計計上部門'),
)

export type AccountingReportingSectionDetail = v.InferOutput<
  typeof AccountingReportingSectionDetailSchema
>

export const ProcurementCostBudgetSchema = v.pipe(
  v.intersect([
    CostBudgetBaseSchema,
    v.strictObject({
      type: v.optional(v.literal('procurement')),
      supplier: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('仕入先'))),
      payment_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('支払先'))),
      master_item: v.optional(v.pipe(MasterItemDetailSchema, v.description('商品'))),
      deal_line_type: v.pipe(DealLineTypeDetailSchema, v.description('明細取引タイプ')),
      quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [10] })),
      uom_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
      ),
      unit_price: v.pipe(
        v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999)),
        v.description('単価'),
        v.metadata({ examples: [1000] }),
      ),
      tax_division: v.pipe(TaxTypeDetailSchema, v.description('税区分')),
      account_item: v.pipe(AccountItemSchema, v.description('勘定科目')),
      memo_tags: v.optional(
        v.pipe(v.nullable(v.array(MemoTagDetailSchema)), v.description('メモタグ')),
      ),
      item_tag: v.optional(v.pipe(v.nullable(ItemTagDetailSchema), v.description('会計品目タグ'))),
      segment_tag_1: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ1'))),
      segment_tag_2: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ2'))),
      segment_tag_3: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ3'))),
      accounting_reporting_section: v.optional(
        v.pipe(AccountingReportingSectionDetailSchema, v.description('会計計上部門')),
      ),
    }),
  ]),
  v.description('原価予算 (仕入)'),
)

export type ProcurementCostBudget = v.InferOutput<typeof ProcurementCostBudgetSchema>

export const BasicCostBudgetSchema = v.pipe(
  v.intersect([
    CostBudgetBaseSchema,
    v.partial(v.strictObject({ type: v.picklist(['external_procurement', 'other_cost']) })),
  ]),
  v.description('原価予算 (外部仕入・その他原価)'),
)

export type BasicCostBudget = v.InferOutput<typeof BasicCostBudgetSchema>

export const CostBudgetDetailSchema = v.pipe(
  v.union([
    v.intersect([
      BasicCostBudgetSchema,
      v.object({ type: v.picklist(['external_procurement', 'other_cost']) }),
    ]),
    v.intersect([ProcurementCostBudgetSchema, v.object({ type: v.literal('procurement') })]),
  ]),
  v.description('原価予算詳細'),
)

export type CostBudgetDetail = v.InferOutput<typeof CostBudgetDetailSchema>

export const CostBudgetRequestBaseSchema = v.pipe(
  v.partial(
    v.strictObject({
      business_id: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('案件ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      period_from_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('期間開始日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
      period_to_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('期間終了日'),
        v.metadata({ examples: ['2025-06-30'] }),
      ),
      memo: v.pipe(
        v.nullable(v.string()),
        v.description('備考'),
        v.metadata({ examples: ['備考テキスト'] }),
      ),
      charge_employee_id: ChargeEmployeeIdSchema,
      charge_member_id: ChargeMemberIdSchema,
      reporting_section_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('担当部門ID'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('原価予算リクエスト共通'),
)

export type CostBudgetRequestBase = v.InferOutput<typeof CostBudgetRequestBaseSchema>

export const ProcurementCostBudgetRequestPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      supplier_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('仕入先の取引先ID'),
        v.metadata({ examples: [1001] }),
      ),
      payment_partner_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('支払先の取引先ID'),
        v.metadata({ examples: [1002] }),
      ),
      quantity: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-99999999),
          v.maxValue(99999999),
        ),
        v.description('数量'),
        v.metadata({ examples: [10] }),
      ),
      unit_price: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999999),
          v.maxValue(999999999999),
        ),
        v.description('単価'),
        v.metadata({ examples: [10] }),
      ),
      uom_name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
      master_item_id: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      deal_line_type_id: v.pipe(
        v.pipe(v.string(), v.codePoints(26)),
        v.description('明細取引タイプID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      accounting_reporting_section_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計計上部門ID'),
        v.metadata({ examples: [1] }),
      ),
      item_tag_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
      memo_tag_ids: v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [3001] }),
            ),
          ),
        ),
        v.description('メモタグID'),
      ),
      segment_tag_1_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ1のID'),
        v.metadata({ examples: [12345] }),
      ),
      segment_tag_2_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ2のID'),
        v.metadata({ examples: [12345] }),
      ),
      segment_tag_3_id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ3のID'),
        v.metadata({ examples: [12345] }),
      ),
    }),
  ),
  v.description('原価予算リクエスト 仕入固有プロパティ'),
)

export type ProcurementCostBudgetRequestProperties = v.InferOutput<
  typeof ProcurementCostBudgetRequestPropertiesSchema
>

export const ProcurementCostBudgetCreateRequestSchema = v.pipe(
  v.intersect([
    CostBudgetRequestBaseSchema,
    ProcurementCostBudgetRequestPropertiesSchema,
    v.pipe(
      v.strictObject({ type: v.literal('procurement') }),
      v.check((input) =>
        ['period_from_date', 'period_to_date', 'quantity', 'unit_price', 'deal_line_type_id'].every(
          (key) => Object.hasOwn(input, key),
        ),
      ),
    ),
  ]),
  v.description('原価予算登録リクエスト (仕入)'),
)

export type ProcurementCostBudgetCreateRequest = v.InferOutput<
  typeof ProcurementCostBudgetCreateRequestSchema
>

export const BasicCostBudgetRequestPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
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
    }),
  ),
  v.description('原価予算リクエスト 外部仕入・その他原価固有プロパティ'),
)

export type BasicCostBudgetRequestProperties = v.InferOutput<
  typeof BasicCostBudgetRequestPropertiesSchema
>

export const BasicCostBudgetCreateRequestSchema = v.pipe(
  v.intersect([
    CostBudgetRequestBaseSchema,
    BasicCostBudgetRequestPropertiesSchema,
    v.pipe(
      v.looseObject({ type: v.picklist(['external_procurement', 'other_cost']) }),
      v.check((input) =>
        ['period_from_date', 'period_to_date', 'amount_excluding_tax'].every((key) =>
          Object.hasOwn(input, key),
        ),
      ),
    ),
  ]),
  v.description('原価予算登録リクエスト (外部仕入・その他原価)'),
)

export type BasicCostBudgetCreateRequest = v.InferOutput<typeof BasicCostBudgetCreateRequestSchema>

export const CostBudgetCreateRequestDetailSchema = v.pipe(
  v.union([
    v.intersect([
      BasicCostBudgetCreateRequestSchema,
      v.object({ type: v.picklist(['external_procurement', 'other_cost']) }),
    ]),
    v.intersect([
      ProcurementCostBudgetCreateRequestSchema,
      v.object({ type: v.literal('procurement') }),
    ]),
  ]),
  v.description('原価予算登録リクエスト'),
)

export type CostBudgetCreateRequestDetail = v.InferOutput<
  typeof CostBudgetCreateRequestDetailSchema
>

export const CostBudgetMinimalResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('原価予算ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    registered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('登録日時'),
      v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('変更日時'),
      v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
    ),
  }),
  v.description('原価予算登録・更新・取消のレスポンス'),
)

export type CostBudgetMinimalResponse = v.InferOutput<typeof CostBudgetMinimalResponseSchema>

export const BusinessPhase2Schema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  name: v.pipe(v.string(), v.description('名称'), v.metadata({ examples: ['引き合い'] })),
})

export type BusinessPhase2 = v.InferOutput<typeof BusinessPhase2Schema>

export const SalesProgression2Schema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  name: v.pipe(v.string(), v.description('名称'), v.metadata({ examples: ['A'] })),
})

export type SalesProgression2 = v.InferOutput<typeof SalesProgression2Schema>

export const MasterItemSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  code: v.pipe(v.string(), v.description('商品コード'), v.metadata({ examples: ['ITEM-001'] })),
  name: v.pipe(v.string(), v.description('商品名'), v.metadata({ examples: ['サンプル商品'] })),
  display_name: v.pipe(
    v.string(),
    v.description('表示名'),
    v.metadata({ examples: ['サンプル商品（表示用）'] }),
  ),
  uom_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
  ),
  unit_price: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('単価'),
      v.metadata({ examples: [1000] }),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
      ),
      v.description('税区分'),
      v.metadata({ examples: [128] }),
    ),
  ),
  item_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('会計品目タグID'),
      v.metadata({ examples: [2001] }),
    ),
  ),
  memo_tag_ids: v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
        v.metadata({ examples: [3001] }),
      ),
    ),
    v.description('メモタグID'),
  ),
  quantity: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('標準数量'),
      v.metadata({ examples: [10] }),
    ),
  ),
  account_item_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('勘定科目ID'),
      v.metadata({ examples: [12345] }),
    ),
  ),
  reduced: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('軽減税率対象フラグ'),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type MasterItem = v.InferOutput<typeof MasterItemSchema>

export const DealLineTypeSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('コード'),
      v.metadata({ examples: ['LT-0000000001'] }),
    ),
  ),
  name: v.pipe(v.string(), v.description('名称'), v.metadata({ examples: ['課税売上'] })),
  type: v.pipe(
    v.picklist(['sales', 'procurement']),
    v.description('利用区分'),
    v.metadata({ examples: ['sales'] }),
  ),
  account_item_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('勘定科目ID'),
    v.metadata({ examples: [12345] }),
  ),
  tax_code: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.maxValue(2147483647),
    ),
    v.description('税区分'),
    v.metadata({ examples: [128] }),
  ),
  reduced: v.pipe(
    v.boolean(),
    v.description('軽減税率対象フラグ'),
    v.metadata({ examples: [false] }),
  ),
  is_default: v.pipe(v.boolean(), v.description('既定フラグ'), v.metadata({ examples: [false] })),
})

export type DealLineType = v.InferOutput<typeof DealLineTypeSchema>

export const Employee2Schema = v.strictObject({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID'), v.metadata({ examples: [101] })),
  num: v.optional(
    v.pipe(v.nullable(v.string()), v.description('従業員番号'), v.metadata({ examples: ['A001'] })),
  ),
  display_name: v.pipe(v.string(), v.description('表示名'), v.metadata({ examples: ['山田太郎'] })),
})

export type Employee2 = v.InferOutput<typeof Employee2Schema>

export const MasterMemberSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('メンバーID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  num: v.pipe(
    v.string(),
    v.description('従業員番号。未設定の場合は空文字。'),
    v.metadata({ examples: ['A001'] }),
  ),
  display_name: v.pipe(
    v.string(),
    v.description(
      '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
    ),
    v.metadata({ examples: ['山田太郎'] }),
  ),
})

export type MasterMember = v.InferOutput<typeof MasterMemberSchema>

export const CustomFieldDefinitionBaseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('カスタム項目定義のID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  key: v.pipe(
    v.string(),
    v.description('カスタム項目定義のキー'),
    v.metadata({ examples: ['custom_field_001'] }),
  ),
  display_name: v.pipe(
    v.string(),
    v.description('表示名'),
    v.metadata({ examples: ['プロジェクトコード'] }),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
    ),
    v.metadata({ examples: ['text'] }),
  ),
  required: v.pipe(
    v.boolean(),
    v.description('必須項目かどうか'),
    v.metadata({ examples: [false] }),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('項目の説明'),
      v.metadata({ examples: ['プロジェクトを識別するためのコード'] }),
    ),
  ),
})

export type CustomFieldDefinitionBase = v.InferOutput<typeof CustomFieldDefinitionBaseSchema>

export const TextCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('text'), v.metadata({ examples: ['text'] })) }),
])

export type TextCustomFieldDefinition = v.InferOutput<typeof TextCustomFieldDefinitionSchema>

export const TextareaCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('textarea'), v.metadata({ examples: ['textarea'] })) }),
])

export type TextareaCustomFieldDefinition = v.InferOutput<
  typeof TextareaCustomFieldDefinitionSchema
>

export const AmountCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('amount'), v.metadata({ examples: ['amount'] })) }),
])

export type AmountCustomFieldDefinition = v.InferOutput<typeof AmountCustomFieldDefinitionSchema>

export const QuantityCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('quantity'), v.metadata({ examples: ['quantity'] })) }),
])

export type QuantityCustomFieldDefinition = v.InferOutput<
  typeof QuantityCustomFieldDefinitionSchema
>

export const NumberCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({
    type: v.pipe(v.literal('number'), v.metadata({ examples: ['number'] })),
    unit: v.optional(
      v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
    ),
  }),
])

export type NumberCustomFieldDefinition = v.InferOutput<typeof NumberCustomFieldDefinitionSchema>

export const DateCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('date'), v.metadata({ examples: ['date'] })) }),
])

export type DateCustomFieldDefinition = v.InferOutput<typeof DateCustomFieldDefinitionSchema>

export const EnumCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({
    type: v.pipe(v.literal('enum'), v.metadata({ examples: ['enum'] })),
    enumerations: v.pipe(
      v.array(
        v.strictObject({
          id: v.pipe(
            v.string(),
            v.description('ID'),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('表示名'),
            v.metadata({ examples: ['オプション1'] }),
          ),
          usable: v.pipe(
            v.boolean(),
            v.description(
              '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description('選択肢'),
    ),
  }),
])

export type EnumCustomFieldDefinition = v.InferOutput<typeof EnumCustomFieldDefinitionSchema>

export const PartnerCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('partner'), v.metadata({ examples: ['partner'] })) }),
])

export type PartnerCustomFieldDefinition = v.InferOutput<typeof PartnerCustomFieldDefinitionSchema>

export const SectionCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('section'), v.metadata({ examples: ['section'] })) }),
])

export type SectionCustomFieldDefinition = v.InferOutput<typeof SectionCustomFieldDefinitionSchema>

export const MasterItemCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({
    type: v.pipe(v.literal('master_item'), v.metadata({ examples: ['master_item'] })),
  }),
])

export type MasterItemCustomFieldDefinition = v.InferOutput<
  typeof MasterItemCustomFieldDefinitionSchema
>

export const MemberCustomFieldDefinitionSchema = v.intersect([
  CustomFieldDefinitionBaseSchema,
  v.strictObject({ type: v.pipe(v.literal('member'), v.metadata({ examples: ['member'] })) }),
])

export type MemberCustomFieldDefinition = v.InferOutput<typeof MemberCustomFieldDefinitionSchema>

export const CustomFieldDefinitionSchema = v.union([
  v.intersect([TextCustomFieldDefinitionSchema, v.object({ type: v.literal('text') })]),
  v.intersect([TextareaCustomFieldDefinitionSchema, v.object({ type: v.literal('textarea') })]),
  v.intersect([AmountCustomFieldDefinitionSchema, v.object({ type: v.literal('amount') })]),
  v.intersect([QuantityCustomFieldDefinitionSchema, v.object({ type: v.literal('quantity') })]),
  v.intersect([NumberCustomFieldDefinitionSchema, v.object({ type: v.literal('number') })]),
  v.intersect([DateCustomFieldDefinitionSchema, v.object({ type: v.literal('date') })]),
  v.intersect([EnumCustomFieldDefinitionSchema, v.object({ type: v.literal('enum') })]),
  v.intersect([PartnerCustomFieldDefinitionSchema, v.object({ type: v.literal('partner') })]),
  v.intersect([SectionCustomFieldDefinitionSchema, v.object({ type: v.literal('section') })]),
  v.intersect([
    MasterItemCustomFieldDefinitionSchema,
    v.object({ type: v.literal('master_item') }),
  ]),
  v.intersect([MemberCustomFieldDefinitionSchema, v.object({ type: v.literal('member') })]),
])

export type CustomFieldDefinition = v.InferOutput<typeof CustomFieldDefinitionSchema>

export const ProcurementStatusSchema = v.pipe(
  v.picklist(['not_sold', 'partially_sold', 'sold']),
  v.description('仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)'),
  v.metadata({ examples: ['not_sold'] }),
)

export type ProcurementStatus = v.InferOutput<typeof ProcurementStatusSchema>

export const PaymentStatusSchema = v.pipe(
  v.picklist(['none', 'not_settled', 'partially_settled', 'settled']),
  v.description(
    '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
  ),
  v.metadata({ examples: ['not_settled'] }),
)

export type PaymentStatus = v.InferOutput<typeof PaymentStatusSchema>

export const PaymentMethodTypeSchema = v.pipe(
  v.picklist(['transfer', 'cash', 'bill_payable']),
  v.description('支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)'),
  v.metadata({ examples: ['transfer'] }),
)

export type PaymentMethodType = v.InferOutput<typeof PaymentMethodTypeSchema>

export const AmountSetSchema = v.pipe(
  v.strictObject({
    excluding_tax: v.pipe(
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
      v.metadata({ examples: [100000] }),
    ),
    tax: v.pipe(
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
      v.description('税額'),
      v.metadata({ examples: [10000] }),
    ),
    including_tax: v.pipe(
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
      v.description('税込金額'),
      v.metadata({ examples: [110000] }),
    ),
  }),
  v.description('金額セット'),
)

export type AmountSet = v.InferOutput<typeof AmountSetSchema>

export const PurchaseOrderDigestSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('発注ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  business: v.optional(BusinessSchema),
  purchase_order_no: v.pipe(
    v.string(),
    v.description('発注No.'),
    v.metadata({ examples: ['PO211212-00001'] }),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('枝番'),
      v.metadata({ examples: [1] }),
    ),
  ),
  internal_subject: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('発注タイトル'),
      v.metadata({ examples: ['サンプル案件発注の件'] }),
    ),
  ),
  purchase_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('発注日'),
    v.metadata({ examples: ['2025-04-01'] }),
  ),
  procurements_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('仕入予定日'),
      v.metadata({ examples: ['2025-05-01'] }),
    ),
  ),
  supplier: v.pipe(PartnerSchema, v.description('仕入先')),
  is_qualified_invoice_issuer: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  delivery_deadline: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('納品期限日'),
      v.metadata({ examples: ['2025-06-01'] }),
    ),
  ),
  delivery_location: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品場所'),
      v.metadata({ examples: ['東京都渋谷区'] }),
    ),
  ),
  purchase_order_note: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('発注書の備考欄に掲載する内容'),
      v.metadata({ examples: ['発注書備考'] }),
    ),
  ),
  issued: v.pipe(v.boolean(), v.description('送付ステータス'), v.metadata({ examples: [false] })),
  issued_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('送付日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  purchase_order_template: v.optional(
    v.pipe(
      v.nullable(
        v.strictObject({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(9223372036854775808n),
            ),
            v.description('発注書テンプレートID'),
            v.metadata({ examples: [10001] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('発注書テンプレート名称'),
            v.metadata({ examples: ['デフォルトテンプレート'] }),
          ),
        }),
      ),
      v.description('発注書テンプレート'),
    ),
  ),
  purchase_order_subject: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('発注書件名'),
      v.metadata({ examples: ['サンプル案件発注の件'] }),
    ),
  ),
  procurement_status: v.pipe(ProcurementStatusSchema, v.description('仕入ステータス')),
  recorded_procurement_amount_excluding_tax: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('仕入計上済金額(税抜)'),
    v.metadata({ examples: [50000] }),
  ),
  remaining_procurement_amount_excluding_tax: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('仕入残金額(税抜)'),
    v.metadata({ examples: [50000] }),
  ),
  payment_status: v.pipe(PaymentStatusSchema, v.description('支払ステータス')),
  payments_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('支払予定日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
  ),
  payment_method_type: v.pipe(PaymentMethodTypeSchema, v.description('支払方法')),
  payment_partner: v.pipe(PartnerSchema, v.description('支払先')),
  charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  reporting_section: v.optional(ReportingSectionSchema),
  internal_memo: v.optional(InternalMemoSchema),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
})

export type PurchaseOrderDigest = v.InferOutput<typeof PurchaseOrderDigestSchema>

export const DefaultTitleSchema = v.pipe(
  v.nullable(v.picklist(['none', 'to_person', 'to_organization'])),
  v.description('敬称区分 (なし: none, 様: to_person, 御中: to_organization)'),
)

export type DefaultTitle = v.InferOutput<typeof DefaultTitleSchema>

export const RecipientAddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      official_name: v.pipe(
        v.nullable(v.string()),
        v.description('正式名称'),
        v.metadata({ examples: ['株式会社サンプル'] }),
      ),
      default_title: v.pipe(v.nullable(DefaultTitleSchema), v.description('敬称')),
      zipcode: v.pipe(
        v.nullable(v.string()),
        v.description('郵便番号'),
        v.metadata({ examples: ['150-0001'] }),
      ),
      prefecture_code: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
        ),
        v.metadata({ examples: [12] }),
      ),
      street_name1: v.pipe(
        v.nullable(v.string()),
        v.description('住所1'),
        v.metadata({ examples: ['渋谷区神宮前1-1-1'] }),
      ),
      street_name2: v.pipe(
        v.nullable(v.string()),
        v.description('住所2'),
        v.metadata({ examples: ['サンプルビル3F'] }),
      ),
      contact_department: v.pipe(
        v.nullable(v.string()),
        v.description('連絡先部署'),
        v.metadata({ examples: ['営業部'] }),
      ),
      contact_name: v.pipe(
        v.nullable(v.string()),
        v.description('連絡先名'),
        v.metadata({ examples: ['山田太郎'] }),
      ),
    }),
  ),
  v.description('宛先'),
)

export type RecipientAddress = v.InferOutput<typeof RecipientAddressSchema>

export const LineTypeSchema = v.pipe(v.picklist(['basic', 'text']), v.description('明細種別'))

export type LineType = v.InferOutput<typeof LineTypeSchema>

export const BasicLineParamsSchema = v.pipe(
  v.strictObject({
    line_type: LineTypeSchema,
    master_item_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    deal_line_type_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('摘要'),
        v.metadata({ examples: ['パンフレットデザイン料'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
    ),
    unit_price: v.pipe(
      v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999)),
      v.description('単価'),
      v.metadata({ examples: [1000] }),
    ),
    accounting_reporting_section_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
        v.metadata({ examples: [67890] }),
      ),
    ),
    item_tag_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
    ),
    memo_tags: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [3001] }),
            ),
          ),
        ),
        v.description('メモタグID'),
      ),
    ),
    withholding_enabled: v.pipe(
      v.boolean(),
      v.description('源泉徴収税対象明細かどうか'),
      v.metadata({ examples: [false] }),
    ),
    is_manual_tax_entry: v.pipe(
      v.boolean(),
      v.description('税の手動入力を行うかどうか'),
      v.metadata({ examples: [false] }),
    ),
    tax: v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description(
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
  }),
  v.description('通常明細パラメータ'),
)

export type BasicLineParams = v.InferOutput<typeof BasicLineParamsSchema>

export const TextLineParamsSchema = v.pipe(
  v.strictObject({
    line_type: v.pipe(LineTypeSchema, v.metadata({ examples: ['text'] })),
    text: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(200)),
      v.description('テキスト行'),
      v.metadata({ examples: ['備考：特急料金が含まれます'] }),
    ),
  }),
  v.description('テキスト明細パラメータ'),
)

export type TextLineParams = v.InferOutput<typeof TextLineParamsSchema>

export const PurchaseOrderLineParamsSchema = v.pipe(
  v.union([
    v.intersect([BasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type PurchaseOrderLineParams = v.InferOutput<typeof PurchaseOrderLineParamsSchema>

export const PurchaseOrderRequestBaseSchema = v.partial(
  v.strictObject({
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('発注タイトル'),
      v.metadata({ examples: ['サンプル案件発注の件'] }),
    ),
    purchase_order_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('発注日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    procurements_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('仕入予定日'),
      v.metadata({ examples: ['2025-05-01'] }),
    ),
    supplier_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('仕入先の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    is_qualified_invoice_issuer: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      ),
      v.metadata({ examples: [true] }),
    ),
    delivery_deadline: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('納品期限日'),
      v.metadata({ examples: ['2025-05-15'] }),
    ),
    delivery_location: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品場所'),
      v.metadata({ examples: ['東京都渋谷区'] }),
    ),
    purchase_order_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('発注書の備考欄に記載する内容'),
      v.metadata({ examples: ['納期厳守でお願いします'] }),
    ),
    purchase_order_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('発注書テンプレートID'),
      v.metadata({ examples: [10001] }),
    ),
    purchase_order_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('発注書件名'),
      v.metadata({ examples: ['サンプル案件発注の件'] }),
    ),
    recipient_address: RecipientAddressSchema,
    payments_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('支払予定日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
    payment_method_type: v.pipe(PaymentMethodTypeSchema, v.description('支払方法')),
    payment_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('支払先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(
      v.pipe(v.array(PurchaseOrderLineParamsSchema), v.minLength(1), v.maxLength(500)),
      v.description('明細リスト'),
    ),
  }),
)

export type PurchaseOrderRequestBase = v.InferOutput<typeof PurchaseOrderRequestBaseSchema>

export const PurchaseOrderMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('発注ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type PurchaseOrderMinimalResponse = v.InferOutput<typeof PurchaseOrderMinimalResponseSchema>

export const AmountSetRateSchema = v.pipe(
  v.strictObject({
    rate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('税率'),
      v.metadata({ examples: [10] }),
    ),
    reduced: v.pipe(
      v.boolean(),
      v.description('軽減税率フラグ'),
      v.metadata({ examples: [false] }),
    ),
    amount_set: AmountSetSchema,
    amount_of_deductible_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('控除可能税額'),
        v.metadata({ examples: [5000] }),
      ),
    ),
  }),
  v.description('税率を含む金額セット'),
)

export type AmountSetRate = v.InferOutput<typeof AmountSetRateSchema>

export const BasicLineDetailSchema = v.pipe(
  v.strictObject({
    line_no: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(2147483647),
      ),
      v.description('明細行番号'),
      v.metadata({ examples: [1] }),
    ),
    line_type: LineTypeSchema,
    master_item: v.optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('摘要'),
        v.metadata({ examples: ['パンフレットデザイン料'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
    ),
    unit_price: v.pipe(v.number(), v.description('単価'), v.metadata({ examples: [1000] })),
    amount_set: AmountSetSchema,
    tax_type: v.optional(TaxTypeDetailSchema),
    accounting_reporting_section: v.optional(AccountingReportingSectionDetailSchema),
    item_tag: v.optional(ItemTagDetailSchema),
    memo_tags: v.optional(
      v.pipe(v.nullable(v.array(MemoTagDetailSchema)), v.description('メモタグ')),
    ),
    withholding_enabled: v.pipe(
      v.boolean(),
      v.description('源泉徴収税対象明細かどうか'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.description('通常明細詳細'),
)

export type BasicLineDetail = v.InferOutput<typeof BasicLineDetailSchema>

export const TextLineDetailSchema = v.pipe(
  v.strictObject({
    line_no: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(2147483647),
      ),
      v.description('明細行番号'),
      v.metadata({ examples: [1] }),
    ),
    line_type: v.pipe(LineTypeSchema, v.metadata({ examples: ['text'] })),
    text: v.pipe(
      v.string(),
      v.description('テキスト行'),
      v.metadata({ examples: ['備考：特急料金が含まれます'] }),
    ),
  }),
  v.description('テキスト明細詳細'),
)

export type TextLineDetail = v.InferOutput<typeof TextLineDetailSchema>

export const PurchaseOrderLineDetailSchema = v.pipe(
  v.union([
    v.intersect([BasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細詳細'),
)

export type PurchaseOrderLineDetail = v.InferOutput<typeof PurchaseOrderLineDetailSchema>

export const PurchaseOrderDetailSchema = v.pipe(
  v.intersect([
    PurchaseOrderDigestSchema,
    v.strictObject({
      amount_set_rates: v.array(AmountSetRateSchema),
      recipient_address: RecipientAddressSchema,
      lines: v.pipe(v.array(PurchaseOrderLineDetailSchema), v.description('明細リスト')),
    }),
  ]),
  v.description('発注詳細'),
)

export type PurchaseOrderDetail = v.InferOutput<typeof PurchaseOrderDetailSchema>

export const QuotationStatusSchema = v.pipe(
  v.picklist(['unanswered', 'order_received', 'order_lost']),
  v.description('見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)'),
  v.metadata({ examples: ['unanswered'] }),
)

export type QuotationStatus = v.InferOutput<typeof QuotationStatusSchema>

export const DeliveryProgressSchema = v.pipe(
  v.picklist(['not_delivered', 'partially_delivered', 'delivered']),
  v.description(
    '納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)',
  ),
  v.metadata({ examples: ['not_delivered'] }),
)

export type DeliveryProgress = v.InferOutput<typeof DeliveryProgressSchema>

export const DeliveryIssueProgressSchema = v.pipe(
  v.picklist(['not_issued', 'partially_issued', 'issued']),
  v.description(
    '納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)',
  ),
  v.metadata({ examples: ['not_issued'] }),
)

export type DeliveryIssueProgress = v.InferOutput<typeof DeliveryIssueProgressSchema>

export const SalesStatusSchema = v.pipe(
  v.picklist(['not_sold', 'partially_sold', 'sold']),
  v.description('売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)'),
  v.metadata({ examples: ['not_sold'] }),
)

export type SalesStatus = v.InferOutput<typeof SalesStatusSchema>

export const BillingStatusSchema = v.pipe(
  v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
  v.description(
    '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
  ),
  v.metadata({ examples: ['not_billed'] }),
)

export type BillingStatus = v.InferOutput<typeof BillingStatusSchema>

export const QuotationDigestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('見積ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  quotation_no: v.pipe(
    v.string(),
    v.description('見積No.'),
    v.metadata({ examples: ['Q211212-00001'] }),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('枝番'),
      v.metadata({ examples: [1] }),
    ),
  ),
  quotation_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('見積日'),
    v.metadata({ examples: ['2025-04-01'] }),
  ),
  quotation_subject: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('見積書件名'),
      v.metadata({ examples: ['サンプル案件見積の件'] }),
    ),
  ),
  internal_subject: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('見積タイトル'),
      v.metadata({ examples: ['サンプル案件見積の件'] }),
    ),
  ),
  expires_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('有効期限日'),
      v.metadata({ examples: ['2025-05-01'] }),
    ),
  ),
  delivery_deadline: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('納品期限日'),
      v.metadata({ examples: ['2025-06-01'] }),
    ),
  ),
  delivery_location: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品場所'),
      v.metadata({ examples: ['東京都渋谷区'] }),
    ),
  ),
  issued: v.pipe(v.boolean(), v.description('送付ステータス'), v.metadata({ examples: [false] })),
  issued_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('送付日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  total_amount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('源泉徴収税額を除いた合計金額'),
    v.metadata({ examples: [10000] }),
  ),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
  quotation_status: QuotationStatusSchema,
  delivery_progress: DeliveryProgressSchema,
  delivery_issue_progress: DeliveryIssueProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  customer: v.pipe(PartnerSchema, v.description('顧客')),
  charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  reporting_section: v.optional(ReportingSectionSchema),
  business: v.optional(BusinessSchema),
  internal_memo: v.optional(InternalMemoSchema),
  quotation_note: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('見積書の備考欄に記載する内容'),
      v.metadata({ examples: ['見積書備考'] }),
    ),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
})

export type QuotationDigest = v.InferOutput<typeof QuotationDigestSchema>

export const QuotationListItemSchema = v.pipe(
  v.intersect([
    QuotationDigestSchema,
    v.partial(
      v.strictObject({
        gross_profit_amount_excluding_tax: v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999))),
          v.description(
            '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
          ),
          v.metadata({ examples: [30000] }),
        ),
        gross_profit_rate: v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(-99999.999), v.maxValue(99999.999))),
          v.description(
            '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
          ),
          v.metadata({ examples: [30] }),
        ),
      }),
    ),
  ]),
  v.description('見積一覧の要素'),
)

export type QuotationListItem = v.InferOutput<typeof QuotationListItemSchema>

export const QuotationGrossProfitParamsSchema = v.pipe(
  v.nullable(
    v.strictObject({
      cost: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(999999999999)),
        v.description('原価(単価)'),
        v.metadata({ examples: [700] }),
      ),
      memo: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('社内メモ'),
          v.metadata({ examples: ['仕入先A社の見積による'] }),
        ),
      ),
    }),
  ),
  v.description(
    '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
  ),
)

export type QuotationGrossProfitParams = v.InferOutput<typeof QuotationGrossProfitParamsSchema>

export const QuotationBasicLineParamsSchema = v.pipe(
  v.intersect([
    BasicLineParamsSchema,
    v.partial(v.strictObject({ gross_profit: QuotationGrossProfitParamsSchema })),
  ]),
  v.description('見積通常明細パラメータ'),
)

export type QuotationBasicLineParams = v.InferOutput<typeof QuotationBasicLineParamsSchema>

export const QuotationLineParamsSchema = v.pipe(
  v.union([
    v.intersect([QuotationBasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type QuotationLineParams = v.InferOutput<typeof QuotationLineParamsSchema>

export const QuotationRequestBaseSchema = v.partial(
  v.strictObject({
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('見積タイトル'),
      v.metadata({ examples: ['サンプル案件見積の件'] }),
    ),
    quotation_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('見積日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    expires_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('有効期限日'),
      v.metadata({ examples: ['2025-04-30'] }),
    ),
    delivery_deadline: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('納品期限日'),
      v.metadata({ examples: ['2025-05-15'] }),
    ),
    delivery_location: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品場所'),
      v.metadata({ examples: ['東京都渋谷区'] }),
    ),
    quotation_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('見積書テンプレートID'),
      v.metadata({ examples: [10001] }),
    ),
    quotation_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('見積書件名'),
      v.metadata({ examples: ['サンプル案件見積の件'] }),
    ),
    quotation_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('見積書の備考欄に記載する内容'),
      v.metadata({ examples: ['有効期限内にご回答ください'] }),
    ),
    recipient_address: RecipientAddressSchema,
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(v.array(QuotationLineParamsSchema), v.description('明細リスト')),
  }),
)

export type QuotationRequestBase = v.InferOutput<typeof QuotationRequestBaseSchema>

export const QuotationMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('見積ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type QuotationMinimalResponse = v.InferOutput<typeof QuotationMinimalResponseSchema>

export const QuotationGrossProfitDetailSchema = v.pipe(
  v.nullable(
    v.strictObject({
      cost: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('原価(単価)'),
          v.metadata({ examples: [700] }),
        ),
      ),
      sales_price: v.pipe(
        v.number(),
        v.description('売価(単価)'),
        v.metadata({ examples: [1000] }),
      ),
      memo: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('社内メモ'),
          v.metadata({ examples: ['仕入先A社の見積による'] }),
        ),
      ),
      profit_amount: v.pipe(
        v.number(),
        v.description('粗利額(単価。売価 − 原価)'),
        v.metadata({ examples: [300] }),
      ),
      total_cost: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('原価計(原価 × 数量)。原価未入力の場合は null'),
          v.metadata({ examples: [70000] }),
        ),
      ),
      total_price: v.pipe(
        v.number(),
        v.description('売価計(売価 × 数量)'),
        v.metadata({ examples: [100000] }),
      ),
      total_gross_profit: v.pipe(
        v.number(),
        v.description('粗利額計(売価計 − 原価計)'),
        v.metadata({ examples: [30000] }),
      ),
      cost_rate: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('原価率(%)。売価計・原価計のいずれかが0以下の場合は null'),
          v.metadata({ examples: [70] }),
        ),
      ),
      profit_rate: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('粗利率(%)。売価計・原価計のいずれかが0以下の場合は null'),
          v.metadata({ examples: [30] }),
        ),
      ),
      markup_rate: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null'),
          v.metadata({ examples: [42.86] }),
        ),
      ),
    }),
  ),
  v.description('明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります'),
)

export type QuotationGrossProfitDetail = v.InferOutput<typeof QuotationGrossProfitDetailSchema>

export const QuotationBasicLineDetailSchema = v.pipe(
  v.intersect([
    BasicLineDetailSchema,
    v.partial(v.strictObject({ gross_profit: QuotationGrossProfitDetailSchema })),
  ]),
  v.description('見積通常明細詳細'),
)

export type QuotationBasicLineDetail = v.InferOutput<typeof QuotationBasicLineDetailSchema>

export const QuotationLineDetailSchema = v.pipe(
  v.union([
    v.intersect([QuotationBasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細詳細'),
)

export type QuotationLineDetail = v.InferOutput<typeof QuotationLineDetailSchema>

export const QuotationGrossProfitSummarySchema = v.pipe(
  v.nullable(
    v.strictObject({
      gross_profit_amount_excluding_tax: v.pipe(
        v.number(),
        v.description('粗利額計(税抜)'),
        v.metadata({ examples: [30000] }),
      ),
      gross_profit_rate: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('粗利率(%)。原価計・売価計のいずれかが0以下の場合は null'),
          v.metadata({ examples: [30] }),
        ),
      ),
    }),
  ),
  v.description('見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null'),
)

export type QuotationGrossProfitSummary = v.InferOutput<typeof QuotationGrossProfitSummarySchema>

export const QuotationDetailSchema = v.intersect([
  QuotationDigestSchema,
  v.strictObject({
    amount_set_rates: v.array(AmountSetRateSchema),
    quotation_template_name: v.pipe(
      v.string(),
      v.description('見積書テンプレート名称'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    recipient_address: RecipientAddressSchema,
    lines: v.pipe(v.array(QuotationLineDetailSchema), v.description('明細リスト')),
    gross_profit_summary: v.optional(QuotationGrossProfitSummarySchema),
  }),
])

export type QuotationDetail = v.InferOutput<typeof QuotationDetailSchema>

export const QuotationStatusForUpdateSchema = v.pipe(
  v.picklist(['unanswered', 'order_lost']),
  v.description('更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)'),
  v.metadata({ examples: ['unanswered'] }),
)

export type QuotationStatusForUpdate = v.InferOutput<typeof QuotationStatusForUpdateSchema>

export const QuotationStatusChangeRequestSchema = v.pipe(
  v.intersect([
    WithCompanyIdSchema,
    v.strictObject({ quotation_status: QuotationStatusForUpdateSchema }),
  ]),
  v.description('見積ステータス変更リクエスト'),
)

export type QuotationStatusChangeRequest = v.InferOutput<typeof QuotationStatusChangeRequestSchema>

export const CollectionStatusSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none']),
  v.description(
    '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
  ),
  v.metadata({ examples: ['not_settled'] }),
)

export type CollectionStatus = v.InferOutput<typeof CollectionStatusSchema>

export const SalesOrderDigestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('受注ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  sales_order_no: v.pipe(
    v.string(),
    v.description('受注No.'),
    v.metadata({ examples: ['S211212-00001'] }),
  ),
  sales_order_subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('受注タイトル'),
      v.metadata({ examples: ['サンプル案件受注の件'] }),
    ),
  ),
  sales_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('受注日'),
    v.metadata({ examples: ['2025-04-01'] }),
  ),
  customer_order_no: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20250401-001'] }),
    ),
  ),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  customer: v.pipe(PartnerSchema, v.description('顧客')),
  sales_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  delivery_progress: DeliveryProgressSchema,
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  business: v.optional(BusinessSchema),
  quotation_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('見積ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  total_amount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('源泉徴収税額を除いた合計金額'),
    v.metadata({ examples: [10000] }),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
})

export type SalesOrderDigest = v.InferOutput<typeof SalesOrderDigestSchema>

export const BillingCreatingMethodTypeSchema = v.pipe(
  v.picklist(['automatically', 'manually']),
  v.description('請求作成方法区分 (自動作成: automatically, 手動作成: manually)'),
  v.metadata({ examples: ['automatically'] }),
)

export type BillingCreatingMethodType = v.InferOutput<typeof BillingCreatingMethodTypeSchema>

export const CollectionMethodTypeSchema = v.pipe(
  v.picklist(['transfer', 'cash', 'bill_payable', 'direct_debit']),
  v.description('入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)'),
  v.metadata({ examples: ['transfer'] }),
)

export type CollectionMethodType = v.InferOutput<typeof CollectionMethodTypeSchema>

export const LineParamsSchema = v.pipe(
  v.union([
    v.intersect([BasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type LineParams = v.InferOutput<typeof LineParamsSchema>

export const SalesOrderRequestBaseSchema = v.partial(
  v.strictObject({
    sales_order_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('受注タイトル'),
      v.metadata({ examples: ['サンプル案件パンフレット作成'] }),
    ),
    sales_order_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('受注日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20211212-001'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    sales_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    deliveries_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('納品予定日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    accepts_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('検収予定日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    delivery_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('納品書テンプレートID'),
      v.metadata({ examples: [10001] }),
    ),
    delivery_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品書件名'),
      v.metadata({ examples: ['サンプル案件パンフレット作成'] }),
    ),
    delivery_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('納品書の備考欄に掲載する内容'),
      v.metadata({ examples: ['納品時の注意事項'] }),
    ),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('請求予定日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['サンプル案件パンフレット作成'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    collects_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('入金予定日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    quotation_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('見積ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    lines: v.pipe(v.array(LineParamsSchema), v.description('明細リスト')),
  }),
)

export type SalesOrderRequestBase = v.InferOutput<typeof SalesOrderRequestBaseSchema>

export const SalesOrderMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('受注ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type SalesOrderMinimalResponse = v.InferOutput<typeof SalesOrderMinimalResponseSchema>

export const LineDetailSchema = v.pipe(
  v.union([
    v.intersect([BasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細詳細'),
)

export type LineDetail = v.InferOutput<typeof LineDetailSchema>

export const SalesOrderDetailSchema = v.intersect([
  SalesOrderDigestSchema,
  v.strictObject({
    amount_set_rates: v.array(AmountSetRateSchema),
    deliveries_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('納品予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    accepts_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('検収予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    delivery_template_name: v.pipe(
      v.string(),
      v.description('納品書テンプレート名称'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    delivery_subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('納品書件名'),
        v.metadata({ examples: ['サンプル案件受注の件'] }),
      ),
    ),
    delivery_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('納品書の備考欄に掲載する内容'),
        v.metadata({ examples: ['納品時の注意事項'] }),
      ),
    ),
    delivered_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('納品済金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    remaining_delivered_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('納品残金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    sales_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('売上金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    remaining_sales_order_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('受注残金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    billing_partner: v.pipe(PartnerSchema, v.description('請求先')),
    invoice_template_name: v.pipe(
      v.string(),
      v.description('請求書テンプレート名称'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    invoice_subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書件名'),
        v.metadata({ examples: ['サンプル案件受注の件'] }),
      ),
    ),
    invoice_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書の備考欄に掲載する内容'),
        v.metadata({ examples: ['お振込期限は月末までとなります'] }),
      ),
    ),
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    collecting_partner: v.pipe(PartnerSchema, v.description('入金元')),
    collection_method_type: CollectionMethodTypeSchema,
    charge_employee: v.optional(v.nullable(EmployeeSchema)),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(ReportingSectionSchema),
    internal_memo: v.optional(InternalMemoSchema),
    lines: v.pipe(v.array(LineDetailSchema), v.description('明細リスト')),
  }),
])

export type SalesOrderDetail = v.InferOutput<typeof SalesOrderDetailSchema>

export const DeliveryStatusSchema = v.pipe(
  v.picklist(['not_delivered', 'delivered']),
  v.description('納品ステータス (未納品: not_delivered, 納品済: delivered)'),
  v.metadata({ examples: ['not_delivered'] }),
)

export type DeliveryStatus = v.InferOutput<typeof DeliveryStatusSchema>

export const AcceptanceStatusSchema = v.pipe(
  v.picklist(['not_accepted', 'accepted']),
  v.description('検収ステータス (未検収: not_accepted, 検収済: accepted)'),
  v.metadata({ examples: ['not_accepted'] }),
)

export type AcceptanceStatus = v.InferOutput<typeof AcceptanceStatusSchema>

export const DeliveryDigestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('納品ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  sales_order_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('受注ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  delivery_status: DeliveryStatusSchema,
  acceptance_status: AcceptanceStatusSchema,
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
  total_amount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('源泉徴収税額を除いた合計金額'),
    v.metadata({ examples: [10000] }),
  ),
  business: v.optional(BusinessSchema),
  delivery_no: v.pipe(
    v.string(),
    v.description('納品No.'),
    v.metadata({ examples: ['D211212-00001'] }),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('枝番'),
      v.metadata({ examples: [1] }),
    ),
  ),
  internal_subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('納品タイトル'),
      v.metadata({ examples: ['サンプル案件納品の件'] }),
    ),
  ),
  customer_order_no: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20250401-001'] }),
    ),
  ),
  delivery_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('納品日'),
    v.metadata({ examples: ['2025-04-01'] }),
  ),
  acceptance_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('検収日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  customer: v.pipe(PartnerSchema, v.description('顧客')),
  issued: v.pipe(v.boolean(), v.description('送付ステータス'), v.metadata({ examples: [false] })),
  issued_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('送付日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('納品書件名'),
      v.metadata({ examples: ['サンプル案件納品の件'] }),
    ),
  ),
  sales_status: SalesStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
})

export type DeliveryDigest = v.InferOutput<typeof DeliveryDigestSchema>

export const DeliveryLineParamsSchema = v.pipe(
  v.union([
    v.intersect([BasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type DeliveryLineParams = v.InferOutput<typeof DeliveryLineParamsSchema>

export const DeliveryRequestBaseSchema = v.partial(
  v.strictObject({
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品タイトル'),
      v.metadata({ examples: ['サンプル案件納品の件'] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20250401-001'] }),
    ),
    delivery_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('納品日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    acceptance_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('検収日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    delivery_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('納品書の備考欄に記載する内容'),
      v.metadata({ examples: ['納品時の注意事項'] }),
    ),
    delivery_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('納品書テンプレートID'),
      v.metadata({ examples: [10001] }),
    ),
    subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('納品書件名'),
      v.metadata({ examples: ['サンプル案件納品の件'] }),
    ),
    recipient_address: RecipientAddressSchema,
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('請求予定日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['サンプル案件納品の件'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    collects_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('入金予定日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(v.array(DeliveryLineParamsSchema), v.description('明細リスト')),
  }),
)

export type DeliveryRequestBase = v.InferOutput<typeof DeliveryRequestBaseSchema>

export const DeliveryMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('納品ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type DeliveryMinimalResponse = v.InferOutput<typeof DeliveryMinimalResponseSchema>

export const DeliveryDetailSchema = v.intersect([
  DeliveryDigestSchema,
  v.strictObject({
    amount_set_rates: v.array(AmountSetRateSchema),
    delivery_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('納品書の備考欄に記載する内容'),
        v.metadata({ examples: ['納品時の注意事項'] }),
      ),
    ),
    delivery_template_name: v.pipe(
      v.string(),
      v.description('納品書テンプレート名称'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    recipient_address: RecipientAddressSchema,
    recorded_sales_amount_excluding_tax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('売上金額(税抜)'),
      v.metadata({ examples: [5200000] }),
    ),
    remaining_sales_amount_excluding_tax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('売上残金額(税抜)'),
      v.metadata({ examples: [5200000] }),
    ),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    invoice_template_name: v.pipe(
      v.string(),
      v.description('請求書テンプレート名称'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    customer: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('顧客'))),
    billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
    invoice_subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書件名'),
        v.metadata({ examples: ['サンプル案件納品の件'] }),
      ),
    ),
    invoice_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書の備考欄に掲載する内容'),
        v.metadata({ examples: ['お振込期限は月末までとなります'] }),
      ),
    ),
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金予定日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
    charge_employee: v.optional(v.nullable(EmployeeSchema)),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(ReportingSectionSchema),
    internal_memo: v.optional(InternalMemoSchema),
    lines: v.pipe(v.array(LineDetailSchema), v.description('明細リスト')),
  }),
])

export type DeliveryDetail = v.InferOutput<typeof DeliveryDetailSchema>

export const DeliveryStatusChangeRequestSchema = v.pipe(
  v.intersect([WithCompanyIdSchema, v.strictObject({ delivery_status: DeliveryStatusSchema })]),
  v.description('納品ステータス変更リクエスト'),
)

export type DeliveryStatusChangeRequest = v.InferOutput<typeof DeliveryStatusChangeRequestSchema>

export const AcceptanceStatusChangeRequestSchema = v.pipe(
  v.intersect([WithCompanyIdSchema, v.strictObject({ acceptance_status: AcceptanceStatusSchema })]),
  v.description('検収ステータス変更リクエスト'),
)

export type AcceptanceStatusChangeRequest = v.InferOutput<
  typeof AcceptanceStatusChangeRequestSchema
>

export const BillingCreatingStatusSchema = v.pipe(
  v.picklist(['not_created', 'created', 'canceled', 'aka_created', 'none']),
  v.description(
    '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
  ),
  v.metadata({ examples: ['not_created'] }),
)

export type BillingCreatingStatus = v.InferOutput<typeof BillingCreatingStatusSchema>

export const CollectionMethodTypeWithNoneSchema = v.pipe(
  v.picklist(['transfer', 'cash', 'bill_payable', 'direct_debit', 'none']),
  v.description(
    '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
  ),
  v.metadata({ examples: ['none'] }),
)

export type CollectionMethodTypeWithNone = v.InferOutput<typeof CollectionMethodTypeWithNoneSchema>

export const SaleDigestSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('売上ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('会計の取引ID'),
      v.metadata({ examples: [12345] }),
    ),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2024-01-15T10:30:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2024-01-16T14:45:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
  total_amount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('源泉徴収税額を除いた合計金額'),
    v.metadata({ examples: [10000] }),
  ),
  business: v.optional(BusinessSchema),
  sales_no: v.pipe(v.string(), v.description('売上No.'), v.metadata({ examples: ['S-2024-0001'] })),
  subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('売上タイトル'),
      v.metadata({ examples: ['Webシステム開発業務'] }),
    ),
  ),
  customer_order_no: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['PO-2024-001'] }),
    ),
  ),
  revenue_recognition_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('売上日'),
    v.metadata({ examples: ['2024-01-31'] }),
  ),
  customer: v.pipe(PartnerSchema, v.description('顧客')),
  billing_creating_status: BillingCreatingStatusSchema,
  billing_status: BillingStatusSchema,
  collection_status: CollectionStatusSchema,
  sales_order_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('受注ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  delivery_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('納品ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  advance_receipt_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('前受金ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  periodic_sales_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('定期売上ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  bills_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('請求日'),
      v.metadata({ examples: ['2024-02-01'] }),
    ),
  ),
  invoice_template_name: v.pipe(
    v.string(),
    v.description('請求書テンプレート名称'),
    v.metadata({ examples: ['デフォルトテンプレート'] }),
  ),
  billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
  invoice_subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('請求書件名'),
      v.metadata({ examples: ['Webシステム開発業務'] }),
    ),
  ),
  invoice_note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
  ),
  billing_amount_excluding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('請求金額(税抜)'),
      v.metadata({ examples: [5200000] }),
    ),
  ),
  invoice_no: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('請求書番号'),
      v.metadata({ examples: ['INV-2024-0001'] }),
    ),
  ),
  bill_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('請求ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  collects_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('入金期日'),
      v.metadata({ examples: ['2024-02-28'] }),
    ),
  ),
  collection_method_type: CollectionMethodTypeWithNoneSchema,
  collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
  charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  reporting_section: v.optional(v.nullable(ReportingSectionSchema)),
  internal_memo: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('社内メモ'),
      v.metadata({ examples: ['重要顧客案件'] }),
    ),
  ),
})

export type SaleDigest = v.InferOutput<typeof SaleDigestSchema>

export const SaleBasicLineParamsSchema = v.pipe(
  v.intersect([
    BasicLineParamsSchema,
    v.partial(
      v.strictObject({
        segment_tag_1_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ1のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_2_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ2のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_3_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ3のID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  ]),
  v.description('売上通常明細パラメータ'),
)

export type SaleBasicLineParams = v.InferOutput<typeof SaleBasicLineParamsSchema>

export const LineParams2Schema = v.pipe(
  v.union([
    v.intersect([SaleBasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type LineParams2 = v.InferOutput<typeof LineParams2Schema>

export const SaleRequestBaseSchema = v.partial(
  v.strictObject({
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('売上タイトル'),
      v.metadata({ examples: ['サンプル案件売上の件'] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20211212-001'] }),
    ),
    revenue_recognition_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('売上日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    bills_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('請求日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['サンプル案件売上の件'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    collects_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('入金期日'),
      v.metadata({ examples: ['2021-12-12'] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(v.array(LineParams2Schema), v.description('明細リスト')),
  }),
)

export type SaleRequestBase = v.InferOutput<typeof SaleRequestBaseSchema>

export const SaleMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('売上ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type SaleMinimalResponse = v.InferOutput<typeof SaleMinimalResponseSchema>

export const SaleBasicLineDetailSchema = v.pipe(
  v.intersect([
    BasicLineDetailSchema,
    v.strictObject({
      is_manual_tax_entry: v.pipe(
        v.boolean(),
        v.description('税の手動入力フラグ'),
        v.metadata({ examples: [false] }),
      ),
      account_item: AccountItemSchema,
      segment_tag_1: v.optional(SegmentTagSchema),
      segment_tag_2: v.optional(SegmentTagSchema),
      segment_tag_3: v.optional(SegmentTagSchema),
    }),
  ]),
  v.description('売上通常明細詳細'),
)

export type SaleBasicLineDetail = v.InferOutput<typeof SaleBasicLineDetailSchema>

export const SaleLineDetailSchema = v.pipe(
  v.union([
    v.intersect([SaleBasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('売上明細詳細'),
)

export type SaleLineDetail = v.InferOutput<typeof SaleLineDetailSchema>

export const SaleDetailSchema = v.intersect([
  SaleDigestSchema,
  v.strictObject({
    sales_order_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('受注ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    delivery_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('納品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    advance_receipt_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('前受金ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    periodic_sales_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('作成元の定期売上ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    amount_set_rates: v.array(AmountSetRateSchema),
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求日'),
        v.metadata({ examples: ['2024-02-01'] }),
      ),
    ),
    invoice_template_name: v.optional(
      v.pipe(
        v.string(),
        v.description('請求書テンプレート名称'),
        v.metadata({ examples: ['デフォルトテンプレート'] }),
      ),
    ),
    customer: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('顧客'))),
    billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
    invoice_subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書件名'),
        v.metadata({ examples: ['Webシステム開発業務'] }),
      ),
    ),
    invoice_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書の備考欄に掲載する内容'),
        v.metadata({ examples: ['お振込期限は月末までとなります'] }),
      ),
    ),
    billing_amount_excluding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('請求金額(税抜)'),
        v.metadata({ examples: [5200000] }),
      ),
    ),
    invoice_no: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書番号'),
        v.metadata({ examples: ['INV-2024-0001'] }),
      ),
    ),
    bill_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('請求ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金期日'),
        v.metadata({ examples: ['2024-02-28'] }),
      ),
    ),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
    charge_employee: v.optional(v.nullable(EmployeeSchema)),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(ReportingSectionSchema),
    internal_memo: v.optional(InternalMemoSchema),
    lines: v.pipe(v.array(SaleLineDetailSchema), v.description('明細リスト')),
  }),
])

export type SaleDetail = v.InferOutput<typeof SaleDetailSchema>

export const ManualSettlementStatusSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
  v.description(
    '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
  ),
  v.metadata({ examples: ['settled'] }),
)

export type ManualSettlementStatus = v.InferOutput<typeof ManualSettlementStatusSchema>

export const SaleCollectionStatusChangeRequestSchema = v.pipe(
  v.intersect([
    WithCompanyIdSchema,
    v.strictObject({ collection_status: ManualSettlementStatusSchema }),
  ]),
  v.description('決済ステータス変更リクエスト'),
)

export type SaleCollectionStatusChangeRequest = v.InferOutput<
  typeof SaleCollectionStatusChangeRequestSchema
>

export const PeriodicSaleDigestSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('定期売上ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  periodic_sales_no: v.pipe(
    v.string(),
    v.description('定期売上No.'),
    v.metadata({ examples: ['PS-2024-0001'] }),
  ),
  subject: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('定期売上タイトル'),
      v.metadata({ examples: ['Webサイト保守費'] }),
    ),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  total_schedule_count: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
      ),
      v.description('売上予定の総回数'),
      v.metadata({ examples: [12] }),
    ),
  ),
  recorded_count: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(2147483647),
        ),
      ),
      v.description('計上済み回数'),
      v.metadata({ examples: [3] }),
    ),
  ),
  advance_receipt_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2024-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2024-01-16T14:45:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  customer: v.pipe(PartnerSchema, v.description('顧客')),
  business: v.optional(BusinessSchema),
  charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  reporting_section: v.optional(ReportingSectionSchema),
  billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
  collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
  invoice_note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
  ),
  internal_memo: v.optional(InternalMemoSchema),
})

export type PeriodicSaleDigest = v.InferOutput<typeof PeriodicSaleDigestSchema>

export const PeriodicSaleBasicLineParamsSchema = v.pipe(
  v.intersect([
    BasicLineParamsSchema,
    v.partial(
      v.strictObject({
        segment_tag_1_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ1のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_2_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ2のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_3_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ3のID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  ]),
  v.description('定期売上通常明細パラメータ'),
)

export type PeriodicSaleBasicLineParams = v.InferOutput<typeof PeriodicSaleBasicLineParamsSchema>

export const PeriodicSaleLineParamsSchema = v.pipe(
  v.union([
    v.intersect([PeriodicSaleBasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('明細パラメータ'),
)

export type PeriodicSaleLineParams = v.InferOutput<typeof PeriodicSaleLineParamsSchema>

export const PeriodicSaleRequestBaseSchema = v.partial(
  v.strictObject({
    business_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('定期売上タイトル'),
      v.metadata({ examples: ['サンプル案件定期売上の件'] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20211212-001'] }),
    ),
    recurrence_rule: v.pipe(
      v.strictObject({
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('開始日'),
          v.metadata({ examples: ['2025-04-01'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('終了日'),
          v.metadata({ examples: ['2026-03-31'] }),
        ),
        interval: v.pipe(
          v.picklist(['1', '2', '3', '6', '12', 'even', 'odd']),
          v.description(
            '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
          ),
          v.metadata({ examples: ['1'] }),
        ),
        day_of_month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          ),
          v.metadata({ examples: [32] }),
        ),
      }),
      v.description('繰り返しルール'),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    bills_on_rule: v.pipe(
      v.nullable(
        v.strictObject({
          cutoff_day: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            ),
            v.metadata({ examples: [32] }),
          ),
          additional_months: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(6),
            ),
            v.description('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
            v.metadata({ examples: [1] }),
          ),
          fixed_day: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            ),
            v.metadata({ examples: [32] }),
          ),
        }),
      ),
      v.description('請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須'),
    ),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['サンプル案件定期売上の件'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    collects_on_rule: v.pipe(
      v.nullable(
        v.strictObject({
          cutoff_day: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            ),
            v.metadata({ examples: [32] }),
          ),
          additional_months: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(6),
            ),
            v.description('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
            v.metadata({ examples: [1] }),
          ),
          fixed_day: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            ),
            v.metadata({ examples: [32] }),
          ),
        }),
      ),
      v.description('入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須'),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(v.array(PeriodicSaleLineParamsSchema), v.description('明細リスト')),
  }),
)

export type PeriodicSaleRequestBase = v.InferOutput<typeof PeriodicSaleRequestBaseSchema>

export const PeriodicSaleMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('定期売上ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
})

export type PeriodicSaleMinimalResponse = v.InferOutput<typeof PeriodicSaleMinimalResponseSchema>

export const ScheduledDateRuleDaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description(
    '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
  ),
  v.metadata({ examples: [32] }),
)

export type ScheduledDateRuleDay = v.InferOutput<typeof ScheduledDateRuleDaySchema>

export const RecurrenceRuleSchema = v.pipe(
  v.strictObject({
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('開始日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('終了日'),
      v.metadata({ examples: ['2026-03-31'] }),
    ),
    interval: v.pipe(
      v.picklist(['1', '2', '3', '6', '12', 'even', 'odd']),
      v.description(
        '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    day_of_month: v.pipe(ScheduledDateRuleDaySchema, v.description('周期日。32 は末日')),
  }),
  v.description('繰り返しルール'),
)

export type RecurrenceRule = v.InferOutput<typeof RecurrenceRuleSchema>

export const PeriodicSaleBasicLineDetailSchema = v.pipe(
  v.intersect([
    BasicLineDetailSchema,
    v.strictObject({
      is_manual_tax_entry: v.pipe(
        v.boolean(),
        v.description('税の手動入力フラグ'),
        v.metadata({ examples: [false] }),
      ),
      segment_tag_1: v.pipe(SegmentTagSchema, v.description('セグメントタグ1')),
      segment_tag_2: v.pipe(SegmentTagSchema, v.description('セグメントタグ2')),
      segment_tag_3: v.pipe(SegmentTagSchema, v.description('セグメントタグ3')),
    }),
  ]),
  v.description('定期売上通常明細詳細'),
)

export type PeriodicSaleBasicLineDetail = v.InferOutput<typeof PeriodicSaleBasicLineDetailSchema>

export const PeriodicSaleLineDetailSchema = v.pipe(
  v.union([
    v.intersect([PeriodicSaleBasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('定期売上明細詳細'),
)

export type PeriodicSaleLineDetail = v.InferOutput<typeof PeriodicSaleLineDetailSchema>

export const BillingCreatingMethodTypeWithNoneSchema = v.pipe(
  v.picklist(['automatically', 'manually', 'none']),
  v.description(
    '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
  ),
  v.metadata({ examples: ['none'] }),
)

export type BillingCreatingMethodTypeWithNone = v.InferOutput<
  typeof BillingCreatingMethodTypeWithNoneSchema
>

export const ScheduledDateRuleSchema = v.pipe(
  v.strictObject({
    cutoff_day: v.pipe(ScheduledDateRuleDaySchema, v.description('締め日。32 は末日')),
    additional_months: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(6),
      ),
      v.description('締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月'),
      v.metadata({ examples: [1] }),
    ),
    fixed_day: v.pipe(
      ScheduledDateRuleDaySchema,
      v.description('締め日を基準に additional_months か月後の予定日の日。32 は末日'),
    ),
  }),
  v.description('予定日ルール'),
)

export type ScheduledDateRule = v.InferOutput<typeof ScheduledDateRuleSchema>

export const SalesEntrySchema = v.pipe(
  v.strictObject({
    status: v.pipe(
      v.picklist(['actual', 'scheduled']),
      v.description('effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）'),
      v.metadata({ examples: ['scheduled'] }),
    ),
    sales_schedule_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    scheduled_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
    actual_sales_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('計上された売上ID（未計上時はnull）'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    actual_sales_revenue_recognition_date: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('計上された売上の計上日（未計上時はnull）'),
        v.metadata({ examples: ['2024-01-31'] }),
      ),
    ),
    amount_set: v.pipe(AmountSetSchema, v.description('金額セット（statusが示す側の値）')),
    internal_memo: v.optional(
      v.pipe(InternalMemoSchema, v.description('社内メモ（statusが示す側の値）')),
    ),
    registered_by: v.pipe(
      v.nullable(EmployeeSchema),
      v.description('登録者（statusが示す側の値）'),
    ),
    registered_by_member: v.optional(
      v.pipe(v.nullable(MemberSchema), v.description('登録者（statusが示す側の値）')),
    ),
    registered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('登録日時（statusが示す側の値）'),
      v.metadata({ examples: ['2024-01-15T10:30:00+09:00'] }),
    ),
    last_updated_by: v.pipe(
      v.nullable(EmployeeSchema),
      v.description('変更者（statusが示す側の値）'),
    ),
    last_updated_by_member: v.optional(
      v.pipe(v.nullable(MemberSchema), v.description('変更者（statusが示す側の値）')),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('変更日時（statusが示す側の値）'),
      v.metadata({ examples: ['2024-01-16T14:45:00+09:00'] }),
    ),
  }),
  v.description('売上計上状況'),
)

export type SalesEntry = v.InferOutput<typeof SalesEntrySchema>

export const SalesScheduleRegistrationStatusSchema = v.pipe(
  v.picklist(['none', 'in_progress', 'error']),
  v.description('売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)'),
  v.metadata({ examples: ['none'] }),
)

export type SalesScheduleRegistrationStatus = v.InferOutput<
  typeof SalesScheduleRegistrationStatusSchema
>

export const SalesScheduleDigestSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('売上予定ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    periodic_sales_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('定期売上ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    advance_receipt_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('前受金ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('件名'),
        v.metadata({ examples: ['Webサイト保守費'] }),
      ),
    ),
    customer_order_no: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('顧客注文No.'),
        v.metadata({ examples: ['C-PO-20211212-001'] }),
      ),
    ),
    scheduled_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2025-04-30'] }),
    ),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: v.pipe(PartnerSchema, v.description('顧客')),
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求予定日'),
        v.metadata({ examples: ['2025-05-31'] }),
      ),
    ),
    billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金予定日'),
        v.metadata({ examples: ['2025-06-30'] }),
      ),
    ),
    collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
    charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(
      v.pipe(v.nullable(ReportingSectionSchema), v.description('担当部門')),
    ),
    amount_set: v.pipe(AmountSetSchema, v.description('売上金額')),
    total_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('源泉徴収税額を除いた合計金額'),
      v.metadata({ examples: [110000] }),
    ),
    amount_of_withholding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('源泉徴収税額'),
        v.metadata({ examples: [10000] }),
      ),
    ),
    business: v.optional(v.pipe(v.nullable(BusinessSchema), v.description('案件'))),
    registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
    registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
    last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('最新変更者')),
    last_updated_by_member: v.optional(
      v.pipe(v.nullable(MemberSchema), v.description('最新変更者')),
    ),
    registered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('登録日時'),
      v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('最終変更日時'),
      v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
    ),
  }),
  v.description('売上予定一覧情報'),
)

export type SalesScheduleDigest = v.InferOutput<typeof SalesScheduleDigestSchema>

export const SalesScheduleBasicLineDetailSchema = v.pipe(
  v.intersect([
    BasicLineDetailSchema,
    v.strictObject({
      is_manual_tax_entry: v.pipe(
        v.boolean(),
        v.description('税の手動入力フラグ'),
        v.metadata({ examples: [false] }),
      ),
      account_item: AccountItemSchema,
      segment_tag_1: v.optional(SegmentTagSchema),
      segment_tag_2: v.optional(SegmentTagSchema),
      segment_tag_3: v.optional(SegmentTagSchema),
    }),
  ]),
  v.description('売上予定通常明細詳細'),
)

export type SalesScheduleBasicLineDetail = v.InferOutput<typeof SalesScheduleBasicLineDetailSchema>

export const SalesScheduleLineDetailSchema = v.pipe(
  v.union([
    v.intersect([SalesScheduleBasicLineDetailSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineDetailSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('売上予定明細詳細'),
)

export type SalesScheduleLineDetail = v.InferOutput<typeof SalesScheduleLineDetailSchema>

export const SalesScheduleDetailSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('売上予定ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    periodic_sales_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('定期売上ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    advance_receipt_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('前受金ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('件名'),
        v.metadata({ examples: ['Webサイト保守費'] }),
      ),
    ),
    customer_order_no: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('顧客注文No.'),
        v.metadata({ examples: ['C-PO-20211212-001'] }),
      ),
    ),
    scheduled_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2025-04-30'] }),
    ),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: v.pipe(PartnerSchema, v.description('顧客')),
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求予定日'),
        v.metadata({ examples: ['2025-05-31'] }),
      ),
    ),
    invoice_template_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書テンプレート名称'),
        v.metadata({ examples: ['デフォルトテンプレート'] }),
      ),
    ),
    billing_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('請求先'))),
    invoice_subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書件名'),
        v.metadata({ examples: ['サンプル案件売上の件'] }),
      ),
    ),
    invoice_note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('請求書の備考欄に掲載する内容'),
        v.metadata({ examples: ['お振込期限は月末までとなります'] }),
      ),
    ),
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金予定日'),
        v.metadata({ examples: ['2025-06-30'] }),
      ),
    ),
    collecting_partner: v.optional(v.pipe(v.nullable(PartnerSchema), v.description('入金元'))),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    charge_employee: v.optional(v.pipe(v.nullable(EmployeeSchema), v.description('社内担当者'))),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(ReportingSectionSchema),
    internal_memo: v.optional(InternalMemoSchema),
    amount_set: v.pipe(AmountSetSchema, v.description('売上金額')),
    amount_set_rates: v.pipe(v.array(AmountSetRateSchema), v.description('税率を含む金額セット')),
    total_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('源泉徴収税額を除いた合計金額'),
      v.metadata({ examples: [110000] }),
    ),
    amount_of_withholding_tax: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('源泉徴収税額'),
        v.metadata({ examples: [10000] }),
      ),
    ),
    business: v.optional(BusinessSchema),
    registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
    registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
    last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
    last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
    registered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('登録日時'),
      v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('変更日時'),
      v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
    ),
    lines: v.pipe(v.array(SalesScheduleLineDetailSchema), v.description('売上予定明細リスト')),
  }),
  v.description('売上予定詳細'),
)

export type SalesScheduleDetail = v.InferOutput<typeof SalesScheduleDetailSchema>

export const SalesScheduleMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('売上予定ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
})

export type SalesScheduleMinimalResponse = v.InferOutput<typeof SalesScheduleMinimalResponseSchema>

export const SalesScheduleBasicLineParamsSchema = v.pipe(
  v.intersect([
    BasicLineParamsSchema,
    v.partial(
      v.strictObject({
        segment_tag_1_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ1のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_2_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ2のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_3_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ3のID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  ]),
  v.description('売上予定通常明細パラメータ'),
)

export type SalesScheduleBasicLineParams = v.InferOutput<typeof SalesScheduleBasicLineParamsSchema>

export const SalesScheduleLineParamsSchema = v.pipe(
  v.union([
    v.intersect([SalesScheduleBasicLineParamsSchema, v.object({ line_type: v.literal('basic') })]),
    v.intersect([TextLineParamsSchema, v.object({ line_type: v.literal('text') })]),
  ]),
  v.description('売上予定明細パラメータ'),
)

export type SalesScheduleLineParams = v.InferOutput<typeof SalesScheduleLineParamsSchema>

export const SalesScheduleUpdateParamsSchema = v.partial(
  v.strictObject({
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('件名'),
      v.metadata({ examples: ['サンプル案件売上の件'] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20211212-001'] }),
    ),
    scheduled_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('売上予定日'),
      v.metadata({ examples: ['2025-04-30'] }),
    ),
    billing_creating_method_type: BillingCreatingMethodTypeSchema,
    bills_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('請求予定日'),
      v.metadata({ examples: ['2025-05-31'] }),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['サンプル案件売上の件'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    collects_on: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('入金予定日'),
      v.metadata({ examples: ['2025-06-30'] }),
    ),
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(
      v.array(SalesScheduleLineParamsSchema),
      v.description(
        '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      ),
    ),
  }),
)

export type SalesScheduleUpdateParams = v.InferOutput<typeof SalesScheduleUpdateParamsSchema>

export const SalesScheduleActualizationResultSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('売上予定ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  sales_id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('計上された売上のID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-04-01T09:00:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-04-15T14:30:00+09:00'] }),
  ),
})

export type SalesScheduleActualizationResult = v.InferOutput<
  typeof SalesScheduleActualizationResultSchema
>

export const OtherCostDetailSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('その他原価ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  other_cost_no: v.pipe(
    v.string(),
    v.description('その他原価番号'),
    v.metadata({ examples: ['OC-00001'] }),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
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
      v.maxValue(9223372036854775808n),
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
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
  business: v.optional(BusinessSchema),
  deal_line: v.optional(
    v.pipe(
      v.nullable(
        v.strictObject({
          deal_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(9223372036854775808n),
            ),
            v.description('会計の取引ID'),
            v.metadata({ examples: [1001] }),
          ),
          deal_line_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(9223372036854775808n),
            ),
            v.description('会計取引明細ID'),
            v.metadata({ examples: [2001] }),
          ),
        }),
      ),
      v.description('会計連携情報'),
    ),
  ),
})

export type OtherCostDetail = v.InferOutput<typeof OtherCostDetailSchema>

export const OtherCostMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('その他原価ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type OtherCostMinimalResponse = v.InferOutput<typeof OtherCostMinimalResponseSchema>

export const ProcurementPaymentStatusSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
  v.description(
    '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
  ),
  v.metadata({ examples: ['not_settled'] }),
)

export type ProcurementPaymentStatus = v.InferOutput<typeof ProcurementPaymentStatusSchema>

export const ProcurementDigestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('仕入ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('会計の取引ID'),
      v.metadata({ examples: [12345] }),
    ),
  ),
  canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
  registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
  registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
  procurement_no: v.pipe(
    v.string(),
    v.description('仕入No.'),
    v.metadata({ examples: ['P211212-00001'] }),
  ),
  internal_subject: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('仕入タイトル'),
      v.metadata({ examples: ['事務用品仕入'] }),
    ),
  ),
  procurement_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('仕入日'),
    v.metadata({ examples: ['2025-04-01'] }),
  ),
  supplier: v.pipe(PartnerSchema, v.description('仕入先')),
  is_qualified_invoice_issuer: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  payment_status: ProcurementPaymentStatusSchema,
  payments_on: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('支払期日'),
    v.metadata({ examples: ['2025-05-31'] }),
  ),
  payment_method_type: PaymentMethodTypeSchema,
  payment_partner: v.pipe(PartnerSchema, v.description('支払先')),
  charge_employee: v.optional(v.nullable(EmployeeSchema)),
  charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
  reporting_section: v.optional(ReportingSectionSchema),
  business: v.optional(
    v.pipe(BusinessSchema, v.description('案件\n※ 複数の案件が紐づく場合はnullになります')),
  ),
  purchase_order_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('発注ID\n※ 複数の発注が紐づく場合はnullになります'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  ),
  internal_memo: v.optional(InternalMemoSchema),
  amount_set: AmountSetSchema,
  amount_of_withholding_tax: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('源泉徴収税額'),
      v.metadata({ examples: [10000] }),
    ),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
  last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
  last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
})

export type ProcurementDigest = v.InferOutput<typeof ProcurementDigestSchema>

export const ProcurementLineParamsSchema = v.pipe(
  v.strictObject({
    master_item_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    deal_line_type_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('摘要'),
        v.metadata({ examples: ['事務用品購入'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
    ),
    unit_price: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(999999999999)),
      v.description('単価'),
      v.metadata({ examples: [1000] }),
    ),
    withholding_enabled: v.pipe(
      v.boolean(),
      v.description('源泉徴収税対象明細かどうか'),
      v.metadata({ examples: [false] }),
    ),
    is_manual_tax_entry: v.pipe(
      v.boolean(),
      v.description('税の手動入力を行うかどうか'),
      v.metadata({ examples: [false] }),
    ),
    tax: v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description(
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    business_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('案件ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    purchase_order_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('発注ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    accounting_reporting_section_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
        v.metadata({ examples: [67890] }),
      ),
    ),
    item_tag_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
    ),
    memo_tags: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [3001] }),
            ),
          ),
        ),
        v.description('メモタグID'),
      ),
    ),
    segment_tag_1_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ1のID'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    segment_tag_2_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ2のID'),
        v.metadata({ examples: [12346] }),
      ),
    ),
    segment_tag_3_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ3のID'),
        v.metadata({ examples: [12347] }),
      ),
    ),
  }),
  v.description('明細パラメータ'),
)

export type ProcurementLineParams = v.InferOutput<typeof ProcurementLineParamsSchema>

export const ProcurementRequestBaseSchema = v.partial(
  v.strictObject({
    internal_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('仕入タイトル'),
      v.metadata({ examples: ['事務用品仕入'] }),
    ),
    procurement_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('仕入日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    supplier_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('仕入先の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    is_qualified_invoice_issuer: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
      ),
      v.metadata({ examples: [true] }),
    ),
    payments_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('支払期日'),
      v.metadata({ examples: ['2025-05-31'] }),
    ),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('支払先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    reporting_section_id: ReportingSectionIdSchema,
    internal_memo: InternalMemoSchema,
    lines: v.pipe(
      v.pipe(v.array(ProcurementLineParamsSchema), v.minLength(1), v.maxLength(500)),
      v.description('明細リスト'),
    ),
  }),
)

export type ProcurementRequestBase = v.InferOutput<typeof ProcurementRequestBaseSchema>

export const ProcurementMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('仕入ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type ProcurementMinimalResponse = v.InferOutput<typeof ProcurementMinimalResponseSchema>

export const PurchaseOrderRefSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('発注ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      purchase_order_no: v.pipe(
        v.string(),
        v.description('発注No.'),
        v.metadata({ examples: ['PO211212-00001'] }),
      ),
    }),
  ),
  v.description('発注参照'),
)

export type PurchaseOrderRef = v.InferOutput<typeof PurchaseOrderRefSchema>

export const ProcurementLineDetailSchema = v.pipe(
  v.strictObject({
    line_no: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(2147483647),
      ),
      v.description('明細行番号'),
      v.metadata({ examples: [1] }),
    ),
    master_item: v.optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    account_item: AccountItemSchema,
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('摘要'),
        v.metadata({ examples: ['事務用品購入'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
    ),
    unit_price: v.pipe(v.number(), v.description('単価'), v.metadata({ examples: [1000] })),
    tax_type: v.optional(TaxTypeDetailSchema),
    withholding_enabled: v.pipe(
      v.boolean(),
      v.description('源泉徴収税対象明細かどうか'),
      v.metadata({ examples: [false] }),
    ),
    amount_set: AmountSetSchema,
    memo_tags: v.optional(
      v.pipe(v.nullable(v.array(MemoTagDetailSchema)), v.description('メモタグ')),
    ),
    item_tag: v.optional(ItemTagDetailSchema),
    accounting_reporting_section: v.optional(AccountingReportingSectionDetailSchema),
    segment_tag_1: v.optional(SegmentTagSchema),
    segment_tag_2: v.optional(SegmentTagSchema),
    segment_tag_3: v.optional(SegmentTagSchema),
    business: v.optional(BusinessSchema),
    purchase_order: v.optional(PurchaseOrderRefSchema),
  }),
  v.description('明細詳細'),
)

export type ProcurementLineDetail = v.InferOutput<typeof ProcurementLineDetailSchema>

export const ProcurementDetailSchema = v.intersect([
  ProcurementDigestSchema,
  v.strictObject({
    amount_set_rates: v.array(AmountSetRateSchema),
    lines: v.pipe(v.array(ProcurementLineDetailSchema), v.description('明細リスト')),
  }),
])

export type ProcurementDetail = v.InferOutput<typeof ProcurementDetailSchema>

export const ProcurementUpdateLineParamsSchema = v.pipe(
  v.strictObject({
    master_item_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    deal_line_type_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('摘要'),
        v.metadata({ examples: ['事務用品購入'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
    ),
    unit_price: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(999999999999)),
      v.description('単価'),
      v.metadata({ examples: [1000] }),
    ),
    withholding_enabled: v.pipe(
      v.boolean(),
      v.description('源泉徴収税対象明細かどうか'),
      v.metadata({ examples: [false] }),
    ),
    is_manual_tax_entry: v.pipe(
      v.boolean(),
      v.description('税の手動入力を行うかどうか'),
      v.metadata({ examples: [false] }),
    ),
    tax: v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description(
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    business_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('案件ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    purchase_order_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description(
          '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
        ),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    accounting_reporting_section_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
        v.metadata({ examples: [67890] }),
      ),
    ),
    item_tag_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
    ),
    memo_tags: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [3001] }),
            ),
          ),
        ),
        v.description('メモタグID'),
      ),
    ),
    segment_tag_1_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ1のID'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    segment_tag_2_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ2のID'),
        v.metadata({ examples: [12346] }),
      ),
    ),
    segment_tag_3_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ3のID'),
        v.metadata({ examples: [12347] }),
      ),
    ),
  }),
  v.description('更新用明細パラメータ'),
)

export type ProcurementUpdateLineParams = v.InferOutput<typeof ProcurementUpdateLineParamsSchema>

export const ProcurementUpdateRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      internal_subject: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description('仕入タイトル'),
        v.metadata({ examples: ['事務用品仕入'] }),
      ),
      procurement_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('仕入日'),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
      supplier_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('仕入先の取引先ID'),
        v.metadata({ examples: [1001] }),
      ),
      is_qualified_invoice_issuer: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        ),
        v.metadata({ examples: [true] }),
      ),
      payments_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('支払期日'),
        v.metadata({ examples: ['2025-05-31'] }),
      ),
      payment_method_type: PaymentMethodTypeSchema,
      payment_partner_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('支払先の取引先ID'),
        v.metadata({ examples: [1002] }),
      ),
      charge_employee_id: ChargeEmployeeIdSchema,
      charge_member_id: ChargeMemberIdSchema,
      reporting_section_id: ReportingSectionIdSchema,
      internal_memo: InternalMemoSchema,
      lines: v.pipe(
        v.pipe(v.array(ProcurementUpdateLineParamsSchema), v.minLength(1), v.maxLength(500)),
        v.description(
          '明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
        ),
      ),
    }),
  ),
  v.description('仕入更新リクエストボディ'),
)

export type ProcurementUpdateRequestBody = v.InferOutput<typeof ProcurementUpdateRequestBodySchema>

export const ProcurementPaymentStatusChangeRequestSchema = v.pipe(
  v.intersect([
    WithCompanyIdSchema,
    v.strictObject({ payment_status: ManualSettlementStatusSchema }),
  ]),
  v.description('決済ステータス変更リクエスト'),
)

export type ProcurementPaymentStatusChangeRequest = v.InferOutput<
  typeof ProcurementPaymentStatusChangeRequestSchema
>

export const AdvanceReceiptDigestSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('前受金ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    deal_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計の取引ID(null は未連携を示す)'),
        v.metadata({ examples: [1001] }),
      ),
    ),
    canceled: v.pipe(v.boolean(), v.description('取消状態'), v.metadata({ examples: [false] })),
    registered_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('登録日時'),
      v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
    ),
    registered_by: v.pipe(v.nullable(EmployeeSchema), v.description('登録者')),
    registered_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('登録者'))),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('変更日時'),
      v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
    ),
    last_updated_by: v.pipe(v.nullable(EmployeeSchema), v.description('変更者')),
    last_updated_by_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('変更者'))),
    amount_set: AmountSetSchema,
    total_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('源泉徴収税額を除いた合計金額'),
      v.metadata({ examples: [100000] }),
    ),
    business: BusinessSchema,
    advance_receipt_no: v.pipe(
      v.string(),
      v.description('前受金No.'),
      v.metadata({ examples: ['AR211212-00001'] }),
    ),
    advance_receipt_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('前受金発生日'),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    internal_subject: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description('前受金タイトル'),
        v.metadata({ examples: ['サンプル前受金'] }),
      ),
    ),
    customer_order_no: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description('顧客注文No.'),
        v.metadata({ examples: ['PO-12345'] }),
      ),
    ),
    customer: v.pipe(PartnerSchema, v.description('顧客')),
    bill_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('請求ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    billing_status: v.pipe(BillingStatusSchema, v.description('請求書送付ステータス')),
    billing_partner: v.pipe(PartnerSchema, v.description('請求先')),
    bills_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('請求予定日'),
        v.metadata({ examples: ['2025-04-15'] }),
      ),
    ),
    is_reduced: v.pipe(
      v.boolean(),
      v.description('前受金が取り崩されているかどうか'),
      v.metadata({ examples: [false] }),
    ),
    invoice_subject: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        v.description('請求書件名'),
        v.metadata({ examples: ['サンプル請求書件名'] }),
      ),
    ),
    invoice_note: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
        v.description('請求書の備考欄に掲載する内容'),
        v.metadata({ examples: ['請求書備考テキスト'] }),
      ),
    ),
    collecting_partner: v.pipe(PartnerSchema, v.description('入金元')),
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('入金予定日'),
        v.metadata({ examples: ['2025-04-30'] }),
      ),
    ),
    collection_status: v.pipe(CollectionStatusSchema, v.description('決済ステータス')),
    charge_employee: v.optional(v.nullable(EmployeeSchema)),
    charge_member: v.optional(v.pipe(v.nullable(MemberSchema), v.description('社内担当者'))),
    reporting_section: v.optional(ReportingSectionSchema),
    internal_memo: v.optional(InternalMemoSchema),
    sales_order_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('受注ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    consumption_total_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('売上計上済金額(取崩済金額)'),
      v.metadata({ examples: [50000] }),
    ),
    remaining_total_expense: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('前受金残額(取崩可能額)'),
      v.metadata({ examples: [50000] }),
    ),
  }),
  v.description('前受金一覧情報'),
)

export type AdvanceReceiptDigest = v.InferOutput<typeof AdvanceReceiptDigestSchema>

export const AdvanceReceiptBasicLineParamsSchema = v.pipe(
  v.strictObject({
    line_type: v.pipe(
      v.literal('basic'),
      v.description('明細種別（前受金は basic のみサポート）'),
      v.metadata({ examples: ['basic'] }),
    ),
    deal_line_type_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    master_item_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('摘要'),
        v.metadata({ examples: ['前受金明細の摘要'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [1] })),
    unit_price: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(999999999999)),
      v.description('単価'),
      v.metadata({ examples: [100000] }),
    ),
    uom_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
    ),
    is_manual_tax_entry: v.pipe(
      v.boolean(),
      v.description('税の手動入力を行うかどうか'),
      v.metadata({ examples: [false] }),
    ),
    tax: v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description(
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
  }),
  v.description('前受金通常明細パラメータ'),
)

export type AdvanceReceiptBasicLineParams = v.InferOutput<
  typeof AdvanceReceiptBasicLineParamsSchema
>

export const AdvanceReceiptRequestBaseSchema = v.partial(
  v.strictObject({
    account_item_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('勘定科目ID'),
      v.metadata({ examples: [12345] }),
    ),
    accounting_reporting_section_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
      v.metadata({ examples: [67890] }),
    ),
    advance_receipt_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('前受金発生日'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
    billing_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求先の取引先ID'),
      v.metadata({ examples: [1002] }),
    ),
    bills_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('請求日'),
      v.metadata({ examples: ['2024-02-01'] }),
    ),
    business_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('案件ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    charge_employee_id: ChargeEmployeeIdSchema,
    charge_member_id: ChargeMemberIdSchema,
    collecting_partner_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('入金元の取引先ID'),
      v.metadata({ examples: [1003] }),
    ),
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('入金期日'),
      v.metadata({ examples: ['2024-02-28'] }),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('顧客の取引先ID'),
      v.metadata({ examples: [1001] }),
    ),
    customer_order_no: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('顧客注文No.'),
      v.metadata({ examples: ['C-PO-20211212-001'] }),
    ),
    internal_memo: InternalMemoSchema,
    internal_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('前受金タイトル'),
      v.metadata({ examples: ['前受金サンプル案件'] }),
    ),
    invoice_note: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
      v.description('請求書の備考欄に掲載する内容'),
      v.metadata({ examples: ['お振込期限は月末までとなります'] }),
    ),
    invoice_subject: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('請求書件名'),
      v.metadata({ examples: ['前受金請求書件名'] }),
    ),
    invoice_template_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [10002] }),
    ),
    item_tag_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('会計品目タグID'),
      v.metadata({ examples: [2001] }),
    ),
    lines: v.pipe(
      v.pipe(v.array(AdvanceReceiptBasicLineParamsSchema), v.minLength(1), v.maxLength(500)),
      v.description('明細リスト'),
    ),
    memo_tags: v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
            v.metadata({ examples: [3001] }),
          ),
        ),
      ),
      v.description('メモタグID'),
    ),
    reporting_section_id: ReportingSectionIdSchema,
    sales_order_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(26))),
      v.description('受注ID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    segment_tag_1_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('セグメントタグ1のID'),
      v.metadata({ examples: [12345] }),
    ),
    segment_tag_2_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('セグメントタグ2のID'),
      v.metadata({ examples: [12345] }),
    ),
    segment_tag_3_id: v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
      ),
      v.description('セグメントタグ3のID'),
      v.metadata({ examples: [12345] }),
    ),
  }),
)

export type AdvanceReceiptRequestBase = v.InferOutput<typeof AdvanceReceiptRequestBaseSchema>

export const AdvanceReceiptMinimalResponseSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('前受金ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type AdvanceReceiptMinimalResponse = v.InferOutput<
  typeof AdvanceReceiptMinimalResponseSchema
>

export const ReportTypeEnumSchema = v.pipe(
  v.picklist(['quotation', 'delivery', 'invoice', 'purchase_order']),
  v.description(
    '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
  ),
  v.metadata({ examples: ['invoice'] }),
)

export type ReportTypeEnum = v.InferOutput<typeof ReportTypeEnumSchema>

export const ReportTypeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(ReportTypeEnumSchema, v.description('帳票種別区分')),
    name: v.pipe(v.string(), v.description('表示名'), v.metadata({ examples: ['請求書'] })),
  }),
  v.description('帳票種別'),
)

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const InvoiceTemplateSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('請求書テンプレートID'),
      v.metadata({ examples: [1001] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('テンプレート名'),
      v.metadata({ examples: ['デフォルトテンプレート'] }),
    ),
    layout_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('レイアウト名'),
        v.metadata({ examples: ['standard'] }),
      ),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('デフォルトかどうか'),
      v.metadata({ examples: [true] }),
    ),
    report_type: v.pipe(ReportTypeSchema, v.description('帳票種別')),
  }),
  v.description('請求書テンプレート'),
)

export type InvoiceTemplate = v.InferOutput<typeof InvoiceTemplateSchema>

export const AdvanceReceiptBasicLineDetailSchema = v.pipe(
  v.strictObject({
    line_no: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.maxValue(2147483647),
      ),
      v.description('明細行番号'),
      v.metadata({ examples: [1] }),
    ),
    line_type: v.pipe(
      v.literal('basic'),
      v.description('明細種別（前受金明細は basic のみ）'),
      v.metadata({ examples: ['basic'] }),
    ),
    master_item: v.optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('摘要'),
        v.metadata({ examples: ['パンフレットデザイン料'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [100] })),
    uom_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('単位'), v.metadata({ examples: ['個'] })),
    ),
    unit_price: v.pipe(v.number(), v.description('単価'), v.metadata({ examples: [1000] })),
    amount_set: AmountSetSchema,
    tax_type: v.optional(TaxTypeDetailSchema),
  }),
  v.description('前受金通常明細詳細'),
)

export type AdvanceReceiptBasicLineDetail = v.InferOutput<
  typeof AdvanceReceiptBasicLineDetailSchema
>

export const AdvanceReceiptDetailSchema = v.pipe(
  v.intersect([
    AdvanceReceiptDigestSchema,
    v.strictObject({
      account_item: v.pipe(AccountItemSchema, v.description('勘定科目')),
      item_tag: v.optional(v.pipe(ItemTagDetailSchema, v.description('会計品目タグ'))),
      memo_tags: v.optional(
        v.pipe(v.nullable(v.array(MemoTagDetailSchema)), v.description('メモタグ')),
      ),
      segment_tag_1: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ1'))),
      segment_tag_2: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ2'))),
      segment_tag_3: v.optional(v.pipe(SegmentTagSchema, v.description('セグメントタグ3'))),
      invoice_template: InvoiceTemplateSchema,
      lines: v.pipe(v.array(AdvanceReceiptBasicLineDetailSchema), v.description('明細リスト')),
      amount_set_rates: v.array(AmountSetRateSchema),
    }),
  ]),
  v.description('前受金詳細情報'),
)

export type AdvanceReceiptDetail = v.InferOutput<typeof AdvanceReceiptDetailSchema>

export const AdvanceReceiptReductionLineParamsSchema = v.pipe(
  v.strictObject({
    line_type: v.pipe(
      v.literal('basic'),
      v.description('明細種別（売上は basic のみサポート）'),
      v.metadata({ examples: ['basic'] }),
    ),
    deal_line_type_id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description('明細取引タイプID'),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    master_item_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(26))),
        v.description('商品ID'),
        v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description('摘要'),
        v.metadata({ examples: ['売上明細の摘要'] }),
      ),
    ),
    quantity: v.pipe(v.number(), v.description('数量'), v.metadata({ examples: [1] })),
    unit_price: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(999999999999)),
      v.description('単価'),
      v.metadata({ examples: [100000] }),
    ),
    uom_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
        v.description('単位'),
        v.metadata({ examples: ['個'] }),
      ),
    ),
    item_tag_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計品目タグID'),
        v.metadata({ examples: [2001] }),
      ),
    ),
    accounting_reporting_section_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
        v.metadata({ examples: [67890] }),
      ),
    ),
    memo_tags: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [3001] }),
            ),
          ),
        ),
        v.description('メモタグID'),
      ),
    ),
    is_manual_tax_entry: v.pipe(
      v.boolean(),
      v.description('税の手動入力を行うかどうか'),
      v.metadata({ examples: [false] }),
    ),
    tax: v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description(
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    segment_tag_1_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ1のID'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    segment_tag_2_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ2のID'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    segment_tag_3_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
        ),
        v.description('セグメントタグ3のID'),
        v.metadata({ examples: [12345] }),
      ),
    ),
  }),
  v.description('売上通常明細パラメータ'),
)

export type AdvanceReceiptReductionLineParams = v.InferOutput<
  typeof AdvanceReceiptReductionLineParamsSchema
>

export const AdvanceReceiptReductionResultSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('取崩元の前受金ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  sales_id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('登録された売上のID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type AdvanceReceiptReductionResult = v.InferOutput<
  typeof AdvanceReceiptReductionResultSchema
>

export const AdvanceReceiptPeriodicReductionResultSchema = v.strictObject({
  id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('取崩元の前受金ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  periodic_sales_id: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description('登録された定期取崩売上ID'),
    v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  registered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('登録日時'),
    v.metadata({ examples: ['2025-01-15T10:30:00+09:00'] }),
  ),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('変更日時'),
    v.metadata({ examples: ['2025-01-16T14:45:00+09:00'] }),
  ),
})

export type AdvanceReceiptPeriodicReductionResult = v.InferOutput<
  typeof AdvanceReceiptPeriodicReductionResultSchema
>

export const AdvanceReceiptCollectionStatusChangeRequestSchema = v.pipe(
  v.intersect([
    WithCompanyIdSchema,
    v.strictObject({
      collection_status: v.pipe(
        v.picklist(['not_settled', 'settled', 'none']),
        v.description('決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)'),
        v.metadata({ examples: ['settled'] }),
      ),
    }),
  ]),
  v.description('決済ステータス変更リクエスト'),
)

export type AdvanceReceiptCollectionStatusChangeRequest = v.InferOutput<
  typeof AdvanceReceiptCollectionStatusChangeRequestSchema
>

export const CompanyIdParamsSchema = v.pipe(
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
)
export const StartBusinessDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const EndBusinessDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const StartLastUpdatedDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const SalesProgressionIdsParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({
    type: 'array',
    items: {
      type: 'string',
      maxLength: 26,
      minLength: 26,
      examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
    },
  }),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const BusinessPhaseIdsParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({
    type: 'array',
    items: {
      type: 'string',
      maxLength: 26,
      minLength: 26,
      examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
    },
  }),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const ChargeEmployeeIdsParamsSchema = v.pipe(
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
)
export const ChargeMemberIdsParamsSchema = v.pipe(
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
)
export const CustomerIdsParamsSchema = v.pipe(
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
)
export const CodeParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['B-0000000003'] }))
export const CanceledParamsSchema = v.pipe(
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
)
export const LimitParamsSchema = v.pipe(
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
)
export const OffsetParamsSchema = v.pipe(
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
)
export const TypeParamsSchema = v.pipe(
  v.picklist(['procurement', 'external_procurement', 'other_cost']),
  v.metadata({ examples: ['procurement'] }),
)
export const StartAmountExcludingTaxParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 999999999999,
      minimum: -999999999999,
      examples: [100],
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
  v.metadata({ examples: [100] }),
)
export const EndAmountExcludingTaxParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 999999999999,
      minimum: -999999999999,
      examples: [1000],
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
  v.metadata({ examples: [1000] }),
)
export const StartDatePeriodParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-04-01'] }),
)
export const EndDatePeriodParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-06-30'] }),
)
export const MasterItemIdsParamsSchema = v.pipe(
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
)
export const StartQuantityParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 99999999,
      minimum: -99999999,
      examples: [1],
    }),
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(-99999999n),
      v.maxValue(99999999n),
    ),
  ),
  v.metadata({ examples: [1] }),
)
export const EndQuantityParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 99999999,
      minimum: -99999999,
      examples: [100],
    }),
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(-99999999n),
      v.maxValue(99999999n),
    ),
  ),
  v.metadata({ examples: [100] }),
)
export const StartUnitPriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 999999999999,
      minimum: -999999999999,
      examples: [100],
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
  v.metadata({ examples: [100] }),
)
export const EndUnitPriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({
      type: 'integer',
      format: 'int64',
      maximum: 999999999999,
      minimum: -999999999999,
      examples: [10000],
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
  v.metadata({ examples: [10000] }),
)
export const ReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const SupplierIdsParamsSchema = v.pipe(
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
)
export const PaymentPartnerIdsParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({
    type: 'array',
    items: {
      type: 'integer',
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      examples: [1002],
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
          examples: [1002],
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
      v.metadata({ examples: [1002] }),
    ),
  ),
)
export const AccountingReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const ItemTagIdsParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({
    type: 'array',
    items: {
      type: 'integer',
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      examples: [2001],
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
          examples: [2001],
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
      v.metadata({ examples: [2001] }),
    ),
  ),
)
export const SegmentTag1IdsParamsSchema = v.pipe(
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
)
export const SegmentTag2IdsParamsSchema = v.pipe(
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
)
export const SegmentTag3IdsParamsSchema = v.pipe(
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
)
export const BusinessIdsParamsSchema = v.pipe(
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
)
export const CostBudgetNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['CB-2024-0001'] }),
)
export const StartLastUpdatedDate2ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDate2ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const PurchaseOrderStartRegisteredDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const PurchaseOrderEndRegisteredDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const PurchaseOrderStartLastUpdatedDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const PurchaseOrderEndLastUpdatedDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartPurchaseOrderDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndPurchaseOrderDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const PurchaseOrderNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['PO-2024-0001'] }),
)
export const PaymentStatusParamsSchema = v.pipe(
  v.picklist(['none', 'not_settled', 'partially_settled', 'settled']),
  v.metadata({ examples: ['not_settled'] }),
)
export const IssuedParamsSchema = v.pipe(
  v.string(),
  v.metadata({ type: 'boolean' }),
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ProcurementStatusParamsSchema = v.pipe(
  v.picklist(['not_sold', 'partially_sold', 'sold']),
  v.metadata({ examples: ['not_sold'] }),
)
export const StartRegisteredDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndRegisteredDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartLastUpdatedDate3ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDate3ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartQuotationDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndQuotationDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const QuotationNoParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['Q-2024-0001'] }))
export const StartGrossProfitAmountExcludingTaxParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({
      type: 'number',
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      examples: [10000],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-999999999999),
    v.maxValue(999999999999),
  ),
  v.metadata({ examples: [10000] }),
)
export const EndGrossProfitAmountExcludingTaxParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({
      type: 'number',
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      examples: [500000],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-999999999999),
    v.maxValue(999999999999),
  ),
  v.metadata({ examples: [500000] }),
)
export const StartGrossProfitRateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({
      type: 'number',
      format: 'double',
      minimum: -99999.999,
      maximum: 99999.999,
      examples: [10],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-99999.999),
    v.maxValue(99999.999),
  ),
  v.metadata({ examples: [10] }),
)
export const EndGrossProfitRateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({
      type: 'number',
      format: 'double',
      minimum: -99999.999,
      maximum: 99999.999,
      examples: [50],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-99999.999),
    v.maxValue(99999.999),
  ),
  v.metadata({ examples: [50] }),
)
export const QuotationStatusParamsSchema = v.pipe(
  v.picklist(['unanswered', 'order_received', 'order_lost']),
  v.metadata({ examples: ['unanswered'] }),
)
export const BillingStatusParamsSchema = v.pipe(
  v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
  v.metadata({ examples: ['not_billed'] }),
)
export const StartSalesOrderDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndSalesOrderDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const SalesOrderNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['SO-2024-0001'] }),
)
export const StartRegisteredDate2ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndRegisteredDate2ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartDeliveryDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndDeliveryDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartAcceptanceDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndAcceptanceDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const DeliveryNoParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['D-2024-0001'] }))
export const DeliveryStatusParamsSchema = v.pipe(
  v.picklist(['not_delivered', 'delivered']),
  v.metadata({ examples: ['not_delivered'] }),
)
export const StartRegisteredDate3ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndRegisteredDate3ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const StartLastUpdatedDate4ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndLastUpdatedDate4ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const StartRevenueRecognitionDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndRevenueRecognitionDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const SalesNoParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['S-2024-0001'] }))
export const BillingStatus2ParamsSchema = v.pipe(
  v.picklist(['not_billed', 'billed', 'none']),
  v.metadata({ examples: ['not_billed'] }),
)
export const CollectionStatusParamsSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
  v.metadata({ examples: ['not_settled'] }),
)
export const StartRecurrencePeriodParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndRecurrencePeriodParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const StartRecordedCountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({
      type: 'integer',
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [0],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(2147483647),
  ),
  v.metadata({ examples: [0] }),
)
export const EndRecordedCountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({
      type: 'integer',
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [12],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(2147483647),
  ),
  v.metadata({ examples: [12] }),
)
export const StartTotalScheduleCountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({
      type: 'integer',
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [0],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(2147483647),
  ),
  v.metadata({ examples: [0] }),
)
export const EndTotalScheduleCountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({
      type: 'integer',
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [12],
    }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(2147483647),
  ),
  v.metadata({ examples: [12] }),
)
export const StartNextSalesOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndNextSalesOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const StartLastRevenueRecognitionDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-01-01'] }),
)
export const EndLastRevenueRecognitionDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2024-12-31'] }),
)
export const PeriodicSalesNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['PS-2024-0001'] }),
)
export const PeriodicSalesIdParamsSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(26)),
  v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
)
export const StartScheduledDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndScheduledDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-12-31'] }),
)
export const StartBillsOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndBillsOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-12-31'] }),
)
export const StartCollectsOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndCollectsOnParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-12-31'] }),
)
export const StartLastUpdatedDate5ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDate5ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-12-31'] }),
)
export const OtherCostNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['OC-2024-0001'] }),
)
export const StartRegisteredDate4ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndRegisteredDate4ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartLastUpdatedDate6ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDate6ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartProcurementDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndProcurementDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const BusinessIds2ParamsSchema = v.pipe(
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
)
export const ProcurementNoParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['PR-2024-0001'] }),
)
export const PaymentStatus2ParamsSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
  v.metadata({ examples: ['not_settled'] }),
)
export const AdvanceReceiptNoParamsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ examples: ['AR211212-00001'] }),
)
export const StartAdvanceReceiptDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndAdvanceReceiptDateParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartRegisteredDate5ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndRegisteredDate5ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const StartLastUpdatedDate7ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)
export const EndLastUpdatedDate7ParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2025-05-01'] }),
)
export const CollectionStatus2ParamsSchema = v.pipe(
  v.picklist(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none']),
  v.metadata({ examples: ['not_settled'] }),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        BusinessRequestBaseSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
        ),
      ]),
    },
  },
}
export const BusinessUpdateRequestRequestBody = {
  description: '案件更新リクエスト',
  content: {
    'application/json': { schema: v.intersect([WithCompanyIdSchema, BusinessRequestBaseSchema]) },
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
      schema: v.intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        CostBudgetRequestBaseSchema,
        BasicCostBudgetRequestPropertiesSchema,
        ProcurementCostBudgetRequestPropertiesSchema,
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'purchase_order_date',
              'supplier_id',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        PurchaseOrderRequestBaseSchema,
      ]),
    },
  },
}
export const PurchaseOrderUpdateRequestRequestBody = {
  description: '発注更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        v.partial(
          v.strictObject({
            branch_no: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('枝番'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        PurchaseOrderRequestBaseSchema,
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        QuotationRequestBaseSchema,
      ]),
    },
  },
}
export const QuotationUpdateRequestRequestBody = {
  description: '見積更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        QuotationRequestBaseSchema,
        v.partial(
          v.strictObject({
            branch_no: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('枝番'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        SalesOrderRequestBaseSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'sales_order_date',
              'customer_id',
              'billing_creating_method_type',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
      ]),
    },
  },
}
export const SalesOrderUpdateRequestRequestBody = {
  description: '受注更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        SalesOrderRequestBaseSchema,
        v.partial(
          v.strictObject({
            delivery_template_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('納品書テンプレートID'),
              v.metadata({ examples: [10001] }),
            ),
            invoice_template_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('請求書テンプレートID'),
              v.metadata({ examples: [10002] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({
            sales_order_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('受注ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
          }),
          v.check((input) =>
            [
              'delivery_date',
              'customer_id',
              'billing_partner_id',
              'billing_creating_method_type',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        DeliveryRequestBaseSchema,
      ]),
    },
  },
}
export const DeliveryUpdateRequestRequestBody = {
  description: '納品更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        DeliveryRequestBaseSchema,
        v.partial(
          v.strictObject({
            branch_no: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('枝番'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({
            sales_order_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('受注ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            delivery_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('納品ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            billing_creating_method_type: BillingCreatingMethodTypeSchema,
          }),
          v.check((input) =>
            [
              'revenue_recognition_date',
              'customer_id',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        SaleRequestBaseSchema,
      ]),
    },
  },
}
export const SaleUpdateRequestRequestBody = {
  description: '売上更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        SaleRequestBaseSchema,
        v.partial(
          v.strictObject({
            invoice_template_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('請求書テンプレートID'),
              v.metadata({ examples: [10002] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'customer_id',
              'recurrence_rule',
              'billing_partner_id',
              'billing_creating_method_type',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        PeriodicSaleRequestBaseSchema,
      ]),
    },
  },
}
export const PeriodicSaleUpdateRequestRequestBody = {
  description: '定期売上更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        PeriodicSaleRequestBaseSchema,
        v.partial(
          v.strictObject({
            invoice_template_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('請求書テンプレートID'),
              v.metadata({ examples: [10002] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([WithCompanyIdSchema, SalesScheduleUpdateParamsSchema]),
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
      schema: v.intersect([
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
    },
  },
}
export const OtherCostUpdateRequestRequestBody = {
  description: 'その他原価更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'procurement_date',
              'supplier_id',
              'payments_on',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        ProcurementRequestBaseSchema,
      ]),
    },
  },
}
export const ProcurementUpdateRequestRequestBody = {
  description: '仕入更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([WithCompanyIdSchema, ProcurementUpdateRequestBodySchema]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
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
        ),
        AdvanceReceiptRequestBaseSchema,
      ]),
    },
  },
}
export const AdvanceReceiptUpdateRequestRequestBody = {
  description: '前受金更新リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        v.partial(
          v.strictObject({
            account_item_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('勘定科目ID'),
              v.metadata({ examples: [12345] }),
            ),
            accounting_reporting_section_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
              v.metadata({ examples: [67890] }),
            ),
            advance_receipt_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('前受金発生日'),
              v.metadata({ examples: ['2024-01-31'] }),
            ),
            business_id: v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
            charge_employee_id: ChargeEmployeeIdSchema,
            charge_member_id: ChargeMemberIdSchema,
            customer_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(9223372036854775808n),
              ),
              v.description('顧客の取引先ID'),
              v.metadata({ examples: [1001] }),
            ),
            customer_order_no: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('顧客注文No.'),
              v.metadata({ examples: ['C-PO-20211212-001'] }),
            ),
            internal_memo: InternalMemoSchema,
            internal_subject: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('前受金タイトル'),
              v.metadata({ examples: ['前受金サンプル案件'] }),
            ),
            item_tag_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.description('会計品目タグID'),
              v.metadata({ examples: [2001] }),
            ),
            lines: v.pipe(
              v.pipe(
                v.array(AdvanceReceiptBasicLineParamsSchema),
                v.minLength(1),
                v.maxLength(500),
              ),
              v.description('明細リスト'),
            ),
            memo_tags: v.pipe(
              v.nullable(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(1n),
                      v.maxValue(9223372036854775808n),
                    ),
                    v.metadata({ examples: [3001] }),
                  ),
                ),
              ),
              v.description('メモタグID'),
            ),
            reporting_section_id: ReportingSectionIdSchema,
            segment_tag_1_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.description('セグメントタグ1のID'),
              v.metadata({ examples: [12345] }),
            ),
            segment_tag_2_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.description('セグメントタグ2のID'),
              v.metadata({ examples: [12345] }),
            ),
            segment_tag_3_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.description('セグメントタグ3のID'),
              v.metadata({ examples: [12345] }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        WithCompanyIdSchema,
        v.strictObject({
          revenue_recognition_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('売上日'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
          customer_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
            v.description('顧客の取引先ID'),
            v.metadata({ examples: [1001] }),
          ),
          business_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          subject: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('売上タイトル'),
              v.metadata({ examples: ['売上サンプル案件'] }),
            ),
          ),
          customer_order_no: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('顧客注文No.'),
              v.metadata({ examples: ['C-PO-20211212-001'] }),
            ),
          ),
          charge_employee_id: v.optional(ChargeEmployeeIdSchema),
          charge_member_id: v.optional(ChargeMemberIdSchema),
          reporting_section_id: v.optional(ReportingSectionIdSchema),
          internal_memo: v.optional(InternalMemoSchema),
          sales_order_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('受注ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          delivery_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('納品ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          lines: v.pipe(
            v.pipe(
              v.array(AdvanceReceiptReductionLineParamsSchema),
              v.minLength(1),
              v.maxLength(500),
            ),
            v.description('明細リスト'),
          ),
        }),
      ]),
    },
  },
}
export const AdvanceReceiptPeriodicReductionRequestRequestBody = {
  description: '前受金取崩（定期売上登録）リクエスト',
  content: {
    'application/json': {
      schema: v.intersect([
        WithCompanyIdSchema,
        v.strictObject({
          customer_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
            v.description('顧客の取引先ID'),
            v.metadata({ examples: [1001] }),
          ),
          recurrence_rule: RecurrenceRuleSchema,
          business_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.codePoints(26))),
              v.description('案件ID'),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
          subject: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('定期売上タイトル'),
              v.metadata({ examples: ['サンプル案件定期売上の件'] }),
            ),
          ),
          customer_order_no: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
              v.description('顧客注文No.'),
              v.metadata({ examples: ['C-PO-20211212-001'] }),
            ),
          ),
          charge_employee_id: v.optional(ChargeEmployeeIdSchema),
          charge_member_id: v.optional(ChargeMemberIdSchema),
          reporting_section_id: v.optional(ReportingSectionIdSchema),
          internal_memo: v.optional(InternalMemoSchema),
          lines: v.pipe(
            v.pipe(v.array(AdvanceReceiptReductionLineParamsSchema), v.minLength(1)),
            v.description('明細リスト'),
          ),
        }),
      ]),
    },
  },
}

export const BusinessIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: v.strictObject({
        businesses: v.array(BusinessDigestSchema),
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
      schema: v.strictObject({
        cost_budgets: v.array(CostBudgetDetailSchema),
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
      schema: v.strictObject({ business_phases: v.array(BusinessPhase2Schema) }),
    },
  },
}
export const SalesProgressionIndexResponseResponse = {
  description: '営業進捗一覧のレスポンス',
  content: {
    'application/json': {
      schema: v.strictObject({ sales_progressions: v.array(SalesProgression2Schema) }),
    },
  },
}
export const ItemsIndexResponseResponse = {
  description: '商品一覧のレスポンス',
  content: { 'application/json': { schema: v.strictObject({ items: v.array(MasterItemSchema) }) } },
}
export const DealLineTypesIndexResponseResponse = {
  description: '明細取引タイプ一覧のレスポンス',
  content: {
    'application/json': {
      schema: v.strictObject({ deal_line_types: v.array(DealLineTypeSchema) }),
    },
  },
}
export const EmployeesIndexResponseResponse = {
  description: '従業員一覧のレスポンス',
  content: {
    'application/json': { schema: v.strictObject({ employees: v.array(Employee2Schema) }) },
  },
}
export const MembersIndexResponseResponse = {
  description: 'メンバー一覧のレスポンス',
  content: {
    'application/json': { schema: v.strictObject({ members: v.array(MasterMemberSchema) }) },
  },
}
export const CustomFieldDefinitionsIndexResponseResponse = {
  description: 'カスタム項目定義一覧のレスポンス',
  content: {
    'application/json': {
      schema: v.strictObject({ custom_field_definitions: v.array(CustomFieldDefinitionSchema) }),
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
      schema: v.strictObject({
        purchase_orders: v.array(PurchaseOrderDigestSchema),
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
      schema: v.strictObject({
        quotations: v.array(QuotationListItemSchema),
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
      schema: v.strictObject({
        sales_orders: v.array(SalesOrderDigestSchema),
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
      schema: v.strictObject({
        deliveries: v.array(DeliveryDigestSchema),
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
      schema: v.strictObject({ sales: v.array(SaleDigestSchema), meta: PaginationMetaSchema }),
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
      schema: v.strictObject({
        periodic_sales: v.array(PeriodicSaleDigestSchema),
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
      schema: v.intersect([
        PeriodicSaleDigestSchema,
        v.object({
          total_amount_set: AmountSetSchema,
          each_amount_set: v.pipe(AmountSetSchema, v.description('定期売上額（単体）')),
          each_amount_set_rates: v.pipe(
            v.array(AmountSetRateSchema),
            v.description('定期売上単体の税率'),
          ),
          customer_order_no: v.pipe(
            v.nullable(v.string()),
            v.description('顧客注文No.'),
            v.metadata({ examples: ['PO-2025-001'] }),
          ),
          recurrence_rule: RecurrenceRuleSchema,
          next_sales_on: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('次回売上予定日'),
            v.metadata({ examples: ['2025-05-31'] }),
          ),
          lines: v.pipe(v.array(PeriodicSaleLineDetailSchema), v.description('定期売上明細リスト')),
          billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
          bills_on_rule: v.nullable(ScheduledDateRuleSchema),
          invoice_template_name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('請求書テンプレート名称'),
              v.metadata({ examples: ['デフォルトテンプレート'] }),
            ),
          ),
          invoice_subject: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('請求書件名'),
              v.metadata({ examples: ['月額保守費用'] }),
            ),
          ),
          collects_on_rule: v.nullable(ScheduledDateRuleSchema),
          collection_method_type: CollectionMethodTypeWithNoneSchema,
        }),
      ]),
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
      schema: v.strictObject({
        sales_entries: v.array(SalesEntrySchema),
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
      schema: v.strictObject({
        sales_schedules: v.pipe(v.array(SalesScheduleDigestSchema), v.description('売上予定一覧')),
        meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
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
    Location: {
      required: true,
      description: '計上された売上詳細取得APIのURL',
      schema: v.pipe(v.string(), v.url()),
    },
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
      schema: v.strictObject({
        other_costs: v.array(OtherCostDetailSchema),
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
      schema: v.strictObject({
        procurements: v.array(ProcurementDigestSchema),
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
      schema: v.strictObject({
        advance_receipts: v.pipe(v.array(AdvanceReceiptDigestSchema), v.description('前受金一覧')),
        meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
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
  query: v.object({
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
    start_business_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_business_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
        v.metadata({ examples: ['2025-05-01'] }),
      ),
    ),
    'sales_progression_ids[]': v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'string',
            maxLength: 26,
            minLength: 26,
            examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.codePoints(26)),
            v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
          ),
        ),
      ),
    ),
    'business_phase_ids[]': v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'string',
            maxLength: 26,
            minLength: 26,
            examples: ['01K35WX4YTCRD5KG58GGWEV8JT'],
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.codePoints(26)),
            v.metadata({ examples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
          ),
        ),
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
    code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['B-0000000003'] }))),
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
  response: v.strictObject({
    businesses: v.array(BusinessDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postBusinessesHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    BusinessRequestBaseSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
    ),
  ]),
  response: BusinessMinimalResponseSchema,
})

export const getBusinessesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: BusinessDetailSchema,
})

export const patchBusinessesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([WithCompanyIdSchema, BusinessRequestBaseSchema]),
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdCloseHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const postBusinessesIdReopenHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: BusinessMinimalResponseSchema,
})

export const getCostBudgetsHandler = defineHandler({
  query: v.object({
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
    type: v.optional(
      v.pipe(
        v.picklist(['procurement', 'external_procurement', 'other_cost']),
        v.metadata({ examples: ['procurement'] }),
      ),
    ),
    start_amount_excluding_tax: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 999999999999,
            minimum: -999999999999,
            examples: [100],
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
        v.metadata({ examples: [100] }),
      ),
    ),
    end_amount_excluding_tax: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 999999999999,
            minimum: -999999999999,
            examples: [1000],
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
        v.metadata({ examples: [1000] }),
      ),
    ),
    start_date_period: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-04-01'] }),
      ),
    ),
    end_date_period: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2025-06-30'] }),
      ),
    ),
    'master_item_ids[]': v.optional(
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
    start_quantity: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 99999999,
            minimum: -99999999,
            examples: [1],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-99999999n),
            v.maxValue(99999999n),
          ),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    end_quantity: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 99999999,
            minimum: -99999999,
            examples: [100],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-99999999n),
            v.maxValue(99999999n),
          ),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    start_unit_price: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 999999999999,
            minimum: -999999999999,
            examples: [100],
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
        v.metadata({ examples: [100] }),
      ),
    ),
    end_unit_price: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            maximum: 999999999999,
            minimum: -999999999999,
            examples: [10000],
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
        v.metadata({ examples: [10000] }),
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
    'supplier_ids[]': v.optional(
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
    'payment_partner_ids[]': v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'integer',
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            examples: [1002],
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
                examples: [1002],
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
            v.metadata({ examples: [1002] }),
          ),
        ),
      ),
    ),
    'accounting_reporting_section_ids[]': v.optional(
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
    'item_tag_ids[]': v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'integer',
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            examples: [2001],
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
                examples: [2001],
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
            v.metadata({ examples: [2001] }),
          ),
        ),
      ),
    ),
    'segment_tag_1_ids[]': v.optional(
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
    'segment_tag_2_ids[]': v.optional(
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
    'segment_tag_3_ids[]': v.optional(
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
    cost_budget_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CB-2024-0001'] }))),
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
  response: v.strictObject({
    cost_budgets: v.array(CostBudgetDetailSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postCostBudgetsHandler = defineHandler({
  json: v.intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]),
  response: CostBudgetMinimalResponseSchema,
})

export const getCostBudgetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: CostBudgetDetailSchema,
})

export const patchCostBudgetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    CostBudgetRequestBaseSchema,
    BasicCostBudgetRequestPropertiesSchema,
    ProcurementCostBudgetRequestPropertiesSchema,
  ]),
  response: CostBudgetMinimalResponseSchema,
})

export const postCostBudgetsIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: CostBudgetMinimalResponseSchema,
})

export const getMasterBusinessPhasesHandler = defineHandler({
  query: v.object({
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
  response: v.strictObject({ business_phases: v.array(BusinessPhase2Schema) }),
})

export const getMasterSalesProgressionsHandler = defineHandler({
  query: v.object({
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
  response: v.strictObject({ sales_progressions: v.array(SalesProgression2Schema) }),
})

export const getMasterItemsHandler = defineHandler({
  query: v.object({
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
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    type: v.picklist(['sales', 'procurement']),
  }),
  response: v.strictObject({ items: v.array(MasterItemSchema) }),
})

export const getMasterDealLineTypesHandler = defineHandler({
  query: v.object({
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
    type: v.picklist(['sales', 'procurement']),
  }),
  response: v.strictObject({ deal_line_types: v.array(DealLineTypeSchema) }),
})

export const getMasterEmployeesHandler = defineHandler({
  query: v.object({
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
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({ employees: v.array(Employee2Schema) }),
})

export const getMasterMembersHandler = defineHandler({
  query: v.object({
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
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.strictObject({ members: v.array(MasterMemberSchema) }),
})

export const getMasterCustomFieldsBusinessDefinitionsHandler = defineHandler({
  query: v.object({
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
  response: v.strictObject({ custom_field_definitions: v.array(CustomFieldDefinitionSchema) }),
})

export const getPurchaseOrdersHandler = defineHandler({
  query: v.object({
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
    start_registered_date: v.optional(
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
    end_registered_date: v.optional(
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
    start_purchase_order_date: v.optional(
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
    end_purchase_order_date: v.optional(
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
    'supplier_ids[]': v.optional(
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
    purchase_order_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PO-2024-0001'] }))),
    payment_status: v.optional(
      v.pipe(
        v.picklist(['none', 'not_settled', 'partially_settled', 'settled']),
        v.metadata({ examples: ['not_settled'] }),
      ),
    ),
    issued: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
    procurement_status: v.optional(
      v.pipe(
        v.picklist(['not_sold', 'partially_sold', 'sold']),
        v.metadata({ examples: ['not_sold'] }),
      ),
    ),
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
  response: v.strictObject({
    purchase_orders: v.array(PurchaseOrderDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPurchaseOrdersHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
        [
          'purchase_order_date',
          'supplier_id',
          'payment_method_type',
          'payment_partner_id',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    PurchaseOrderRequestBaseSchema,
  ]),
  response: PurchaseOrderMinimalResponseSchema,
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: PurchaseOrderDetailSchema,
})

export const patchPurchaseOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    v.partial(
      v.strictObject({
        branch_no: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('枝番'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    PurchaseOrderRequestBaseSchema,
  ]),
  response: PurchaseOrderMinimalResponseSchema,
})

export const postPurchaseOrdersIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: PurchaseOrderMinimalResponseSchema,
})

export const getQuotationsHandler = defineHandler({
  query: v.object({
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
    start_registered_date: v.optional(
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
    end_registered_date: v.optional(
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
    start_quotation_date: v.optional(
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
    end_quotation_date: v.optional(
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
    quotation_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q-2024-0001'] }))),
    start_gross_profit_amount_excluding_tax: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            format: 'double',
            minimum: -999999999999,
            maximum: 999999999999,
            examples: [10000],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-999999999999),
          v.maxValue(999999999999),
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    end_gross_profit_amount_excluding_tax: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            format: 'double',
            minimum: -999999999999,
            maximum: 999999999999,
            examples: [500000],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-999999999999),
          v.maxValue(999999999999),
        ),
        v.metadata({ examples: [500000] }),
      ),
    ),
    start_gross_profit_rate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            format: 'double',
            minimum: -99999.999,
            maximum: 99999.999,
            examples: [10],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-99999.999),
          v.maxValue(99999.999),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    end_gross_profit_rate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            format: 'double',
            minimum: -99999.999,
            maximum: 99999.999,
            examples: [50],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-99999.999),
          v.maxValue(99999.999),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    quotation_status: v.optional(
      v.pipe(
        v.picklist(['unanswered', 'order_received', 'order_lost']),
        v.metadata({ examples: ['unanswered'] }),
      ),
    ),
    billing_status: v.optional(
      v.pipe(
        v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
        v.metadata({ examples: ['not_billed'] }),
      ),
    ),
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
  response: v.strictObject({
    quotations: v.array(QuotationListItemSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postQuotationsHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
        ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    QuotationRequestBaseSchema,
  ]),
  response: QuotationMinimalResponseSchema,
})

export const getQuotationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: QuotationDetailSchema,
})

export const patchQuotationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    QuotationRequestBaseSchema,
    v.partial(
      v.strictObject({
        branch_no: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('枝番'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  ]),
  response: QuotationMinimalResponseSchema,
})

export const putQuotationsIdQuotationStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: QuotationStatusChangeRequestSchema,
  response: QuotationMinimalResponseSchema,
})

export const postQuotationsIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: QuotationMinimalResponseSchema,
})

export const getSalesOrdersHandler = defineHandler({
  query: v.object({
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
    start_sales_order_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_sales_order_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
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
    sales_order_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SO-2024-0001'] }))),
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
  response: v.strictObject({
    sales_orders: v.array(SalesOrderDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postSalesOrdersHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    SalesOrderRequestBaseSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
        [
          'sales_order_date',
          'customer_id',
          'billing_creating_method_type',
          'billing_partner_id',
          'collecting_partner_id',
          'collection_method_type',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
  ]),
  response: SalesOrderMinimalResponseSchema,
})

export const getSalesOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: SalesOrderDetailSchema,
})

export const patchSalesOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    SalesOrderRequestBaseSchema,
    v.partial(
      v.strictObject({
        delivery_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('納品書テンプレートID'),
          v.metadata({ examples: [10001] }),
        ),
        invoice_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('請求書テンプレートID'),
          v.metadata({ examples: [10002] }),
        ),
      }),
    ),
  ]),
  response: SalesOrderMinimalResponseSchema,
})

export const postSalesOrdersIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: SalesOrderMinimalResponseSchema,
})

export const getDeliveriesHandler = defineHandler({
  query: v.object({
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
    start_registered_date: v.optional(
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
    end_registered_date: v.optional(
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
    start_delivery_date: v.optional(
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
    end_delivery_date: v.optional(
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
    start_acceptance_date: v.optional(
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
    end_acceptance_date: v.optional(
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
    delivery_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['D-2024-0001'] }))),
    delivery_status: v.optional(
      v.pipe(
        v.picklist(['not_delivered', 'delivered']),
        v.metadata({ examples: ['not_delivered'] }),
      ),
    ),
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
  response: v.strictObject({
    deliveries: v.array(DeliveryDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postDeliveriesHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({
        sales_order_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('受注ID'),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
      }),
      v.check((input) =>
        [
          'delivery_date',
          'customer_id',
          'billing_partner_id',
          'billing_creating_method_type',
          'collecting_partner_id',
          'collection_method_type',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    DeliveryRequestBaseSchema,
  ]),
  response: DeliveryMinimalResponseSchema,
})

export const getDeliveriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: DeliveryDetailSchema,
})

export const patchDeliveriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    DeliveryRequestBaseSchema,
    v.partial(
      v.strictObject({
        branch_no: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('枝番'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  ]),
  response: DeliveryMinimalResponseSchema,
})

export const postDeliveriesIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: DeliveryMinimalResponseSchema,
})

export const putDeliveriesIdDeliveryStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: DeliveryStatusChangeRequestSchema,
  response: DeliveryMinimalResponseSchema,
})

export const putDeliveriesIdAcceptanceStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: AcceptanceStatusChangeRequestSchema,
  response: DeliveryMinimalResponseSchema,
})

export const getSalesHandler = defineHandler({
  query: v.object({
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
    start_registered_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_registered_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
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
        v.metadata({ examples: ['2024-01-01'] }),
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
        v.metadata({ examples: ['2024-12-31'] }),
      ),
    ),
    start_revenue_recognition_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_revenue_recognition_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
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
    sales_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['S-2024-0001'] }))),
    billing_status: v.optional(
      v.pipe(
        v.picklist(['not_billed', 'billed', 'none']),
        v.metadata({ examples: ['not_billed'] }),
      ),
    ),
    collection_status: v.optional(
      v.pipe(
        v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
        v.metadata({ examples: ['not_settled'] }),
      ),
    ),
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
  response: v.strictObject({ sales: v.array(SaleDigestSchema), meta: PaginationMetaSchema }),
})

export const postSalesHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({
        sales_order_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('受注ID'),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        delivery_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('納品ID'),
            v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        billing_creating_method_type: BillingCreatingMethodTypeSchema,
      }),
      v.check((input) =>
        [
          'revenue_recognition_date',
          'customer_id',
          'billing_partner_id',
          'collecting_partner_id',
          'collection_method_type',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    SaleRequestBaseSchema,
  ]),
  response: SaleMinimalResponseSchema,
})

export const getSalesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: SaleDetailSchema,
})

export const patchSalesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    SaleRequestBaseSchema,
    v.partial(
      v.strictObject({
        invoice_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('請求書テンプレートID'),
          v.metadata({ examples: [10002] }),
        ),
      }),
    ),
  ]),
  response: SaleMinimalResponseSchema,
})

export const postSalesIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: SaleMinimalResponseSchema,
})

export const putSalesIdCollectionStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: SaleCollectionStatusChangeRequestSchema,
  response: SaleMinimalResponseSchema,
})

export const getPeriodicSalesHandler = defineHandler({
  query: v.object({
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
    start_recurrence_period: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_recurrence_period: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
      ),
    ),
    start_recorded_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 0,
            maximum: 2147483647,
            examples: [0],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    end_recorded_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 0,
            maximum: 2147483647,
            examples: [12],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [12] }),
      ),
    ),
    start_total_schedule_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 0,
            maximum: 2147483647,
            examples: [0],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    end_total_schedule_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 0,
            maximum: 2147483647,
            examples: [12],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [12] }),
      ),
    ),
    start_next_sales_on: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_next_sales_on: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
      ),
    ),
    start_last_revenue_recognition_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    ),
    end_last_revenue_recognition_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31'] }),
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
    periodic_sales_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PS-2024-0001'] }))),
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
  response: v.strictObject({
    periodic_sales: v.array(PeriodicSaleDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPeriodicSalesHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
        [
          'customer_id',
          'recurrence_rule',
          'billing_partner_id',
          'billing_creating_method_type',
          'collecting_partner_id',
          'collection_method_type',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    PeriodicSaleRequestBaseSchema,
  ]),
  response: PeriodicSaleMinimalResponseSchema,
})

export const getPeriodicSalesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: v.intersect([
    PeriodicSaleDigestSchema,
    v.object({
      total_amount_set: AmountSetSchema,
      each_amount_set: v.pipe(AmountSetSchema, v.description('定期売上額（単体）')),
      each_amount_set_rates: v.pipe(
        v.array(AmountSetRateSchema),
        v.description('定期売上単体の税率'),
      ),
      customer_order_no: v.pipe(
        v.nullable(v.string()),
        v.description('顧客注文No.'),
        v.metadata({ examples: ['PO-2025-001'] }),
      ),
      recurrence_rule: RecurrenceRuleSchema,
      next_sales_on: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('次回売上予定日'),
        v.metadata({ examples: ['2025-05-31'] }),
      ),
      lines: v.pipe(v.array(PeriodicSaleLineDetailSchema), v.description('定期売上明細リスト')),
      billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
      bills_on_rule: v.nullable(ScheduledDateRuleSchema),
      invoice_template_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('請求書テンプレート名称'),
          v.metadata({ examples: ['デフォルトテンプレート'] }),
        ),
      ),
      invoice_subject: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('請求書件名'),
          v.metadata({ examples: ['月額保守費用'] }),
        ),
      ),
      collects_on_rule: v.nullable(ScheduledDateRuleSchema),
      collection_method_type: CollectionMethodTypeWithNoneSchema,
    }),
  ]),
})

export const patchPeriodicSalesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    PeriodicSaleRequestBaseSchema,
    v.partial(
      v.strictObject({
        invoice_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('請求書テンプレートID'),
          v.metadata({ examples: [10002] }),
        ),
      }),
    ),
  ]),
  response: PeriodicSaleMinimalResponseSchema,
})

export const getPeriodicSalesIdSalesEntriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: v.strictObject({
    sales_entries: v.array(SalesEntrySchema),
    meta: PaginationMetaSchema,
  }),
})

export const postPeriodicSalesIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: PeriodicSaleMinimalResponseSchema,
})

export const getSalesSchedulesHandler = defineHandler({
  query: v.object({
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
  response: v.strictObject({
    sales_schedules: v.pipe(v.array(SalesScheduleDigestSchema), v.description('売上予定一覧')),
    meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
  }),
})

export const getSalesSchedulesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: SalesScheduleDetailSchema,
})

export const deleteSalesSchedulesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: SalesScheduleMinimalResponseSchema,
})

export const patchSalesSchedulesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([WithCompanyIdSchema, SalesScheduleUpdateParamsSchema]),
  response: SalesScheduleMinimalResponseSchema,
})

export const postSalesSchedulesIdActualizationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: SalesScheduleActualizationResultSchema,
})

export const getOtherCostsHandler = defineHandler({
  query: v.object({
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
  response: v.strictObject({
    other_costs: v.array(OtherCostDetailSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postOtherCostsHandler = defineHandler({
  json: v.intersect([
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
  response: OtherCostMinimalResponseSchema,
})

export const getOtherCostsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: OtherCostDetailSchema,
})

export const patchOtherCostsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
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
  response: OtherCostMinimalResponseSchema,
})

export const postOtherCostsIdRestorationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: OtherCostMinimalResponseSchema,
})

export const postOtherCostsIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: OtherCostMinimalResponseSchema,
})

export const getProcurementsHandler = defineHandler({
  query: v.object({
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
    start_registered_date: v.optional(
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
    end_registered_date: v.optional(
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
    start_procurement_date: v.optional(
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
    end_procurement_date: v.optional(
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
    'supplier_ids[]': v.optional(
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
    procurement_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PR-2024-0001'] }))),
    payment_status: v.optional(
      v.pipe(
        v.picklist(['not_settled', 'partially_settled', 'settled', 'none']),
        v.metadata({ examples: ['not_settled'] }),
      ),
    ),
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
  response: v.strictObject({
    procurements: v.array(ProcurementDigestSchema),
    meta: PaginationMetaSchema,
  }),
})

export const postProcurementsHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
        [
          'procurement_date',
          'supplier_id',
          'payments_on',
          'payment_method_type',
          'payment_partner_id',
          'lines',
        ].every((key) => Object.hasOwn(input, key)),
      ),
    ),
    ProcurementRequestBaseSchema,
  ]),
  response: ProcurementMinimalResponseSchema,
})

export const getProcurementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: ProcurementDetailSchema,
})

export const patchProcurementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([WithCompanyIdSchema, ProcurementUpdateRequestBodySchema]),
  response: ProcurementMinimalResponseSchema,
})

export const postProcurementsIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: ProcurementMinimalResponseSchema,
})

export const putProcurementsIdPaymentStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: ProcurementPaymentStatusChangeRequestSchema,
  response: ProcurementMinimalResponseSchema,
})

export const getAdvanceReceiptsHandler = defineHandler({
  query: v.object({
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
    advance_receipt_no: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: ['AR211212-00001'] }),
      ),
    ),
    start_advance_receipt_date: v.optional(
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
    end_advance_receipt_date: v.optional(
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
    start_registered_date: v.optional(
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
    end_registered_date: v.optional(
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
    billing_status: v.optional(
      v.pipe(
        v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
        v.metadata({ examples: ['not_billed'] }),
      ),
    ),
    collection_status: v.optional(
      v.pipe(
        v.picklist(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none']),
        v.metadata({ examples: ['not_settled'] }),
      ),
    ),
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
  response: v.strictObject({
    advance_receipts: v.pipe(v.array(AdvanceReceiptDigestSchema), v.description('前受金一覧')),
    meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
  }),
})

export const postAdvanceReceiptsHandler = defineHandler({
  json: v.intersect([
    WithCompanyIdSchema,
    v.pipe(
      v.strictObject({}),
      v.check((input) =>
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
    ),
    AdvanceReceiptRequestBaseSchema,
  ]),
  response: AdvanceReceiptMinimalResponseSchema,
})

export const getAdvanceReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  query: v.object({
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
  response: AdvanceReceiptDetailSchema,
})

export const patchAdvanceReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    v.partial(
      v.strictObject({
        account_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('勘定科目ID'),
          v.metadata({ examples: [12345] }),
        ),
        accounting_reporting_section_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
          v.metadata({ examples: [67890] }),
        ),
        advance_receipt_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('前受金発生日'),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
        business_id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.description('案件ID'),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        charge_employee_id: ChargeEmployeeIdSchema,
        charge_member_id: ChargeMemberIdSchema,
        customer_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854775808n),
          ),
          v.description('顧客の取引先ID'),
          v.metadata({ examples: [1001] }),
        ),
        customer_order_no: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('顧客注文No.'),
          v.metadata({ examples: ['C-PO-20211212-001'] }),
        ),
        internal_memo: InternalMemoSchema,
        internal_subject: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('前受金タイトル'),
          v.metadata({ examples: ['前受金サンプル案件'] }),
        ),
        item_tag_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('会計品目タグID'),
          v.metadata({ examples: [2001] }),
        ),
        lines: v.pipe(
          v.pipe(v.array(AdvanceReceiptBasicLineParamsSchema), v.minLength(1), v.maxLength(500)),
          v.description('明細リスト'),
        ),
        memo_tags: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(9223372036854775808n),
                ),
                v.metadata({ examples: [3001] }),
              ),
            ),
          ),
          v.description('メモタグID'),
        ),
        reporting_section_id: ReportingSectionIdSchema,
        segment_tag_1_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ1のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_2_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ2のID'),
          v.metadata({ examples: [12345] }),
        ),
        segment_tag_3_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(9223372036854775808n),
            ),
          ),
          v.description('セグメントタグ3のID'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  ]),
  response: AdvanceReceiptMinimalResponseSchema,
})

export const postAdvanceReceiptsIdCancellationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: WithCompanyIdSchema,
  response: AdvanceReceiptMinimalResponseSchema,
})

export const postAdvanceReceiptsIdReductionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    v.strictObject({
      revenue_recognition_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('売上日'),
        v.metadata({ examples: ['2024-01-31'] }),
      ),
      customer_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('顧客の取引先ID'),
        v.metadata({ examples: [1001] }),
      ),
      business_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('案件ID'),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('売上タイトル'),
          v.metadata({ examples: ['売上サンプル案件'] }),
        ),
      ),
      customer_order_no: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('顧客注文No.'),
          v.metadata({ examples: ['C-PO-20211212-001'] }),
        ),
      ),
      charge_employee_id: v.optional(ChargeEmployeeIdSchema),
      charge_member_id: v.optional(ChargeMemberIdSchema),
      reporting_section_id: v.optional(ReportingSectionIdSchema),
      internal_memo: v.optional(InternalMemoSchema),
      sales_order_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('受注ID'),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      ),
      delivery_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('納品ID'),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      ),
      lines: v.pipe(
        v.pipe(v.array(AdvanceReceiptReductionLineParamsSchema), v.minLength(1), v.maxLength(500)),
        v.description('明細リスト'),
      ),
    }),
  ]),
  response: AdvanceReceiptReductionResultSchema,
})

export const postAdvanceReceiptsIdPeriodicReductionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: v.intersect([
    WithCompanyIdSchema,
    v.strictObject({
      customer_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854775808n),
        ),
        v.description('顧客の取引先ID'),
        v.metadata({ examples: [1001] }),
      ),
      recurrence_rule: RecurrenceRuleSchema,
      business_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('案件ID'),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('定期売上タイトル'),
          v.metadata({ examples: ['サンプル案件定期売上の件'] }),
        ),
      ),
      customer_order_no: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description('顧客注文No.'),
          v.metadata({ examples: ['C-PO-20211212-001'] }),
        ),
      ),
      charge_employee_id: v.optional(ChargeEmployeeIdSchema),
      charge_member_id: v.optional(ChargeMemberIdSchema),
      reporting_section_id: v.optional(ReportingSectionIdSchema),
      internal_memo: v.optional(InternalMemoSchema),
      lines: v.pipe(
        v.pipe(v.array(AdvanceReceiptReductionLineParamsSchema), v.minLength(1)),
        v.description('明細リスト'),
      ),
    }),
  ]),
  response: AdvanceReceiptPeriodicReductionResultSchema,
})

export const putAdvanceReceiptsIdCollectionStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
  }),
  json: AdvanceReceiptCollectionStatusChangeRequestSchema,
  response: AdvanceReceiptMinimalResponseSchema,
})
