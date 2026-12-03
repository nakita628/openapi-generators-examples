import { t } from 'elysia'

export const EmployeeSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 101,
      description: '従業員ID',
    }),
    display_name: t.String({ example: '田中太郎', description: '従業員名' }),
  },
  { additionalProperties: false, description: '社内担当者' },
)

export const MemberSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: 'メンバーID',
    }),
    display_name: t.String({ example: '山田花子', description: 'メンバー名' }),
  },
  { additionalProperties: false, description: '社内担当者' },
)

export const PartnerSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 1001,
      description: '取引先ID',
    }),
    name: t.String({ example: '株式会社サンプル', description: '取引先名' }),
    code: t.Optional(
      t.Union([t.String({ example: 'P-001', description: '取引先コード' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const SalesProgressionSchema = t.Union([
  t.Object(
    {
      id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '受注確度ID' }),
      name: t.String({ example: 'B', description: '受注確度名称' }),
    },
    { additionalProperties: false, description: '受注確度' },
  ),
  t.Null(),
])

export const BusinessPhaseSchema = t.Union([
  t.Object(
    {
      id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'フェーズID' }),
      name: t.String({ example: '引き合い', description: 'フェーズ名称' }),
    },
    { additionalProperties: false, description: '案件フェーズ' },
  ),
  t.Null(),
])

export const ReportingSectionSchema = t.Union([
  t.Object(
    {
      id: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 67890,
        description: '部門ID',
      }),
      name: t.String({ example: '開発部', description: '部門名' }),
    },
    { additionalProperties: false, description: '担当部門' },
  ),
  t.Null(),
])

export const BusinessDigestSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '案件ID' }),
    name: t.String({ example: 'サンプル案件', description: '案件名称' }),
    business_date: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '案件登録日' }), t.Null()]),
    ),
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    code: t.String({ example: 'B-0000000003', description: '案件コード' }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    closed: t.Boolean({ example: false, description: 'ロック状態' }),
    customer: t.Optional(t.Union([PartnerSchema, t.Null()])),
    sales_progression: t.Optional(SalesProgressionSchema),
    scheduled_completion_date: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '完了予定日' }), t.Null()]),
    ),
    completion_date: t.Optional(
      t.Union([t.Date({ example: '2025-06-15', description: '完了日' }), t.Null()]),
    ),
    business_phase: t.Optional(BusinessPhaseSchema),
    reporting_section: t.Optional(ReportingSectionSchema),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const PaginationMetaSchema = t.Object(
  {
    limit_value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 50,
      description: '現在の1ページあたりの件数',
    }),
    current_offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: '現在のオフセット件数',
    }),
    next_offset: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 50,
          description: '次のオフセット（存在しない場合はnull）',
        }),
        t.Null(),
      ]),
    ),
    prev_offset: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 0,
          description: '前のオフセット（存在しない場合はnull）',
        }),
        t.Null(),
      ]),
    ),
    total_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 200,
      description: '現在のフィルタ条件での総件数',
    }),
  },
  { additionalProperties: false },
)

export const ProductErrorSchema = t.Object(
  {
    status_code: t.Integer({
      minimum: 400,
      maximum: 599,
      example: 404,
      description: 'HTTPステータスコード',
    }),
    errors: t.Array(
      t.Object(
        {
          codes: t.Array(t.String({ example: 'company_not_found' }), {
            maxItems: 1,
            description: 'エラーコード',
          }),
          messages: t.Array(t.String({ example: '事業所が見つかりませんでした。' }), {
            description: 'エラーメッセージ',
          }),
        },
        { additionalProperties: false },
      ),
      { maxItems: 1, description: 'エラーの詳細' },
    ),
  },
  { description: 'エラー' },
)

export const AuthErrorSchema = t.Object(
  {
    message: t.Optional(
      t.String({ example: 'ログインをして下さい', description: 'エラーメッセージ' }),
    ),
    code: t.Optional(t.String({ example: 'invalid_access_token', description: 'エラーコード' })),
  },
  { additionalProperties: false, description: '認証エラー' },
)

export const WithCompanyIdSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
      description: '事業所ID',
    }),
  },
  { additionalProperties: false },
)

export const ChargeEmployeeIdSchema = t.Union([
  t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9223372036854776000,
    example: 101,
    description:
      '社内担当者の従業員ID\n\ncharge_member_id と同時に指定した場合は charge_member_id が優先されます。',
  }),
  t.Null(),
])

export const ChargeMemberIdSchema = t.Union([
  t.String({
    minLength: 26,
    maxLength: 26,
    example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
    description:
      '社内担当者のメンバーID\n\ncharge_employee_id と同時に指定した場合は charge_member_id が優先されます。',
  }),
  t.Null(),
])

export const CustomerIdSchema = t.Union([
  t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854776000,
    example: 1001,
    description: '顧客の取引先ID',
  }),
  t.Null(),
])

export const ReportingSectionIdSchema = t.Union([
  t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854776000,
    example: 67890,
    description: '担当部門ID<br>\n※ 親部門のIDは指定できません',
  }),
  t.Null(),
])

export const InternalMemoSchema = t.Union([
  t.String({ maxLength: 2000, example: '重要案件のため優先対応', description: '社内メモ' }),
  t.Null(),
])

export const BusinessRequestBaseSchema = t.Object(
  {
    name: t.Optional(
      t.String({ maxLength: 100, example: 'サンプル案件', description: '案件名称' }),
    ),
    code: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        example: 'B-0000000001',
        description:
          '案件コード（null・空文字での送信不可。POSTの自動採番ON時およびPATCHのキー省略時は省略可能）',
      }),
    ),
    business_date: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '案件登録日' }), t.Null()]),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    customer_id: t.Optional(CustomerIdSchema),
    prospect_sales_order: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 6000000,
        description: '受注見込',
        default: 0,
      }),
    ),
    sales_progression_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '受注確度ID',
        }),
        t.Null(),
      ]),
    ),
    scheduled_completion_date: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '完了予定日' }), t.Null()]),
    ),
    completion_date: t.Optional(
      t.Union([t.Date({ example: '2025-06-15', description: '完了日' }), t.Null()]),
    ),
    business_phase_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件フェーズID',
        }),
        t.Null(),
      ]),
    ),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    common_business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description:
            '紐付ける案件マスタID（ULID形式）。案件登録時のみ指定可能で、案件更新では紐付けの変更はできません（紐付け済みの案件に対して既存と異なる値を指定した場合はエラー）',
        }),
        t.Null(),
      ]),
    ),
    custom_fields: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            definition_id: t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: 'カスタム項目ID',
            }),
            value: t.Union([
              t.Union([t.String(), t.Number()], {
                example: 'サンプル値',
                description: 'カスタム項目の値',
              }),
              t.Null(),
            ]),
          }),
          {
            example: [
              { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTM', value: 'PJ-123456' },
              { definition_id: '01JPP4FD1CVQWCDSWA90VE1ZTN', value: 234 },
            ],
            description: 'カスタム項目',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BusinessMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '案件ID' }),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const CustomFieldPartnerValueSchema = t.Object(
  {
    type: t.Literal('partner', { example: 'partner', description: 'マスタ型の種別' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1001,
      description: '取引先ID',
    }),
    name: t.String({ example: 'サンプル取引先', description: '取引先名' }),
    code: t.Optional(
      t.Union([t.String({ example: 'P-001', description: '取引先コード' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '取引先型カスタム項目の値' },
)

export const CustomFieldSectionValueSchema = t.Object(
  {
    type: t.Literal('section', { example: 'section', description: 'マスタ型の種別' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 67890,
      description: '部門ID',
    }),
    name: t.String({ example: 'サンプル部門', description: '部門名' }),
  },
  { additionalProperties: false, description: '部門型カスタム項目の値' },
)

export const CustomFieldMasterItemValueSchema = t.Object(
  {
    type: t.Literal('master_item', { example: 'master_item', description: 'マスタ型の種別' }),
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '商品ID' }),
    name: t.String({ example: 'サンプル商品', description: '商品名' }),
    code: t.Optional(
      t.Union([t.String({ example: 'I-001', description: '商品コード' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '商品型カスタム項目の値' },
)

export const CustomFieldMemberValueSchema = t.Object(
  {
    type: t.Literal('member', { example: 'member', description: 'マスタ型の種別' }),
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'メンバーID' }),
    name: t.String({ example: 'サンプルメンバー', description: 'メンバー名' }),
  },
  { additionalProperties: false, description: 'メンバー型カスタム項目の値' },
)

export const CustomFieldMasterValueSchema = t.Union(
  [
    CustomFieldPartnerValueSchema,
    CustomFieldSectionValueSchema,
    CustomFieldMasterItemValueSchema,
    CustomFieldMemberValueSchema,
  ],
  { description: 'マスタ型カスタム項目の値' },
)

export const CustomFieldSchema = t.Object(
  {
    value: t.Union([
      t.Union([t.String(), t.Number(), CustomFieldMasterValueSchema], {
        example: 'サンプル値',
        description:
          'カスタム項目の値\n* 文字列型（text, textarea, date）: 文字列\n* 数値型（number, amount, quantity）: 数値\n* プルダウン型（enum）: 選択肢の名称（文字列）\n* マスタ型（partner, section, master_item, member）: マスタ情報オブジェクト',
      }),
      t.Null(),
    ]),
    definition_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: 'カスタム項目定義ID',
    }),
    definition_name: t.String({ example: 'カスタム項目1', description: 'カスタム項目定義名' }),
  },
  { additionalProperties: false, description: 'カスタム項目' },
)

export const BusinessDetailSchema = t.Intersect([
  BusinessDigestSchema,
  t.Object(
    {
      common_business_id: t.Optional(
        t.Union([
          t.String({
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '案件マスタID（ULID形式）',
          }),
          t.Null(),
        ]),
      ),
      actual_profit: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1000000,
            description: '粗利(実績)',
          }),
          t.Null(),
        ]),
      ),
      sales_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5000000,
            description: '売上合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      procurement_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 3000000,
            description: '仕入合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      other_cost_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1000000,
            description: 'その他原価実績',
          }),
          t.Null(),
        ]),
      ),
      prospect_sales_order: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 6000000,
            description: '受注見込',
          }),
          t.Null(),
        ]),
      ),
      prospect_purchase_order: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 3500000,
            description: '発注見込',
          }),
          t.Null(),
        ]),
      ),
      prospect_other_cost: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1200000,
            description: 'その他費用見込',
          }),
          t.Null(),
        ]),
      ),
      quotation_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5500000,
            description: '見積合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      sales_order_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5200000,
            description: '受注合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      delivered_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 4800000,
            description: '納品確定金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      bill_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 4800000,
            description: '請求合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      purchase_order_totals_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 3200000,
            description: '発注合計金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      actual_other_cost: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 900000,
            description: 'その他費用実績',
          }),
          t.Null(),
        ]),
      ),
      prospect_profit: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1300000,
            description: '粗利(見込)',
          }),
          t.Null(),
        ]),
      ),
      budget_profit: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1500000,
            description: '受発注差額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      margin_actual_rate_percent: t.Optional(
        t.Union([
          t.Number({ format: 'float', example: 20.5, description: '粗利率実績' }),
          t.Null(),
        ]),
      ),
      budget_total_labor_cost: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 2000000,
            description: '人件費(予算)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
          }),
          t.Null(),
        ]),
      ),
      actual_total_labor_cost: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 1800000,
            description: '人件費(実績)\n\n※freee工数管理と連携している場合のみ値が反映されます\n',
          }),
          t.Null(),
        ]),
      ),
      internal_memo: t.Optional(InternalMemoSchema),
      custom_fields: t.Array(CustomFieldSchema, {
        example: [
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
        description: 'カスタム項目一覧',
      }),
    },
    { additionalProperties: false },
  ),
])

