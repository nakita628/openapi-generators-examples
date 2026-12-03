import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EmployeeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '従業員ID', jsonSchemaExamples: [101] }),
    display_name: Schema.String.annotate({
      description: '従業員名',
      jsonSchemaExamples: ['田中太郎'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'display_name'].includes(key)),
    ),
  )
  .annotate({ description: '社内担当者' })

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'メンバーID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    display_name: Schema.String.annotate({
      description: 'メンバー名',
      jsonSchemaExamples: ['山田花子'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'display_name'].includes(key)),
    ),
  )
  .annotate({ description: '社内担当者' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const PartnerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '取引先ID', jsonSchemaExamples: [1001] }),
    name: Schema.String.annotate({
      description: '取引先名',
      jsonSchemaExamples: ['株式会社サンプル'],
    }),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '取引先コード',
        jsonSchemaExamples: ['P-001'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'code'].includes(key)),
  ),
)

export type Partner = Schema.Schema.Type<typeof PartnerSchema>

export const SalesProgressionSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '受注確度ID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
      name: Schema.String.annotate({ description: '受注確度名称', jsonSchemaExamples: ['B'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: '受注確度' })

export type SalesProgression = Schema.Schema.Type<typeof SalesProgressionSchema>

export const BusinessPhaseSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'フェーズID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
      name: Schema.String.annotate({
        description: 'フェーズ名称',
        jsonSchemaExamples: ['引き合い'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: '案件フェーズ' })

export type BusinessPhase = Schema.Schema.Type<typeof BusinessPhaseSchema>

export const ReportingSectionSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '部門ID', jsonSchemaExamples: [67890] }),
      name: Schema.String.annotate({ description: '部門名', jsonSchemaExamples: ['開発部'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: '担当部門' })

export type ReportingSection = Schema.Schema.Type<typeof ReportingSectionSchema>

export const BusinessDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '案件ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({ description: '案件名称', jsonSchemaExamples: ['サンプル案件'] }),
    business_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '案件登録日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    code: Schema.String.annotate({
      description: '案件コード',
      jsonSchemaExamples: ['B-0000000003'],
    }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    closed: Schema.Boolean.annotate({ description: 'ロック状態', jsonSchemaExamples: [false] }),
    customer: Schema.optionalKey(Schema.NullOr(PartnerSchema).annotate({ description: '顧客' })),
    sales_progression: Schema.optionalKey(SalesProgressionSchema),
    scheduled_completion_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '完了予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    completion_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '完了日', jsonSchemaExamples: ['2025-06-15'] }),
    ),
    business_phase: Schema.optionalKey(BusinessPhaseSchema),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'business_date',
        'charge_employee',
        'charge_member',
        'code',
        'canceled',
        'closed',
        'customer',
        'sales_progression',
        'scheduled_completion_date',
        'completion_date',
        'business_phase',
        'reporting_section',
        'registered_at',
        'registered_by',
        'registered_by_member',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
      ].includes(key),
    ),
  ),
)

export type BusinessDigest = Schema.Schema.Type<typeof BusinessDigestSchema>

export const PaginationMetaSchema = Schema.StructWithRest(
  Schema.Struct({
    limit_value: Schema.Number.check(
      Schema.isInt32(),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '現在の1ページあたりの件数', jsonSchemaExamples: [50] }),
    current_offset: Schema.Number.check(
      Schema.isInt32(),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '現在のオフセット件数', jsonSchemaExamples: [0] }),
    next_offset: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)),
      ).annotate({
        description: '次のオフセット（存在しない場合はnull）',
        jsonSchemaExamples: [50],
      }),
    ),
    prev_offset: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)),
      ).annotate({
        description: '前のオフセット（存在しない場合はnull）',
        jsonSchemaExamples: [0],
      }),
    ),
    total_count: Schema.Number.check(
      Schema.isInt32(),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '現在のフィルタ条件での総件数', jsonSchemaExamples: [200] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['limit_value', 'current_offset', 'next_offset', 'prev_offset', 'total_count'].includes(key),
    ),
  ),
)

export type PaginationMeta = Schema.Schema.Type<typeof PaginationMetaSchema>

export const ProductErrorSchema = Schema.Struct({
  status_code: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(400),
    Schema.isLessThanOrEqualTo(599),
  ).annotate({ description: 'HTTPステータスコード', jsonSchemaExamples: [404] }),
  errors: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        codes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['company_not_found'] }))
          .check(Schema.isMaxLength(1))
          .annotate({ description: 'エラーコード' }),
        messages: Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['事業所が見つかりませんでした。'] }),
        ).annotate({ description: 'エラーメッセージ' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['codes', 'messages'].includes(key)),
      ),
    ),
  )
    .check(Schema.isMaxLength(1))
    .annotate({ description: 'エラーの詳細' }),
}).annotate({ description: 'エラー' })

export type ProductError = Schema.Schema.Type<typeof ProductErrorSchema>

export const AuthErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'エラーメッセージ',
        jsonSchemaExamples: ['ログインをして下さい'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'エラーコード',
        jsonSchemaExamples: ['invalid_access_token'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'code'].includes(key)),
    ),
  )
  .annotate({ description: '認証エラー' })

export type AuthError = Schema.Schema.Type<typeof AuthErrorSchema>

export const WithCompanyIdSchema = Schema.StructWithRest(
  Schema.Struct({
    company_id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['company_id'].includes(key))),
)

export type WithCompanyId = Schema.Schema.Type<typeof WithCompanyIdSchema>

export const ChargeEmployeeIdSchema = Schema.NullOr(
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    ),
).annotate({
  description:
    '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
  jsonSchemaExamples: [101],
})

export type ChargeEmployeeId = Schema.Schema.Type<typeof ChargeEmployeeIdSchema>

export const ChargeMemberIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 26, {
      expected: 'a string of 26 characters',
    }),
  ),
).annotate({
  description:
    '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
})

export type ChargeMemberId = Schema.Schema.Type<typeof ChargeMemberIdSchema>

export const CustomerIdSchema = Schema.NullOr(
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    ),
).annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] })

export type CustomerId = Schema.Schema.Type<typeof CustomerIdSchema>

export const ReportingSectionIdSchema = Schema.NullOr(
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    ),
).annotate({
  description: '担当部門ID<br>\n※ 親部門のIDは指定できません',
  jsonSchemaExamples: [67890],
})

export type ReportingSectionId = Schema.Schema.Type<typeof ReportingSectionIdSchema>

export const InternalMemoSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ),
).annotate({ description: '社内メモ', jsonSchemaExamples: ['重要案件のため優先対応'] })

export type InternalMemo = Schema.Schema.Type<typeof InternalMemoSchema>

export const BusinessRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: '案件名称', jsonSchemaExamples: ['サンプル案件'] }),
    ),
    code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description:
          '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
        jsonSchemaExamples: ['B-0000000001'],
      }),
    ),
    business_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '案件登録日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    customer_id: Schema.optionalKey(CustomerIdSchema),
    prospect_sales_order: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
      .annotate({ description: '受注見込', jsonSchemaExamples: [6000000] }),
    sales_progression_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '受注確度ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    scheduled_completion_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '完了予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    completion_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '完了日', jsonSchemaExamples: ['2025-06-15'] }),
    ),
    business_phase_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description: '案件フェーズID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    common_business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description:
          '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            definition_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 26, {
                expected: 'a string of 26 characters',
              }),
            ).annotate({
              description: 'カスタム項目ID',
              jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            value: Schema.NullOr(Schema.Union([Schema.String, Schema.Number])).annotate({
              description: 'カスタム項目の値',
              jsonSchemaExamples: ['サンプル値'],
            }),
          }),
        ),
      ).annotate({
        description: 'カスタム項目',
        jsonSchemaExamples: [
          [
            { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM', value: 'PJ-123456' },
            { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN', value: 234 },
          ],
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'code',
        'business_date',
        'charge_employee_id',
        'charge_member_id',
        'customer_id',
        'prospect_sales_order',
        'sales_progression_id',
        'scheduled_completion_date',
        'completion_date',
        'business_phase_id',
        'reporting_section_id',
        'internal_memo',
        'common_business_id',
        'custom_fields',
      ].includes(key),
    ),
  ),
)

export type BusinessRequestBase = Schema.Schema.Type<typeof BusinessRequestBaseSchema>

export const BusinessMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '案件ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type BusinessMinimalResponse = Schema.Schema.Type<typeof BusinessMinimalResponseSchema>

export const CustomFieldPartnerValueSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('partner').annotate({
      description: 'マスタ型の種別',
      jsonSchemaExamples: ['partner'],
    }),
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '取引先ID', jsonSchemaExamples: [1001] }),
    name: Schema.String.annotate({
      description: '取引先名',
      jsonSchemaExamples: ['サンプル取引先'],
    }),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '取引先コード',
        jsonSchemaExamples: ['P-001'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'name', 'code'].includes(key)),
    ),
  )
  .annotate({ description: '取引先型カスタム項目の値' })

export type CustomFieldPartnerValue = Schema.Schema.Type<typeof CustomFieldPartnerValueSchema>

export const CustomFieldSectionValueSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('section').annotate({
      description: 'マスタ型の種別',
      jsonSchemaExamples: ['section'],
    }),
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '部門ID', jsonSchemaExamples: [67890] }),
    name: Schema.String.annotate({ description: '部門名', jsonSchemaExamples: ['サンプル部門'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ description: '部門型カスタム項目の値' })

export type CustomFieldSectionValue = Schema.Schema.Type<typeof CustomFieldSectionValueSchema>

export const CustomFieldMasterItemValueSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('master_item').annotate({
      description: 'マスタ型の種別',
      jsonSchemaExamples: ['master_item'],
    }),
    id: Schema.String.annotate({
      description: '商品ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({ description: '商品名', jsonSchemaExamples: ['サンプル商品'] }),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '商品コード',
        jsonSchemaExamples: ['I-001'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'name', 'code'].includes(key)),
    ),
  )
  .annotate({ description: '商品型カスタム項目の値' })

export type CustomFieldMasterItemValue = Schema.Schema.Type<typeof CustomFieldMasterItemValueSchema>

export const CustomFieldMemberValueSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('member').annotate({
      description: 'マスタ型の種別',
      jsonSchemaExamples: ['member'],
    }),
    id: Schema.String.annotate({
      description: 'メンバーID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({
      description: 'メンバー名',
      jsonSchemaExamples: ['サンプルメンバー'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'メンバー型カスタム項目の値' })

export type CustomFieldMemberValue = Schema.Schema.Type<typeof CustomFieldMemberValueSchema>

export const CustomFieldMasterValueSchema = Schema.Union([
  (() => {
    const M0 = CustomFieldPartnerValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('partner') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = CustomFieldSectionValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('section') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = CustomFieldMasterItemValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('master_item') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = CustomFieldMemberValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('member') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: 'マスタ型カスタム項目の値' })

export type CustomFieldMasterValue = Schema.Schema.Type<typeof CustomFieldMasterValueSchema>

export const CustomFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.NullOr(
      Schema.Union([Schema.String, Schema.Number, CustomFieldMasterValueSchema]),
    ).annotate({
      description:
        'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
      jsonSchemaExamples: ['サンプル値'],
    }),
    definition_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: 'カスタム項目定義ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    definition_name: Schema.String.annotate({
      description: 'カスタム項目定義名',
      jsonSchemaExamples: ['カスタム項目1'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'definition_id', 'definition_name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'カスタム項目' })

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const BusinessDetailSchema = (() => {
  const M0 = BusinessDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      common_business_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '案件マスタID（ULID形式）',
          jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
      ),
      actual_profit: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '粗利(実績)', jsonSchemaExamples: [1000000] }),
      ),
      sales_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '売上合計金額(税抜)', jsonSchemaExamples: [5000000] }),
      ),
      procurement_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '仕入合計金額(税抜)', jsonSchemaExamples: [3000000] }),
      ),
      other_cost_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: 'その他原価実績', jsonSchemaExamples: [1000000] }),
      ),
      prospect_sales_order: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '受注見込', jsonSchemaExamples: [6000000] }),
      ),
      prospect_purchase_order: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '発注見込', jsonSchemaExamples: [3500000] }),
      ),
      prospect_other_cost: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: 'その他費用見込', jsonSchemaExamples: [1200000] }),
      ),
      quotation_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '見積合計金額(税抜)', jsonSchemaExamples: [5500000] }),
      ),
      sales_order_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '受注合計金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      delivered_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '納品確定金額(税抜)', jsonSchemaExamples: [4800000] }),
      ),
      bill_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '請求合計金額(税抜)', jsonSchemaExamples: [4800000] }),
      ),
      purchase_order_totals_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '発注合計金額(税抜)', jsonSchemaExamples: [3200000] }),
      ),
      actual_other_cost: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: 'その他費用実績', jsonSchemaExamples: [900000] }),
      ),
      prospect_profit: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '粗利(見込)', jsonSchemaExamples: [1300000] }),
      ),
      budget_profit: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '受発注差額(税抜)', jsonSchemaExamples: [1500000] }),
      ),
      margin_actual_rate_percent: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ).annotate({ description: '粗利率実績', jsonSchemaExamples: [20.5] }),
      ),
      budget_total_labor_cost: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({
          description: '人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
          jsonSchemaExamples: [2000000],
        }),
      ),
      actual_total_labor_cost: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({
          description: '人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
          jsonSchemaExamples: [1800000],
        }),
      ),
      internal_memo: Schema.optionalKey(InternalMemoSchema),
      custom_fields: Schema.Array(CustomFieldSchema).annotate({
        description: 'カスタム項目一覧',
        jsonSchemaExamples: [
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
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'common_business_id',
          'actual_profit',
          'sales_totals_excluding_tax',
          'procurement_totals_excluding_tax',
          'other_cost_totals_excluding_tax',
          'prospect_sales_order',
          'prospect_purchase_order',
          'prospect_other_cost',
          'quotation_totals_excluding_tax',
          'sales_order_totals_excluding_tax',
          'delivered_totals_excluding_tax',
          'bill_totals_excluding_tax',
          'purchase_order_totals_excluding_tax',
          'actual_other_cost',
          'prospect_profit',
          'budget_profit',
          'margin_actual_rate_percent',
          'budget_total_labor_cost',
          'actual_total_labor_cost',
          'internal_memo',
          'custom_fields',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type BusinessDetail = Schema.Schema.Type<typeof BusinessDetailSchema>

export const ReportingSectionIdsSchema = Schema.Array(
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ jsonSchemaExamples: [67890] }),
)

export type ReportingSectionIds = Schema.Schema.Type<typeof ReportingSectionIdsSchema>

export const DatePeriodSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '開始日', jsonSchemaExamples: ['2025-04-01'] }),
    to: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '終了日', jsonSchemaExamples: ['2025-06-30'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['from', 'to'].includes(key))),
  )
  .annotate({ description: '発生予定期間' })

export type DatePeriod = Schema.Schema.Type<typeof DatePeriodSchema>

export const BusinessSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '案件ID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
      code: Schema.String.annotate({ description: '案件コード', jsonSchemaExamples: ['B-001'] }),
      name: Schema.String.annotate({ description: '案件名', jsonSchemaExamples: ['サンプル案件'] }),
      closed: Schema.Boolean.annotate({ description: 'ロック状態', jsonSchemaExamples: [false] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'code', 'name', 'closed'].includes(key)),
    ),
  ),
).annotate({ description: '案件' })

export type Business = Schema.Schema.Type<typeof BusinessSchema>

export const CostBudgetBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '原価予算ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    cost_budget_no: Schema.String.annotate({
      description: '原価予算No.',
      jsonSchemaExamples: ['CB-0001'],
    }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    type: Schema.Literals(['procurement', 'external_procurement', 'other_cost']).annotate({
      description:
        '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
      jsonSchemaExamples: ['procurement'],
    }),
    amount_excluding_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
        Schema.isLessThanOrEqualToBigInt(999999999999n),
      )
      .annotate({ description: '税抜金額', jsonSchemaExamples: [100000] }),
    date_period: DatePeriodSchema,
    business: Schema.optionalKey(BusinessSchema),
    memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '備考',
        jsonSchemaExamples: ['備考テキスト'],
      }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'cost_budget_no',
        'canceled',
        'type',
        'amount_excluding_tax',
        'date_period',
        'business',
        'memo',
        'reporting_section',
        'charge_employee',
        'charge_member',
        'registered_by',
        'registered_by_member',
        'last_updated_by',
        'last_updated_by_member',
        'registered_at',
        'last_updated_at',
      ].includes(key),
    ),
  ),
)

export type CostBudgetBase = Schema.Schema.Type<typeof CostBudgetBaseSchema>

export const MasterItemDetailSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '商品ID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
      code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '商品コード',
          jsonSchemaExamples: ['P-001'],
        }),
      ),
      name: Schema.String.annotate({
        description: '商品名',
        jsonSchemaExamples: ['パンフレットA4'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'code', 'name'].includes(key)),
    ),
  ),
).annotate({ description: '商品情報' })

export type MasterItemDetail = Schema.Schema.Type<typeof MasterItemDetailSchema>

export const DealLineTypeDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({
      description: '明細取引タイプ名',
      jsonSchemaExamples: ['課税売上10%'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: '明細取引タイプ' })

export type DealLineTypeDetail = Schema.Schema.Type<typeof DealLineTypeDetailSchema>

export const TaxTypeDetailSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      code: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)).annotate({
        description: '税区分コード<br>※freee会計 APIで参照可能な税区分のコードです',
        jsonSchemaExamples: [10],
      }),
      name: Schema.String.annotate({
        description: '税区分名',
        jsonSchemaExamples: ['課税売上10%'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
  ),
).annotate({ description: '税区分' })

export type TaxTypeDetail = Schema.Schema.Type<typeof TaxTypeDetailSchema>

export const AccountItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '勘定科目ID', jsonSchemaExamples: [12345] }),
    name: Schema.String.annotate({ description: '勘定科目名', jsonSchemaExamples: ['仕入高'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: '勘定科目' })

export type AccountItem = Schema.Schema.Type<typeof AccountItemSchema>

export const MemoTagDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: 'メモタグID', jsonSchemaExamples: [3001] }),
    name: Schema.String.annotate({ description: 'メモタグ名', jsonSchemaExamples: ['重要案件'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'メモタグ' })

export type MemoTagDetail = Schema.Schema.Type<typeof MemoTagDetailSchema>

export const ItemTagDetailSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '会計品目タグID', jsonSchemaExamples: [2001] }),
      name: Schema.String.annotate({
        description: '会計品目タグ名',
        jsonSchemaExamples: ['印刷物'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: '会計品目タグ' })

export type ItemTagDetail = Schema.Schema.Type<typeof ItemTagDetailSchema>

export const SegmentTagSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: 'セグメントタグID', jsonSchemaExamples: [12345] }),
      name: Schema.String.annotate({
        description: 'セグメントタグ名',
        jsonSchemaExamples: ['プロジェクトA'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: 'セグメントタグ' })

export type SegmentTag = Schema.Schema.Type<typeof SegmentTagSchema>

export const AccountingReportingSectionDetailSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '部門ID', jsonSchemaExamples: [1001] }),
      name: Schema.String.annotate({ description: '部門名', jsonSchemaExamples: ['営業部'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: '会計計上部門' })

export type AccountingReportingSectionDetail = Schema.Schema.Type<
  typeof AccountingReportingSectionDetailSchema
>

export const ProcurementCostBudgetSchema = (() => {
  const M0 = CostBudgetBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('procurement')),
      supplier: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '仕入先' }),
      ),
      payment_partner: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '支払先' }),
      ),
      master_item: Schema.optionalKey(MasterItemDetailSchema.annotate({ description: '商品' })),
      deal_line_type: DealLineTypeDetailSchema.annotate({ description: '明細取引タイプ' }),
      quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [10] }),
      uom_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
      ),
      unit_price: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-999999999999),
        Schema.isLessThanOrEqualTo(999999999999),
      ).annotate({ description: '単価', jsonSchemaExamples: [1000] }),
      tax_division: TaxTypeDetailSchema.annotate({ description: '税区分' }),
      account_item: AccountItemSchema.annotate({ description: '勘定科目' }),
      memo_tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(MemoTagDetailSchema)).annotate({ description: 'メモタグ' }),
      ),
      item_tag: Schema.optionalKey(
        Schema.NullOr(ItemTagDetailSchema).annotate({ description: '会計品目タグ' }),
      ),
      segment_tag_1: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ1' }),
      ),
      segment_tag_2: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ2' }),
      ),
      segment_tag_3: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ3' }),
      ),
      accounting_reporting_section: Schema.optionalKey(
        AccountingReportingSectionDetailSchema.annotate({ description: '会計計上部門' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'supplier',
          'payment_partner',
          'master_item',
          'deal_line_type',
          'quantity',
          'uom_name',
          'unit_price',
          'tax_division',
          'account_item',
          'memo_tags',
          'item_tag',
          'segment_tag_1',
          'segment_tag_2',
          'segment_tag_3',
          'accounting_reporting_section',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '原価予算 (仕入)' })

export type ProcurementCostBudget = Schema.Schema.Type<typeof ProcurementCostBudgetSchema>

export const BasicCostBudgetSchema = (() => {
  const M0 = CostBudgetBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['external_procurement', 'other_cost'])),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '原価予算 (外部仕入・その他原価)' })