export const ReportingSectionIdsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 67890 }),
)

export const DatePeriodSchema = t.Object(
  {
    from: t.Date({ example: '2025-04-01', description: '開始日' }),
    to: t.Date({ example: '2025-06-30', description: '終了日' }),
  },
  { additionalProperties: false, description: '発生予定期間' },
)

export const BusinessSchema = t.Union([
  t.Object(
    {
      id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '案件ID' }),
      code: t.String({ example: 'B-001', description: '案件コード' }),
      name: t.String({ example: 'サンプル案件', description: '案件名' }),
      closed: t.Boolean({ example: false, description: 'ロック状態' }),
    },
    { additionalProperties: false, description: '案件' },
  ),
  t.Null(),
])

export const CostBudgetBaseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '原価予算ID',
    }),
    cost_budget_no: t.String({ example: 'CB-0001', description: '原価予算No.' }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    type: t.UnionEnum(['procurement', 'external_procurement', 'other_cost'], {
      example: 'procurement',
      description:
        '原価種別 (仕入: procurement, 外部仕入: external_procurement, その他原価: other_cost)',
      default: undefined,
    }),
    amount_excluding_tax: t.Integer({
      format: 'int64',
      minimum: -999999999999,
      maximum: 999999999999,
      example: 100000,
      description: '税抜金額',
    }),
    date_period: DatePeriodSchema,
    business: t.Optional(BusinessSchema),
    memo: t.Optional(
      t.Union([t.String({ example: '備考テキスト', description: '備考' }), t.Null()]),
    ),
    reporting_section: t.Optional(ReportingSectionSchema),
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const MasterItemDetailSchema = t.Union([
  t.Object(
    {
      id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '商品ID' }),
      code: t.Optional(
        t.Union([t.String({ example: 'P-001', description: '商品コード' }), t.Null()]),
      ),
      name: t.String({ example: 'パンフレットA4', description: '商品名' }),
    },
    { additionalProperties: false, description: '商品情報' },
  ),
  t.Null(),
])

export const DealLineTypeDetailSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '明細取引タイプID' }),
    name: t.String({ example: '課税売上10%', description: '明細取引タイプ名' }),
  },
  { additionalProperties: false, description: '明細取引タイプ' },
)

export const TaxTypeDetailSchema = t.Union([
  t.Object(
    {
      code: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description: '税区分コード<br>※freee会計 APIで参照可能な税区分のコードです',
      }),
      name: t.String({ example: '課税売上10%', description: '税区分名' }),
    },
    { additionalProperties: false, description: '税区分' },
  ),
  t.Null(),
])

export const AccountItemSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 12345,
      description: '勘定科目ID',
    }),
    name: t.String({ example: '仕入高', description: '勘定科目名' }),
  },
  { additionalProperties: false, description: '勘定科目' },
)

export const MemoTagDetailSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 3001,
      description: 'メモタグID',
    }),
    name: t.String({ example: '重要案件', description: 'メモタグ名' }),
  },
  { additionalProperties: false, description: 'メモタグ' },
)

export const ItemTagDetailSchema = t.Union([
  t.Object(
    {
      id: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 2001,
        description: '会計品目タグID',
      }),
      name: t.String({ example: '印刷物', description: '会計品目タグ名' }),
    },
    { additionalProperties: false, description: '会計品目タグ' },
  ),
  t.Null(),
])

export const SegmentTagSchema = t.Union([
  t.Object(
    {
      id: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 12345,
        description: 'セグメントタグID',
      }),
      name: t.String({ example: 'プロジェクトA', description: 'セグメントタグ名' }),
    },
    { additionalProperties: false, description: 'セグメントタグ' },
  ),
  t.Null(),
])

export const AccountingReportingSectionDetailSchema = t.Union([
  t.Object(
    {
      id: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 1001,
        description: '部門ID',
      }),
      name: t.String({ example: '営業部', description: '部門名' }),
    },
    { additionalProperties: false, description: '会計計上部門' },
  ),
  t.Null(),
])

export const ProcurementCostBudgetSchema = t.Intersect(
  [
    CostBudgetBaseSchema,
    t.Object(
      {
        type: t.Optional(t.Literal('procurement')),
        supplier: t.Optional(t.Union([PartnerSchema, t.Null()])),
        payment_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
        master_item: t.Optional(MasterItemDetailSchema),
        deal_line_type: DealLineTypeDetailSchema,
        quantity: t.Number({ format: 'double', example: 10, description: '数量' }),
        uom_name: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
        unit_price: t.Number({
          format: 'double',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 1000,
          description: '単価',
        }),
        tax_division: TaxTypeDetailSchema,
        account_item: AccountItemSchema,
        memo_tags: t.Optional(
          t.Union([t.Array(MemoTagDetailSchema, { description: 'メモタグ' }), t.Null()]),
        ),
        item_tag: t.Optional(t.Union([ItemTagDetailSchema, t.Null()])),
        segment_tag_1: t.Optional(SegmentTagSchema),
        segment_tag_2: t.Optional(SegmentTagSchema),
        segment_tag_3: t.Optional(SegmentTagSchema),
        accounting_reporting_section: t.Optional(AccountingReportingSectionDetailSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '原価予算 (仕入)' },
)

export const BasicCostBudgetSchema = t.Intersect(
  [
    CostBudgetBaseSchema,
    t.Object(
      {
        type: t.Optional(
          t.UnionEnum(['external_procurement', 'other_cost'], { default: undefined }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '原価予算 (外部仕入・その他原価)' },
)

export const CostBudgetDetailSchema = t.Union(
  [BasicCostBudgetSchema, ProcurementCostBudgetSchema],
  { description: '原価予算詳細' },
)

export const CostBudgetRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    period_from_date: t.Optional(t.Date({ example: '2025-04-01', description: '期間開始日' })),
    period_to_date: t.Optional(t.Date({ example: '2025-06-30', description: '期間終了日' })),
    memo: t.Optional(
      t.Union([t.String({ example: '備考テキスト', description: '備考' }), t.Null()]),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1,
          description: '担当部門ID',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '原価予算リクエスト共通' },
)

export const ProcurementCostBudgetRequestPropertiesSchema = t.Object(
  {
    supplier_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1001,
          description: '仕入先の取引先ID',
        }),
        t.Null(),
      ]),
    ),
    payment_partner_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1002,
          description: '支払先の取引先ID',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Number({
        format: 'float',
        minimum: -99999999,
        maximum: 99999999,
        example: 10,
        description: '数量',
      }),
    ),
    unit_price: t.Optional(
      t.Number({
        format: 'float',
        minimum: -999999999999,
        maximum: 999999999999,
        example: 10,
        description: '単価',
      }),
    ),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 100, example: '個', description: '単位' }), t.Null()]),
    ),
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    deal_line_type_id: t.Optional(
      t.String({
        minLength: 26,
        maxLength: 26,
        example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
        description: '明細取引タイプID',
      }),
    ),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1,
          description: '会計計上部門ID',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    memo_tag_ids: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    segment_tag_1_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ1のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_2_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ2のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_3_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ3のID',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: '原価予算リクエスト 仕入固有プロパティ' },
)

export const ProcurementCostBudgetCreateRequestSchema = t.Intersect(
  [
    CostBudgetRequestBaseSchema,
    ProcurementCostBudgetRequestPropertiesSchema,
    t.Object({ type: t.Literal('procurement') }, { additionalProperties: false }),
  ],
  { description: '原価予算登録リクエスト (仕入)' },
)

export const BasicCostBudgetRequestPropertiesSchema = t.Object(
  {
    amount_excluding_tax: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: -999999999999,
        maximum: 999999999999,
        example: 10000,
        description: '税抜金額',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: '原価予算リクエスト 外部仕入・その他原価固有プロパティ',
  },
)

export const BasicCostBudgetCreateRequestSchema = t.Intersect(
  [
    CostBudgetRequestBaseSchema,
    BasicCostBudgetRequestPropertiesSchema,
    t.Object({ type: t.UnionEnum(['external_procurement', 'other_cost'], { default: undefined }) }),
  ],
  { description: '原価予算登録リクエスト (外部仕入・その他原価)' },
)

export const CostBudgetCreateRequestDetailSchema = t.Union(
  [BasicCostBudgetCreateRequestSchema, ProcurementCostBudgetCreateRequestSchema],
  { description: '原価予算登録リクエスト' },
)

export const CostBudgetMinimalResponseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '原価予算ID',
    }),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false, description: '原価予算登録・更新・取消のレスポンス' },
)

export const BusinessPhase2Schema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'ID' }),
    name: t.String({ example: '引き合い', description: '名称' }),
  },
  { additionalProperties: false },
)

export const SalesProgression2Schema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'ID' }),
    name: t.String({ example: 'A', description: '名称' }),
  },
  { additionalProperties: false },
)

export const MasterItemSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'ID' }),
    code: t.String({ example: 'ITEM-001', description: '商品コード' }),
    name: t.String({ example: 'サンプル商品', description: '商品名' }),
    display_name: t.String({ example: 'サンプル商品（表示用）', description: '表示名' }),
    uom_name: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
    unit_price: t.Optional(
      t.Union([t.Number({ format: 'float', example: 1000, description: '単価' }), t.Null()]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 128,
          description: '税区分',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    memo_tag_ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9223372036854776000, example: 3001 }),
      { description: 'メモタグID' },
    ),
    quantity: t.Optional(
      t.Union([t.Number({ format: 'float', example: 10, description: '標準数量' }), t.Null()]),
    ),
    account_item_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 12345,
          description: '勘定科目ID',
        }),
        t.Null(),
      ]),
    ),
    reduced: t.Optional(
      t.Union([t.Boolean({ example: false, description: '軽減税率対象フラグ' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const DealLineTypeSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'ID' }),
    code: t.Optional(
      t.Union([t.String({ example: 'LT-0000000001', description: 'コード' }), t.Null()]),
    ),
    name: t.String({ example: '課税売上', description: '名称' }),
    type: t.UnionEnum(['sales', 'procurement'], {
      example: 'sales',
      description: '利用区分',
      default: undefined,
    }),
    account_item_id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 12345,
      description: '勘定科目ID',
    }),
    tax_code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 128,
      description: '税区分',
    }),
    reduced: t.Boolean({ example: false, description: '軽減税率対象フラグ' }),
    is_default: t.Boolean({ example: false, description: '既定フラグ' }),
  },
  { additionalProperties: false },
)

export const Employee2Schema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, example: 101, description: 'ID' }),
    num: t.Optional(t.Union([t.String({ example: 'A001', description: '従業員番号' }), t.Null()])),
    display_name: t.String({ example: '山田太郎', description: '表示名' }),
  },
  { additionalProperties: false },
)

export const MasterMemberSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: 'メンバーID',
    }),
    num: t.String({ example: 'A001', description: '従業員番号。未設定の場合は空文字。' }),
    display_name: t.String({
      example: '山田太郎',
      description:
        '表示名。従業員マスタに未設定の場合はアカウント管理の表示名・メールアドレスで補完します。',
    }),
  },
  { additionalProperties: false },
)

export const CustomFieldDefinitionBaseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'カスタム項目定義のID' }),
    key: t.String({ example: 'custom_field_001', description: 'カスタム項目定義のキー' }),
    display_name: t.String({ example: 'プロジェクトコード', description: '表示名' }),
    type: t.UnionEnum(
      [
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
      ],
      {
        example: 'text',
        description:
          'カスタム項目の入力形式\n* `text` - 一行テキスト\n* `textarea` - 複数行テキスト\n* `amount` - 金額\n* `quantity` - 数量\n* `number` - 数値\n* `date` - 日付\n* `enum` - プルダウン\n* `partner` - 取引先\n* `section` - 部門\n* `master_item` - 商品\n* `member` - メンバー',
        default: undefined,
      },
    ),
    required: t.Boolean({ example: false, description: '必須項目かどうか' }),
    description: t.Optional(
      t.Union([
        t.String({ example: 'プロジェクトを識別するためのコード', description: '項目の説明' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TextCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('text', { example: 'text' }) }, { additionalProperties: false }),
])

export const TextareaCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object(
    { type: t.Literal('textarea', { example: 'textarea' }) },
    { additionalProperties: false },
  ),
])

export const AmountCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('amount', { example: 'amount' }) }, { additionalProperties: false }),
])

export const QuantityCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object(
    { type: t.Literal('quantity', { example: 'quantity' }) },
    { additionalProperties: false },
  ),
])

export const NumberCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object(
    {
      type: t.Literal('number', { example: 'number' }),
      unit: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
    },
    { additionalProperties: false },
  ),
])

export const DateCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('date', { example: 'date' }) }, { additionalProperties: false }),
])

export const EnumCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object(
    {
      type: t.Literal('enum', { example: 'enum' }),
      enumerations: t.Array(
        t.Object(
          {
            id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'ID' }),
            name: t.String({ example: 'オプション1', description: '表示名' }),
            usable: t.Boolean({
              example: true,
              description:
                '入力候補に使用可能かどうか<br><br>※falseの場合、その選択肢自体は削除せず、Web画面での案件登録時などに入力候補として表示されません。ただし案件登録APIなどでfalseの選択肢をパラメータに指定すれば設定できます。',
            }),
          },
          { additionalProperties: false },
        ),
        { description: '選択肢' },
      ),
    },
    { additionalProperties: false },
  ),
])

export const PartnerCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('partner', { example: 'partner' }) }, { additionalProperties: false }),
])

export const SectionCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('section', { example: 'section' }) }, { additionalProperties: false }),
])

export const MasterItemCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object(
    { type: t.Literal('master_item', { example: 'master_item' }) },
    { additionalProperties: false },
  ),
])

export const MemberCustomFieldDefinitionSchema = t.Intersect([
  CustomFieldDefinitionBaseSchema,
  t.Object({ type: t.Literal('member', { example: 'member' }) }, { additionalProperties: false }),
])

export const CustomFieldDefinitionSchema = t.Union([
  TextCustomFieldDefinitionSchema,
  TextareaCustomFieldDefinitionSchema,
  AmountCustomFieldDefinitionSchema,
  QuantityCustomFieldDefinitionSchema,
  NumberCustomFieldDefinitionSchema,
  DateCustomFieldDefinitionSchema,
  EnumCustomFieldDefinitionSchema,
  PartnerCustomFieldDefinitionSchema,
  SectionCustomFieldDefinitionSchema,
  MasterItemCustomFieldDefinitionSchema,
  MemberCustomFieldDefinitionSchema,
])

export const ProcurementStatusSchema = t.UnionEnum(['not_sold', 'partially_sold', 'sold'], {
  example: 'not_sold',
  description: '仕入ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
  default: undefined,
})

export const PaymentStatusSchema = t.UnionEnum(
  ['none', 'not_settled', 'partially_settled', 'settled'],
  {
    example: 'not_settled',
    description:
      '支払ステータス (なし: none, 未決済: not_settled, 一部決済済: partially_settled, 決済済: settled)',
    default: undefined,
  },
)

export const PaymentMethodTypeSchema = t.UnionEnum(['transfer', 'cash', 'bill_payable'], {
  example: 'transfer',
  description: '支払方法 (振込: transfer, 現金: cash, 手形: bill_payable)',
  default: undefined,
})

export const AmountSetSchema = t.Object(
  {
    excluding_tax: t.Integer({
      format: 'int64',
      minimum: -999999999999,
      maximum: 999999999999,
      example: 100000,
      description: '税抜金額',
    }),
    tax: t.Integer({
      format: 'int64',
      minimum: -999999999999,
      maximum: 999999999999,
      example: 10000,
      description: '税額',
    }),
    including_tax: t.Integer({
      format: 'int64',
      minimum: -999999999999,
      maximum: 999999999999,
      example: 110000,
      description: '税込金額',
    }),
  },
  { additionalProperties: false, description: '金額セット' },
)

export const PurchaseOrderDigestSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '発注ID',
    }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    business: t.Optional(BusinessSchema),
    purchase_order_no: t.String({ example: 'PO211212-00001', description: '発注No.' }),
    branch_no: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1,
          description: '枝番',
        }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件発注の件', description: '発注タイトル' }),
        t.Null(),
      ]),
    ),
    purchase_order_date: t.Date({ example: '2025-04-01', description: '発注日' }),
    procurements_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-01', description: '仕入予定日' }), t.Null()]),
    ),
    supplier: PartnerSchema,
    is_qualified_invoice_issuer: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        }),
        t.Null(),
      ]),
    ),
    delivery_deadline: t.Optional(
      t.Union([t.Date({ example: '2025-06-01', description: '納品期限日' }), t.Null()]),
    ),
    delivery_location: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '東京都渋谷区', description: '納品場所' }),
        t.Null(),
      ]),
    ),
    purchase_order_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '発注書備考',
          description: '発注書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    issued: t.Boolean({ example: false, description: '送付ステータス' }),
    issued_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '送付日' }), t.Null()]),
    ),
    purchase_order_template: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Integer({
              format: 'int64',
              maximum: 9223372036854776000,
              example: 10001,
              description: '発注書テンプレートID',
            }),
            name: t.String({
              example: 'デフォルトテンプレート',
              description: '発注書テンプレート名称',
            }),
          },
          { additionalProperties: false, description: '発注書テンプレート' },
        ),
        t.Null(),
      ]),
    ),
    purchase_order_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件発注の件', description: '発注書件名' }),
        t.Null(),
      ]),
    ),
    procurement_status: ProcurementStatusSchema,
    recorded_procurement_amount_excluding_tax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 50000,
      description: '仕入計上済金額(税抜)',
    }),
    remaining_procurement_amount_excluding_tax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 50000,
      description: '仕入残金額(税抜)',
    }),
    payment_status: PaymentStatusSchema,
    payments_on: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '支払予定日' }), t.Null()]),
    ),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner: PartnerSchema,
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DefaultTitleSchema = t.Union([
  t.UnionEnum(['none', 'to_person', 'to_organization'], {
    description: '敬称区分 (なし: none, 様: to_person, 御中: to_organization)',
    default: undefined,
  }),
  t.Null(),
])

export const RecipientAddressSchema = t.Object(
  {
    official_name: t.Optional(
      t.Union([t.String({ example: '株式会社サンプル', description: '正式名称' }), t.Null()]),
    ),
    default_title: t.Optional(t.Union([DefaultTitleSchema, t.Null()])),
    zipcode: t.Optional(
      t.Union([t.String({ example: '150-0001', description: '郵便番号' }), t.Null()]),
    ),
    prefecture_code: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 12,
          description:
            '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
        }),
        t.Null(),
      ]),
    ),
    street_name1: t.Optional(
      t.Union([t.String({ example: '渋谷区神宮前1-1-1', description: '住所1' }), t.Null()]),
    ),
    street_name2: t.Optional(
      t.Union([t.String({ example: 'サンプルビル3F', description: '住所2' }), t.Null()]),
    ),
    contact_department: t.Optional(
      t.Union([t.String({ example: '営業部', description: '連絡先部署' }), t.Null()]),
    ),
    contact_name: t.Optional(
      t.Union([t.String({ example: '山田太郎', description: '連絡先名' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '宛先' },
)

export const LineTypeSchema = t.UnionEnum(['basic', 'text'], {
  description: '明細種別',
  default: undefined,
})

export const BasicLineParamsSchema = t.Object(
  {
    line_type: LineTypeSchema,
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    deal_line_type_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '明細取引タイプID',
    }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 200, example: 'パンフレットデザイン料', description: '摘要' }),
        t.Null(),
      ]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 10, example: '個', description: '単位' }), t.Null()]),
    ),
    unit_price: t.Number({
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      example: 1000,
      description: '単価',
    }),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 67890,
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    memo_tags: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    withholding_enabled: t.Boolean({ example: false, description: '源泉徴収税対象明細かどうか' }),
    is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力を行うかどうか' }),
    tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '通常明細パラメータ' },
)

export const TextLineParamsSchema = t.Object(
  {
    line_type: LineTypeSchema,
    text: t.String({
      maxLength: 200,
      example: '備考：特急料金が含まれます',
      description: 'テキスト行',
    }),
  },
  { additionalProperties: false, description: 'テキスト明細パラメータ' },
)

export const PurchaseOrderLineParamsSchema = t.Union(
  [BasicLineParamsSchema, TextLineParamsSchema],
  { description: '明細パラメータ' },
)

export const PurchaseOrderRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件発注の件', description: '発注タイトル' }),
        t.Null(),
      ]),
    ),
    purchase_order_date: t.Optional(t.Date({ example: '2025-04-01', description: '発注日' })),
    procurements_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-01', description: '仕入予定日' }), t.Null()]),
    ),
    supplier_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '仕入先の取引先ID',
      }),
    ),
    is_qualified_invoice_issuer: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        }),
        t.Null(),
      ]),
    ),
    delivery_deadline: t.Optional(
      t.Union([t.Date({ example: '2025-05-15', description: '納品期限日' }), t.Null()]),
    ),
    delivery_location: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '東京都渋谷区', description: '納品場所' }),
        t.Null(),
      ]),
    ),
    purchase_order_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '納期厳守でお願いします',
          description: '発注書の備考欄に記載する内容',
        }),
        t.Null(),
      ]),
    ),
    purchase_order_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10001,
          description: '発注書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    purchase_order_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件発注の件', description: '発注書件名' }),
        t.Null(),
      ]),
    ),
    recipient_address: t.Optional(RecipientAddressSchema),
    payments_on: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '支払予定日' }), t.Null()]),
    ),
    payment_method_type: t.Optional(PaymentMethodTypeSchema),
    payment_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '支払先の取引先ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(
      t.Array(PurchaseOrderLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description: '明細リスト',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PurchaseOrderMinimalResponseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '発注ID',
    }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const AmountSetRateSchema = t.Object(
  {
    rate: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10,
      description: '税率',
    }),
    reduced: t.Boolean({ example: false, description: '軽減税率フラグ' }),
    amount_set: AmountSetSchema,
    amount_of_deductible_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5000,
          description: '控除可能税額',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '税率を含む金額セット' },
)

export const BasicLineDetailSchema = t.Object(
  {
    line_no: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '明細行番号',
    }),
    line_type: LineTypeSchema,
    master_item: t.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: t.Optional(
      t.Union([t.String({ example: 'パンフレットデザイン料', description: '摘要' }), t.Null()]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
    unit_price: t.Number({ format: 'double', example: 1000, description: '単価' }),
    amount_set: AmountSetSchema,
    tax_type: t.Optional(TaxTypeDetailSchema),
    accounting_reporting_section: t.Optional(AccountingReportingSectionDetailSchema),
    item_tag: t.Optional(ItemTagDetailSchema),
    memo_tags: t.Optional(
      t.Union([t.Array(MemoTagDetailSchema, { description: 'メモタグ' }), t.Null()]),
    ),
    withholding_enabled: t.Boolean({ example: false, description: '源泉徴収税対象明細かどうか' }),
  },
  { additionalProperties: false, description: '通常明細詳細' },
)

export const TextLineDetailSchema = t.Object(
  {
    line_no: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '明細行番号',
    }),
    line_type: LineTypeSchema,
    text: t.String({ example: '備考：特急料金が含まれます', description: 'テキスト行' }),
  },
  { additionalProperties: false, description: 'テキスト明細詳細' },
)