export type BasicCostBudget = Schema.Schema.Type<typeof BasicCostBudgetSchema>

export const CostBudgetDetailSchema = Schema.Union([
  (() => {
    const M0 = BasicCostBudgetSchema
    const M1 = Schema.Struct({ type: Schema.Literals(['external_procurement', 'other_cost']) })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = ProcurementCostBudgetSchema
    const M1 = Schema.Struct({ type: Schema.Literal('procurement') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '原価予算詳細' })

export type CostBudgetDetail = Schema.Schema.Type<typeof CostBudgetDetailSchema>

export const CostBudgetRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    period_from_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '期間開始日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    period_to_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '期間終了日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '備考',
        jsonSchemaExamples: ['備考テキスト'],
      }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(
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
      ).annotate({ description: '担当部門ID', jsonSchemaExamples: [1] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'business_id',
          'period_from_date',
          'period_to_date',
          'memo',
          'charge_employee_id',
          'charge_member_id',
          'reporting_section_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '原価予算リクエスト共通' })

export type CostBudgetRequestBase = Schema.Schema.Type<typeof CostBudgetRequestBaseSchema>

export const ProcurementCostBudgetRequestPropertiesSchema = Schema.Struct({
  supplier_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ).annotate({ description: '仕入先の取引先ID', jsonSchemaExamples: [1001] }),
  ),
  payment_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ).annotate({ description: '支払先の取引先ID', jsonSchemaExamples: [1002] }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-99999999),
      Schema.isLessThanOrEqualTo(99999999),
    ).annotate({ description: '数量', jsonSchemaExamples: [10] }),
  ),
  unit_price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-999999999999),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [10] }),
  ),
  uom_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
  ),
  master_item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ),
    ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
  ),
  deal_line_type_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ).annotate({ description: '会計計上部門ID', jsonSchemaExamples: [1] }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ).annotate({ description: '会計品目タグID', jsonSchemaExamples: [2001] }),
  ),
  memo_tag_ids: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ).annotate({ description: 'セグメントタグ3のID', jsonSchemaExamples: [12345] }),
  ),
}).annotate({ description: '原価予算リクエスト 仕入固有プロパティ' })

export type ProcurementCostBudgetRequestProperties = Schema.Schema.Type<
  typeof ProcurementCostBudgetRequestPropertiesSchema
>

export const ProcurementCostBudgetCreateRequestSchema = (() => {
  const M0 = CostBudgetRequestBaseSchema
  const M1 = ProcurementCostBudgetRequestPropertiesSchema
  const M2 = Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('procurement') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['period_from_date', 'period_to_date', 'quantity', 'unit_price', 'deal_line_type_id'].every(
        (key) => Object.hasOwn(input, key),
      ),
    ),
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '原価予算登録リクエスト (仕入)' })

export type ProcurementCostBudgetCreateRequest = Schema.Schema.Type<
  typeof ProcurementCostBudgetCreateRequestSchema
>

export const BasicCostBudgetRequestPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    amount_excluding_tax: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        )
        .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount_excluding_tax'].includes(key)),
    ),
  )
  .annotate({ description: '原価予算リクエスト 外部仕入・その他原価固有プロパティ' })

export type BasicCostBudgetRequestProperties = Schema.Schema.Type<
  typeof BasicCostBudgetRequestPropertiesSchema
>

export const BasicCostBudgetCreateRequestSchema = (() => {
  const M0 = CostBudgetRequestBaseSchema
  const M1 = BasicCostBudgetRequestPropertiesSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.Literals(['external_procurement', 'other_cost']) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['period_from_date', 'period_to_date', 'amount_excluding_tax'].every((key) =>
        Object.hasOwn(input, key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '原価予算登録リクエスト (外部仕入・その他原価)' })

export type BasicCostBudgetCreateRequest = Schema.Schema.Type<
  typeof BasicCostBudgetCreateRequestSchema
>

export const CostBudgetCreateRequestDetailSchema = Schema.Union([
  (() => {
    const M0 = BasicCostBudgetCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literals(['external_procurement', 'other_cost']) })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = ProcurementCostBudgetCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('procurement') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '原価予算登録リクエスト' })

export type CostBudgetCreateRequestDetail = Schema.Schema.Type<
  typeof CostBudgetCreateRequestDetailSchema
>

export const CostBudgetMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '原価予算ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
    ),
  )
  .annotate({ description: '原価予算登録・更新・取消のレスポンス' })

export type CostBudgetMinimalResponse = Schema.Schema.Type<typeof CostBudgetMinimalResponseSchema>

export const BusinessPhase2Schema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({ description: '名称', jsonSchemaExamples: ['引き合い'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type BusinessPhase2 = Schema.Schema.Type<typeof BusinessPhase2Schema>

export const SalesProgression2Schema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    name: Schema.String.annotate({ description: '名称', jsonSchemaExamples: ['A'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type SalesProgression2 = Schema.Schema.Type<typeof SalesProgression2Schema>

export const MasterItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    code: Schema.String.annotate({ description: '商品コード', jsonSchemaExamples: ['ITEM-001'] }),
    name: Schema.String.annotate({ description: '商品名', jsonSchemaExamples: ['サンプル商品'] }),
    display_name: Schema.String.annotate({
      description: '表示名',
      jsonSchemaExamples: ['サンプル商品（表示用）'],
    }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    ),
    tax_code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)),
      ).annotate({ description: '税区分', jsonSchemaExamples: [128] }),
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
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ),
      ).annotate({ description: '会計品目タグID', jsonSchemaExamples: [2001] }),
    ),
    memo_tag_ids: Schema.Array(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ jsonSchemaExamples: [3001] }),
    ).annotate({ description: 'メモタグID' }),
    quantity: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: '標準数量', jsonSchemaExamples: [10] }),
    ),
    account_item_id: Schema.optionalKey(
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
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ),
      ).annotate({ description: '勘定科目ID', jsonSchemaExamples: [12345] }),
    ),
    reduced: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: '軽減税率対象フラグ',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'code',
        'name',
        'display_name',
        'uom_name',
        'unit_price',
        'tax_code',
        'item_tag_id',
        'memo_tag_ids',
        'quantity',
        'account_item_id',
        'reduced',
      ].includes(key),
    ),
  ),
)

export type MasterItem = Schema.Schema.Type<typeof MasterItemSchema>

export const DealLineTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'コード',
        jsonSchemaExamples: ['LT-0000000001'],
      }),
    ),
    name: Schema.String.annotate({ description: '名称', jsonSchemaExamples: ['課税売上'] }),
    type: Schema.Literals(['sales', 'procurement']).annotate({
      description: '利用区分',
      jsonSchemaExamples: ['sales'],
    }),
    account_item_id: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '勘定科目ID', jsonSchemaExamples: [12345] }),
    tax_code: Schema.Number.check(
      Schema.isInt32(),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '税区分', jsonSchemaExamples: [128] }),
    reduced: Schema.Boolean.annotate({
      description: '軽減税率対象フラグ',
      jsonSchemaExamples: [false],
    }),
    is_default: Schema.Boolean.annotate({ description: '既定フラグ', jsonSchemaExamples: [false] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'code',
        'name',
        'type',
        'account_item_id',
        'tax_code',
        'reduced',
        'is_default',
      ].includes(key),
    ),
  ),
)

export type DealLineType = Schema.Schema.Type<typeof DealLineTypeSchema>

export const Employee2Schema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID',
      jsonSchemaExamples: [101],
    }),
    num: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '従業員番号',
        jsonSchemaExamples: ['A001'],
      }),
    ),
    display_name: Schema.String.annotate({
      description: '表示名',
      jsonSchemaExamples: ['山田太郎'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'num', 'display_name'].includes(key)),
  ),
)

export type Employee2 = Schema.Schema.Type<typeof Employee2Schema>

export const MasterMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'メンバーID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    num: Schema.String.annotate({
      description: '従業員番号。未設定の場合は空文字。',
      jsonSchemaExamples: ['A001'],
    }),
    display_name: Schema.String.annotate({
      description:
        '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
      jsonSchemaExamples: ['山田太郎'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'num', 'display_name'].includes(key)),
  ),
)

export type MasterMember = Schema.Schema.Type<typeof MasterMemberSchema>

export const CustomFieldDefinitionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'カスタム項目定義のID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    key: Schema.String.annotate({
      description: 'カスタム項目定義のキー',
      jsonSchemaExamples: ['custom_field_001'],
    }),
    display_name: Schema.String.annotate({
      description: '表示名',
      jsonSchemaExamples: ['プロジェクトコード'],
    }),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
      jsonSchemaExamples: ['text'],
    }),
    required: Schema.Boolean.annotate({
      description: '必須項目かどうか',
      jsonSchemaExamples: [false],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '項目の説明',
        jsonSchemaExamples: ['プロジェクトを識別するためのコード'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'key', 'display_name', 'type', 'required', 'description'].includes(key),
    ),
  ),
)

export type CustomFieldDefinitionBase = Schema.Schema.Type<typeof CustomFieldDefinitionBaseSchema>

export const TextCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.Literal('text').annotate({ jsonSchemaExamples: ['text'] }) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type TextCustomFieldDefinition = Schema.Schema.Type<typeof TextCustomFieldDefinitionSchema>

export const TextareaCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('textarea').annotate({ jsonSchemaExamples: ['textarea'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type TextareaCustomFieldDefinition = Schema.Schema.Type<
  typeof TextareaCustomFieldDefinitionSchema
>

export const AmountCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.Literal('amount').annotate({ jsonSchemaExamples: ['amount'] }) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type AmountCustomFieldDefinition = Schema.Schema.Type<
  typeof AmountCustomFieldDefinitionSchema
>

export const QuantityCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('quantity').annotate({ jsonSchemaExamples: ['quantity'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type QuantityCustomFieldDefinition = Schema.Schema.Type<
  typeof QuantityCustomFieldDefinitionSchema
>

export const NumberCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('number').annotate({ jsonSchemaExamples: ['number'] }),
      unit: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'unit'].includes(key))),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type NumberCustomFieldDefinition = Schema.Schema.Type<
  typeof NumberCustomFieldDefinitionSchema
>

export const DateCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.Literal('date').annotate({ jsonSchemaExamples: ['date'] }) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type DateCustomFieldDefinition = Schema.Schema.Type<typeof DateCustomFieldDefinitionSchema>

export const EnumCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('enum').annotate({ jsonSchemaExamples: ['enum'] }),
      enumerations: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'ID',
              jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
            }),
            name: Schema.String.annotate({
              description: '表示名',
              jsonSchemaExamples: ['オプション1'],
            }),
            usable: Schema.Boolean.annotate({
              description:
                '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
              jsonSchemaExamples: [true],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'usable'].includes(key)),
          ),
        ),
      ).annotate({ description: '選択肢' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'enumerations'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type EnumCustomFieldDefinition = Schema.Schema.Type<typeof EnumCustomFieldDefinitionSchema>

export const PartnerCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('partner').annotate({ jsonSchemaExamples: ['partner'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type PartnerCustomFieldDefinition = Schema.Schema.Type<
  typeof PartnerCustomFieldDefinitionSchema
>

export const SectionCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('section').annotate({ jsonSchemaExamples: ['section'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SectionCustomFieldDefinition = Schema.Schema.Type<
  typeof SectionCustomFieldDefinitionSchema
>

export const MasterItemCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('master_item').annotate({ jsonSchemaExamples: ['master_item'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type MasterItemCustomFieldDefinition = Schema.Schema.Type<
  typeof MasterItemCustomFieldDefinitionSchema
>

export const MemberCustomFieldDefinitionSchema = (() => {
  const M0 = CustomFieldDefinitionBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.Literal('member').annotate({ jsonSchemaExamples: ['member'] }) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type MemberCustomFieldDefinition = Schema.Schema.Type<
  typeof MemberCustomFieldDefinitionSchema
>

export const CustomFieldDefinitionSchema = Schema.Union([
  (() => {
    const M0 = TextCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextareaCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('textarea') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = AmountCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('amount') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = QuantityCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('quantity') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = NumberCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('number') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = DateCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('date') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = EnumCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('enum') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = PartnerCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('partner') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = SectionCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('section') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = MasterItemCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('master_item') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = MemberCustomFieldDefinitionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('member') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
])

export type CustomFieldDefinition = Schema.Schema.Type<typeof CustomFieldDefinitionSchema>

export const ProcurementStatusSchema = Schema.Literals([
  'not_sold',
  'partially_sold',
  'sold',
]).annotate({
  description: '仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
  jsonSchemaExamples: ['not_sold'],
})

export type ProcurementStatus = Schema.Schema.Type<typeof ProcurementStatusSchema>

export const PaymentStatusSchema = Schema.Literals([
  'none',
  'not_settled',
  'partially_settled',
  'settled',
]).annotate({
  description:
    '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
  jsonSchemaExamples: ['not_settled'],
})

export type PaymentStatus = Schema.Schema.Type<typeof PaymentStatusSchema>

export const PaymentMethodTypeSchema = Schema.Literals([
  'transfer',
  'cash',
  'bill_payable',
]).annotate({
  description: '支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)',
  jsonSchemaExamples: ['transfer'],
})

export type PaymentMethodType = Schema.Schema.Type<typeof PaymentMethodTypeSchema>

export const AmountSetSchema = Schema.StructWithRest(
  Schema.Struct({
    excluding_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
        Schema.isLessThanOrEqualToBigInt(999999999999n),
      )
      .annotate({ description: '税抜金額', jsonSchemaExamples: [100000] }),
    tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
        Schema.isLessThanOrEqualToBigInt(999999999999n),
      )
      .annotate({ description: '税額', jsonSchemaExamples: [10000] }),
    including_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
        Schema.isLessThanOrEqualToBigInt(999999999999n),
      )
      .annotate({ description: '税込金額', jsonSchemaExamples: [110000] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['excluding_tax', 'tax', 'including_tax'].includes(key)),
    ),
  )
  .annotate({ description: '金額セット' })

export type AmountSet = Schema.Schema.Type<typeof AmountSetSchema>

export const PurchaseOrderDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '発注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    business: Schema.optionalKey(BusinessSchema),
    purchase_order_no: Schema.String.annotate({
      description: '発注No.',
      jsonSchemaExamples: ['PO211212-00001'],
    }),
    branch_no: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '枝番',
        jsonSchemaExamples: [1],
      }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '発注タイトル', jsonSchemaExamples: ['サンプル案件発注の件'] }),
    ),
    purchase_order_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '発注日', jsonSchemaExamples: ['2025-04-01'] }),
    procurements_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '仕入予定日', jsonSchemaExamples: ['2025-05-01'] }),
    ),
    supplier: PartnerSchema.annotate({ description: '仕入先' }),
    is_qualified_invoice_issuer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        jsonSchemaExamples: [true],
      }),
    ),
    delivery_deadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '納品期限日', jsonSchemaExamples: ['2025-06-01'] }),
    ),
    delivery_location: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品場所', jsonSchemaExamples: ['東京都渋谷区'] }),
    ),
    purchase_order_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '発注書の備考欄に掲載する内容',
        jsonSchemaExamples: ['発注書備考'],
      }),
    ),
    issued: Schema.Boolean.annotate({ description: '送付ステータス', jsonSchemaExamples: [false] }),
    issued_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '送付日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    purchase_order_template: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Union([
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
                Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
              )
              .annotate({ description: '発注書テンプレートID', jsonSchemaExamples: [10001] }),
            name: Schema.String.annotate({
              description: '発注書テンプレート名称',
              jsonSchemaExamples: ['デフォルトテンプレート'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
          ),
        ),
      ).annotate({ description: '発注書テンプレート' }),
    ),
    purchase_order_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '発注書件名', jsonSchemaExamples: ['サンプル案件発注の件'] }),
    ),
    procurement_status: ProcurementStatusSchema.annotate({ description: '仕入ステータス' }),
    recorded_procurement_amount_excluding_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '仕入計上済金額(税抜)', jsonSchemaExamples: [50000] }),
    remaining_procurement_amount_excluding_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '仕入残金額(税抜)', jsonSchemaExamples: [50000] }),
    payment_status: PaymentStatusSchema.annotate({ description: '支払ステータス' }),
    payments_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '支払予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    payment_method_type: PaymentMethodTypeSchema.annotate({ description: '支払方法' }),
    payment_partner: PartnerSchema.annotate({ description: '支払先' }),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'canceled',
        'registered_by',
        'registered_by_member',
        'registered_at',
        'last_updated_by',
        'last_updated_by_member',
        'last_updated_at',
        'business',
        'purchase_order_no',
        'branch_no',
        'internal_subject',
        'purchase_order_date',
        'procurements_on',
        'supplier',
        'is_qualified_invoice_issuer',
        'delivery_deadline',
        'delivery_location',
        'purchase_order_note',
        'issued',
        'issued_on',
        'purchase_order_template',
        'purchase_order_subject',
        'procurement_status',
        'recorded_procurement_amount_excluding_tax',
        'remaining_procurement_amount_excluding_tax',
        'payment_status',
        'payments_on',
        'payment_method_type',
        'payment_partner',
        'charge_employee',
        'charge_member',
        'reporting_section',
        'internal_memo',
        'amount_set',
        'amount_of_withholding_tax',
      ].includes(key),
    ),
  ),
)

export type PurchaseOrderDigest = Schema.Schema.Type<typeof PurchaseOrderDigestSchema>

export const DefaultTitleSchema = Schema.NullOr(
  Schema.Literals(['none', 'to_person', 'to_organization']),
).annotate({ description: '敬称区分 (なし: none, 様: to_person, 御中: to_organization)' })

export type DefaultTitle = Schema.Schema.Type<typeof DefaultTitleSchema>