export const PurchaseOrderLineDetailSchema = t.Union(
  [BasicLineDetailSchema, TextLineDetailSchema],
  { description: '明細詳細' },
)

export const PurchaseOrderDetailSchema = t.Intersect(
  [
    PurchaseOrderDigestSchema,
    t.Object(
      {
        amount_set_rates: t.Array(AmountSetRateSchema),
        recipient_address: RecipientAddressSchema,
        lines: t.Array(PurchaseOrderLineDetailSchema, { description: '明細リスト' }),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '発注詳細' },
)

export const QuotationStatusSchema = t.UnionEnum(['unanswered', 'order_received', 'order_lost'], {
  example: 'unanswered',
  description: '見積ステータス (未受注: unanswered, 受注済: order_received, 失注: order_lost)',
  default: undefined,
})

export const DeliveryProgressSchema = t.UnionEnum(
  ['not_delivered', 'partially_delivered', 'delivered'],
  {
    example: 'not_delivered',
    description:
      '納品進捗 (未納品: not_delivered, 一部納品済: partially_delivered, 納品済: delivered)',
    default: undefined,
  },
)

export const DeliveryIssueProgressSchema = t.UnionEnum(
  ['not_issued', 'partially_issued', 'issued'],
  {
    example: 'not_issued',
    description:
      '納品書発行進捗 (未発行: not_issued, 一部発行済: partially_issued, 発行済: issued)',
    default: undefined,
  },
)

export const SalesStatusSchema = t.UnionEnum(['not_sold', 'partially_sold', 'sold'], {
  example: 'not_sold',
  description: '売上ステータス (未計上: not_sold, 一部計上済: partially_sold, 計上済: sold)',
  default: undefined,
})

export const BillingStatusSchema = t.UnionEnum(
  ['not_billed', 'partially_billed', 'billed', 'none'],
  {
    example: 'not_billed',
    description:
      '請求書送付ステータス (未送付: not_billed, 一部送付済: partially_billed, 送付済: billed, 対象外: none)\n※partially_billed（一部送付済）は納品でのみ発生します。none（対象外）は売上でのみ発生します。',
    default: undefined,
  },
)

export const QuotationDigestSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '見積ID' }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    quotation_no: t.String({ example: 'Q211212-00001', description: '見積No.' }),
    branch_no: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1,
          description: '枝番',
        }),
        t.Null(),
      ]),
    ),
    quotation_date: t.Date({ example: '2025-04-01', description: '見積日' }),
    quotation_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件見積の件', description: '見積書件名' }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件見積の件', description: '見積タイトル' }),
        t.Null(),
      ]),
    ),
    expires_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-01', description: '有効期限日' }), t.Null()]),
    ),
    delivery_deadline: t.Optional(
      t.Union([t.Date({ example: '2025-06-01', description: '納品期限日' }), t.Null()]),
    ),
    delivery_location: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '東京都渋谷区', description: '納品場所' }),
        t.Null(),
      ]),
    ),
    issued: t.Boolean({ example: false, description: '送付ステータス' }),
    issued_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '送付日' }), t.Null()]),
    ),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    quotation_status: QuotationStatusSchema,
    delivery_progress: DeliveryProgressSchema,
    delivery_issue_progress: DeliveryIssueProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    customer: PartnerSchema,
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    business: t.Optional(BusinessSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    quotation_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '見積書備考',
          description: '見積書の備考欄に記載する内容',
        }),
        t.Null(),
      ]),
    ),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const QuotationListItemSchema = t.Intersect(
  [
    QuotationDigestSchema,
    t.Object(
      {
        gross_profit_amount_excluding_tax: t.Optional(
          t.Union([
            t.Number({
              format: 'double',
              minimum: -999999999999,
              maximum: 999999999999,
              example: 30000,
              description:
                '粗利額計(税抜)。税込入力の見積、または粗利情報を持つ明細が1件もない見積では null',
            }),
            t.Null(),
          ]),
        ),
        gross_profit_rate: t.Optional(
          t.Union([
            t.Number({
              format: 'double',
              minimum: -99999.999,
              maximum: 99999.999,
              example: 30,
              description:
                '粗利率(%)。粗利額計が null の場合、または原価計・売価計のいずれかが0以下の場合は null',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '見積一覧の要素' },
)

export const QuotationGrossProfitParamsSchema = t.Union([
  t.Object(
    {
      cost: t.Number({
        format: 'double',
        minimum: 0,
        maximum: 999999999999,
        example: 700,
        description: '原価(単価)',
      }),
      memo: t.Optional(
        t.Union([
          t.String({ maxLength: 255, example: '仕入先A社の見積による', description: '社内メモ' }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description:
        '明細の粗利情報<br>\n※ 集計軸は粗利率固定です。売価は明細の単価が使われ、粗利額・各率は原価と売価から自動計算されます<br>\n※ 税方式が外税の顧客でのみ登録されます。内税の場合は指定しても無視されます',
    },
  ),
  t.Null(),
])

export const QuotationBasicLineParamsSchema = t.Intersect(
  [
    BasicLineParamsSchema,
    t.Object(
      { gross_profit: t.Optional(QuotationGrossProfitParamsSchema) },
      { additionalProperties: false },
    ),
  ],
  { description: '見積通常明細パラメータ' },
)

export const QuotationLineParamsSchema = t.Union(
  [QuotationBasicLineParamsSchema, TextLineParamsSchema],
  { description: '明細パラメータ' },
)

export const QuotationRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件見積の件', description: '見積タイトル' }),
        t.Null(),
      ]),
    ),
    quotation_date: t.Optional(t.Date({ example: '2025-04-01', description: '見積日' })),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    expires_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-30', description: '有効期限日' }), t.Null()]),
    ),
    delivery_deadline: t.Optional(
      t.Union([t.Date({ example: '2025-05-15', description: '納品期限日' }), t.Null()]),
    ),
    delivery_location: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '東京都渋谷区', description: '納品場所' }),
        t.Null(),
      ]),
    ),
    quotation_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10001,
          description: '見積書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    quotation_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件見積の件', description: '見積書件名' }),
        t.Null(),
      ]),
    ),
    quotation_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '有効期限内にご回答ください',
          description: '見積書の備考欄に記載する内容',
        }),
        t.Null(),
      ]),
    ),
    recipient_address: t.Optional(RecipientAddressSchema),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(t.Array(QuotationLineParamsSchema, { description: '明細リスト' })),
  },
  { additionalProperties: false },
)

export const QuotationMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '見積ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const QuotationGrossProfitDetailSchema = t.Union([
  t.Object(
    {
      cost: t.Optional(
        t.Union([
          t.Number({ format: 'double', example: 700, description: '原価(単価)' }),
          t.Null(),
        ]),
      ),
      sales_price: t.Number({ format: 'double', example: 1000, description: '売価(単価)' }),
      memo: t.Optional(
        t.Union([
          t.String({ example: '仕入先A社の見積による', description: '社内メモ' }),
          t.Null(),
        ]),
      ),
      profit_amount: t.Number({
        format: 'double',
        example: 300,
        description: '粗利額(単価。売価 − 原価)',
      }),
      total_cost: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            example: 70000,
            description: '原価計(原価 × 数量)。原価未入力の場合は null',
          }),
          t.Null(),
        ]),
      ),
      total_price: t.Number({
        format: 'double',
        example: 100000,
        description: '売価計(売価 × 数量)',
      }),
      total_gross_profit: t.Number({
        format: 'double',
        example: 30000,
        description: '粗利額計(売価計 − 原価計)',
      }),
      cost_rate: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            example: 70,
            description: '原価率(%)。売価計・原価計のいずれかが0以下の場合は null',
          }),
          t.Null(),
        ]),
      ),
      profit_rate: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            example: 30,
            description: '粗利率(%)。売価計・原価計のいずれかが0以下の場合は null',
          }),
          t.Null(),
        ]),
      ),
      markup_rate: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            example: 42.86,
            description: '上乗せ率(%)。売価計・原価計のいずれかが0以下の場合は null',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description: '明細の粗利情報<br>\n※ 原価が未入力の明細は原価・原価計・各率が null になります',
    },
  ),
  t.Null(),
])

export const QuotationBasicLineDetailSchema = t.Intersect(
  [
    BasicLineDetailSchema,
    t.Object(
      { gross_profit: t.Optional(QuotationGrossProfitDetailSchema) },
      { additionalProperties: false },
    ),
  ],
  { description: '見積通常明細詳細' },
)

export const QuotationLineDetailSchema = t.Union(
  [QuotationBasicLineDetailSchema, TextLineDetailSchema],
  { description: '明細詳細' },
)

export const QuotationGrossProfitSummarySchema = t.Union([
  t.Object(
    {
      gross_profit_amount_excluding_tax: t.Number({
        format: 'double',
        example: 30000,
        description: '粗利額計(税抜)',
      }),
      gross_profit_rate: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            example: 30,
            description: '粗利率(%)。原価計・売価計のいずれかが0以下の場合は null',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description: '見積全体の粗利合計<br>\n※ 粗利情報を持つ明細が1件もない場合は null',
    },
  ),
  t.Null(),
])

export const QuotationDetailSchema = t.Intersect([
  QuotationDigestSchema,
  t.Object(
    {
      amount_set_rates: t.Array(AmountSetRateSchema),
      quotation_template_name: t.String({
        example: 'デフォルトテンプレート',
        description: '見積書テンプレート名称',
      }),
      recipient_address: RecipientAddressSchema,
      lines: t.Array(QuotationLineDetailSchema, { description: '明細リスト' }),
      gross_profit_summary: t.Optional(QuotationGrossProfitSummarySchema),
    },
    { additionalProperties: false },
  ),
])

export const QuotationStatusForUpdateSchema = t.UnionEnum(['unanswered', 'order_lost'], {
  example: 'unanswered',
  description: '更新可能な見積ステータス (未受注: unanswered, 失注: order_lost)',
  default: undefined,
})

export const QuotationStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object({ quotation_status: QuotationStatusForUpdateSchema }, { additionalProperties: false }),
  ],
  { description: '見積ステータス変更リクエスト' },
)

export const CollectionStatusSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'],
  {
    example: 'not_settled',
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 無効: invalidated, 対象外: none)\n※invalidated（無効）は請求でのみ発生します。売上・納品では発生しません。',
    default: undefined,
  },
)

export const SalesOrderDigestSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '受注ID' }),
    sales_order_no: t.String({ example: 'S211212-00001', description: '受注No.' }),
    sales_order_subject: t.Optional(
      t.Union([
        t.String({ example: 'サンプル案件受注の件', description: '受注タイトル' }),
        t.Null(),
      ]),
    ),
    sales_order_date: t.Date({ example: '2025-04-01', description: '受注日' }),
    customer_order_no: t.Optional(
      t.Union([t.String({ example: 'C-PO-20250401-001', description: '顧客注文No.' }), t.Null()]),
    ),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    customer: PartnerSchema,
    sales_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '売上予定日' }), t.Null()]),
    ),
    delivery_progress: DeliveryProgressSchema,
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
    business: t.Optional(BusinessSchema),
    quotation_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '見積ID',
        }),
        t.Null(),
      ]),
    ),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
  },
  { additionalProperties: false },
)

export const BillingCreatingMethodTypeSchema = t.UnionEnum(['automatically', 'manually'], {
  example: 'automatically',
  description: '請求作成方法区分 (自動作成: automatically, 手動作成: manually)',
  default: undefined,
})

export const CollectionMethodTypeSchema = t.UnionEnum(
  ['transfer', 'cash', 'bill_payable', 'direct_debit'],
  {
    example: 'transfer',
    description: '入金方法 (振込: transfer, 現金: cash, 手形: bill_payable, 振替: direct_debit)',
    default: undefined,
  },
)