export const RecipientAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    official_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '正式名称',
        jsonSchemaExamples: ['株式会社サンプル'],
      }),
    ),
    default_title: Schema.optionalKey(
      Schema.NullOr(DefaultTitleSchema).annotate({ description: '敬称' }),
    ),
    zipcode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '郵便番号',
        jsonSchemaExamples: ['150-0001'],
      }),
    ),
    prefecture_code: Schema.optionalKey(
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
          ),
      ).annotate({
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
        jsonSchemaExamples: [12],
      }),
    ),
    street_name1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '住所1',
        jsonSchemaExamples: ['渋谷区神宮前1-1-1'],
      }),
    ),
    street_name2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '住所2',
        jsonSchemaExamples: ['サンプルビル3F'],
      }),
    ),
    contact_department: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '連絡先部署',
        jsonSchemaExamples: ['営業部'],
      }),
    ),
    contact_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '連絡先名',
        jsonSchemaExamples: ['山田太郎'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'official_name',
          'default_title',
          'zipcode',
          'prefecture_code',
          'street_name1',
          'street_name2',
          'contact_department',
          'contact_name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '宛先' })

export type RecipientAddress = Schema.Schema.Type<typeof RecipientAddressSchema>

export const LineTypeSchema = Schema.Literals(['basic', 'text']).annotate({
  description: '明細種別',
})

export type LineType = Schema.Schema.Type<typeof LineTypeSchema>

export const BasicLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    line_type: LineTypeSchema,
    master_item_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    deal_line_type_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({ description: '摘要', jsonSchemaExamples: ['パンフレットデザイン料'] }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-999999999999),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [1000] }),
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
    withholding_enabled: Schema.Boolean.annotate({
      description: '源泉徴収税対象明細かどうか',
      jsonSchemaExamples: [false],
    }),
    is_manual_tax_entry: Schema.Boolean.annotate({
      description: '税の手動入力を行うかどうか',
      jsonSchemaExamples: [false],
    }),
    tax: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
            Schema.isLessThanOrEqualToBigInt(999999999999n),
          ),
      ).annotate({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        jsonSchemaExamples: [10000],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_type',
          'master_item_id',
          'deal_line_type_id',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'accounting_reporting_section_id',
          'item_tag_id',
          'memo_tags',
          'withholding_enabled',
          'is_manual_tax_entry',
          'tax',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '通常明細パラメータ' })

export type BasicLineParams = Schema.Schema.Type<typeof BasicLineParamsSchema>

export const TextLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    line_type: LineTypeSchema.annotate({ jsonSchemaExamples: ['text'] }),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'テキスト行', jsonSchemaExamples: ['備考：特急料金が含まれます'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['line_type', 'text'].includes(key)),
    ),
  )
  .annotate({ description: 'テキスト明細パラメータ' })

export type TextLineParams = Schema.Schema.Type<typeof TextLineParamsSchema>

export const PurchaseOrderLineParamsSchema = Schema.Union([
  (() => {
    const M0 = BasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type PurchaseOrderLineParams = Schema.Schema.Type<typeof PurchaseOrderLineParamsSchema>

export const PurchaseOrderRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '発注タイトル', jsonSchemaExamples: ['サンプル案件発注の件'] }),
    ),
    purchase_order_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '発注日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    procurements_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '仕入予定日', jsonSchemaExamples: ['2025-05-01'] }),
    ),
    supplier_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '仕入先の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    is_qualified_invoice_issuer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        jsonSchemaExamples: [true],
      }),
    ),
    delivery_deadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '納品期限日', jsonSchemaExamples: ['2025-05-15'] }),
    ),
    delivery_location: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品場所', jsonSchemaExamples: ['東京都渋谷区'] }),
    ),
    purchase_order_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '発注書の備考欄に記載する内容',
        jsonSchemaExamples: ['納期厳守でお願いします'],
      }),
    ),
    purchase_order_template_id: Schema.optionalKey(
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
      ).annotate({ description: '発注書テンプレートID', jsonSchemaExamples: [10001] }),
    ),
    purchase_order_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '発注書件名', jsonSchemaExamples: ['サンプル案件発注の件'] }),
    ),
    recipient_address: Schema.optionalKey(RecipientAddressSchema),
    payments_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '支払予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    payment_method_type: Schema.optionalKey(
      PaymentMethodTypeSchema.annotate({ description: '支払方法' }),
    ),
    payment_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '支払先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(PurchaseOrderLineParamsSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(500))
        .annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'business_id',
        'internal_subject',
        'purchase_order_date',
        'procurements_on',
        'supplier_id',
        'is_qualified_invoice_issuer',
        'delivery_deadline',
        'delivery_location',
        'purchase_order_note',
        'purchase_order_template_id',
        'purchase_order_subject',
        'recipient_address',
        'payments_on',
        'payment_method_type',
        'payment_partner_id',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type PurchaseOrderRequestBase = Schema.Schema.Type<typeof PurchaseOrderRequestBaseSchema>

export const PurchaseOrderMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '発注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type PurchaseOrderMinimalResponse = Schema.Schema.Type<
  typeof PurchaseOrderMinimalResponseSchema
>

export const AmountSetRateSchema = Schema.StructWithRest(
  Schema.Struct({
    rate: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '税率', jsonSchemaExamples: [10] }),
    reduced: Schema.Boolean.annotate({
      description: '軽減税率フラグ',
      jsonSchemaExamples: [false],
    }),
    amount_set: AmountSetSchema,
    amount_of_deductible_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '控除可能税額', jsonSchemaExamples: [5000] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['rate', 'reduced', 'amount_set', 'amount_of_deductible_tax'].includes(key),
      ),
    ),
  )
  .annotate({ description: '税率を含む金額セット' })

export type AmountSetRate = Schema.Schema.Type<typeof AmountSetRateSchema>

export const BasicLineDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    line_no: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)).annotate(
      { description: '明細行番号', jsonSchemaExamples: [1] },
    ),
    line_type: LineTypeSchema,
    master_item: Schema.optionalKey(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '摘要',
        jsonSchemaExamples: ['パンフレットデザイン料'],
      }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: Schema.optionalKey(TaxTypeDetailSchema),
    accounting_reporting_section: Schema.optionalKey(AccountingReportingSectionDetailSchema),
    item_tag: Schema.optionalKey(ItemTagDetailSchema),
    memo_tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MemoTagDetailSchema)).annotate({ description: 'メモタグ' }),
    ),
    withholding_enabled: Schema.Boolean.annotate({
      description: '源泉徴収税対象明細かどうか',
      jsonSchemaExamples: [false],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_no',
          'line_type',
          'master_item',
          'deal_line_type',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'amount_set',
          'tax_type',
          'accounting_reporting_section',
          'item_tag',
          'memo_tags',
          'withholding_enabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '通常明細詳細' })

export type BasicLineDetail = Schema.Schema.Type<typeof BasicLineDetailSchema>

export const TextLineDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    line_no: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)).annotate(
      { description: '明細行番号', jsonSchemaExamples: [1] },
    ),
    line_type: LineTypeSchema.annotate({ jsonSchemaExamples: ['text'] }),
    text: Schema.String.annotate({
      description: 'テキスト行',
      jsonSchemaExamples: ['備考：特急料金が含まれます'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['line_no', 'line_type', 'text'].includes(key)),
    ),
  )
  .annotate({ description: 'テキスト明細詳細' })

export type TextLineDetail = Schema.Schema.Type<typeof TextLineDetailSchema>

export const PurchaseOrderLineDetailSchema = Schema.Union([
  (() => {
    const M0 = BasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細詳細' })

export type PurchaseOrderLineDetail = Schema.Schema.Type<typeof PurchaseOrderLineDetailSchema>

export const PurchaseOrderDetailSchema = (() => {
  const M0 = PurchaseOrderDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      recipient_address: RecipientAddressSchema,
      lines: Schema.Array(PurchaseOrderLineDetailSchema).annotate({ description: '明細リスト' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount_set_rates', 'recipient_address', 'lines'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '発注詳細' })

export type PurchaseOrderDetail = Schema.Schema.Type<typeof PurchaseOrderDetailSchema>

export const QuotationStatusSchema = Schema.Literals([
  'unanswered',
  'order_received',
  'order_lost',
]).annotate({
  description: '見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)',
  jsonSchemaExamples: ['unanswered'],
})

export type QuotationStatus = Schema.Schema.Type<typeof QuotationStatusSchema>

export const DeliveryProgressSchema = Schema.Literals([
  'not_delivered',
  'partially_delivered',
  'delivered',
]).annotate({
  description:
    '納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)',
  jsonSchemaExamples: ['not_delivered'],
})

export type DeliveryProgress = Schema.Schema.Type<typeof DeliveryProgressSchema>

export const DeliveryIssueProgressSchema = Schema.Literals([
  'not_issued',
  'partially_issued',
  'issued',
]).annotate({
  description: '納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)',
  jsonSchemaExamples: ['not_issued'],
})

export type DeliveryIssueProgress = Schema.Schema.Type<typeof DeliveryIssueProgressSchema>

export const SalesStatusSchema = Schema.Literals(['not_sold', 'partially_sold', 'sold']).annotate({
  description: '売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
  jsonSchemaExamples: ['not_sold'],
})

export type SalesStatus = Schema.Schema.Type<typeof SalesStatusSchema>

export const BillingStatusSchema = Schema.Literals([
  'not_billed',
  'partially_billed',
  'billed',
  'none',
]).annotate({
  description:
    '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
  jsonSchemaExamples: ['not_billed'],
})

export type BillingStatus = Schema.Schema.Type<typeof BillingStatusSchema>

export const QuotationDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '見積ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    quotation_no: Schema.String.annotate({
      description: '見積No.',
      jsonSchemaExamples: ['Q211212-00001'],
    }),
    branch_no: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '枝番',
        jsonSchemaExamples: [1],
      }),
    ),
    quotation_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '見積日', jsonSchemaExamples: ['2025-04-01'] }),
    quotation_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '見積書件名', jsonSchemaExamples: ['サンプル案件見積の件'] }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '見積タイトル', jsonSchemaExamples: ['サンプル案件見積の件'] }),
    ),
    expires_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '有効期限日', jsonSchemaExamples: ['2025-05-01'] }),
    ),
    delivery_deadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '納品期限日', jsonSchemaExamples: ['2025-06-01'] }),
    ),
    delivery_location: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品場所', jsonSchemaExamples: ['東京都渋谷区'] }),
    ),
    issued: Schema.Boolean.annotate({ description: '送付ステータス', jsonSchemaExamples: [false] }),
    issued_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '送付日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [10000] }),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    quotation_status: QuotationStatusSchema,
    delivery_progress: DeliveryProgressSchema,
    delivery_issue_progress: DeliveryIssueProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    customer: PartnerSchema.annotate({ description: '顧客' }),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    business: Schema.optionalKey(BusinessSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    quotation_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '見積書の備考欄に記載する内容',
        jsonSchemaExamples: ['見積書備考'],
      }),
    ),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'canceled',
        'registered_by',
        'registered_by_member',
        'quotation_no',
        'branch_no',
        'quotation_date',
        'quotation_subject',
        'internal_subject',
        'expires_on',
        'delivery_deadline',
        'delivery_location',
        'issued',
        'issued_on',
        'registered_at',
        'last_updated_at',
        'total_amount',
        'amount_set',
        'amount_of_withholding_tax',
        'quotation_status',
        'delivery_progress',
        'delivery_issue_progress',
        'sales_status',
        'billing_status',
        'customer',
        'charge_employee',
        'charge_member',
        'reporting_section',
        'business',
        'internal_memo',
        'quotation_note',
        'last_updated_by',
        'last_updated_by_member',
      ].includes(key),
    ),
  ),
)

export type QuotationDigest = Schema.Schema.Type<typeof QuotationDigestSchema>

export const QuotationListItemSchema = (() => {
  const M0 = QuotationDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      gross_profit_amount_excluding_tax: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-999999999999),
            Schema.isLessThanOrEqualTo(999999999999),
          ),
        ).annotate({
          description:
            '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
          jsonSchemaExamples: [30000],
        }),
      ),
      gross_profit_rate: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-99999.999),
            Schema.isLessThanOrEqualTo(99999.999),
          ),
        ).annotate({
          description:
            '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
          jsonSchemaExamples: [30],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['gross_profit_amount_excluding_tax', 'gross_profit_rate'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '見積一覧の要素' })

export type QuotationListItem = Schema.Schema.Type<typeof QuotationListItemSchema>

export const QuotationGrossProfitParamsSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      cost: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(999999999999),
      ).annotate({ description: '原価(単価)', jsonSchemaExamples: [700] }),
      memo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: '社内メモ', jsonSchemaExamples: ['仕入先A社の見積による'] }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['cost', 'memo'].includes(key))),
  ),
).annotate({
  description:
    '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
})

export type QuotationGrossProfitParams = Schema.Schema.Type<typeof QuotationGrossProfitParamsSchema>

export const QuotationBasicLineParamsSchema = (() => {
  const M0 = BasicLineParamsSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ gross_profit: Schema.optionalKey(QuotationGrossProfitParamsSchema) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['gross_profit'].includes(key))),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '見積通常明細パラメータ' })

export type QuotationBasicLineParams = Schema.Schema.Type<typeof QuotationBasicLineParamsSchema>

export const QuotationLineParamsSchema = Schema.Union([
  (() => {
    const M0 = QuotationBasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type QuotationLineParams = Schema.Schema.Type<typeof QuotationLineParamsSchema>

export const QuotationRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '見積タイトル', jsonSchemaExamples: ['サンプル案件見積の件'] }),
    ),
    quotation_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '見積日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    expires_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '有効期限日', jsonSchemaExamples: ['2025-04-30'] }),
    ),
    delivery_deadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '納品期限日', jsonSchemaExamples: ['2025-05-15'] }),
    ),
    delivery_location: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品場所', jsonSchemaExamples: ['東京都渋谷区'] }),
    ),
    quotation_template_id: Schema.optionalKey(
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
      ).annotate({ description: '見積書テンプレートID', jsonSchemaExamples: [10001] }),
    ),
    quotation_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '見積書件名', jsonSchemaExamples: ['サンプル案件見積の件'] }),
    ),
    quotation_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '見積書の備考欄に記載する内容',
        jsonSchemaExamples: ['有効期限内にご回答ください'],
      }),
    ),
    recipient_address: Schema.optionalKey(RecipientAddressSchema),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(QuotationLineParamsSchema).annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'business_id',
        'internal_subject',
        'quotation_date',
        'customer_id',
        'expires_on',
        'delivery_deadline',
        'delivery_location',
        'quotation_template_id',
        'quotation_subject',
        'quotation_note',
        'recipient_address',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type QuotationRequestBase = Schema.Schema.Type<typeof QuotationRequestBaseSchema>

export const QuotationMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '見積ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type QuotationMinimalResponse = Schema.Schema.Type<typeof QuotationMinimalResponseSchema>

export const QuotationGrossProfitDetailSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      cost: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '原価(単価)',
          jsonSchemaExamples: [700],
        }),
      ),
      sales_price: Schema.Number.annotate({
        description: '売価(単価)',
        jsonSchemaExamples: [1000],
      }),
      memo: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '社内メモ',
          jsonSchemaExamples: ['仕入先A社の見積による'],
        }),
      ),
      profit_amount: Schema.Number.annotate({
        description: '粗利額(単価。売価 − 原価)',
        jsonSchemaExamples: [300],
      }),
      total_cost: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '原価計(原価 × 数量)。原価未入力の場合は null',
          jsonSchemaExamples: [70000],
        }),
      ),
      total_price: Schema.Number.annotate({
        description: '売価計(売価 × 数量)',
        jsonSchemaExamples: [100000],
      }),
      total_gross_profit: Schema.Number.annotate({
        description: '粗利額計(売価計 − 原価計)',
        jsonSchemaExamples: [30000],
      }),
      cost_rate: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '原価率(%)。売価計・原価計のいずれかが0以下の場合は null',
          jsonSchemaExamples: [70],
        }),
      ),
      profit_rate: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '粗利率(%)。売価計・原価計のいずれかが0以下の場合は null',
          jsonSchemaExamples: [30],
        }),
      ),
      markup_rate: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null',
          jsonSchemaExamples: [42.86],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cost',
          'sales_price',
          'memo',
          'profit_amount',
          'total_cost',
          'total_price',
          'total_gross_profit',
          'cost_rate',
          'profit_rate',
          'markup_rate',
        ].includes(key),
      ),
    ),
  ),
).annotate({
  description: '明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります',
})

export type QuotationGrossProfitDetail = Schema.Schema.Type<typeof QuotationGrossProfitDetailSchema>

export const QuotationBasicLineDetailSchema = (() => {
  const M0 = BasicLineDetailSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ gross_profit: Schema.optionalKey(QuotationGrossProfitDetailSchema) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['gross_profit'].includes(key))),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '見積通常明細詳細' })

export type QuotationBasicLineDetail = Schema.Schema.Type<typeof QuotationBasicLineDetailSchema>

export const QuotationLineDetailSchema = Schema.Union([
  (() => {
    const M0 = QuotationBasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細詳細' })

export type QuotationLineDetail = Schema.Schema.Type<typeof QuotationLineDetailSchema>

export const QuotationGrossProfitSummarySchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      gross_profit_amount_excluding_tax: Schema.Number.annotate({
        description: '粗利額計(税抜)',
        jsonSchemaExamples: [30000],
      }),
      gross_profit_rate: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description: '粗利率(%)。原価計・売価計のいずれかが0以下の場合は null',
          jsonSchemaExamples: [30],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['gross_profit_amount_excluding_tax', 'gross_profit_rate'].includes(key),
      ),
    ),
  ),
).annotate({ description: '見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null' })

export type QuotationGrossProfitSummary = Schema.Schema.Type<
  typeof QuotationGrossProfitSummarySchema
>

export const QuotationDetailSchema = (() => {
  const M0 = QuotationDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      quotation_template_name: Schema.String.annotate({
        description: '見積書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
      recipient_address: RecipientAddressSchema,
      lines: Schema.Array(QuotationLineDetailSchema).annotate({ description: '明細リスト' }),
      gross_profit_summary: Schema.optionalKey(QuotationGrossProfitSummarySchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount_set_rates',
          'quotation_template_name',
          'recipient_address',
          'lines',
          'gross_profit_summary',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type QuotationDetail = Schema.Schema.Type<typeof QuotationDetailSchema>

export const QuotationStatusForUpdateSchema = Schema.Literals([
  'unanswered',
  'order_lost',
]).annotate({
  description: '更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)',
  jsonSchemaExamples: ['unanswered'],
})

export type QuotationStatusForUpdate = Schema.Schema.Type<typeof QuotationStatusForUpdateSchema>

export const QuotationStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ quotation_status: QuotationStatusForUpdateSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['quotation_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '見積ステータス変更リクエスト' })

export type QuotationStatusChangeRequest = Schema.Schema.Type<
  typeof QuotationStatusChangeRequestSchema
>

export const CollectionStatusSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'invalidated',
  'none',
]).annotate({
  description:
    '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
  jsonSchemaExamples: ['not_settled'],
})

export type CollectionStatus = Schema.Schema.Type<typeof CollectionStatusSchema>

export const SalesOrderDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '受注ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    sales_order_no: Schema.String.annotate({
      description: '受注No.',
      jsonSchemaExamples: ['S211212-00001'],
    }),
    sales_order_subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '受注タイトル',
        jsonSchemaExamples: ['サンプル案件受注の件'],
      }),
    ),
    sales_order_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '受注日', jsonSchemaExamples: ['2025-04-01'] }),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '顧客注文No.',
        jsonSchemaExamples: ['C-PO-20250401-001'],
      }),
    ),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    customer: PartnerSchema.annotate({ description: '顧客' }),
    sales_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    delivery_progress: DeliveryProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
    business: Schema.optionalKey(BusinessSchema),
    quotation_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '見積ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [10000] }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'sales_order_no',
        'sales_order_subject',
        'sales_order_date',
        'customer_order_no',
        'amount_set',
        'amount_of_withholding_tax',
        'registered_at',
        'registered_by',
        'registered_by_member',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
        'customer',
        'sales_on',
        'delivery_progress',
        'sales_status',
        'billing_status',
        'collection_status',
        'business',
        'quotation_id',
        'total_amount',
        'canceled',
      ].includes(key),
    ),
  ),
)