export const LineParamsSchema = t.Union([BasicLineParamsSchema, TextLineParamsSchema], {
  description: '明細パラメータ',
})

export const SalesOrderRequestBaseSchema = t.Object(
  {
    sales_order_subject: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'サンプル案件パンフレット作成',
          description: '受注タイトル',
        }),
        t.Null(),
      ]),
    ),
    sales_order_date: t.Optional(t.Date({ example: '2021-12-12', description: '受注日' })),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    sales_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '売上予定日' }), t.Null()]),
    ),
    deliveries_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '納品予定日' }), t.Null()]),
    ),
    accepts_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '検収予定日' }), t.Null()]),
    ),
    delivery_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10001,
          description: '納品書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    delivery_subject: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'サンプル案件パンフレット作成',
          description: '納品書件名',
        }),
        t.Null(),
      ]),
    ),
    delivery_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '納品時の注意事項',
          description: '納品書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    billing_creating_method_type: t.Optional(BillingCreatingMethodTypeSchema),
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '請求予定日' }), t.Null()]),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    invoice_subject: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'サンプル案件パンフレット作成',
          description: '請求書件名',
        }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '入金予定日' }), t.Null()]),
    ),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    quotation_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '見積ID',
        }),
        t.Null(),
      ]),
    ),
    lines: t.Optional(t.Array(LineParamsSchema, { description: '明細リスト' })),
  },
  { additionalProperties: false },
)

export const SalesOrderMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '受注ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const LineDetailSchema = t.Union([BasicLineDetailSchema, TextLineDetailSchema], {
  description: '明細詳細',
})

export const SalesOrderDetailSchema = t.Intersect([
  SalesOrderDigestSchema,
  t.Object(
    {
      amount_set_rates: t.Array(AmountSetRateSchema),
      deliveries_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '納品予定日' }), t.Null()]),
      ),
      accepts_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '検収予定日' }), t.Null()]),
      ),
      delivery_template_name: t.String({
        example: 'デフォルトテンプレート',
        description: '納品書テンプレート名称',
      }),
      delivery_subject: t.Optional(
        t.Union([
          t.String({ example: 'サンプル案件受注の件', description: '納品書件名' }),
          t.Null(),
        ]),
      ),
      delivery_note: t.Optional(
        t.Union([
          t.String({ example: '納品時の注意事項', description: '納品書の備考欄に掲載する内容' }),
          t.Null(),
        ]),
      ),
      delivered_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5200000,
            description: '納品済金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      remaining_delivered_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5200000,
            description: '納品残金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      sales_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5200000,
            description: '売上金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      remaining_sales_order_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9223372036854776000,
            example: 5200000,
            description: '受注残金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      billing_creating_method_type: BillingCreatingMethodTypeSchema,
      bills_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '請求予定日' }), t.Null()]),
      ),
      billing_partner: PartnerSchema,
      invoice_template_name: t.String({
        example: 'デフォルトテンプレート',
        description: '請求書テンプレート名称',
      }),
      invoice_subject: t.Optional(
        t.Union([
          t.String({ example: 'サンプル案件受注の件', description: '請求書件名' }),
          t.Null(),
        ]),
      ),
      invoice_note: t.Optional(
        t.Union([
          t.String({
            example: 'お振込期限は月末までとなります',
            description: '請求書の備考欄に掲載する内容',
          }),
          t.Null(),
        ]),
      ),
      collects_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '入金予定日' }), t.Null()]),
      ),
      collecting_partner: PartnerSchema,
      collection_method_type: CollectionMethodTypeSchema,
      charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
      charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
      reporting_section: t.Optional(ReportingSectionSchema),
      internal_memo: t.Optional(InternalMemoSchema),
      lines: t.Array(LineDetailSchema, { description: '明細リスト' }),
    },
    { additionalProperties: false },
  ),
])

export const DeliveryStatusSchema = t.UnionEnum(['not_delivered', 'delivered'], {
  example: 'not_delivered',
  description: '納品ステータス (未納品: not_delivered, 納品済: delivered)',
  default: undefined,
})

export const AcceptanceStatusSchema = t.UnionEnum(['not_accepted', 'accepted'], {
  example: 'not_accepted',
  description: '検収ステータス (未検収: not_accepted, 検収済: accepted)',
  default: undefined,
})

export const DeliveryDigestSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '納品ID' }),
    sales_order_id: t.Optional(
      t.Union([
        t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '受注ID' }),
        t.Null(),
      ]),
    ),
    delivery_status: DeliveryStatusSchema,
    acceptance_status: AcceptanceStatusSchema,
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    business: t.Optional(BusinessSchema),
    delivery_no: t.String({ example: 'D211212-00001', description: '納品No.' }),
    branch_no: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1,
          description: '枝番',
        }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ example: 'サンプル案件納品の件', description: '納品タイトル' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([t.String({ example: 'C-PO-20250401-001', description: '顧客注文No.' }), t.Null()]),
    ),
    delivery_date: t.Date({ example: '2025-04-01', description: '納品日' }),
    acceptance_date: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '検収日' }), t.Null()]),
    ),
    customer: PartnerSchema,
    issued: t.Boolean({ example: false, description: '送付ステータス' }),
    issued_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '送付日' }), t.Null()]),
    ),
    subject: t.Optional(
      t.Union([t.String({ example: 'サンプル案件納品の件', description: '納品書件名' }), t.Null()]),
    ),
    sales_status: SalesStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
  },
  { additionalProperties: false },
)

export const DeliveryLineParamsSchema = t.Union([BasicLineParamsSchema, TextLineParamsSchema], {
  description: '明細パラメータ',
})

export const DeliveryRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件納品の件', description: '納品タイトル' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20250401-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    delivery_date: t.Optional(t.Date({ example: '2025-04-01', description: '納品日' })),
    acceptance_date: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '検収日' }), t.Null()]),
    ),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    delivery_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '納品時の注意事項',
          description: '納品書の備考欄に記載する内容',
        }),
        t.Null(),
      ]),
    ),
    delivery_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10001,
          description: '納品書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件納品の件', description: '納品書件名' }),
        t.Null(),
      ]),
    ),
    recipient_address: t.Optional(RecipientAddressSchema),
    billing_creating_method_type: t.Optional(BillingCreatingMethodTypeSchema),
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '請求予定日' }), t.Null()]),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    invoice_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件納品の件', description: '請求書件名' }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-01', description: '入金予定日' }), t.Null()]),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(t.Array(DeliveryLineParamsSchema, { description: '明細リスト' })),
  },
  { additionalProperties: false },
)

export const DeliveryMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '納品ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const DeliveryDetailSchema = t.Intersect([
  DeliveryDigestSchema,
  t.Object(
    {
      amount_set_rates: t.Array(AmountSetRateSchema),
      delivery_note: t.Optional(
        t.Union([
          t.String({ example: '納品時の注意事項', description: '納品書の備考欄に記載する内容' }),
          t.Null(),
        ]),
      ),
      delivery_template_name: t.String({
        example: 'デフォルトテンプレート',
        description: '納品書テンプレート名称',
      }),
      recipient_address: RecipientAddressSchema,
      recorded_sales_amount_excluding_tax: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5200000,
        description: '売上金額(税抜)',
      }),
      remaining_sales_amount_excluding_tax: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5200000,
        description: '売上残金額(税抜)',
      }),
      billing_creating_method_type: BillingCreatingMethodTypeSchema,
      bills_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '請求予定日' }), t.Null()]),
      ),
      invoice_template_name: t.String({
        example: 'デフォルトテンプレート',
        description: '請求書テンプレート名称',
      }),
      customer: t.Optional(t.Union([PartnerSchema, t.Null()])),
      billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
      invoice_subject: t.Optional(
        t.Union([
          t.String({ example: 'サンプル案件納品の件', description: '請求書件名' }),
          t.Null(),
        ]),
      ),
      invoice_note: t.Optional(
        t.Union([
          t.String({
            example: 'お振込期限は月末までとなります',
            description: '請求書の備考欄に掲載する内容',
          }),
          t.Null(),
        ]),
      ),
      collects_on: t.Optional(
        t.Union([t.Date({ example: '2025-04-01', description: '入金予定日' }), t.Null()]),
      ),
      collection_method_type: CollectionMethodTypeSchema,
      collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
      charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
      charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
      reporting_section: t.Optional(ReportingSectionSchema),
      internal_memo: t.Optional(InternalMemoSchema),
      lines: t.Array(LineDetailSchema, { description: '明細リスト' }),
    },
    { additionalProperties: false },
  ),
])

export const DeliveryStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object({ delivery_status: DeliveryStatusSchema }, { additionalProperties: false }),
  ],
  { description: '納品ステータス変更リクエスト' },
)

export const AcceptanceStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object({ acceptance_status: AcceptanceStatusSchema }, { additionalProperties: false }),
  ],
  { description: '検収ステータス変更リクエスト' },
)

export const BillingCreatingStatusSchema = t.UnionEnum(
  ['not_created', 'created', 'canceled', 'aka_created', 'none'],
  {
    example: 'not_created',
    description:
      '請求登録ステータス (未作成: not_created, 作成済: created, 取消済: canceled, 赤伝作成済: aka_created, 対象外: none)\n※aka_created（赤伝作成済）は過去データにのみ存在します。今後、新規に発生することはありません。',
    default: undefined,
  },
)

export const CollectionMethodTypeWithNoneSchema = t.UnionEnum(
  ['transfer', 'cash', 'bill_payable', 'direct_debit', 'none'],
  {
    example: 'none',
    description:
      '入金方法\n* `transfer` - 振込\n* `cash` - 現金\n* `bill_payable` - 手形\n* `direct_debit` - 振替\n* `none` - なし',
    default: undefined,
  },
)