export type SalesOrderDigest = Schema.Schema.Type<typeof SalesOrderDigestSchema>

export const BillingCreatingMethodTypeSchema = Schema.Literals([
  'automatically',
  'manually',
]).annotate({
  description: '請求作成方法区分 (自動作成: automatically, 手動作成: manually)',
  jsonSchemaExamples: ['automatically'],
})

export type BillingCreatingMethodType = Schema.Schema.Type<typeof BillingCreatingMethodTypeSchema>

export const CollectionMethodTypeSchema = Schema.Literals([
  'transfer',
  'cash',
  'bill_payable',
  'direct_debit',
]).annotate({
  description: '入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)',
  jsonSchemaExamples: ['transfer'],
})

export type CollectionMethodType = Schema.Schema.Type<typeof CollectionMethodTypeSchema>

export const LineParamsSchema = Schema.Union([
  (() => {
    const M0 = BasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type LineParams = Schema.Schema.Type<typeof LineParamsSchema>

export const SalesOrderRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    sales_order_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({
        description: '受注タイトル',
        jsonSchemaExamples: ['サンプル案件パンフレット作成'],
      }),
    ),
    sales_order_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '受注日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    sales_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    deliveries_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '納品予定日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    accepts_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '検収予定日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    delivery_template_id: Schema.optionalKey(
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
      ).annotate({ description: '納品書テンプレートID', jsonSchemaExamples: [10001] }),
    ),
    delivery_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({
        description: '納品書件名',
        jsonSchemaExamples: ['サンプル案件パンフレット作成'],
      }),
    ),
    delivery_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '納品書の備考欄に掲載する内容',
        jsonSchemaExamples: ['納品時の注意事項'],
      }),
    ),
    billing_creating_method_type: Schema.optionalKey(BillingCreatingMethodTypeSchema),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({
        description: '請求書件名',
        jsonSchemaExamples: ['サンプル案件パンフレット作成'],
      }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    quotation_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '見積ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    lines: Schema.optionalKey(
      Schema.Array(LineParamsSchema).annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sales_order_subject',
        'sales_order_date',
        'customer_order_no',
        'customer_id',
        'sales_on',
        'deliveries_on',
        'accepts_on',
        'delivery_template_id',
        'delivery_subject',
        'delivery_note',
        'billing_creating_method_type',
        'bills_on',
        'billing_partner_id',
        'invoice_template_id',
        'invoice_subject',
        'invoice_note',
        'collects_on',
        'collecting_partner_id',
        'collection_method_type',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'business_id',
        'quotation_id',
        'lines',
      ].includes(key),
    ),
  ),
)

export type SalesOrderRequestBase = Schema.Schema.Type<typeof SalesOrderRequestBaseSchema>

export const SalesOrderMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '受注ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type SalesOrderMinimalResponse = Schema.Schema.Type<typeof SalesOrderMinimalResponseSchema>

export const LineDetailSchema = Schema.Union([
  (() => {
    const M0 = BasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細詳細' })

export type LineDetail = Schema.Schema.Type<typeof LineDetailSchema>

export const SalesOrderDetailSchema = (() => {
  const M0 = SalesOrderDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      deliveries_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '納品予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      accepts_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '検収予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      delivery_template_name: Schema.String.annotate({
        description: '納品書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
      delivery_subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '納品書件名',
          jsonSchemaExamples: ['サンプル案件受注の件'],
        }),
      ),
      delivery_note: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '納品書の備考欄に掲載する内容',
          jsonSchemaExamples: ['納品時の注意事項'],
        }),
      ),
      delivered_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '納品済金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      remaining_delivered_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '納品残金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      sales_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '売上金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      remaining_sales_order_excluding_tax: Schema.optionalKey(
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
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            ),
        ).annotate({ description: '受注残金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      billing_creating_method_type: BillingCreatingMethodTypeSchema,
      bills_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      billing_partner: PartnerSchema.annotate({ description: '請求先' }),
      invoice_template_name: Schema.String.annotate({
        description: '請求書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
      invoice_subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書件名',
          jsonSchemaExamples: ['サンプル案件受注の件'],
        }),
      ),
      invoice_note: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書の備考欄に掲載する内容',
          jsonSchemaExamples: ['お振込期限は月末までとなります'],
        }),
      ),
      collects_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      collecting_partner: PartnerSchema.annotate({ description: '入金元' }),
      collection_method_type: CollectionMethodTypeSchema,
      charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
      charge_member: Schema.optionalKey(
        Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
      ),
      reporting_section: Schema.optionalKey(ReportingSectionSchema),
      internal_memo: Schema.optionalKey(InternalMemoSchema),
      lines: Schema.Array(LineDetailSchema).annotate({ description: '明細リスト' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount_set_rates',
          'deliveries_on',
          'accepts_on',
          'delivery_template_name',
          'delivery_subject',
          'delivery_note',
          'delivered_excluding_tax',
          'remaining_delivered_tax',
          'sales_excluding_tax',
          'remaining_sales_order_excluding_tax',
          'billing_creating_method_type',
          'bills_on',
          'billing_partner',
          'invoice_template_name',
          'invoice_subject',
          'invoice_note',
          'collects_on',
          'collecting_partner',
          'collection_method_type',
          'charge_employee',
          'charge_member',
          'reporting_section',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SalesOrderDetail = Schema.Schema.Type<typeof SalesOrderDetailSchema>

export const DeliveryStatusSchema = Schema.Literals(['not_delivered', 'delivered']).annotate({
  description: '納品ステータス (未納品: not_delivered, 納品済: delivered)',
  jsonSchemaExamples: ['not_delivered'],
})

export type DeliveryStatus = Schema.Schema.Type<typeof DeliveryStatusSchema>

export const AcceptanceStatusSchema = Schema.Literals(['not_accepted', 'accepted']).annotate({
  description: '検収ステータス (未検収: not_accepted, 検収済: accepted)',
  jsonSchemaExamples: ['not_accepted'],
})

export type AcceptanceStatus = Schema.Schema.Type<typeof AcceptanceStatusSchema>

export const DeliveryDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '納品ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    sales_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '受注ID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    delivery_status: DeliveryStatusSchema,
    acceptance_status: AcceptanceStatusSchema,
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [10000] }),
    business: Schema.optionalKey(BusinessSchema),
    delivery_no: Schema.String.annotate({
      description: '納品No.',
      jsonSchemaExamples: ['D211212-00001'],
    }),
    branch_no: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: '枝番',
        jsonSchemaExamples: [1],
      }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '納品タイトル',
        jsonSchemaExamples: ['サンプル案件納品の件'],
      }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '顧客注文No.',
        jsonSchemaExamples: ['C-PO-20250401-001'],
      }),
    ),
    delivery_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '納品日', jsonSchemaExamples: ['2025-04-01'] }),
    acceptance_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '検収日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    customer: PartnerSchema.annotate({ description: '顧客' }),
    issued: Schema.Boolean.annotate({ description: '送付ステータス', jsonSchemaExamples: [false] }),
    issued_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '送付日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '納品書件名',
        jsonSchemaExamples: ['サンプル案件納品の件'],
      }),
    ),
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'sales_order_id',
        'delivery_status',
        'acceptance_status',
        'canceled',
        'registered_at',
        'registered_by',
        'registered_by_member',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
        'amount_set',
        'amount_of_withholding_tax',
        'total_amount',
        'business',
        'delivery_no',
        'branch_no',
        'internal_subject',
        'customer_order_no',
        'delivery_date',
        'acceptance_date',
        'customer',
        'issued',
        'issued_on',
        'subject',
        'sales_status',
        'billing_status',
        'collection_status',
      ].includes(key),
    ),
  ),
)

export type DeliveryDigest = Schema.Schema.Type<typeof DeliveryDigestSchema>

export const DeliveryLineParamsSchema = Schema.Union([
  (() => {
    const M0 = BasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type DeliveryLineParams = Schema.Schema.Type<typeof DeliveryLineParamsSchema>

export const DeliveryRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品タイトル', jsonSchemaExamples: ['サンプル案件納品の件'] }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20250401-001'] }),
    ),
    delivery_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '納品日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    acceptance_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '検収日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    delivery_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '納品書の備考欄に記載する内容',
        jsonSchemaExamples: ['納品時の注意事項'],
      }),
    ),
    delivery_template_id: Schema.optionalKey(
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
      ).annotate({ description: '納品書テンプレートID', jsonSchemaExamples: [10001] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '納品書件名', jsonSchemaExamples: ['サンプル案件納品の件'] }),
    ),
    recipient_address: Schema.optionalKey(RecipientAddressSchema),
    billing_creating_method_type: Schema.optionalKey(BillingCreatingMethodTypeSchema),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
    ),
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['サンプル案件納品の件'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(DeliveryLineParamsSchema).annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'business_id',
        'internal_subject',
        'customer_order_no',
        'delivery_date',
        'acceptance_date',
        'customer_id',
        'delivery_note',
        'delivery_template_id',
        'subject',
        'recipient_address',
        'billing_creating_method_type',
        'bills_on',
        'invoice_template_id',
        'billing_partner_id',
        'invoice_subject',
        'invoice_note',
        'collects_on',
        'collection_method_type',
        'collecting_partner_id',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type DeliveryRequestBase = Schema.Schema.Type<typeof DeliveryRequestBaseSchema>

export const DeliveryMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '納品ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type DeliveryMinimalResponse = Schema.Schema.Type<typeof DeliveryMinimalResponseSchema>

export const DeliveryDetailSchema = (() => {
  const M0 = DeliveryDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      delivery_note: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '納品書の備考欄に記載する内容',
          jsonSchemaExamples: ['納品時の注意事項'],
        }),
      ),
      delivery_template_name: Schema.String.annotate({
        description: '納品書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
      recipient_address: RecipientAddressSchema,
      recorded_sales_amount_excluding_tax: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: '売上金額(税抜)', jsonSchemaExamples: [5200000] }),
      remaining_sales_amount_excluding_tax: Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: '売上残金額(税抜)', jsonSchemaExamples: [5200000] }),
      billing_creating_method_type: BillingCreatingMethodTypeSchema,
      bills_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      invoice_template_name: Schema.String.annotate({
        description: '請求書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
      customer: Schema.optionalKey(Schema.NullOr(PartnerSchema).annotate({ description: '顧客' })),
      billing_partner: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
      ),
      invoice_subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書件名',
          jsonSchemaExamples: ['サンプル案件納品の件'],
        }),
      ),
      invoice_note: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書の備考欄に掲載する内容',
          jsonSchemaExamples: ['お振込期限は月末までとなります'],
        }),
      ),
      collects_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-04-01'] }),
      ),
      collection_method_type: CollectionMethodTypeSchema,
      collecting_partner: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
      ),
      charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
      charge_member: Schema.optionalKey(
        Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
      ),
      reporting_section: Schema.optionalKey(ReportingSectionSchema),
      internal_memo: Schema.optionalKey(InternalMemoSchema),
      lines: Schema.Array(LineDetailSchema).annotate({ description: '明細リスト' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount_set_rates',
          'delivery_note',
          'delivery_template_name',
          'recipient_address',
          'recorded_sales_amount_excluding_tax',
          'remaining_sales_amount_excluding_tax',
          'billing_creating_method_type',
          'bills_on',
          'invoice_template_name',
          'customer',
          'billing_partner',
          'invoice_subject',
          'invoice_note',
          'collects_on',
          'collection_method_type',
          'collecting_partner',
          'charge_employee',
          'charge_member',
          'reporting_section',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type DeliveryDetail = Schema.Schema.Type<typeof DeliveryDetailSchema>

export const DeliveryStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ delivery_status: DeliveryStatusSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['delivery_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '納品ステータス変更リクエスト' })

export type DeliveryStatusChangeRequest = Schema.Schema.Type<
  typeof DeliveryStatusChangeRequestSchema
>

export const AcceptanceStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(Schema.Struct({ acceptance_status: AcceptanceStatusSchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['acceptance_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '検収ステータス変更リクエスト' })

export type AcceptanceStatusChangeRequest = Schema.Schema.Type<
  typeof AcceptanceStatusChangeRequestSchema
>

export const BillingCreatingStatusSchema = Schema.Literals([
  'not_created',
  'created',
  'canceled',
  'aka_created',
  'none',
]).annotate({
  description:
    '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
  jsonSchemaExamples: ['not_created'],
})

export type BillingCreatingStatus = Schema.Schema.Type<typeof BillingCreatingStatusSchema>

export const CollectionMethodTypeWithNoneSchema = Schema.Literals([
  'transfer',
  'cash',
  'bill_payable',
  'direct_debit',
  'none',
]).annotate({
  description:
    '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
  jsonSchemaExamples: ['none'],
})

export type CollectionMethodTypeWithNone = Schema.Schema.Type<
  typeof CollectionMethodTypeWithNoneSchema
>

export const SaleDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    deal_id: Schema.optionalKey(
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
          ),
      ).annotate({ description: '会計の取引ID', jsonSchemaExamples: [12345] }),
    ),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2024-01-15T10:30:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2024-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [10000] }),
    business: Schema.optionalKey(BusinessSchema),
    sales_no: Schema.String.annotate({
      description: '売上No.',
      jsonSchemaExamples: ['S-2024-0001'],
    }),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '売上タイトル',
        jsonSchemaExamples: ['Webシステム開発業務'],
      }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '顧客注文No.',
        jsonSchemaExamples: ['PO-2024-001'],
      }),
    ),
    revenue_recognition_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '売上日', jsonSchemaExamples: ['2024-01-31'] }),
    customer: PartnerSchema.annotate({ description: '顧客' }),
    billing_creating_status: BillingCreatingStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
    sales_order_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '受注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    delivery_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '納品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    advance_receipt_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    periodic_sales_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '定期売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求日', jsonSchemaExamples: ['2024-02-01'] }),
    ),
    invoice_template_name: Schema.String.annotate({
      description: '請求書テンプレート名称',
      jsonSchemaExamples: ['デフォルトテンプレート'],
    }),
    billing_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書件名',
        jsonSchemaExamples: ['Webシステム開発業務'],
      }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    billing_amount_excluding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '請求金額(税抜)', jsonSchemaExamples: [5200000] }),
    ),
    invoice_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書番号',
        jsonSchemaExamples: ['INV-2024-0001'],
      }),
    ),
    bill_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '請求ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金期日', jsonSchemaExamples: ['2024-02-28'] }),
    ),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    collecting_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
    ),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(Schema.NullOr(ReportingSectionSchema)),
    internal_memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '社内メモ',
        jsonSchemaExamples: ['重要顧客案件'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'deal_id',
        'canceled',
        'registered_at',
        'registered_by',
        'registered_by_member',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
        'amount_set',
        'amount_of_withholding_tax',
        'total_amount',
        'business',
        'sales_no',
        'subject',
        'customer_order_no',
        'revenue_recognition_date',
        'customer',
        'billing_creating_status',
        'billing_status',
        'collection_status',
        'sales_order_id',
        'delivery_id',
        'advance_receipt_id',
        'periodic_sales_id',
        'bills_on',
        'invoice_template_name',
        'billing_partner',
        'invoice_subject',
        'invoice_note',
        'billing_amount_excluding_tax',
        'invoice_no',
        'bill_id',
        'collects_on',
        'collection_method_type',
        'collecting_partner',
        'charge_employee',
        'charge_member',
        'reporting_section',
        'internal_memo',
      ].includes(key),
    ),
  ),
)

export type SaleDigest = Schema.Schema.Type<typeof SaleDigestSchema>

export const SaleBasicLineParamsSchema = (() => {
  const M0 = BasicLineParamsSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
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
        ['segment_tag_1_id', 'segment_tag_2_id', 'segment_tag_3_id'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '売上通常明細パラメータ' })

export type SaleBasicLineParams = Schema.Schema.Type<typeof SaleBasicLineParamsSchema>

export const LineParams2Schema = Schema.Union([
  (() => {
    const M0 = SaleBasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type LineParams2 = Schema.Schema.Type<typeof LineParams2Schema>

export const SaleRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '売上タイトル', jsonSchemaExamples: ['サンプル案件売上の件'] }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
    ),
    revenue_recognition_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '売上日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
    ),
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['サンプル案件売上の件'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金期日', jsonSchemaExamples: ['2021-12-12'] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(LineParams2Schema).annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'business_id',
        'subject',
        'customer_order_no',
        'revenue_recognition_date',
        'customer_id',
        'bills_on',
        'invoice_template_id',
        'billing_partner_id',
        'invoice_subject',
        'invoice_note',
        'collects_on',
        'collection_method_type',
        'collecting_partner_id',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type SaleRequestBase = Schema.Schema.Type<typeof SaleRequestBaseSchema>

export const SaleMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '売上ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type SaleMinimalResponse = Schema.Schema.Type<typeof SaleMinimalResponseSchema>

export const SaleBasicLineDetailSchema = (() => {
  const M0 = BasicLineDetailSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      is_manual_tax_entry: Schema.Boolean.annotate({
        description: '税の手動入力フラグ',
        jsonSchemaExamples: [false],
      }),
      account_item: AccountItemSchema,
      segment_tag_1: Schema.optionalKey(SegmentTagSchema),
      segment_tag_2: Schema.optionalKey(SegmentTagSchema),
      segment_tag_3: Schema.optionalKey(SegmentTagSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'is_manual_tax_entry',
          'account_item',
          'segment_tag_1',
          'segment_tag_2',
          'segment_tag_3',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '売上通常明細詳細' })

export type SaleBasicLineDetail = Schema.Schema.Type<typeof SaleBasicLineDetailSchema>

export const SaleLineDetailSchema = Schema.Union([
  (() => {
    const M0 = SaleBasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '売上明細詳細' })

export type SaleLineDetail = Schema.Schema.Type<typeof SaleLineDetailSchema>

export const SaleDetailSchema = (() => {
  const M0 = SaleDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      sales_order_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: '受注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      delivery_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: '納品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      advance_receipt_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      periodic_sales_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({
          description: '作成元の定期売上ID',
          jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
        }),
      ),
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      bills_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '請求日', jsonSchemaExamples: ['2024-02-01'] }),
      ),
      invoice_template_name: Schema.optionalKey(
        Schema.String.annotate({
          description: '請求書テンプレート名称',
          jsonSchemaExamples: ['デフォルトテンプレート'],
        }),
      ),
      customer: Schema.optionalKey(Schema.NullOr(PartnerSchema).annotate({ description: '顧客' })),
      billing_partner: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
      ),
      invoice_subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書件名',
          jsonSchemaExamples: ['Webシステム開発業務'],
        }),
      ),
      invoice_note: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書の備考欄に掲載する内容',
          jsonSchemaExamples: ['お振込期限は月末までとなります'],
        }),
      ),
      billing_amount_excluding_tax: Schema.optionalKey(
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
            ),
        ).annotate({ description: '請求金額(税抜)', jsonSchemaExamples: [5200000] }),
      ),
      invoice_no: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '請求書番号',
          jsonSchemaExamples: ['INV-2024-0001'],
        }),
      ),
      bill_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ),
        ).annotate({ description: '請求ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      collects_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '入金期日', jsonSchemaExamples: ['2024-02-28'] }),
      ),
      collection_method_type: CollectionMethodTypeWithNoneSchema,
      collecting_partner: Schema.optionalKey(
        Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
      ),
      charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
      charge_member: Schema.optionalKey(
        Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
      ),
      reporting_section: Schema.optionalKey(ReportingSectionSchema),
      internal_memo: Schema.optionalKey(InternalMemoSchema),
      lines: Schema.Array(SaleLineDetailSchema).annotate({ description: '明細リスト' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sales_order_id',
          'delivery_id',
          'advance_receipt_id',
          'periodic_sales_id',
          'amount_set_rates',
          'bills_on',
          'invoice_template_name',
          'customer',
          'billing_partner',
          'invoice_subject',
          'invoice_note',
          'billing_amount_excluding_tax',
          'invoice_no',
          'bill_id',
          'collects_on',
          'collection_method_type',
          'collecting_partner',
          'charge_employee',
          'charge_member',
          'reporting_section',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SaleDetail = Schema.Schema.Type<typeof SaleDetailSchema>

export const ManualSettlementStatusSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'none',
]).annotate({
  description:
    '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
  jsonSchemaExamples: ['settled'],
})

export type ManualSettlementStatus = Schema.Schema.Type<typeof ManualSettlementStatusSchema>

export const SaleCollectionStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ collection_status: ManualSettlementStatusSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['collection_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '決済ステータス変更リクエスト' })

export type SaleCollectionStatusChangeRequest = Schema.Schema.Type<
  typeof SaleCollectionStatusChangeRequestSchema
>

export const PeriodicSaleDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '定期売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    periodic_sales_no: Schema.String.annotate({
      description: '定期売上No.',
      jsonSchemaExamples: ['PS-2024-0001'],
    }),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '定期売上タイトル',
        jsonSchemaExamples: ['Webサイト保守費'],
      }),
    ),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    total_schedule_count: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)),
      ).annotate({ description: '売上予定の総回数', jsonSchemaExamples: [12] }),
    ),
    recorded_count: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)),
      ).annotate({ description: '計上済み回数', jsonSchemaExamples: [3] }),
    ),
    advance_receipt_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description: '前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2024-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2024-01-16T14:45:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    customer: PartnerSchema.annotate({ description: '顧客' }),
    business: Schema.optionalKey(BusinessSchema),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    billing_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
    ),
    collecting_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'periodic_sales_no',
        'subject',
        'canceled',
        'total_schedule_count',
        'recorded_count',
        'advance_receipt_id',
        'registered_at',
        'last_updated_at',
        'registered_by',
        'registered_by_member',
        'last_updated_by',
        'last_updated_by_member',
        'customer',
        'business',
        'charge_employee',
        'charge_member',
        'reporting_section',
        'billing_partner',
        'collecting_partner',
        'invoice_note',
        'internal_memo',
      ].includes(key),
    ),
  ),
)

export type PeriodicSaleDigest = Schema.Schema.Type<typeof PeriodicSaleDigestSchema>

export const PeriodicSaleBasicLineParamsSchema = (() => {
  const M0 = BasicLineParamsSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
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
        ['segment_tag_1_id', 'segment_tag_2_id', 'segment_tag_3_id'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '定期売上通常明細パラメータ' })

export type PeriodicSaleBasicLineParams = Schema.Schema.Type<
  typeof PeriodicSaleBasicLineParamsSchema
>

export const PeriodicSaleLineParamsSchema = Schema.Union([
  (() => {
    const M0 = PeriodicSaleBasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '明細パラメータ' })

export type PeriodicSaleLineParams = Schema.Schema.Type<typeof PeriodicSaleLineParamsSchema>

export const PeriodicSaleRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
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
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
    ),
    recurrence_rule: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: '開始日', jsonSchemaExamples: ['2025-04-01'] }),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: '終了日', jsonSchemaExamples: ['2026-03-31'] }),
          interval: Schema.Literals(['1', '2', '3', '6', '12', 'even', 'odd']).annotate({
            description:
              '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
            jsonSchemaExamples: ['1'],
          }),
          day_of_month: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            jsonSchemaExamples: [32],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['start_date', 'end_date', 'interval', 'day_of_month'].includes(key),
            ),
          ),
        )
        .annotate({ description: '繰り返しルール' }),
    ),
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
    ),
    bills_on_rule: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            cutoff_day: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              jsonSchemaExamples: [32],
            }),
            additional_months: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(6),
            ).annotate({
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
              jsonSchemaExamples: [1],
            }),
            fixed_day: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              jsonSchemaExamples: [32],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['cutoff_day', 'additional_months', 'fixed_day'].includes(key),
            ),
          ),
        ),
      ).annotate({
        description: '請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
      }),
    ),
    billing_creating_method_type: Schema.optionalKey(BillingCreatingMethodTypeSchema),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['サンプル案件定期売上の件'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    collects_on_rule: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            cutoff_day: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              jsonSchemaExamples: [32],
            }),
            additional_months: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(6),
            ).annotate({
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
              jsonSchemaExamples: [1],
            }),
            fixed_day: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
              jsonSchemaExamples: [32],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['cutoff_day', 'additional_months', 'fixed_day'].includes(key),
            ),
          ),
        ),
      ).annotate({
        description: '入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
      }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(PeriodicSaleLineParamsSchema).annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'business_id',
        'customer_id',
        'subject',
        'customer_order_no',
        'recurrence_rule',
        'billing_partner_id',
        'invoice_template_id',
        'bills_on_rule',
        'billing_creating_method_type',
        'invoice_subject',
        'invoice_note',
        'collecting_partner_id',
        'collection_method_type',
        'collects_on_rule',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type PeriodicSaleRequestBase = Schema.Schema.Type<typeof PeriodicSaleRequestBaseSchema>

export const PeriodicSaleMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '定期売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type PeriodicSaleMinimalResponse = Schema.Schema.Type<
  typeof PeriodicSaleMinimalResponseSchema
>

export const ScheduledDateRuleDaySchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
  jsonSchemaExamples: [32],
})

export type ScheduledDateRuleDay = Schema.Schema.Type<typeof ScheduledDateRuleDaySchema>

export const RecurrenceRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    start_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '開始日', jsonSchemaExamples: ['2025-04-01'] }),
    end_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '終了日', jsonSchemaExamples: ['2026-03-31'] }),
    interval: Schema.Literals(['1', '2', '3', '6', '12', 'even', 'odd']).annotate({
      description:
        '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
      jsonSchemaExamples: ['1'],
    }),
    day_of_month: ScheduledDateRuleDaySchema.annotate({ description: '周期日。32 は末日' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['start_date', 'end_date', 'interval', 'day_of_month'].includes(key),
      ),
    ),
  )
  .annotate({ description: '繰り返しルール' })

export type RecurrenceRule = Schema.Schema.Type<typeof RecurrenceRuleSchema>

export const PeriodicSaleBasicLineDetailSchema = (() => {
  const M0 = BasicLineDetailSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      is_manual_tax_entry: Schema.Boolean.annotate({
        description: '税の手動入力フラグ',
        jsonSchemaExamples: [false],
      }),
      segment_tag_1: SegmentTagSchema.annotate({ description: 'セグメントタグ1' }),
      segment_tag_2: SegmentTagSchema.annotate({ description: 'セグメントタグ2' }),
      segment_tag_3: SegmentTagSchema.annotate({ description: 'セグメントタグ3' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['is_manual_tax_entry', 'segment_tag_1', 'segment_tag_2', 'segment_tag_3'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '定期売上通常明細詳細' })

export type PeriodicSaleBasicLineDetail = Schema.Schema.Type<
  typeof PeriodicSaleBasicLineDetailSchema
>

export const PeriodicSaleLineDetailSchema = Schema.Union([
  (() => {
    const M0 = PeriodicSaleBasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '定期売上明細詳細' })

export type PeriodicSaleLineDetail = Schema.Schema.Type<typeof PeriodicSaleLineDetailSchema>

export const BillingCreatingMethodTypeWithNoneSchema = Schema.Literals([
  'automatically',
  'manually',
  'none',
]).annotate({
  description:
    '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
  jsonSchemaExamples: ['none'],
})

export type BillingCreatingMethodTypeWithNone = Schema.Schema.Type<
  typeof BillingCreatingMethodTypeWithNoneSchema
>

export const ScheduledDateRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cutoff_day: ScheduledDateRuleDaySchema.annotate({ description: '締め日。32 は末日' }),
    additional_months: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(6),
    ).annotate({
      description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
      jsonSchemaExamples: [1],
    }),
    fixed_day: ScheduledDateRuleDaySchema.annotate({
      description: '締め日を基準に additional_months か月後の予定日の日。32 は末日',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cutoff_day', 'additional_months', 'fixed_day'].includes(key),
      ),
    ),
  )
  .annotate({ description: '予定日ルール' })

export type ScheduledDateRule = Schema.Schema.Type<typeof ScheduledDateRuleSchema>

export const SalesEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['actual', 'scheduled']).annotate({
      description: 'effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）',
      jsonSchemaExamples: ['scheduled'],
    }),
    sales_schedule_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description: '売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    scheduled_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2024-01-31'] }),
    actual_sales_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description: '計上された売上ID（未計上時はnull）',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    actual_sales_revenue_recognition_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: '計上された売上の計上日（未計上時はnull）',
        jsonSchemaExamples: ['2024-01-31'],
      }),
    ),
    amount_set: AmountSetSchema.annotate({ description: '金額セット（statusが示す側の値）' }),
    internal_memo: Schema.optionalKey(
      InternalMemoSchema.annotate({ description: '社内メモ（statusが示す側の値）' }),
    ),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({
      description: '登録者（statusが示す側の値）',
    }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者（statusが示す側の値）' }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '登録日時（statusが示す側の値）',
      jsonSchemaExamples: ['2024-01-15T10:30:00+09:00'],
    }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({
      description: '変更者（statusが示す側の値）',
    }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者（statusが示す側の値）' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '変更日時（statusが示す側の値）',
      jsonSchemaExamples: ['2024-01-16T14:45:00+09:00'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'status',
          'sales_schedule_id',
          'scheduled_date',
          'actual_sales_id',
          'actual_sales_revenue_recognition_date',
          'amount_set',
          'internal_memo',
          'registered_by',
          'registered_by_member',
          'registered_at',
          'last_updated_by',
          'last_updated_by_member',
          'last_updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '売上計上状況' })

export type SalesEntry = Schema.Schema.Type<typeof SalesEntrySchema>

export const SalesScheduleRegistrationStatusSchema = Schema.Literals([
  'none',
  'in_progress',
  'error',
]).annotate({
  description: '売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)',
  jsonSchemaExamples: ['none'],
})

export type SalesScheduleRegistrationStatus = Schema.Schema.Type<
  typeof SalesScheduleRegistrationStatusSchema
>

export const SalesScheduleDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '売上予定ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    periodic_sales_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '定期売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    advance_receipt_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '件名',
        jsonSchemaExamples: ['Webサイト保守費'],
      }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '顧客注文No.',
        jsonSchemaExamples: ['C-PO-20211212-001'],
      }),
    ),
    scheduled_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2025-04-30'] }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema.annotate({ description: '顧客' }),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-05-31'] }),
    ),
    billing_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    collecting_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
    ),
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(
      Schema.NullOr(ReportingSectionSchema).annotate({ description: '担当部門' }),
    ),
    amount_set: AmountSetSchema.annotate({ description: '売上金額' }),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [110000] }),
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    business: Schema.optionalKey(Schema.NullOr(BusinessSchema).annotate({ description: '案件' })),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '最新変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '最新変更者' }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '最終変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'periodic_sales_id',
          'advance_receipt_id',
          'subject',
          'customer_order_no',
          'scheduled_date',
          'registration_status',
          'customer',
          'bills_on',
          'billing_partner',
          'collects_on',
          'collecting_partner',
          'charge_employee',
          'charge_member',
          'reporting_section',
          'amount_set',
          'total_amount',
          'amount_of_withholding_tax',
          'business',
          'registered_by',
          'registered_by_member',
          'last_updated_by',
          'last_updated_by_member',
          'registered_at',
          'last_updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '売上予定一覧情報' })

export type SalesScheduleDigest = Schema.Schema.Type<typeof SalesScheduleDigestSchema>

export const SalesScheduleBasicLineDetailSchema = (() => {
  const M0 = BasicLineDetailSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      is_manual_tax_entry: Schema.Boolean.annotate({
        description: '税の手動入力フラグ',
        jsonSchemaExamples: [false],
      }),
      account_item: AccountItemSchema,
      segment_tag_1: Schema.optionalKey(SegmentTagSchema),
      segment_tag_2: Schema.optionalKey(SegmentTagSchema),
      segment_tag_3: Schema.optionalKey(SegmentTagSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'is_manual_tax_entry',
          'account_item',
          'segment_tag_1',
          'segment_tag_2',
          'segment_tag_3',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '売上予定通常明細詳細' })

export type SalesScheduleBasicLineDetail = Schema.Schema.Type<
  typeof SalesScheduleBasicLineDetailSchema
>

export const SalesScheduleLineDetailSchema = Schema.Union([
  (() => {
    const M0 = SalesScheduleBasicLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineDetailSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '売上予定明細詳細' })

export type SalesScheduleLineDetail = Schema.Schema.Type<typeof SalesScheduleLineDetailSchema>

export const SalesScheduleDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '売上予定ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    periodic_sales_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '定期売上ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    advance_receipt_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '件名',
        jsonSchemaExamples: ['Webサイト保守費'],
      }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '顧客注文No.',
        jsonSchemaExamples: ['C-PO-20211212-001'],
      }),
    ),
    scheduled_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2025-04-30'] }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema.annotate({ description: '顧客' }),
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-05-31'] }),
    ),
    invoice_template_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書テンプレート名称',
        jsonSchemaExamples: ['デフォルトテンプレート'],
      }),
    ),
    billing_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '請求先' }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書件名',
        jsonSchemaExamples: ['サンプル案件売上の件'],
      }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    collecting_partner: Schema.optionalKey(
      Schema.NullOr(PartnerSchema).annotate({ description: '入金元' }),
    ),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    charge_employee: Schema.optionalKey(
      Schema.NullOr(EmployeeSchema).annotate({ description: '社内担当者' }),
    ),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    amount_set: AmountSetSchema.annotate({ description: '売上金額' }),
    amount_set_rates: Schema.Array(AmountSetRateSchema).annotate({
      description: '税率を含む金額セット',
    }),
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [110000] }),
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    business: Schema.optionalKey(BusinessSchema),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
    lines: Schema.Array(SalesScheduleLineDetailSchema).annotate({
      description: '売上予定明細リスト',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'periodic_sales_id',
          'advance_receipt_id',
          'subject',
          'customer_order_no',
          'scheduled_date',
          'registration_status',
          'customer',
          'billing_creating_method_type',
          'bills_on',
          'invoice_template_name',
          'billing_partner',
          'invoice_subject',
          'invoice_note',
          'collects_on',
          'collecting_partner',
          'collection_method_type',
          'charge_employee',
          'charge_member',
          'reporting_section',
          'internal_memo',
          'amount_set',
          'amount_set_rates',
          'total_amount',
          'amount_of_withholding_tax',
          'business',
          'registered_by',
          'registered_by_member',
          'last_updated_by',
          'last_updated_by_member',
          'registered_at',
          'last_updated_at',
          'lines',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '売上予定詳細' })

export type SalesScheduleDetail = Schema.Schema.Type<typeof SalesScheduleDetailSchema>

export const SalesScheduleMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '売上予定ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type SalesScheduleMinimalResponse = Schema.Schema.Type<
  typeof SalesScheduleMinimalResponseSchema
>

export const SalesScheduleBasicLineParamsSchema = (() => {
  const M0 = BasicLineParamsSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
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
        ['segment_tag_1_id', 'segment_tag_2_id', 'segment_tag_3_id'].includes(key),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '売上予定通常明細パラメータ' })

export type SalesScheduleBasicLineParams = Schema.Schema.Type<
  typeof SalesScheduleBasicLineParamsSchema
>

export const SalesScheduleLineParamsSchema = Schema.Union([
  (() => {
    const M0 = SalesScheduleBasicLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('basic') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  (() => {
    const M0 = TextLineParamsSchema
    const M1 = Schema.Struct({ line_type: Schema.Literal('text') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: '売上予定明細パラメータ' })

export type SalesScheduleLineParams = Schema.Schema.Type<typeof SalesScheduleLineParamsSchema>

export const SalesScheduleUpdateParamsSchema = Schema.StructWithRest(
  Schema.Struct({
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '顧客の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '件名', jsonSchemaExamples: ['サンプル案件売上の件'] }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
    ),
    scheduled_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '売上予定日', jsonSchemaExamples: ['2025-04-30'] }),
    ),
    billing_creating_method_type: Schema.optionalKey(BillingCreatingMethodTypeSchema),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-05-31'] }),
    ),
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['サンプル案件売上の件'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-06-30'] }),
    ),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(SalesScheduleLineParamsSchema).annotate({
        description:
          '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'customer_id',
        'subject',
        'customer_order_no',
        'scheduled_date',
        'billing_creating_method_type',
        'bills_on',
        'billing_partner_id',
        'invoice_template_id',
        'invoice_subject',
        'invoice_note',
        'collects_on',
        'collecting_partner_id',
        'collection_method_type',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type SalesScheduleUpdateParams = Schema.Schema.Type<typeof SalesScheduleUpdateParamsSchema>

export const SalesScheduleActualizationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '売上予定ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    sales_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '計上された売上のID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-04-01T09:00:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-04-15T14:30:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'sales_id', 'registered_at', 'last_updated_at'].includes(key),
    ),
  ),
)

export type SalesScheduleActualizationResult = Schema.Schema.Type<
  typeof SalesScheduleActualizationResultSchema
>

export const OtherCostDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'その他原価ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    other_cost_no: Schema.String.annotate({
      description: 'その他原価番号',
      jsonSchemaExamples: ['OC-00001'],
    }),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    amount_excluding_tax: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
    incurred_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
    memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'メモ',
        jsonSchemaExamples: ['その他原価メモ'],
      }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    business: Schema.optionalKey(BusinessSchema),
    deal_line: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            deal_id: Schema.Union([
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
                Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
              )
              .annotate({ description: '会計の取引ID', jsonSchemaExamples: [1001] }),
            deal_line_id: Schema.Union([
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
                Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
              )
              .annotate({ description: '会計取引明細ID', jsonSchemaExamples: [2001] }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['deal_id', 'deal_line_id'].includes(key)),
          ),
        ),
      ).annotate({ description: '会計連携情報' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'other_cost_no',
        'canceled',
        'amount_excluding_tax',
        'incurred_date',
        'memo',
        'registered_at',
        'registered_by',
        'registered_by_member',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
        'business',
        'deal_line',
      ].includes(key),
    ),
  ),
)

export type OtherCostDetail = Schema.Schema.Type<typeof OtherCostDetailSchema>

export const OtherCostMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'その他原価ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type OtherCostMinimalResponse = Schema.Schema.Type<typeof OtherCostMinimalResponseSchema>

export const ProcurementPaymentStatusSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'none',
]).annotate({
  description:
    '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
  jsonSchemaExamples: ['not_settled'],
})

export type ProcurementPaymentStatus = Schema.Schema.Type<typeof ProcurementPaymentStatusSchema>