export const SaleDigestSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '売上ID',
    }),
    deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 12345,
          description: '会計の取引ID',
        }),
        t.Null(),
      ]),
    ),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_at: t.Date({ example: '2024-01-15T10:30:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2024-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    business: t.Optional(BusinessSchema),
    sales_no: t.String({ example: 'S-2024-0001', description: '売上No.' }),
    subject: t.Optional(
      t.Union([
        t.String({ example: 'Webシステム開発業務', description: '売上タイトル' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([t.String({ example: 'PO-2024-001', description: '顧客注文No.' }), t.Null()]),
    ),
    revenue_recognition_date: t.Date({ example: '2024-01-31', description: '売上日' }),
    customer: PartnerSchema,
    billing_creating_status: BillingCreatingStatusSchema,
    billing_status: BillingStatusSchema,
    collection_status: CollectionStatusSchema,
    sales_order_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '受注ID',
        }),
        t.Null(),
      ]),
    ),
    delivery_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '納品ID',
        }),
        t.Null(),
      ]),
    ),
    advance_receipt_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '前受金ID',
        }),
        t.Null(),
      ]),
    ),
    periodic_sales_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '定期売上ID',
        }),
        t.Null(),
      ]),
    ),
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2024-02-01', description: '請求日' }), t.Null()]),
    ),
    invoice_template_name: t.String({
      example: 'デフォルトテンプレート',
      description: '請求書テンプレート名称',
    }),
    billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    invoice_subject: t.Optional(
      t.Union([t.String({ example: 'Webシステム開発業務', description: '請求書件名' }), t.Null()]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    billing_amount_excluding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5200000,
          description: '請求金額(税抜)',
        }),
        t.Null(),
      ]),
    ),
    invoice_no: t.Optional(
      t.Union([t.String({ example: 'INV-2024-0001', description: '請求書番号' }), t.Null()]),
    ),
    bill_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '請求ID',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2024-02-28', description: '入金期日' }), t.Null()]),
    ),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    internal_memo: t.Optional(
      t.Union([t.String({ example: '重要顧客案件', description: '社内メモ' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const SaleBasicLineParamsSchema = t.Intersect(
  [
    BasicLineParamsSchema,
    t.Object(
      {
        segment_tag_1_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ1のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_2_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ2のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_3_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ3のID',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '売上通常明細パラメータ' },
)

export const LineParams2Schema = t.Union([SaleBasicLineParamsSchema, TextLineParamsSchema], {
  description: '明細パラメータ',
})

export const SaleRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件売上の件', description: '売上タイトル' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    revenue_recognition_date: t.Optional(t.Date({ example: '2021-12-12', description: '売上日' })),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '請求日' }), t.Null()]),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    invoice_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件売上の件', description: '請求書件名' }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2021-12-12', description: '入金期日' }), t.Null()]),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(t.Array(LineParams2Schema, { description: '明細リスト' })),
  },
  { additionalProperties: false },
)

export const SaleMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '売上ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const SaleBasicLineDetailSchema = t.Intersect(
  [
    BasicLineDetailSchema,
    t.Object(
      {
        is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力フラグ' }),
        account_item: AccountItemSchema,
        segment_tag_1: t.Optional(SegmentTagSchema),
        segment_tag_2: t.Optional(SegmentTagSchema),
        segment_tag_3: t.Optional(SegmentTagSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '売上通常明細詳細' },
)

export const SaleLineDetailSchema = t.Union([SaleBasicLineDetailSchema, TextLineDetailSchema], {
  description: '売上明細詳細',
})

export const SaleDetailSchema = t.Intersect([
  SaleDigestSchema,
  t.Object(
    {
      sales_order_id: t.Optional(
        t.Union([
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '受注ID',
          }),
          t.Null(),
        ]),
      ),
      delivery_id: t.Optional(
        t.Union([
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '納品ID',
          }),
          t.Null(),
        ]),
      ),
      advance_receipt_id: t.Optional(
        t.Union([
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '前受金ID',
          }),
          t.Null(),
        ]),
      ),
      periodic_sales_id: t.Optional(
        t.Union([
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '作成元の定期売上ID',
          }),
          t.Null(),
        ]),
      ),
      amount_set_rates: t.Array(AmountSetRateSchema),
      bills_on: t.Optional(
        t.Union([t.Date({ example: '2024-02-01', description: '請求日' }), t.Null()]),
      ),
      invoice_template_name: t.Optional(
        t.String({ example: 'デフォルトテンプレート', description: '請求書テンプレート名称' }),
      ),
      customer: t.Optional(t.Union([PartnerSchema, t.Null()])),
      billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
      invoice_subject: t.Optional(
        t.Union([
          t.String({ example: 'Webシステム開発業務', description: '請求書件名' }),
          t.Null(),
        ]),
      ),
      invoice_note: t.Optional(
        t.Union([
          t.String({
            example: 'お振込期限は月末までとなります',
            description: '請求書の備考欄に掲載する内容',
          }),
          t.Null(),
        ]),
      ),
      billing_amount_excluding_tax: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5200000,
            description: '請求金額(税抜)',
          }),
          t.Null(),
        ]),
      ),
      invoice_no: t.Optional(
        t.Union([t.String({ example: 'INV-2024-0001', description: '請求書番号' }), t.Null()]),
      ),
      bill_id: t.Optional(
        t.Union([
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '請求ID',
          }),
          t.Null(),
        ]),
      ),
      collects_on: t.Optional(
        t.Union([t.Date({ example: '2024-02-28', description: '入金期日' }), t.Null()]),
      ),
      collection_method_type: CollectionMethodTypeWithNoneSchema,
      collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
      charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
      charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
      reporting_section: t.Optional(ReportingSectionSchema),
      internal_memo: t.Optional(InternalMemoSchema),
      lines: t.Array(SaleLineDetailSchema, { description: '明細リスト' }),
    },
    { additionalProperties: false },
  ),
])

export const ManualSettlementStatusSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'none'],
  {
    example: 'settled',
    description:
      '手動設定する決済ステータス (未決済: not_settled, 一部決済済み: partially_settled, 決済済み: settled, 対象外: none)',
    default: undefined,
  },
)

export const SaleCollectionStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object({ collection_status: ManualSettlementStatusSchema }, { additionalProperties: false }),
  ],
  { description: '決済ステータス変更リクエスト' },
)

export const PeriodicSaleDigestSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '定期売上ID',
    }),
    periodic_sales_no: t.String({ example: 'PS-2024-0001', description: '定期売上No.' }),
    subject: t.Optional(
      t.Union([
        t.String({ example: 'Webサイト保守費', description: '定期売上タイトル' }),
        t.Null(),
      ]),
    ),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    total_schedule_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 12,
          description: '売上予定の総回数',
        }),
        t.Null(),
      ]),
    ),
    recorded_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 3,
          description: '計上済み回数',
        }),
        t.Null(),
      ]),
    ),
    advance_receipt_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '前受金ID（前受金由来の定期売上の場合のみ。それ以外はnull）',
        }),
        t.Null(),
      ]),
    ),
    registered_at: t.Date({ example: '2024-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2024-01-16T14:45:00+09:00', description: '変更日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    customer: PartnerSchema,
    business: t.Optional(BusinessSchema),
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    internal_memo: t.Optional(InternalMemoSchema),
  },
  { additionalProperties: false },
)

export const PeriodicSaleBasicLineParamsSchema = t.Intersect(
  [
    BasicLineParamsSchema,
    t.Object(
      {
        segment_tag_1_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ1のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_2_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ2のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_3_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ3のID',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '定期売上通常明細パラメータ' },
)

export const PeriodicSaleLineParamsSchema = t.Union(
  [PeriodicSaleBasicLineParamsSchema, TextLineParamsSchema],
  { description: '明細パラメータ' },
)

export const PeriodicSaleRequestBaseSchema = t.Object(
  {
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    subject: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'サンプル案件定期売上の件',
          description: '定期売上タイトル',
        }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    recurrence_rule: t.Optional(
      t.Object(
        {
          start_date: t.Date({ example: '2025-04-01', description: '開始日' }),
          end_date: t.Date({ example: '2026-03-31', description: '終了日' }),
          interval: t.UnionEnum(['1', '2', '3', '6', '12', 'even', 'odd'], {
            example: '1',
            description:
              '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
            default: undefined,
          }),
          day_of_month: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 32,
            description:
              '周期日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
          }),
        },
        { additionalProperties: false, description: '繰り返しルール' },
      ),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    bills_on_rule: t.Optional(
      t.Union([
        t.Object(
          {
            cutoff_day: t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 32,
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            }),
            additional_months: t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 6,
              example: 1,
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
            }),
            fixed_day: t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 32,
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            }),
          },
          {
            additionalProperties: false,
            description:
              '請求予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
          },
        ),
        t.Null(),
      ]),
    ),
    billing_creating_method_type: t.Optional(BillingCreatingMethodTypeSchema),
    invoice_subject: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'サンプル案件定期売上の件',
          description: '請求書件名',
        }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    collects_on_rule: t.Optional(
      t.Union([
        t.Object(
          {
            cutoff_day: t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 32,
              description:
                '締め日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            }),
            additional_months: t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 6,
              example: 1,
              description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
            }),
            fixed_day: t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 32,
              description:
                '締め日を基準に additional_months か月後の予定日の日。1〜28 の日付、または末日を指定します。末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。',
            }),
          },
          {
            additionalProperties: false,
            description:
              '入金予定日ルール ※billing_creating_method_typeがautomaticallyの場合は必須',
          },
        ),
        t.Null(),
      ]),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(t.Array(PeriodicSaleLineParamsSchema, { description: '明細リスト' })),
  },
  { additionalProperties: false },
)

export const PeriodicSaleMinimalResponseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '定期売上ID',
    }),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const ScheduledDateRuleDaySchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 32,
  description:
    '予定日ルールの日。1〜28 の日付、または末日を指定します。\n末日は 32 を指定してください（29〜31 は月によって存在しない日があるため指定できません）。\n',
})

export const RecurrenceRuleSchema = t.Object(
  {
    start_date: t.Date({ example: '2025-04-01', description: '開始日' }),
    end_date: t.Date({ example: '2026-03-31', description: '終了日' }),
    interval: t.UnionEnum(['1', '2', '3', '6', '12', 'even', 'odd'], {
      example: '1',
      description:
        '周期 (毎月: 1, 2ヶ月ごと: 2, 3ヶ月ごと: 3, 6ヶ月ごと: 6, 12ヶ月ごと: 12, 偶数月: even, 奇数月: odd)',
      default: undefined,
    }),
    day_of_month: ScheduledDateRuleDaySchema,
  },
  { additionalProperties: false, description: '繰り返しルール' },
)

export const PeriodicSaleBasicLineDetailSchema = t.Intersect(
  [
    BasicLineDetailSchema,
    t.Object(
      {
        is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力フラグ' }),
        segment_tag_1: SegmentTagSchema,
        segment_tag_2: SegmentTagSchema,
        segment_tag_3: SegmentTagSchema,
      },
      { additionalProperties: false },
    ),
  ],
  { description: '定期売上通常明細詳細' },
)

export const PeriodicSaleLineDetailSchema = t.Union(
  [PeriodicSaleBasicLineDetailSchema, TextLineDetailSchema],
  { description: '定期売上明細詳細' },
)

export const BillingCreatingMethodTypeWithNoneSchema = t.UnionEnum(
  ['automatically', 'manually', 'none'],
  {
    example: 'none',
    description:
      '請求作成方法区分\n* `automatically` - 自動作成\n* `manually` - 手動作成\n* `none` - なし',
    default: undefined,
  },
)

export const ScheduledDateRuleSchema = t.Object(
  {
    cutoff_day: ScheduledDateRuleDaySchema,
    additional_months: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 6,
      example: 1,
      description: '締め日を基準に加算する月数。0 は当月、1 は翌月、2 は翌々月',
    }),
    fixed_day: ScheduledDateRuleDaySchema,
  },
  { additionalProperties: false, description: '予定日ルール' },
)

export const SalesEntrySchema = t.Object(
  {
    status: t.UnionEnum(['actual', 'scheduled'], {
      example: 'scheduled',
      description: 'effectiveブロックの値のソース（actual: 計上済み / scheduled: 未計上）',
      default: undefined,
    }),
    sales_schedule_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '売上予定ID（計上済み時はnull。計上済みの売上予定は詳細を閲覧できないため）',
        }),
        t.Null(),
      ]),
    ),
    scheduled_date: t.Date({ example: '2024-01-31', description: '売上予定日' }),
    actual_sales_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '計上された売上ID（未計上時はnull）',
        }),
        t.Null(),
      ]),
    ),
    actual_sales_revenue_recognition_date: t.Optional(
      t.Union([
        t.Date({ example: '2024-01-31', description: '計上された売上の計上日（未計上時はnull）' }),
        t.Null(),
      ]),
    ),
    amount_set: AmountSetSchema,
    internal_memo: t.Optional(InternalMemoSchema),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_at: t.Date({
      example: '2024-01-15T10:30:00+09:00',
      description: '登録日時（statusが示す側の値）',
    }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({
      example: '2024-01-16T14:45:00+09:00',
      description: '変更日時（statusが示す側の値）',
    }),
  },
  { additionalProperties: false, description: '売上計上状況' },
)

export const SalesScheduleRegistrationStatusSchema = t.UnionEnum(['none', 'in_progress', 'error'], {
  example: 'none',
  description: '売上予定の登録ステータス (未登録: none, 処理中: in_progress, エラー: error)',
  default: undefined,
})

export const SalesScheduleDigestSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '売上予定ID',
    }),
    periodic_sales_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '定期売上ID',
    }),
    advance_receipt_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '前受金ID',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.Union([t.String({ example: 'Webサイト保守費', description: '件名' }), t.Null()]),
    ),
    customer_order_no: t.Optional(
      t.Union([t.String({ example: 'C-PO-20211212-001', description: '顧客注文No.' }), t.Null()]),
    ),
    scheduled_date: t.Date({ example: '2025-04-30', description: '売上予定日' }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema,
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-31', description: '請求予定日' }), t.Null()]),
    ),
    billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '入金予定日' }), t.Null()]),
    ),
    collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(t.Union([ReportingSectionSchema, t.Null()])),
    amount_set: AmountSetSchema,
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 110000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    business: t.Optional(t.Union([BusinessSchema, t.Null()])),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '最終変更日時' }),
  },
  { additionalProperties: false, description: '売上予定一覧情報' },
)

export const SalesScheduleBasicLineDetailSchema = t.Intersect(
  [
    BasicLineDetailSchema,
    t.Object(
      {
        is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力フラグ' }),
        account_item: AccountItemSchema,
        segment_tag_1: t.Optional(SegmentTagSchema),
        segment_tag_2: t.Optional(SegmentTagSchema),
        segment_tag_3: t.Optional(SegmentTagSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '売上予定通常明細詳細' },
)

export const SalesScheduleLineDetailSchema = t.Union(
  [SalesScheduleBasicLineDetailSchema, TextLineDetailSchema],
  { description: '売上予定明細詳細' },
)

export const SalesScheduleDetailSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '売上予定ID',
    }),
    periodic_sales_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '定期売上ID',
    }),
    advance_receipt_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '前受金ID',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.Union([t.String({ example: 'Webサイト保守費', description: '件名' }), t.Null()]),
    ),
    customer_order_no: t.Optional(
      t.Union([t.String({ example: 'C-PO-20211212-001', description: '顧客注文No.' }), t.Null()]),
    ),
    scheduled_date: t.Date({ example: '2025-04-30', description: '売上予定日' }),
    registration_status: SalesScheduleRegistrationStatusSchema,
    customer: PartnerSchema,
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-31', description: '請求予定日' }), t.Null()]),
    ),
    invoice_template_name: t.Optional(
      t.Union([
        t.String({ example: 'デフォルトテンプレート', description: '請求書テンプレート名称' }),
        t.Null(),
      ]),
    ),
    billing_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    invoice_subject: t.Optional(
      t.Union([t.String({ example: 'サンプル案件売上の件', description: '請求書件名' }), t.Null()]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '入金予定日' }), t.Null()]),
    ),
    collecting_partner: t.Optional(t.Union([PartnerSchema, t.Null()])),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_set_rates: t.Array(AmountSetRateSchema, { description: '税率を含む金額セット' }),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 110000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    business: t.Optional(BusinessSchema),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
    lines: t.Array(SalesScheduleLineDetailSchema, { description: '売上予定明細リスト' }),
  },
  { additionalProperties: false, description: '売上予定詳細' },
)

export const SalesScheduleMinimalResponseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '売上予定ID',
    }),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const SalesScheduleBasicLineParamsSchema = t.Intersect(
  [
    BasicLineParamsSchema,
    t.Object(
      {
        segment_tag_1_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ1のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_2_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ2のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_3_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ3のID',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '売上予定通常明細パラメータ' },
)

export const SalesScheduleLineParamsSchema = t.Union(
  [SalesScheduleBasicLineParamsSchema, TextLineParamsSchema],
  { description: '売上予定明細パラメータ' },
)

export const SalesScheduleUpdateParamsSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件売上の件', description: '件名' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    scheduled_date: t.Optional(t.Date({ example: '2025-04-30', description: '売上予定日' })),
    billing_creating_method_type: t.Optional(BillingCreatingMethodTypeSchema),
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2025-05-31', description: '請求予定日' }), t.Null()]),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    invoice_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル案件売上の件', description: '請求書件名' }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2025-06-30', description: '入金予定日' }), t.Null()]),
    ),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(
      t.Array(SalesScheduleLineParamsSchema, {
        description:
          '売上予定明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SalesScheduleActualizationResultSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '売上予定ID',
    }),
    sales_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '計上された売上のID',
    }),
    registered_at: t.Date({ example: '2025-04-01T09:00:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-04-15T14:30:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const OtherCostDetailSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: 'その他原価ID',
    }),
    other_cost_no: t.String({ example: 'OC-00001', description: 'その他原価番号' }),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    amount_excluding_tax: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 10000,
      description: '税抜金額',
    }),
    incurred_date: t.Date({ example: '2025-04-01', description: '発生日' }),
    memo: t.Optional(
      t.Union([t.String({ example: 'その他原価メモ', description: 'メモ' }), t.Null()]),
    ),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    business: t.Optional(BusinessSchema),
    deal_line: t.Optional(
      t.Union([
        t.Object(
          {
            deal_id: t.Integer({
              format: 'int64',
              maximum: 9223372036854776000,
              example: 1001,
              description: '会計の取引ID',
            }),
            deal_line_id: t.Integer({
              format: 'int64',
              maximum: 9223372036854776000,
              example: 2001,
              description: '会計取引明細ID',
            }),
          },
          { additionalProperties: false, description: '会計連携情報' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OtherCostMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: 'その他原価ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const ProcurementPaymentStatusSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'none'],
  {
    example: 'not_settled',
    description:
      '決済ステータス (未決済: not_settled, 一部決済済: partially_settled, 決済済: settled, 対象外: none)',
    default: undefined,
  },
)

export const ProcurementDigestSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '仕入ID' }),
    deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 12345,
          description: '会計の取引ID',
        }),
        t.Null(),
      ]),
    ),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    procurement_no: t.String({ example: 'P211212-00001', description: '仕入No.' }),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '事務用品仕入', description: '仕入タイトル' }),
        t.Null(),
      ]),
    ),
    procurement_date: t.Date({ example: '2025-04-01', description: '仕入日' }),
    supplier: PartnerSchema,
    is_qualified_invoice_issuer: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        }),
        t.Null(),
      ]),
    ),
    payment_status: ProcurementPaymentStatusSchema,
    payments_on: t.Date({ example: '2025-05-31', description: '支払期日' }),
    payment_method_type: PaymentMethodTypeSchema,
    payment_partner: PartnerSchema,
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    business: t.Optional(BusinessSchema),
    purchase_order_id: t.Optional(
      t.Union([
        t.String({
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '発注ID\n※ 複数の発注が紐づく場合はnullになります',
        }),
        t.Null(),
      ]),
    ),
    internal_memo: t.Optional(InternalMemoSchema),
    amount_set: AmountSetSchema,
    amount_of_withholding_tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '源泉徴収税額',
        }),
        t.Null(),
      ]),
    ),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const ProcurementLineParamsSchema = t.Object(
  {
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    deal_line_type_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '明細取引タイプID',
    }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 200, example: '事務用品購入', description: '摘要' }),
        t.Null(),
      ]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 10, example: '個', description: '単位' }), t.Null()]),
    ),
    unit_price: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 999999999999,
      example: 1000,
      description: '単価',
    }),
    withholding_enabled: t.Boolean({ example: false, description: '源泉徴収税対象明細かどうか' }),
    is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力を行うかどうか' }),
    tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        }),
        t.Null(),
      ]),
    ),
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    purchase_order_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '発注ID',
        }),
        t.Null(),
      ]),
    ),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 67890,
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    memo_tags: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    segment_tag_1_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ1のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_2_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12346,
          description: 'セグメントタグ2のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_3_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12347,
          description: 'セグメントタグ3のID',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '明細パラメータ' },
)

export const ProcurementRequestBaseSchema = t.Object(
  {
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '事務用品仕入', description: '仕入タイトル' }),
        t.Null(),
      ]),
    ),
    procurement_date: t.Optional(t.Date({ example: '2025-04-01', description: '仕入日' })),
    supplier_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '仕入先の取引先ID',
      }),
    ),
    is_qualified_invoice_issuer: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        }),
        t.Null(),
      ]),
    ),
    payments_on: t.Optional(t.Date({ example: '2025-05-31', description: '支払期日' })),
    payment_method_type: t.Optional(PaymentMethodTypeSchema),
    payment_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '支払先の取引先ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(
      t.Array(ProcurementLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description: '明細リスト',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ProcurementMinimalResponseSchema = t.Object(
  {
    id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '仕入ID' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const PurchaseOrderRefSchema = t.Union([
  t.Object(
    {
      id: t.String({ example: '01JPP4FD1CVQWCDSWA90VE1ZTM', description: '発注ID' }),
      purchase_order_no: t.String({ example: 'PO211212-00001', description: '発注No.' }),
    },
    { additionalProperties: false, description: '発注参照' },
  ),
  t.Null(),
])

export const ProcurementLineDetailSchema = t.Object(
  {
    line_no: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '明細行番号',
    }),
    master_item: t.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    account_item: AccountItemSchema,
    description: t.Optional(
      t.Union([t.String({ example: '事務用品購入', description: '摘要' }), t.Null()]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
    unit_price: t.Number({ format: 'double', example: 1000, description: '単価' }),
    tax_type: t.Optional(TaxTypeDetailSchema),
    withholding_enabled: t.Boolean({ example: false, description: '源泉徴収税対象明細かどうか' }),
    amount_set: AmountSetSchema,
    memo_tags: t.Optional(
      t.Union([t.Array(MemoTagDetailSchema, { description: 'メモタグ' }), t.Null()]),
    ),
    item_tag: t.Optional(ItemTagDetailSchema),
    accounting_reporting_section: t.Optional(AccountingReportingSectionDetailSchema),
    segment_tag_1: t.Optional(SegmentTagSchema),
    segment_tag_2: t.Optional(SegmentTagSchema),
    segment_tag_3: t.Optional(SegmentTagSchema),
    business: t.Optional(BusinessSchema),
    purchase_order: t.Optional(PurchaseOrderRefSchema),
  },
  { additionalProperties: false, description: '明細詳細' },
)

export const ProcurementDetailSchema = t.Intersect([
  ProcurementDigestSchema,
  t.Object(
    {
      amount_set_rates: t.Array(AmountSetRateSchema),
      lines: t.Array(ProcurementLineDetailSchema, { description: '明細リスト' }),
    },
    { additionalProperties: false },
  ),
])

export const ProcurementUpdateLineParamsSchema = t.Object(
  {
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    deal_line_type_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '明細取引タイプID',
    }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 200, example: '事務用品購入', description: '摘要' }),
        t.Null(),
      ]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 10, example: '個', description: '単位' }), t.Null()]),
    ),
    unit_price: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 999999999999,
      example: 1000,
      description: '単価',
    }),
    withholding_enabled: t.Boolean({ example: false, description: '源泉徴収税対象明細かどうか' }),
    is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力を行うかどうか' }),
    tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        }),
        t.Null(),
      ]),
    ),
    business_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '案件ID',
        }),
        t.Null(),
      ]),
    ),
    purchase_order_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description:
            '発注ID<br>\n※省略した場合、またはnullを指定した場合、発注との紐づけは解除されます。既存の紐づけを維持したい場合は必ず指定してください。',
        }),
        t.Null(),
      ]),
    ),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 67890,
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    memo_tags: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    segment_tag_1_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ1のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_2_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12346,
          description: 'セグメントタグ2のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_3_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12347,
          description: 'セグメントタグ3のID',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '更新用明細パラメータ' },
)