export const ProcurementDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '仕入ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    deal_id: Schema.optionalKey(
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
          ),
      ).annotate({ description: '会計の取引ID', jsonSchemaExamples: [12345] }),
    ),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    procurement_no: Schema.String.annotate({
      description: '仕入No.',
      jsonSchemaExamples: ['P211212-00001'],
    }),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '仕入タイトル', jsonSchemaExamples: ['事務用品仕入'] }),
    ),
    procurement_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '仕入日', jsonSchemaExamples: ['2025-04-01'] }),
    supplier: PartnerSchema.annotate({ description: '仕入先' }),
    is_qualified_invoice_issuer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        jsonSchemaExamples: [true],
      }),
    ),
    payment_status: ProcurementPaymentStatusSchema,
    payments_on: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '支払期日', jsonSchemaExamples: ['2025-05-31'] }),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner: PartnerSchema.annotate({ description: '支払先' }),
    charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    business: Schema.optionalKey(
      BusinessSchema.annotate({ description: '案件\n※ 複数の案件が紐づく場合はnullになります' }),
    ),
    purchase_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '発注ID\n※ 複数の発注が紐づく場合はnullになります',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
    ),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: Schema.optionalKey(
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
          ),
      ).annotate({ description: '源泉徴収税額', jsonSchemaExamples: [10000] }),
    ),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'deal_id',
        'canceled',
        'registered_by',
        'registered_by_member',
        'procurement_no',
        'internal_subject',
        'procurement_date',
        'supplier',
        'is_qualified_invoice_issuer',
        'payment_status',
        'payments_on',
        'payment_method_type',
        'payment_partner',
        'charge_employee',
        'charge_member',
        'reporting_section',
        'business',
        'purchase_order_id',
        'internal_memo',
        'amount_set',
        'amount_of_withholding_tax',
        'registered_at',
        'last_updated_at',
        'last_updated_by',
        'last_updated_by_member',
      ].includes(key),
    ),
  ),
)

export type ProcurementDigest = Schema.Schema.Type<typeof ProcurementDigestSchema>

export const ProcurementLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    master_item_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    deal_line_type_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({ description: '摘要', jsonSchemaExamples: ['事務用品購入'] }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    withholding_enabled: Schema.Boolean.annotate({
      description: '源泉徴収税対象明細かどうか',
      jsonSchemaExamples: [false],
    }),
    is_manual_tax_entry: Schema.Boolean.annotate({
      description: '税の手動入力を行うかどうか',
      jsonSchemaExamples: [false],
    }),
    tax: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
            Schema.isLessThanOrEqualToBigInt(999999999999n),
          ),
      ).annotate({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        jsonSchemaExamples: [10000],
      }),
    ),
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    purchase_order_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '発注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
      ).annotate({ description: 'セグメントタグ2のID', jsonSchemaExamples: [12346] }),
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
      ).annotate({ description: 'セグメントタグ3のID', jsonSchemaExamples: [12347] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'master_item_id',
          'deal_line_type_id',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'withholding_enabled',
          'is_manual_tax_entry',
          'tax',
          'business_id',
          'purchase_order_id',
          'accounting_reporting_section_id',
          'item_tag_id',
          'memo_tags',
          'segment_tag_1_id',
          'segment_tag_2_id',
          'segment_tag_3_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '明細パラメータ' })

export type ProcurementLineParams = Schema.Schema.Type<typeof ProcurementLineParamsSchema>

export const ProcurementRequestBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '仕入タイトル', jsonSchemaExamples: ['事務用品仕入'] }),
    ),
    procurement_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '仕入日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    supplier_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '仕入先の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    is_qualified_invoice_issuer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        jsonSchemaExamples: [true],
      }),
    ),
    payments_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '支払期日', jsonSchemaExamples: ['2025-05-31'] }),
    ),
    payment_method_type: Schema.optionalKey(PaymentMethodTypeSchema),
    payment_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '支払先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(ProcurementLineParamsSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(500))
        .annotate({ description: '明細リスト' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'internal_subject',
        'procurement_date',
        'supplier_id',
        'is_qualified_invoice_issuer',
        'payments_on',
        'payment_method_type',
        'payment_partner_id',
        'charge_employee_id',
        'charge_member_id',
        'reporting_section_id',
        'internal_memo',
        'lines',
      ].includes(key),
    ),
  ),
)

export type ProcurementRequestBase = Schema.Schema.Type<typeof ProcurementRequestBaseSchema>

export const ProcurementMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: '仕入ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type ProcurementMinimalResponse = Schema.Schema.Type<typeof ProcurementMinimalResponseSchema>

export const PurchaseOrderRefSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: '発注ID',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
      purchase_order_no: Schema.String.annotate({
        description: '発注No.',
        jsonSchemaExamples: ['PO211212-00001'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'purchase_order_no'].includes(key)),
    ),
  ),
).annotate({ description: '発注参照' })

export type PurchaseOrderRef = Schema.Schema.Type<typeof PurchaseOrderRefSchema>

export const ProcurementLineDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    line_no: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)).annotate(
      { description: '明細行番号', jsonSchemaExamples: [1] },
    ),
    master_item: Schema.optionalKey(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    account_item: AccountItemSchema,
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '摘要',
        jsonSchemaExamples: ['事務用品購入'],
      }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    tax_type: Schema.optionalKey(TaxTypeDetailSchema),
    withholding_enabled: Schema.Boolean.annotate({
      description: '源泉徴収税対象明細かどうか',
      jsonSchemaExamples: [false],
    }),
    amount_set: AmountSetSchema,
    memo_tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MemoTagDetailSchema)).annotate({ description: 'メモタグ' }),
    ),
    item_tag: Schema.optionalKey(ItemTagDetailSchema),
    accounting_reporting_section: Schema.optionalKey(AccountingReportingSectionDetailSchema),
    segment_tag_1: Schema.optionalKey(SegmentTagSchema),
    segment_tag_2: Schema.optionalKey(SegmentTagSchema),
    segment_tag_3: Schema.optionalKey(SegmentTagSchema),
    business: Schema.optionalKey(BusinessSchema),
    purchase_order: Schema.optionalKey(PurchaseOrderRefSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_no',
          'master_item',
          'deal_line_type',
          'account_item',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'tax_type',
          'withholding_enabled',
          'amount_set',
          'memo_tags',
          'item_tag',
          'accounting_reporting_section',
          'segment_tag_1',
          'segment_tag_2',
          'segment_tag_3',
          'business',
          'purchase_order',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '明細詳細' })

export type ProcurementLineDetail = Schema.Schema.Type<typeof ProcurementLineDetailSchema>

export const ProcurementDetailSchema = (() => {
  const M0 = ProcurementDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount_set_rates: Schema.Array(AmountSetRateSchema),
      lines: Schema.Array(ProcurementLineDetailSchema).annotate({ description: '明細リスト' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount_set_rates', 'lines'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProcurementDetail = Schema.Schema.Type<typeof ProcurementDetailSchema>

export const ProcurementUpdateLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    master_item_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    deal_line_type_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({ description: '摘要', jsonSchemaExamples: ['事務用品購入'] }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    withholding_enabled: Schema.Boolean.annotate({
      description: '源泉徴収税対象明細かどうか',
      jsonSchemaExamples: [false],
    }),
    is_manual_tax_entry: Schema.Boolean.annotate({
      description: '税の手動入力を行うかどうか',
      jsonSchemaExamples: [false],
    }),
    tax: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
            Schema.isLessThanOrEqualToBigInt(999999999999n),
          ),
      ).annotate({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        jsonSchemaExamples: [10000],
      }),
    ),
    business_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    purchase_order_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({
        description:
          '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
        jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
      }),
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
      ).annotate({ description: 'セグメントタグ2のID', jsonSchemaExamples: [12346] }),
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
      ).annotate({ description: 'セグメントタグ3のID', jsonSchemaExamples: [12347] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'master_item_id',
          'deal_line_type_id',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'withholding_enabled',
          'is_manual_tax_entry',
          'tax',
          'business_id',
          'purchase_order_id',
          'accounting_reporting_section_id',
          'item_tag_id',
          'memo_tags',
          'segment_tag_1_id',
          'segment_tag_2_id',
          'segment_tag_3_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '更新用明細パラメータ' })

export type ProcurementUpdateLineParams = Schema.Schema.Type<
  typeof ProcurementUpdateLineParamsSchema
>

export const ProcurementUpdateRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '仕入タイトル', jsonSchemaExamples: ['事務用品仕入'] }),
    ),
    procurement_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '仕入日', jsonSchemaExamples: ['2025-04-01'] }),
    ),
    supplier_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '仕入先の取引先ID', jsonSchemaExamples: [1001] }),
    ),
    is_qualified_invoice_issuer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        jsonSchemaExamples: [true],
      }),
    ),
    payments_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '支払期日', jsonSchemaExamples: ['2025-05-31'] }),
    ),
    payment_method_type: Schema.optionalKey(PaymentMethodTypeSchema),
    payment_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '支払先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    reporting_section_id: Schema.optionalKey(ReportingSectionIdSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    lines: Schema.optionalKey(
      Schema.Array(ProcurementUpdateLineParamsSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(500))
        .annotate({
          description:
            '明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'internal_subject',
          'procurement_date',
          'supplier_id',
          'is_qualified_invoice_issuer',
          'payments_on',
          'payment_method_type',
          'payment_partner_id',
          'charge_employee_id',
          'charge_member_id',
          'reporting_section_id',
          'internal_memo',
          'lines',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '仕入更新リクエストボディ' })

export type ProcurementUpdateRequestBody = Schema.Schema.Type<
  typeof ProcurementUpdateRequestBodySchema
>

export const ProcurementPaymentStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ payment_status: ManualSettlementStatusSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['payment_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '決済ステータス変更リクエスト' })

export type ProcurementPaymentStatusChangeRequest = Schema.Schema.Type<
  typeof ProcurementPaymentStatusChangeRequestSchema
>

export const AdvanceReceiptDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    deal_id: Schema.optionalKey(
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
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ),
      ).annotate({ description: '会計の取引ID(null は未連携を示す)', jsonSchemaExamples: [1001] }),
    ),
    canceled: Schema.Boolean.annotate({ description: '取消状態', jsonSchemaExamples: [false] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    registered_by: Schema.NullOr(EmployeeSchema).annotate({ description: '登録者' }),
    registered_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '登録者' }),
    ),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
    last_updated_by: Schema.NullOr(EmployeeSchema).annotate({ description: '変更者' }),
    last_updated_by_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '変更者' }),
    ),
    amount_set: AmountSetSchema,
    total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      )
      .annotate({ description: '源泉徴収税額を除いた合計金額', jsonSchemaExamples: [100000] }),
    business: BusinessSchema,
    advance_receipt_no: Schema.String.annotate({
      description: '前受金No.',
      jsonSchemaExamples: ['AR211212-00001'],
    }),
    advance_receipt_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '前受金発生日', jsonSchemaExamples: ['2025-04-01'] }),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '前受金タイトル', jsonSchemaExamples: ['サンプル前受金'] }),
    ),
    customer_order_no: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['PO-12345'] }),
    ),
    customer: PartnerSchema.annotate({ description: '顧客' }),
    bill_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '請求ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    billing_status: BillingStatusSchema.annotate({ description: '請求書送付ステータス' }),
    billing_partner: PartnerSchema.annotate({ description: '請求先' }),
    bills_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '請求予定日', jsonSchemaExamples: ['2025-04-15'] }),
    ),
    is_reduced: Schema.Boolean.annotate({
      description: '前受金が取り崩されているかどうか',
      jsonSchemaExamples: [false],
    }),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['サンプル請求書件名'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['請求書備考テキスト'],
      }),
    ),
    collecting_partner: PartnerSchema.annotate({ description: '入金元' }),
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '入金予定日', jsonSchemaExamples: ['2025-04-30'] }),
    ),
    collection_status: CollectionStatusSchema.annotate({ description: '決済ステータス' }),
    charge_employee: Schema.optionalKey(Schema.NullOr(EmployeeSchema)),
    charge_member: Schema.optionalKey(
      Schema.NullOr(MemberSchema).annotate({ description: '社内担当者' }),
    ),
    reporting_section: Schema.optionalKey(ReportingSectionSchema),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    sales_order_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '受注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    consumption_total_amount: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '売上計上済金額(取崩済金額)', jsonSchemaExamples: [50000] }),
    remaining_total_expense: Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '前受金残額(取崩可能額)', jsonSchemaExamples: [50000] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'deal_id',
          'canceled',
          'registered_at',
          'registered_by',
          'registered_by_member',
          'last_updated_at',
          'last_updated_by',
          'last_updated_by_member',
          'amount_set',
          'total_amount',
          'business',
          'advance_receipt_no',
          'advance_receipt_date',
          'internal_subject',
          'customer_order_no',
          'customer',
          'bill_id',
          'billing_status',
          'billing_partner',
          'bills_on',
          'is_reduced',
          'invoice_subject',
          'invoice_note',
          'collecting_partner',
          'collection_method_type',
          'collects_on',
          'collection_status',
          'charge_employee',
          'charge_member',
          'reporting_section',
          'internal_memo',
          'sales_order_id',
          'consumption_total_amount',
          'remaining_total_expense',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '前受金一覧情報' })

export type AdvanceReceiptDigest = Schema.Schema.Type<typeof AdvanceReceiptDigestSchema>

export const AdvanceReceiptBasicLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    line_type: Schema.Literal('basic').annotate({
      description: '明細種別（前受金は basic のみサポート）',
      jsonSchemaExamples: ['basic'],
    }),
    deal_line_type_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    master_item_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({ description: '摘要', jsonSchemaExamples: ['前受金明細の摘要'] }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [1] }),
    unit_price: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [100000] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    is_manual_tax_entry: Schema.Boolean.annotate({
      description: '税の手動入力を行うかどうか',
      jsonSchemaExamples: [false],
    }),
    tax: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
            Schema.isLessThanOrEqualToBigInt(999999999999n),
          ),
      ).annotate({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        jsonSchemaExamples: [10000],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_type',
          'deal_line_type_id',
          'master_item_id',
          'description',
          'quantity',
          'unit_price',
          'uom_name',
          'is_manual_tax_entry',
          'tax',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '前受金通常明細パラメータ' })

export type AdvanceReceiptBasicLineParams = Schema.Schema.Type<
  typeof AdvanceReceiptBasicLineParamsSchema
>

export const AdvanceReceiptRequestBaseSchema = Schema.StructWithRest(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
    billing_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '請求先の取引先ID', jsonSchemaExamples: [1002] }),
    ),
    bills_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '請求日', jsonSchemaExamples: ['2024-02-01'] }),
    ),
    business_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ description: '案件ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    charge_employee_id: Schema.optionalKey(ChargeEmployeeIdSchema),
    charge_member_id: Schema.optionalKey(ChargeMemberIdSchema),
    collecting_partner_id: Schema.optionalKey(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: '入金元の取引先ID', jsonSchemaExamples: [1003] }),
    ),
    collection_method_type: Schema.optionalKey(CollectionMethodTypeSchema),
    collects_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '入金期日', jsonSchemaExamples: ['2024-02-28'] }),
    ),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
      ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
    ),
    internal_memo: Schema.optionalKey(InternalMemoSchema),
    internal_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '前受金タイトル', jsonSchemaExamples: ['前受金サンプル案件'] }),
    ),
    invoice_note: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ),
      ).annotate({
        description: '請求書の備考欄に掲載する内容',
        jsonSchemaExamples: ['お振込期限は月末までとなります'],
      }),
    ),
    invoice_subject: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: '請求書件名', jsonSchemaExamples: ['前受金請求書件名'] }),
    ),
    invoice_template_id: Schema.optionalKey(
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
      ).annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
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
    sales_order_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '受注ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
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
        'billing_partner_id',
        'bills_on',
        'business_id',
        'charge_employee_id',
        'charge_member_id',
        'collecting_partner_id',
        'collection_method_type',
        'collects_on',
        'customer_id',
        'customer_order_no',
        'internal_memo',
        'internal_subject',
        'invoice_note',
        'invoice_subject',
        'invoice_template_id',
        'item_tag_id',
        'lines',
        'memo_tags',
        'reporting_section_id',
        'sales_order_id',
        'segment_tag_1_id',
        'segment_tag_2_id',
        'segment_tag_3_id',
      ].includes(key),
    ),
  ),
)

export type AdvanceReceiptRequestBase = Schema.Schema.Type<typeof AdvanceReceiptRequestBaseSchema>

export const AdvanceReceiptMinimalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: '前受金ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'registered_at', 'last_updated_at'].includes(key)),
  ),
)

export type AdvanceReceiptMinimalResponse = Schema.Schema.Type<
  typeof AdvanceReceiptMinimalResponseSchema
>

export const ReportTypeEnumSchema = Schema.Literals([
  'quotation',
  'delivery',
  'invoice',
  'purchase_order',
]).annotate({
  description:
    '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
  jsonSchemaExamples: ['invoice'],
})

export type ReportTypeEnum = Schema.Schema.Type<typeof ReportTypeEnumSchema>

export const ReportTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: ReportTypeEnumSchema.annotate({ description: '帳票種別区分' }),
    name: Schema.String.annotate({ description: '表示名', jsonSchemaExamples: ['請求書'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: '帳票種別' })

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const InvoiceTemplateSchema = Schema.Struct({
  id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [1001] }),
  name: Schema.String.annotate({
    description: 'テンプレート名',
    jsonSchemaExamples: ['デフォルトテンプレート'],
  }),
  layout_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'レイアウト名',
      jsonSchemaExamples: ['standard'],
    }),
  ),
  is_default: Schema.Boolean.annotate({
    description: 'デフォルトかどうか',
    jsonSchemaExamples: [true],
  }),
  report_type: ReportTypeSchema.annotate({ description: '帳票種別' }),
}).annotate({ description: '請求書テンプレート' })

export type InvoiceTemplate = Schema.Schema.Type<typeof InvoiceTemplateSchema>

export const AdvanceReceiptBasicLineDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    line_no: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(2147483647)).annotate(
      { description: '明細行番号', jsonSchemaExamples: [1] },
    ),
    line_type: Schema.Literal('basic').annotate({
      description: '明細種別（前受金明細は basic のみ）',
      jsonSchemaExamples: ['basic'],
    }),
    master_item: Schema.optionalKey(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '摘要',
        jsonSchemaExamples: ['パンフレットデザイン料'],
      }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [100] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
    ),
    unit_price: Schema.Number.annotate({ description: '単価', jsonSchemaExamples: [1000] }),
    amount_set: AmountSetSchema,
    tax_type: Schema.optionalKey(TaxTypeDetailSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_no',
          'line_type',
          'master_item',
          'deal_line_type',
          'description',
          'quantity',
          'uom_name',
          'unit_price',
          'amount_set',
          'tax_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '前受金通常明細詳細' })

export type AdvanceReceiptBasicLineDetail = Schema.Schema.Type<
  typeof AdvanceReceiptBasicLineDetailSchema
>

export const AdvanceReceiptDetailSchema = (() => {
  const M0 = AdvanceReceiptDigestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      account_item: AccountItemSchema.annotate({ description: '勘定科目' }),
      item_tag: Schema.optionalKey(ItemTagDetailSchema.annotate({ description: '会計品目タグ' })),
      memo_tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(MemoTagDetailSchema)).annotate({ description: 'メモタグ' }),
      ),
      segment_tag_1: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ1' }),
      ),
      segment_tag_2: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ2' }),
      ),
      segment_tag_3: Schema.optionalKey(
        SegmentTagSchema.annotate({ description: 'セグメントタグ3' }),
      ),
      invoice_template: InvoiceTemplateSchema,
      lines: Schema.Array(AdvanceReceiptBasicLineDetailSchema).annotate({
        description: '明細リスト',
      }),
      amount_set_rates: Schema.Array(AmountSetRateSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_item',
          'item_tag',
          'memo_tags',
          'segment_tag_1',
          'segment_tag_2',
          'segment_tag_3',
          'invoice_template',
          'lines',
          'amount_set_rates',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '前受金詳細情報' })

export type AdvanceReceiptDetail = Schema.Schema.Type<typeof AdvanceReceiptDetailSchema>

export const AdvanceReceiptReductionLineParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    line_type: Schema.Literal('basic').annotate({
      description: '明細種別（売上は basic のみサポート）',
      jsonSchemaExamples: ['basic'],
    }),
    deal_line_type_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '明細取引タイプID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    master_item_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ),
      ).annotate({ description: '商品ID', jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({ description: '摘要', jsonSchemaExamples: ['売上明細の摘要'] }),
    ),
    quantity: Schema.Number.annotate({ description: '数量', jsonSchemaExamples: [1] }),
    unit_price: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999999),
    ).annotate({ description: '単価', jsonSchemaExamples: [100000] }),
    uom_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({ description: '単位', jsonSchemaExamples: ['個'] }),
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
    is_manual_tax_entry: Schema.Boolean.annotate({
      description: '税の手動入力を行うかどうか',
      jsonSchemaExamples: [false],
    }),
    tax: Schema.optionalKey(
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
            Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
            Schema.isLessThanOrEqualToBigInt(999999999999n),
          ),
      ).annotate({
        description:
          '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        jsonSchemaExamples: [10000],
      }),
    ),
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'line_type',
          'deal_line_type_id',
          'master_item_id',
          'description',
          'quantity',
          'unit_price',
          'uom_name',
          'item_tag_id',
          'accounting_reporting_section_id',
          'memo_tags',
          'is_manual_tax_entry',
          'tax',
          'segment_tag_1_id',
          'segment_tag_2_id',
          'segment_tag_3_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '売上通常明細パラメータ' })

export type AdvanceReceiptReductionLineParams = Schema.Schema.Type<
  typeof AdvanceReceiptReductionLineParamsSchema
>

export const AdvanceReceiptReductionResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '取崩元の前受金ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    sales_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '登録された売上のID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'sales_id', 'registered_at', 'last_updated_at'].includes(key),
    ),
  ),
)

export type AdvanceReceiptReductionResult = Schema.Schema.Type<
  typeof AdvanceReceiptReductionResultSchema
>

export const AdvanceReceiptPeriodicReductionResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '取崩元の前受金ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    periodic_sales_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description: '登録された定期取崩売上ID',
      jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
    }),
    registered_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '登録日時', jsonSchemaExamples: ['2025-01-15T10:30:00+09:00'] }),
    last_updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '変更日時', jsonSchemaExamples: ['2025-01-16T14:45:00+09:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'periodic_sales_id', 'registered_at', 'last_updated_at'].includes(key),
    ),
  ),
)

export type AdvanceReceiptPeriodicReductionResult = Schema.Schema.Type<
  typeof AdvanceReceiptPeriodicReductionResultSchema
>

export const AdvanceReceiptCollectionStatusChangeRequestSchema = (() => {
  const M0 = WithCompanyIdSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      collection_status: Schema.Literals(['not_settled', 'settled', 'none']).annotate({
        description: '決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)',
        jsonSchemaExamples: ['settled'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['collection_status'].includes(key)),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ description: '決済ステータス変更リクエスト' })

export type AdvanceReceiptCollectionStatusChangeRequest = Schema.Schema.Type<
  typeof AdvanceReceiptCollectionStatusChangeRequestSchema
>

export const CompanyIdParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(1n),
  Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
).annotate({ jsonSchemaExamples: [1] })
export const StartBusinessDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const EndBusinessDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const StartLastUpdatedDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const SalesProgressionIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const BusinessPhaseIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
    ),
  ),
)
export const ChargeEmployeeIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1001] }),
    ),
  ),
)
export const ChargeMemberIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
)
export const CustomerIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [12345] }),
    ),
  ),
)
export const CodeParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['B-0000000003'] })
export const CanceledParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2147483647))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const TypeParamsSchema = Schema.Literals([
  'procurement',
  'external_procurement',
  'other_cost',
]).annotate({ jsonSchemaExamples: ['procurement'] })
export const StartAmountExcludingTaxParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
  Schema.isLessThanOrEqualToBigInt(999999999999n),
).annotate({ jsonSchemaExamples: [100] })
export const EndAmountExcludingTaxParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
  Schema.isLessThanOrEqualToBigInt(999999999999n),
).annotate({ jsonSchemaExamples: [1000] })
export const StartDatePeriodParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-04-01'] })
export const EndDatePeriodParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-06-30'] })
export const MasterItemIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
)
export const StartQuantityParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-99999999n),
  Schema.isLessThanOrEqualToBigInt(99999999n),
).annotate({ jsonSchemaExamples: [1] })
export const EndQuantityParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-99999999n),
  Schema.isLessThanOrEqualToBigInt(99999999n),
).annotate({ jsonSchemaExamples: [100] })
export const StartUnitPriceParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
  Schema.isLessThanOrEqualToBigInt(999999999999n),
).annotate({ jsonSchemaExamples: [100] })
export const EndUnitPriceParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
  Schema.isLessThanOrEqualToBigInt(999999999999n),
).annotate({ jsonSchemaExamples: [10000] })
export const ReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const SupplierIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1001] }),
    ),
  ),
)
export const PaymentPartnerIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1002] }),
    ),
  ),
)
export const AccountingReportingSectionIdsParamsSchema = ReportingSectionIdsSchema
export const ItemTagIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [2001] }),
    ),
  ),
)
export const SegmentTag1IdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [12345] }),
    ),
  ),
)
export const SegmentTag2IdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [12345] }),
    ),
  ),
)
export const SegmentTag3IdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [12345] }),
    ),
  ),
)
export const BusinessIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
)
export const CostBudgetNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['CB-2024-0001'],
})
export const StartLastUpdatedDate2ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDate2ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const PurchaseOrderStartRegisteredDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const PurchaseOrderEndRegisteredDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const PurchaseOrderStartLastUpdatedDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const PurchaseOrderEndLastUpdatedDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartPurchaseOrderDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndPurchaseOrderDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const PurchaseOrderNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['PO-2024-0001'],
})
export const PaymentStatusParamsSchema = Schema.Literals([
  'none',
  'not_settled',
  'partially_settled',
  'settled',
]).annotate({ jsonSchemaExamples: ['not_settled'] })
export const IssuedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ProcurementStatusParamsSchema = Schema.Literals([
  'not_sold',
  'partially_sold',
  'sold',
]).annotate({ jsonSchemaExamples: ['not_sold'] })
export const StartRegisteredDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndRegisteredDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartLastUpdatedDate3ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDate3ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartQuotationDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndQuotationDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const QuotationNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Q-2024-0001'],
})
export const StartGrossProfitAmountExcludingTaxParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(-999999999999), Schema.isLessThanOrEqualTo(999999999999))
  .annotate({ jsonSchemaExamples: [10000] })
export const EndGrossProfitAmountExcludingTaxParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(-999999999999), Schema.isLessThanOrEqualTo(999999999999))
  .annotate({ jsonSchemaExamples: [500000] })
export const StartGrossProfitRateParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(-99999.999), Schema.isLessThanOrEqualTo(99999.999))
  .annotate({ jsonSchemaExamples: [10] })
export const EndGrossProfitRateParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(-99999.999), Schema.isLessThanOrEqualTo(99999.999))
  .annotate({ jsonSchemaExamples: [50] })
export const QuotationStatusParamsSchema = Schema.Literals([
  'unanswered',
  'order_received',
  'order_lost',
]).annotate({ jsonSchemaExamples: ['unanswered'] })
export const BillingStatusParamsSchema = Schema.Literals([
  'not_billed',
  'partially_billed',
  'billed',
  'none',
]).annotate({ jsonSchemaExamples: ['not_billed'] })
export const StartSalesOrderDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndSalesOrderDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const SalesOrderNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['SO-2024-0001'],
})
export const StartRegisteredDate2ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndRegisteredDate2ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartDeliveryDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndDeliveryDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartAcceptanceDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndAcceptanceDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const DeliveryNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['D-2024-0001'],
})
export const DeliveryStatusParamsSchema = Schema.Literals(['not_delivered', 'delivered']).annotate({
  jsonSchemaExamples: ['not_delivered'],
})
export const StartRegisteredDate3ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndRegisteredDate3ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const StartLastUpdatedDate4ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndLastUpdatedDate4ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const StartRevenueRecognitionDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndRevenueRecognitionDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const SalesNoParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['S-2024-0001'] })
export const BillingStatus2ParamsSchema = Schema.Literals([
  'not_billed',
  'billed',
  'none',
]).annotate({ jsonSchemaExamples: ['not_billed'] })
export const CollectionStatusParamsSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'none',
]).annotate({ jsonSchemaExamples: ['not_settled'] })
export const StartRecurrencePeriodParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndRecurrencePeriodParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const StartRecordedCountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2147483647))
  .annotate({ jsonSchemaExamples: [0] })
export const EndRecordedCountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2147483647))
  .annotate({ jsonSchemaExamples: [12] })
export const StartTotalScheduleCountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2147483647))
  .annotate({ jsonSchemaExamples: [0] })
export const EndTotalScheduleCountParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2147483647))
  .annotate({ jsonSchemaExamples: [12] })
export const StartNextSalesOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndNextSalesOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const StartLastRevenueRecognitionDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })
export const EndLastRevenueRecognitionDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2024-12-31'] })
export const PeriodicSalesNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['PS-2024-0001'],
})
export const PeriodicSalesIdParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 26, { expected: 'a string of 26 characters' }),
).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
export const StartScheduledDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndScheduledDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-12-31'] })
export const StartBillsOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndBillsOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-12-31'] })
export const StartCollectsOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndCollectsOnParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-12-31'] })
export const StartLastUpdatedDate5ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDate5ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-12-31'] })
export const OtherCostNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['OC-2024-0001'],
})
export const StartRegisteredDate4ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndRegisteredDate4ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartLastUpdatedDate6ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDate6ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartProcurementDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndProcurementDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const BusinessIds2ParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
)
export const ProcurementNoParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['PR-2024-0001'],
})
export const PaymentStatus2ParamsSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'none',
]).annotate({ jsonSchemaExamples: ['not_settled'] })
export const AdvanceReceiptNoParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({ jsonSchemaExamples: ['AR211212-00001'] })
export const StartAdvanceReceiptDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndAdvanceReceiptDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartRegisteredDate5ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndRegisteredDate5ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const StartLastUpdatedDate7ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-01-01'] })
export const EndLastUpdatedDate7ParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2025-05-01'] })
export const CollectionStatus2ParamsSchema = Schema.Literals([
  'not_settled',
  'partially_settled',
  'settled',
  'invalidated',
  'none',
]).annotate({ jsonSchemaExamples: ['not_settled'] })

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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = BusinessRequestBaseSchema
        const M2 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => ['name'].every((key) => Object.hasOwn(input, key))),
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const BusinessUpdateRequestRequestBody = {
  description: '案件更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = BusinessRequestBaseSchema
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = CostBudgetCreateRequestDetailSchema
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = CostBudgetRequestBaseSchema
        const M2 = BasicCostBudgetRequestPropertiesSchema
        const M3 = ProcurementCostBudgetRequestPropertiesSchema
        const isAll = (
          input: unknown,
        ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
          Schema.is(M0)(input) &&
          Schema.is(M1)(input) &&
          Schema.is(M2)(input) &&
          Schema.is(M3)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
                Schema.decodeUnknownEffect(M3)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            [
              'purchase_order_date',
              'supplier_id',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const M2 = PurchaseOrderRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const PurchaseOrderUpdateRequestRequestBody = {
  description: '発注更新リクエスト',
  required: true,
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(
          Schema.Struct({
            branch_no: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: '枝番',
                jsonSchemaExamples: [1],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['branch_no'].includes(key)),
          ),
        )
        const M2 = PurchaseOrderRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(input, key)),
          ),
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const M2 = QuotationRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const QuotationUpdateRequestRequestBody = {
  description: '見積更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = QuotationRequestBaseSchema
        const M2 = Schema.StructWithRest(
          Schema.Struct({
            branch_no: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: '枝番',
                jsonSchemaExamples: [1],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['branch_no'].includes(key)),
          ),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = SalesOrderRequestBaseSchema
        const M2 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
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
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const SalesOrderUpdateRequestRequestBody = {
  description: '受注更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = SalesOrderRequestBaseSchema
        const M2 = Schema.StructWithRest(
          Schema.Struct({
            delivery_template_id: Schema.optionalKey(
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
                .annotate({ description: '納品書テンプレートID', jsonSchemaExamples: [10001] }),
            ),
            invoice_template_id: Schema.optionalKey(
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
                .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['delivery_template_id', 'invoice_template_id'].includes(key),
            ),
          ),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(
          Schema.Struct({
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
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
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['sales_order_id'].includes(key)),
          ),
        )
        const M2 = DeliveryRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const DeliveryUpdateRequestRequestBody = {
  description: '納品更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = DeliveryRequestBaseSchema
        const M2 = Schema.StructWithRest(
          Schema.Struct({
            branch_no: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: '枝番',
                jsonSchemaExamples: [1],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['branch_no'].includes(key)),
          ),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(
          Schema.Struct({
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
            billing_creating_method_type: BillingCreatingMethodTypeSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            [
              'revenue_recognition_date',
              'customer_id',
              'billing_partner_id',
              'collecting_partner_id',
              'collection_method_type',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['sales_order_id', 'delivery_id', 'billing_creating_method_type'].includes(key),
            ),
          ),
        )
        const M2 = SaleRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const SaleUpdateRequestRequestBody = {
  description: '売上更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = SaleRequestBaseSchema
        const M2 = Schema.StructWithRest(
          Schema.Struct({
            invoice_template_id: Schema.optionalKey(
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
                .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['invoice_template_id'].includes(key)),
          ),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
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
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const M2 = PeriodicSaleRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const PeriodicSaleUpdateRequestRequestBody = {
  description: '定期売上更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = PeriodicSaleRequestBaseSchema
        const M2 = Schema.StructWithRest(
          Schema.Struct({
            invoice_template_id: Schema.optionalKey(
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
                .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['invoice_template_id'].includes(key)),
          ),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = SalesScheduleUpdateParamsSchema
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(
          Schema.Struct({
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
            amount_excluding_tax: Schema.Union([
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
                Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
                Schema.isLessThanOrEqualToBigInt(999999999999n),
              )
              .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
            incurred_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
            memo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'メモ',
                jsonSchemaExamples: ['その他原価メモ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const OtherCostUpdateRequestRequestBody = {
  description: 'その他原価更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(
          Schema.Struct({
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
            amount_excluding_tax: Schema.optionalKey(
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
                  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
                  Schema.isLessThanOrEqualToBigInt(999999999999n),
                )
                .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
            ),
            incurred_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
            ),
            memo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'メモ',
                jsonSchemaExamples: ['その他原価メモ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            [
              'procurement_date',
              'supplier_id',
              'payments_on',
              'payment_method_type',
              'payment_partner_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
          Schema.makeFilter((input) => Object.keys(input).length === 0),
        )
        const M2 = ProcurementRequestBaseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const ProcurementUpdateRequestRequestBody = {
  description: '仕入更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = WithCompanyIdSchema
        const M1 = ProcurementUpdateRequestBodySchema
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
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
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const AdvanceReceiptUpdateRequestRequestBody = {
  description: '前受金更新リクエスト',
  content: {
    'application/json': {
      schema: (() => {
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
              ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: (() => {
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
              ).annotate({ description: '売上タイトル', jsonSchemaExamples: ['売上サンプル案件'] }),
            ),
            customer_order_no: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}
export const AdvanceReceiptPeriodicReductionRequestRequestBody = {
  description: '前受金取崩（定期売上登録）リクエスト',
  content: {
    'application/json': {
      schema: (() => {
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
              ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    },
  },
}

export const BusinessIndexResponseResponse = {
  description: '案件一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          businesses: Schema.Array(BusinessDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['businesses', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          cost_budgets: Schema.Array(CostBudgetDetailSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['cost_budgets', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({ business_phases: Schema.Array(BusinessPhase2Schema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['business_phases'].includes(key)),
        ),
      ),
    },
  },
}
export const SalesProgressionIndexResponseResponse = {
  description: '営業進捗一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({ sales_progressions: Schema.Array(SalesProgression2Schema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales_progressions'].includes(key)),
        ),
      ),
    },
  },
}
export const ItemsIndexResponseResponse = {
  description: '商品一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ items: Schema.Array(MasterItemSchema) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))),
      ),
    },
  },
}
export const DealLineTypesIndexResponseResponse = {
  description: '明細取引タイプ一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({ deal_line_types: Schema.Array(DealLineTypeSchema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['deal_line_types'].includes(key)),
        ),
      ),
    },
  },
}
export const EmployeesIndexResponseResponse = {
  description: '従業員一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ employees: Schema.Array(Employee2Schema) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['employees'].includes(key)),
        ),
      ),
    },
  },
}
export const MembersIndexResponseResponse = {
  description: 'メンバー一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ members: Schema.Array(MasterMemberSchema) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['members'].includes(key))),
      ),
    },
  },
}
export const CustomFieldDefinitionsIndexResponseResponse = {
  description: 'カスタム項目定義一覧のレスポンス',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({ custom_field_definitions: Schema.Array(CustomFieldDefinitionSchema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['custom_field_definitions'].includes(key)),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          purchase_orders: Schema.Array(PurchaseOrderDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['purchase_orders', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          quotations: Schema.Array(QuotationListItemSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['quotations', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          sales_orders: Schema.Array(SalesOrderDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales_orders', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          deliveries: Schema.Array(DeliveryDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['deliveries', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({ sales: Schema.Array(SaleDigestSchema), meta: PaginationMetaSchema }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          periodic_sales: Schema.Array(PeriodicSaleDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['periodic_sales', 'meta'].includes(key)),
        ),
      ),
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
      schema: (() => {
        const M0 = PeriodicSaleDigestSchema
        const M1 = Schema.Struct({
          total_amount_set: AmountSetSchema,
          each_amount_set: AmountSetSchema.annotate({ description: '定期売上額（単体）' }),
          each_amount_set_rates: Schema.Array(AmountSetRateSchema).annotate({
            description: '定期売上単体の税率',
          }),
          customer_order_no: Schema.NullOr(Schema.String).annotate({
            description: '顧客注文No.',
            jsonSchemaExamples: ['PO-2025-001'],
          }),
          recurrence_rule: RecurrenceRuleSchema,
          next_sales_on: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({ description: '次回売上予定日', jsonSchemaExamples: ['2025-05-31'] }),
          lines: Schema.Array(PeriodicSaleLineDetailSchema).annotate({
            description: '定期売上明細リスト',
          }),
          billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
          bills_on_rule: Schema.NullOr(ScheduledDateRuleSchema),
          invoice_template_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: '請求書テンプレート名称',
              jsonSchemaExamples: ['デフォルトテンプレート'],
            }),
          ),
          invoice_subject: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: '請求書件名',
              jsonSchemaExamples: ['月額保守費用'],
            }),
          ),
          collects_on_rule: Schema.NullOr(ScheduledDateRuleSchema),
          collection_method_type: CollectionMethodTypeWithNoneSchema,
        })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          sales_entries: Schema.Array(SalesEntrySchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales_entries', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          sales_schedules: Schema.Array(SalesScheduleDigestSchema).annotate({
            description: '売上予定一覧',
          }),
          meta: PaginationMetaSchema.annotate({ description: 'ページネーション情報' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales_schedules', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          other_costs: Schema.Array(OtherCostDetailSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['other_costs', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          procurements: Schema.Array(ProcurementDigestSchema),
          meta: PaginationMetaSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['procurements', 'meta'].includes(key)),
        ),
      ),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          advance_receipts: Schema.Array(AdvanceReceiptDigestSchema).annotate({
            description: '前受金一覧',
          }),
          meta: PaginationMetaSchema.annotate({ description: 'ページネーション情報' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['advance_receipts', 'meta'].includes(key)),
        ),
      ),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      start_business_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_business_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
      'sales_progression_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
            ),
          ),
        ),
      ),
      'business_phase_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['01K35WX4YTCRD5KG58GGWEV8JT'] }),
            ),
          ),
        ),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['B-0000000003'] })),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ businesses: Schema.Array(BusinessDigestSchema), meta: PaginationMetaSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['businesses', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postBusinessesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = BusinessRequestBaseSchema
      const M2 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => ['name'].every((key) => Object.hasOwn(input, key))),
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(BusinessMinimalResponseSchema),
})