export const ProcurementUpdateRequestBodySchema = t.Object(
  {
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '事務用品仕入', description: '仕入タイトル' }),
        t.Null(),
      ]),
    ),
    procurement_date: t.Optional(t.Date({ example: '2025-04-01', description: '仕入日' })),
    supplier_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '仕入先の取引先ID',
      }),
    ),
    is_qualified_invoice_issuer: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            '適格請求書発行事業者該当フラグ<br>\n※ 登録値はfreee会計の「税区分の設定 > インボイス制度関連 > 買い手側対応機能」の設定状況により決定されます。<br>\n※ 買い手側対応機能を「使用する」場合、リクエスト指定値が優先され、未指定時は「適格チェックボックスと税区分」の設定に従います。',
        }),
        t.Null(),
      ]),
    ),
    payments_on: t.Optional(t.Date({ example: '2025-05-31', description: '支払期日' })),
    payment_method_type: t.Optional(PaymentMethodTypeSchema),
    payment_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '支払先の取引先ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    lines: t.Optional(
      t.Array(ProcurementUpdateLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description:
          '明細リスト（指定した場合、既存の明細は全て削除され、新しい明細に置き換えられます）',
      }),
    ),
  },
  { additionalProperties: false, description: '仕入更新リクエストボディ' },
)

export const ProcurementPaymentStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object({ payment_status: ManualSettlementStatusSchema }, { additionalProperties: false }),
  ],
  { description: '決済ステータス変更リクエスト' },
)

export const AdvanceReceiptDigestSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '前受金ID',
    }),
    deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 1001,
          description: '会計の取引ID(null は未連携を示す)',
        }),
        t.Null(),
      ]),
    ),
    canceled: t.Boolean({ example: false, description: '取消状態' }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    registered_by: t.Union([EmployeeSchema, t.Null()]),
    registered_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
    last_updated_by: t.Union([EmployeeSchema, t.Null()]),
    last_updated_by_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    amount_set: AmountSetSchema,
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 100000,
      description: '源泉徴収税額を除いた合計金額',
    }),
    business: BusinessSchema,
    advance_receipt_no: t.String({ example: 'AR211212-00001', description: '前受金No.' }),
    advance_receipt_date: t.Date({ example: '2025-04-01', description: '前受金発生日' }),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル前受金', description: '前受金タイトル' }),
        t.Null(),
      ]),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'PO-12345', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    customer: PartnerSchema,
    bill_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '請求ID',
        }),
        t.Null(),
      ]),
    ),
    billing_status: BillingStatusSchema,
    billing_partner: PartnerSchema,
    bills_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-15', description: '請求予定日' }), t.Null()]),
    ),
    is_reduced: t.Boolean({ example: false, description: '前受金が取り崩されているかどうか' }),
    invoice_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'サンプル請求書件名', description: '請求書件名' }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: '請求書備考テキスト',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    collecting_partner: PartnerSchema,
    collection_method_type: CollectionMethodTypeSchema,
    collects_on: t.Optional(
      t.Union([t.Date({ example: '2025-04-30', description: '入金予定日' }), t.Null()]),
    ),
    collection_status: CollectionStatusSchema,
    charge_employee: t.Optional(t.Union([EmployeeSchema, t.Null()])),
    charge_member: t.Optional(t.Union([MemberSchema, t.Null()])),
    reporting_section: t.Optional(ReportingSectionSchema),
    internal_memo: t.Optional(InternalMemoSchema),
    sales_order_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '受注ID',
        }),
        t.Null(),
      ]),
    ),
    consumption_total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 50000,
      description: '売上計上済金額(取崩済金額)',
    }),
    remaining_total_expense: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 50000,
      description: '前受金残額(取崩可能額)',
    }),
  },
  { additionalProperties: false, description: '前受金一覧情報' },
)

export const AdvanceReceiptBasicLineParamsSchema = t.Object(
  {
    line_type: t.Literal('basic', {
      example: 'basic',
      description: '明細種別（前受金は basic のみサポート）',
    }),
    deal_line_type_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '明細取引タイプID',
    }),
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 200, example: '前受金明細の摘要', description: '摘要' }),
        t.Null(),
      ]),
    ),
    quantity: t.Number({ format: 'double', example: 1, description: '数量' }),
    unit_price: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 999999999999,
      example: 100000,
      description: '単価',
    }),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 10, example: '個', description: '単位' }), t.Null()]),
    ),
    is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力を行うかどうか' }),
    tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '前受金通常明細パラメータ' },
)

export const AdvanceReceiptRequestBaseSchema = t.Object(
  {
    account_item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 12345,
        description: '勘定科目ID',
      }),
    ),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 67890,
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
        }),
        t.Null(),
      ]),
    ),
    advance_receipt_date: t.Optional(
      t.Date({ example: '2024-01-31', description: '前受金発生日' }),
    ),
    billing_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1002,
        description: '請求先の取引先ID',
      }),
    ),
    bills_on: t.Optional(t.Date({ example: '2024-02-01', description: '請求日' })),
    business_id: t.Optional(
      t.String({
        minLength: 26,
        maxLength: 26,
        example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
        description: '案件ID',
      }),
    ),
    charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
    charge_member_id: t.Optional(ChargeMemberIdSchema),
    collecting_partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1003,
        description: '入金元の取引先ID',
      }),
    ),
    collection_method_type: t.Optional(CollectionMethodTypeSchema),
    collects_on: t.Optional(t.Date({ example: '2024-02-28', description: '入金期日' })),
    customer_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 1001,
        description: '顧客の取引先ID',
      }),
    ),
    customer_order_no: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
    ),
    internal_memo: t.Optional(InternalMemoSchema),
    internal_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '前受金サンプル案件', description: '前受金タイトル' }),
        t.Null(),
      ]),
    ),
    invoice_note: t.Optional(
      t.Union([
        t.String({
          maxLength: 4000,
          example: 'お振込期限は月末までとなります',
          description: '請求書の備考欄に掲載する内容',
        }),
        t.Null(),
      ]),
    ),
    invoice_subject: t.Optional(
      t.Union([
        t.String({ maxLength: 100, example: '前受金請求書件名', description: '請求書件名' }),
        t.Null(),
      ]),
    ),
    invoice_template_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
        t.Null(),
      ]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    lines: t.Optional(
      t.Array(AdvanceReceiptBasicLineParamsSchema, {
        minItems: 1,
        maxItems: 500,
        description: '明細リスト',
      }),
    ),
    memo_tags: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    reporting_section_id: t.Optional(ReportingSectionIdSchema),
    sales_order_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '受注ID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_1_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ1のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_2_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ2のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_3_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ3のID',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AdvanceReceiptMinimalResponseSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '前受金ID',
    }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const ReportTypeEnumSchema = t.UnionEnum(
  ['quotation', 'delivery', 'invoice', 'purchase_order'],
  {
    example: 'invoice',
    description:
      '帳票種別区分 (見積書: quotation, 納品書: delivery, 請求書: invoice, 発注書: purchase_order)',
    default: undefined,
  },
)

export const ReportTypeSchema = t.Object(
  { id: ReportTypeEnumSchema, name: t.String({ example: '請求書', description: '表示名' }) },
  { additionalProperties: false, description: '帳票種別' },
)

export const InvoiceTemplateSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9223372036854776000,
      example: 1001,
      description: '請求書テンプレートID',
    }),
    name: t.String({ example: 'デフォルトテンプレート', description: 'テンプレート名' }),
    layout_name: t.Optional(
      t.Union([t.String({ example: 'standard', description: 'レイアウト名' }), t.Null()]),
    ),
    is_default: t.Boolean({ example: true, description: 'デフォルトかどうか' }),
    report_type: ReportTypeSchema,
  },
  { description: '請求書テンプレート' },
)

export const AdvanceReceiptBasicLineDetailSchema = t.Object(
  {
    line_no: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '明細行番号',
    }),
    line_type: t.Literal('basic', {
      example: 'basic',
      description: '明細種別（前受金明細は basic のみ）',
    }),
    master_item: t.Optional(MasterItemDetailSchema),
    deal_line_type: DealLineTypeDetailSchema,
    description: t.Optional(
      t.Union([t.String({ example: 'パンフレットデザイン料', description: '摘要' }), t.Null()]),
    ),
    quantity: t.Number({ format: 'double', example: 100, description: '数量' }),
    uom_name: t.Optional(t.Union([t.String({ example: '個', description: '単位' }), t.Null()])),
    unit_price: t.Number({ format: 'double', example: 1000, description: '単価' }),
    amount_set: AmountSetSchema,
    tax_type: t.Optional(TaxTypeDetailSchema),
  },
  { additionalProperties: false, description: '前受金通常明細詳細' },
)

export const AdvanceReceiptDetailSchema = t.Intersect(
  [
    AdvanceReceiptDigestSchema,
    t.Object(
      {
        account_item: AccountItemSchema,
        item_tag: t.Optional(ItemTagDetailSchema),
        memo_tags: t.Optional(
          t.Union([t.Array(MemoTagDetailSchema, { description: 'メモタグ' }), t.Null()]),
        ),
        segment_tag_1: t.Optional(SegmentTagSchema),
        segment_tag_2: t.Optional(SegmentTagSchema),
        segment_tag_3: t.Optional(SegmentTagSchema),
        invoice_template: InvoiceTemplateSchema,
        lines: t.Array(AdvanceReceiptBasicLineDetailSchema, { description: '明細リスト' }),
        amount_set_rates: t.Array(AmountSetRateSchema),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '前受金詳細情報' },
)

export const AdvanceReceiptReductionLineParamsSchema = t.Object(
  {
    line_type: t.Literal('basic', {
      example: 'basic',
      description: '明細種別（売上は basic のみサポート）',
    }),
    deal_line_type_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '明細取引タイプID',
    }),
    master_item_id: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
          description: '商品ID',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 200, example: '売上明細の摘要', description: '摘要' }),
        t.Null(),
      ]),
    ),
    quantity: t.Number({ format: 'double', example: 1, description: '数量' }),
    unit_price: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 999999999999,
      example: 100000,
      description: '単価',
    }),
    uom_name: t.Optional(
      t.Union([t.String({ maxLength: 10, example: '個', description: '単位' }), t.Null()]),
    ),
    item_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 2001,
          description: '会計品目タグID',
        }),
        t.Null(),
      ]),
    ),
    accounting_reporting_section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 67890,
          description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
        }),
        t.Null(),
      ]),
    ),
    memo_tags: t.Optional(
      t.Union([
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
          { description: 'メモタグID' },
        ),
        t.Null(),
      ]),
    ),
    is_manual_tax_entry: t.Boolean({ example: false, description: '税の手動入力を行うかどうか' }),
    tax: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description:
            '手動入力した税額<br>\n※is_manual_tax_entryがtrueの場合のみ参照されます。falseの場合は値を設定しても無視されます。',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_1_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ1のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_2_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ2のID',
        }),
        t.Null(),
      ]),
    ),
    segment_tag_3_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 12345,
          description: 'セグメントタグ3のID',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '売上通常明細パラメータ' },
)

export const AdvanceReceiptReductionResultSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '取崩元の前受金ID',
    }),
    sales_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '登録された売上のID',
    }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const AdvanceReceiptPeriodicReductionResultSchema = t.Object(
  {
    id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '取崩元の前受金ID',
    }),
    periodic_sales_id: t.String({
      minLength: 26,
      maxLength: 26,
      example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
      description: '登録された定期取崩売上ID',
    }),
    registered_at: t.Date({ example: '2025-01-15T10:30:00+09:00', description: '登録日時' }),
    last_updated_at: t.Date({ example: '2025-01-16T14:45:00+09:00', description: '変更日時' }),
  },
  { additionalProperties: false },
)

export const AdvanceReceiptCollectionStatusChangeRequestSchema = t.Intersect(
  [
    WithCompanyIdSchema,
    t.Object(
      {
        collection_status: t.UnionEnum(['not_settled', 'settled', 'none'], {
          example: 'settled',
          description: '決済ステータス (未決済: not_settled, 決済済み: settled, 対象外: none)',
          default: undefined,
        }),
      },
      { additionalProperties: false },
    ),
  ],
  { description: '決済ステータス変更リクエスト' },
)