export const getBusinessesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessDetailSchema),
})

export const patchBusinessesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = BusinessRequestBaseSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(BusinessMinimalResponseSchema),
})

export const postBusinessesIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(BusinessMinimalResponseSchema),
})

export const postBusinessesIdCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(BusinessMinimalResponseSchema),
})

export const postBusinessesIdReopenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(BusinessMinimalResponseSchema),
})

export const getCostBudgetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      type: Schema.optionalKey(
        Schema.Literals(['procurement', 'external_procurement', 'other_cost']).annotate({
          jsonSchemaExamples: ['procurement'],
        }),
      ),
      start_amount_excluding_tax: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ).annotate({ jsonSchemaExamples: [100] }),
      ),
      end_amount_excluding_tax: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ).annotate({ jsonSchemaExamples: [1000] }),
      ),
      start_date_period: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-04-01'] }),
      ),
      end_date_period: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-06-30'] }),
      ),
      'master_item_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      start_quantity: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-99999999n),
          Schema.isLessThanOrEqualToBigInt(99999999n),
        ).annotate({ jsonSchemaExamples: [1] }),
      ),
      end_quantity: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-99999999n),
          Schema.isLessThanOrEqualToBigInt(99999999n),
        ).annotate({ jsonSchemaExamples: [100] }),
      ),
      start_unit_price: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ).annotate({ jsonSchemaExamples: [100] }),
      ),
      end_unit_price: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ).annotate({ jsonSchemaExamples: [10000] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'reporting_section_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [67890] }),
            ),
          ),
        ),
      ),
      'supplier_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'payment_partner_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [1002] }),
            ),
          ),
        ),
      ),
      'accounting_reporting_section_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [67890] }),
            ),
          ),
        ),
      ),
      'item_tag_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [2001] }),
            ),
          ),
        ),
      ),
      'segment_tag_1_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'segment_tag_2_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'segment_tag_3_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      cost_budget_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['CB-2024-0001'] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        cost_budgets: Schema.Array(CostBudgetDetailSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['cost_budgets', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postCostBudgetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = CostBudgetCreateRequestDetailSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(CostBudgetMinimalResponseSchema),
})

export const getCostBudgetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CostBudgetDetailSchema),
})

export const patchCostBudgetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = CostBudgetRequestBaseSchema
      const M2 = BasicCostBudgetRequestPropertiesSchema
      const M3 = ProcurementCostBudgetRequestPropertiesSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(CostBudgetMinimalResponseSchema),
})

export const postCostBudgetsIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(CostBudgetMinimalResponseSchema),
})

export const getMasterBusinessPhasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ business_phases: Schema.Array(BusinessPhase2Schema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['business_phases'].includes(key)),
      ),
    ),
  ),
})

export const getMasterSalesProgressionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ sales_progressions: Schema.Array(SalesProgression2Schema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sales_progressions'].includes(key)),
      ),
    ),
  ),
})

export const getMasterItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      type: Schema.Literals(['sales', 'procurement']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ items: Schema.Array(MasterItemSchema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))),
    ),
  ),
})

export const getMasterDealLineTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      type: Schema.Literals(['sales', 'procurement']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deal_line_types: Schema.Array(DealLineTypeSchema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['deal_line_types'].includes(key)),
      ),
    ),
  ),
})

export const getMasterEmployeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ employees: Schema.Array(Employee2Schema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['employees'].includes(key))),
    ),
  ),
})

export const getMasterMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ members: Schema.Array(MasterMemberSchema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['members'].includes(key))),
    ),
  ),
})

export const getMasterCustomFieldsBusinessDefinitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ custom_field_definitions: Schema.Array(CustomFieldDefinitionSchema) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['custom_field_definitions'].includes(key)),
      ),
    ),
  ),
})

export const getPurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_purchase_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_purchase_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'supplier_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      purchase_order_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PO-2024-0001'] }),
      ),
      payment_status: Schema.optionalKey(
        Schema.Literals(['none', 'not_settled', 'partially_settled', 'settled']).annotate({
          jsonSchemaExamples: ['not_settled'],
        }),
      ),
      issued: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      procurement_status: Schema.optionalKey(
        Schema.Literals(['not_sold', 'partially_sold', 'sold']).annotate({
          jsonSchemaExamples: ['not_sold'],
        }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        purchase_orders: Schema.Array(PurchaseOrderDigestSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['purchase_orders', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postPurchaseOrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          [
            'purchase_order_date',
            'supplier_id',
            'payment_method_type',
            'payment_partner_id',
            'lines',
          ].every((key) => Object.hasOwn(input, key)),
        ),
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const M2 = PurchaseOrderRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(PurchaseOrderMinimalResponseSchema),
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseOrderDetailSchema),
})

export const patchPurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
          branch_no: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: '枝番',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch_no'].includes(key)),
        ),
      )
      const M2 = PurchaseOrderRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(PurchaseOrderMinimalResponseSchema),
})

export const postPurchaseOrdersIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrderMinimalResponseSchema),
})

export const getQuotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_quotation_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_quotation_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      quotation_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Q-2024-0001'] }),
      ),
      start_gross_profit_amount_excluding_tax: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isGreaterThanOrEqualTo(-999999999999),
            Schema.isLessThanOrEqualTo(999999999999),
          )
          .annotate({ jsonSchemaExamples: [10000] }),
      ),
      end_gross_profit_amount_excluding_tax: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isGreaterThanOrEqualTo(-999999999999),
            Schema.isLessThanOrEqualTo(999999999999),
          )
          .annotate({ jsonSchemaExamples: [500000] }),
      ),
      start_gross_profit_rate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(-99999.999), Schema.isLessThanOrEqualTo(99999.999))
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      end_gross_profit_rate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(-99999.999), Schema.isLessThanOrEqualTo(99999.999))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      quotation_status: Schema.optionalKey(
        Schema.Literals(['unanswered', 'order_received', 'order_lost']).annotate({
          jsonSchemaExamples: ['unanswered'],
        }),
      ),
      billing_status: Schema.optionalKey(
        Schema.Literals(['not_billed', 'partially_billed', 'billed', 'none']).annotate({
          jsonSchemaExamples: ['not_billed'],
        }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        quotations: Schema.Array(QuotationListItemSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['quotations', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postQuotationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          ['quotation_date', 'customer_id', 'lines'].every((key) => Object.hasOwn(input, key)),
        ),
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const M2 = QuotationRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(QuotationMinimalResponseSchema),
})

export const getQuotationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotationDetailSchema),
})

export const patchQuotationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = QuotationRequestBaseSchema
      const M2 = Schema.StructWithRest(
        Schema.Struct({
          branch_no: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: '枝番',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch_no'].includes(key)),
        ),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(QuotationMinimalResponseSchema),
})

export const putQuotationsIdQuotationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotationStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(QuotationMinimalResponseSchema),
})

export const postQuotationsIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(QuotationMinimalResponseSchema),
})

export const getSalesOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_sales_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_sales_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      sales_order_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['SO-2024-0001'] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        sales_orders: Schema.Array(SalesOrderDigestSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sales_orders', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postSalesOrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = SalesOrderRequestBaseSchema
      const M2 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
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
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(SalesOrderMinimalResponseSchema),
})

export const getSalesOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesOrderDetailSchema),
})

export const patchSalesOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = SalesOrderRequestBaseSchema
      const M2 = Schema.StructWithRest(
        Schema.Struct({
          delivery_template_id: Schema.optionalKey(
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
              .annotate({ description: '納品書テンプレートID', jsonSchemaExamples: [10001] }),
          ),
          invoice_template_id: Schema.optionalKey(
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
              .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['delivery_template_id', 'invoice_template_id'].includes(key),
          ),
        ),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(SalesOrderMinimalResponseSchema),
})

export const postSalesOrdersIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(SalesOrderMinimalResponseSchema),
})

export const getDeliveriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_delivery_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_delivery_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
      ),
      start_acceptance_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_acceptance_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      delivery_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['D-2024-0001'] }),
      ),
      delivery_status: Schema.optionalKey(
        Schema.Literals(['not_delivered', 'delivered']).annotate({
          jsonSchemaExamples: ['not_delivered'],
        }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ deliveries: Schema.Array(DeliveryDigestSchema), meta: PaginationMetaSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['deliveries', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postDeliveriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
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
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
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
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sales_order_id'].includes(key)),
        ),
      )
      const M2 = DeliveryRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(DeliveryMinimalResponseSchema),
})

export const getDeliveriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeliveryDetailSchema),
})

export const patchDeliveriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = DeliveryRequestBaseSchema
      const M2 = Schema.StructWithRest(
        Schema.Struct({
          branch_no: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: '枝番',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['branch_no'].includes(key)),
        ),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(DeliveryMinimalResponseSchema),
})

export const postDeliveriesIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(DeliveryMinimalResponseSchema),
})

export const putDeliveriesIdDeliveryStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeliveryStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(DeliveryMinimalResponseSchema),
})

export const putDeliveriesIdAcceptanceStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AcceptanceStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(DeliveryMinimalResponseSchema),
})

export const getSalesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      start_registered_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_registered_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      start_last_updated_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_last_updated_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      start_revenue_recognition_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_revenue_recognition_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      sales_no: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['S-2024-0001'] })),
      billing_status: Schema.optionalKey(
        Schema.Literals(['not_billed', 'billed', 'none']).annotate({
          jsonSchemaExamples: ['not_billed'],
        }),
      ),
      collection_status: Schema.optionalKey(
        Schema.Literals(['not_settled', 'partially_settled', 'settled', 'none']).annotate({
          jsonSchemaExamples: ['not_settled'],
        }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ sales: Schema.Array(SaleDigestSchema), meta: PaginationMetaSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sales', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postSalesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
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
          billing_creating_method_type: BillingCreatingMethodTypeSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          [
            'revenue_recognition_date',
            'customer_id',
            'billing_partner_id',
            'collecting_partner_id',
            'collection_method_type',
            'lines',
          ].every((key) => Object.hasOwn(input, key)),
        ),
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['sales_order_id', 'delivery_id', 'billing_creating_method_type'].includes(key),
          ),
        ),
      )
      const M2 = SaleRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(SaleMinimalResponseSchema),
})

export const getSalesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SaleDetailSchema),
})

export const patchSalesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = SaleRequestBaseSchema
      const M2 = Schema.StructWithRest(
        Schema.Struct({
          invoice_template_id: Schema.optionalKey(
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
              .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['invoice_template_id'].includes(key)),
        ),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(SaleMinimalResponseSchema),
})

export const postSalesIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(SaleMinimalResponseSchema),
})

export const putSalesIdCollectionStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaleCollectionStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(SaleMinimalResponseSchema),
})

export const getPeriodicSalesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_recurrence_period: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_recurrence_period: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      start_recorded_count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [0] }),
      ),
      end_recorded_count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [12] }),
      ),
      start_total_schedule_count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [0] }),
      ),
      end_total_schedule_count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [12] }),
      ),
      start_next_sales_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_next_sales_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      start_last_revenue_recognition_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      ),
      end_last_revenue_recognition_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31'] }),
      ),
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'reporting_section_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [67890] }),
            ),
          ),
        ),
      ),
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      periodic_sales_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PS-2024-0001'] }),
      ),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        periodic_sales: Schema.Array(PeriodicSaleDigestSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['periodic_sales', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postPeriodicSalesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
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
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const M2 = PeriodicSaleRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(PeriodicSaleMinimalResponseSchema),
})

export const getPeriodicSalesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = PeriodicSaleDigestSchema
      const M1 = Schema.Struct({
        total_amount_set: AmountSetSchema,
        each_amount_set: AmountSetSchema.annotate({ description: '定期売上額（単体）' }),
        each_amount_set_rates: Schema.Array(AmountSetRateSchema).annotate({
          description: '定期売上単体の税率',
        }),
        customer_order_no: Schema.NullOr(Schema.String).annotate({
          description: '顧客注文No.',
          jsonSchemaExamples: ['PO-2025-001'],
        }),
        recurrence_rule: RecurrenceRuleSchema,
        next_sales_on: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: '次回売上予定日', jsonSchemaExamples: ['2025-05-31'] }),
        lines: Schema.Array(PeriodicSaleLineDetailSchema).annotate({
          description: '定期売上明細リスト',
        }),
        billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
        bills_on_rule: Schema.NullOr(ScheduledDateRuleSchema),
        invoice_template_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: '請求書テンプレート名称',
            jsonSchemaExamples: ['デフォルトテンプレート'],
          }),
        ),
        invoice_subject: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: '請求書件名',
            jsonSchemaExamples: ['月額保守費用'],
          }),
        ),
        collects_on_rule: Schema.NullOr(ScheduledDateRuleSchema),
        collection_method_type: CollectionMethodTypeWithNoneSchema,
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export const patchPeriodicSalesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = PeriodicSaleRequestBaseSchema
      const M2 = Schema.StructWithRest(
        Schema.Struct({
          invoice_template_id: Schema.optionalKey(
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
              .annotate({ description: '請求書テンプレートID', jsonSchemaExamples: [10002] }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['invoice_template_id'].includes(key)),
        ),
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(PeriodicSaleMinimalResponseSchema),
})

export const getPeriodicSalesIdSalesEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ sales_entries: Schema.Array(SalesEntrySchema), meta: PaginationMetaSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sales_entries', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postPeriodicSalesIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(PeriodicSaleMinimalResponseSchema),
})

export const getSalesSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      periodic_sales_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 26, {
            expected: 'a string of 26 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      ),
      start_scheduled_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_scheduled_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
      ),
      'customer_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      start_bills_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_bills_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
      ),
      start_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'reporting_section_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              ).annotate({ jsonSchemaExamples: [67890] }),
            ),
          ),
        ),
      ),
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
      ),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        sales_schedules: Schema.Array(SalesScheduleDigestSchema).annotate({
          description: '売上予定一覧',
        }),
        meta: PaginationMetaSchema.annotate({ description: 'ページネーション情報' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['sales_schedules', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const getSalesSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesScheduleDetailSchema),
})

export const deleteSalesSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesScheduleMinimalResponseSchema),
})

export const patchSalesSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = SalesScheduleUpdateParamsSchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(SalesScheduleMinimalResponseSchema),
})

export const postSalesSchedulesIdActualizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(SalesScheduleActualizationResultSchema),
})

export const getOtherCostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
      start_amount_excluding_tax: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ),
      ),
      end_amount_excluding_tax: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
          Schema.isLessThanOrEqualToBigInt(999999999999n),
        ),
      ),
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      other_cost_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['OC-2024-0001'] }),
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
      start_incurred_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_incurred_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
      ),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        other_costs: Schema.Array(OtherCostDetailSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['other_costs', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postOtherCostsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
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
          amount_excluding_tax: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
              Schema.isLessThanOrEqualToBigInt(999999999999n),
            )
            .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
          incurred_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
          memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'メモ',
              jsonSchemaExamples: ['その他原価メモ'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(OtherCostMinimalResponseSchema),
})

export const getOtherCostsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OtherCostDetailSchema),
})

export const patchOtherCostsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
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
          amount_excluding_tax: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
                Schema.isLessThanOrEqualToBigInt(999999999999n),
              )
              .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
          ),
          incurred_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
          ),
          memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'メモ',
              jsonSchemaExamples: ['その他原価メモ'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(OtherCostMinimalResponseSchema),
})

export const postOtherCostsIdRestorationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(OtherCostMinimalResponseSchema),
})

export const postOtherCostsIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(OtherCostMinimalResponseSchema),
})

export const getProcurementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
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
      start_procurement_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      ),
      end_procurement_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
      ),
      'charge_employee_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'supplier_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      'business_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
      procurement_no: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PR-2024-0001'] }),
      ),
      payment_status: Schema.optionalKey(
        Schema.Literals(['not_settled', 'partially_settled', 'settled', 'none']).annotate({
          jsonSchemaExamples: ['not_settled'],
        }),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        procurements: Schema.Array(ProcurementDigestSchema),
        meta: PaginationMetaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['procurements', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postProcurementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          [
            'procurement_date',
            'supplier_id',
            'payments_on',
            'payment_method_type',
            'payment_partner_id',
            'lines',
          ].every((key) => Object.hasOwn(input, key)),
        ),
        Schema.makeFilter((input) => Object.keys(input).length === 0),
      )
      const M2 = ProcurementRequestBaseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(ProcurementMinimalResponseSchema),
})

export const getProcurementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProcurementDetailSchema),
})

export const patchProcurementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = WithCompanyIdSchema
      const M1 = ProcurementUpdateRequestBodySchema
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(ProcurementMinimalResponseSchema),
})

export const postProcurementsIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(ProcurementMinimalResponseSchema),
})

export const putProcurementsIdPaymentStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProcurementPaymentStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(ProcurementMinimalResponseSchema),
})

export const getAdvanceReceiptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        advance_receipts: Schema.Array(AdvanceReceiptDigestSchema).annotate({
          description: '前受金一覧',
        }),
        meta: PaginationMetaSchema.annotate({ description: 'ページネーション情報' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['advance_receipts', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postAdvanceReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema),
})

export const getAdvanceReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
      ).annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdvanceReceiptDetailSchema),
})

export const patchAdvanceReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema),
})

export const postAdvanceReceiptsIdCancellationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WithCompanyIdSchema),
  response: Schema.toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema),
})

export const postAdvanceReceiptsIdReductionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            ).annotate({ description: '売上タイトル', jsonSchemaExamples: ['売上サンプル案件'] }),
          ),
          customer_order_no: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(AdvanceReceiptReductionResultSchema),
})

export const postAdvanceReceiptsIdPeriodicReductionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            ).annotate({ description: '顧客注文No.', jsonSchemaExamples: ['C-PO-20211212-001'] }),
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  response: Schema.toStandardSchemaV1(AdvanceReceiptPeriodicReductionResultSchema),
})

export const putAdvanceReceiptsIdCollectionStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 26, {
          expected: 'a string of 26 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvanceReceiptCollectionStatusChangeRequestSchema),
  response: Schema.toStandardSchemaV1(AdvanceReceiptMinimalResponseSchema),
})
