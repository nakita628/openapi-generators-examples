import { Type, type Static } from 'typebox'

export const ApiV1EmployeeUpdateRequestSerializerSchema = Type.Object(
  {
    num: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
        examples: ['A-001'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
        examples: ['山田 太郎'],
      }),
    ),
    base_pension_num: Type.Optional(
      Type.String({
        maxLength: 10,
        description: '基礎年金番号 数値文字列10桁固定長 例: 1111111111',
        examples: ['1111111111'],
      }),
    ),
    employment_insurance_reference_number: Type.Optional(
      Type.String({
        maxLength: 11,
        description:
          '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
        examples: ['11111111111'],
      }),
    ),
    birth_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '生年月日 null不可',
      examples: ['2000-01-01'],
    }),
    entry_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '入社日 null不可',
      examples: ['2021-04-01'],
    }),
    retire_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
          examples: ['2022-03-31'],
        }),
        Type.Null(),
      ]),
    ),
    company_reference_date_rule_name: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
        examples: ['当月締め翌月払い'],
      }),
    ),
  },
  { ref: 'ApiV1EmployeeUpdateRequestSerializer' },
)

export type ApiV1EmployeeUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: '項目名' })),
    time: Type.Optional(Type.String({ description: '時間' })),
    amount: Type.Optional(Type.String({ description: '控除額' })),
  },
  { ref: 'ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer' },
)

export type ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer = Static<
  typeof ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema =
  Type.Object(
    {
      name: Type.Optional(Type.String({ description: '項目名' })),
      amount: Type.Optional(Type.String({ description: '金額' })),
    },
    { ref: 'ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer' },
  )

export type ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer = Static<
  typeof ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: '項目名', examples: ['時間外労働'] })),
    time: Type.Optional(
      Type.Union([
        Type.String({
          description: '時間(単位: 分)。固定残業代の場合、nullになります。',
          examples: ['60.0'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(Type.String({ description: '手当金額', examples: ['1000.0'] })),
    code: Type.Optional(
      Type.Union([
        Type.String({
          description: 'コード（事業所毎に設定可能な小文字英数最大10桁のコード）',
          examples: ['12345abcde'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer' },
)

export type ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer = Static<
  typeof ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema
>

export const ApiV1EmployeeCreateRequestSerializerSchema = Type.Object(
  {
    num: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
        examples: ['A-001'],
      }),
    ),
    working_hours_system_name: Type.Optional(
      Type.String({
        maxLength: 30,
        description:
          '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
        examples: ['固定'],
      }),
    ),
    company_reference_date_rule_name: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
        examples: ['15日締め（当月25日払い）'],
      }),
    ),
    last_name: Type.String({
      maxLength: 255,
      description:
        '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
      examples: ['山田'],
    }),
    first_name: Type.String({
      maxLength: 255,
      description:
        '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
      examples: ['太郎'],
    }),
    last_name_kana: Type.String({
      maxLength: 255,
      description: '姓カナ（必須）',
      examples: ['ヤマダ'],
    }),
    first_name_kana: Type.String({
      maxLength: 255,
      description: '名カナ（必須）',
      examples: ['タロウ'],
    }),
    birth_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '生年月日（必須）',
      examples: ['2000-01-01'],
    }),
    entry_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '入社日（必須）',
      examples: ['2021-04-01'],
    }),
    pay_calc_type: Type.Optional(
      Type.Union([Type.Literal('monthly'), Type.Literal('daily'), Type.Literal('hourly')], {
        description:
          '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
        examples: ['monthly'],
      }),
    ),
    pay_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 99999999,
        description:
          '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
        examples: [220000],
      }),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
        description:
          '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
        examples: ['male'],
      }),
    ),
    married: Type.Optional(Type.Boolean({ description: '配偶者の有無（デフォルト: false）' })),
    no_payroll_calculation: Type.Optional(
      Type.Boolean({
        description: '給与計算対象外の従業員情報を作成する場合はtrueを指定します',
        examples: [true],
        default: false,
      }),
    ),
  },
  { ref: 'ApiV1EmployeeCreateRequestSerializer' },
)

export type ApiV1EmployeeCreateRequestSerializer = Static<
  typeof ApiV1EmployeeCreateRequestSerializerSchema
>

export const ApiV1GroupMembershipSerializerSchema = Type.Object(
  {
    start_date: Type.Optional(
      Type.String({ format: 'date', description: '開始日', examples: ['2000-01-01'] }),
    ),
    end_date: Type.Optional(
      Type.String({ format: 'date', description: '終了日', examples: ['2020-01-01'] }),
    ),
    boss_id: Type.Optional(
      Type.Union([Type.Integer({ description: '上司ID', examples: [1] }), Type.Null()]),
    ),
    main_duty: Type.Optional(
      Type.Union(
        [Type.Literal('unspecified'), Type.Literal('sub_duty'), Type.Literal('main_duty')],
        { description: '主務', examples: ['main_duty'] },
      ),
    ),
    group_id: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '部門ID',
        examples: [10],
      }),
    ),
    group_code: Type.Optional(Type.String({ description: '部門コード', examples: ['group2'] })),
    group_name: Type.Optional(Type.String({ description: '部門名称', examples: ['営業部'] })),
    level: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '部門階層レベル',
        examples: [2],
      }),
    ),
    position_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '役職ID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    position_code: Type.Optional(
      Type.Union([
        Type.String({ description: '役職コード', examples: ['position1'] }),
        Type.Null(),
      ]),
    ),
    position_name: Type.Optional(
      Type.Union([Type.String({ description: '役職名称', examples: ['部長'] }), Type.Null()]),
    ),
    parent_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '親部門ID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    parent_group_code: Type.Optional(
      Type.Union([Type.String({ description: '親部門コード', examples: ['group1'] }), Type.Null()]),
    ),
    parent_group_name: Type.Optional(
      Type.Union([Type.String({ description: '親部門名称', examples: ['営業統括'] }), Type.Null()]),
    ),
  },
  { ref: 'ApiV1GroupMembershipSerializer' },
)

export type ApiV1GroupMembershipSerializer = Static<typeof ApiV1GroupMembershipSerializerSchema>

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '給与明細ID' }),
    ),
    company_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
    ),
    employee_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    employee_name: Type.Optional(Type.String({ description: '従業員の姓名' })),
    employee_display_name: Type.Optional(Type.String({ description: '従業員の表示名' })),
    employee_num: Type.Optional(Type.String({ description: '従業員番号' })),
    pay_date: Type.Optional(Type.String({ format: 'date', description: '支払日' })),
    start_date: Type.Optional(
      Type.String({ format: 'date', description: '給与計算開始日（固定給）' }),
    ),
    closing_date: Type.Optional(
      Type.String({ format: 'date', description: '給与計算締日（固定給）' }),
    ),
    variable_pay_start_date: Type.Optional(
      Type.String({
        format: 'date',
        description: '給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間',
      }),
    ),
    variable_pay_closing_date: Type.Optional(
      Type.String({ format: 'date', description: '給与計算締日（変動給）' }),
    ),
    fixed: Type.Optional(Type.Boolean({ description: '給与明細が確定されているかどうか' })),
    calc_status: Type.Optional(
      Type.String({
        description:
          '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
      }),
    ),
    calculated_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '計算状況ステータスの更新日' }),
        Type.Null(),
      ]),
    ),
    pay_calc_type: Type.Optional(
      Type.Union(
        [Type.Literal('monthly'), Type.Literal('daily'), Type.Literal('hourly'), Type.Literal('')],
        {
          description: '給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中',
          examples: ['monthly'],
        },
      ),
    ),
    board_member_remuneration_amount: Type.Optional(
      Type.Union([Type.String({ description: '役員報酬' }), Type.Null()]),
    ),
    basic_pay_amount: Type.Optional(
      Type.Union([Type.String({ description: '基本給' }), Type.Null()]),
    ),
    work_days: Type.Optional(Type.Union([Type.String({ description: '労働日数' }), Type.Null()])),
    normal_work_time: Type.Optional(
      Type.Union([
        Type.String({ description: '労働時間のうち、所定労働時間に該当するもの' }),
        Type.Null(),
      ]),
    ),
    normal_work_days: Type.Optional(
      Type.Union([Type.String({ description: '所定労働出勤日数' }), Type.Null()]),
    ),
    work_mins_by_paid_holiday: Type.Optional(
      Type.Union([Type.String({ description: '有給休暇時間数' }), Type.Null()]),
    ),
    num_paid_holidays: Type.Optional(
      Type.Union([Type.String({ description: '有給日数' }), Type.Null()]),
    ),
    is_board_member: Type.Optional(Type.Boolean({ description: '役員かどうか' })),
    total_attendance_deduction_amount: Type.Optional(
      Type.Union([Type.String({ description: '勤怠控除額合計' }), Type.Null()]),
    ),
    total_allowance_amount: Type.Optional(
      Type.Union([Type.String({ description: '支給手当額合計' }), Type.Null()]),
    ),
    total_deduction_amount: Type.Optional(
      Type.Union([Type.String({ description: '控除額合計' }), Type.Null()]),
    ),
    total_deduction_employer_share: Type.Optional(
      Type.Union([
        Type.String({
          description: '法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）',
        }),
        Type.Null(),
      ]),
    ),
    net_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '差引支給額(手取り額)' }), Type.Null()]),
    ),
    gross_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '総支給額(額面)' }), Type.Null()]),
    ),
    total_worked_days_count: Type.Optional(
      Type.Union([Type.String({ description: '平日と休日の合計労働日数（日給用）' }), Type.Null()]),
    ),
    total_taxable_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '課税対象支給額' }), Type.Null()]),
    ),
    total_expense_amount: Type.Optional(
      Type.Union([Type.String({ description: '総経費精算額' }), Type.Null()]),
    ),
    total_transfer_amount: Type.Optional(
      Type.Union([Type.String({ description: '総振込額' }), Type.Null()]),
    ),
    total_annual_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '課税支給累計額' }), Type.Null()]),
    ),
    payments: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
        description: '支給項目（基本給、残業代、通勤手当等）',
      }),
    ),
    deductions: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
        description: '控除項目（健康保険、厚生年金、雇用保険等）',
      }),
    ),
    deductions_employer_share: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
        description: '法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）',
      }),
    ),
    attendances: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema, {
        description: '勤怠控除項目（遅刻早退控除、欠勤控除等）',
      }),
    ),
    overtime_pays: Type.Optional(
      Type.Union([
        Type.Array(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema, {
          description: '時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)',
        }),
        Type.Null(),
      ]),
    ),
    remark: Type.Optional(Type.Union([Type.String({ description: '備考' }), Type.Null()])),
  },
  { ref: 'ApiV1SalariesEmployeePayrollStatementSerializer' },
)

export type ApiV1SalariesEmployeePayrollStatementSerializer = Static<
  typeof ApiV1SalariesEmployeePayrollStatementSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '給与明細備考ID' }),
    ),
    employee_payroll_statement_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '給与明細ID' }),
    ),
    body: Type.Optional(Type.String({ description: '備考本文' })),
  },
  { ref: 'ApiV1SalariesEmployeePayrollStatementRemarkSerializer' },
)

export type ApiV1SalariesEmployeePayrollStatementRemarkSerializer = Static<
  typeof ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema
>

export const ApiV1HolidaysAndHoursSerializerSchema = Type.Object(
  {
    days: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '日数 0.5は半休を表す',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '時間数' }),
    ),
  },
  { ref: 'ApiV1HolidaysAndHoursSerializer' },
)

export type ApiV1HolidaysAndHoursSerializer = Static<typeof ApiV1HolidaysAndHoursSerializerSchema>

export const ApiV1EmployeesProfileRuleSerializerSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      company_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
      ),
      employee_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
      ),
      last_name: Type.Optional(Type.String({ description: '姓' })),
      first_name: Type.Optional(Type.String({ description: '名' })),
      last_name_kana: Type.Optional(Type.String({ description: '姓カナ' })),
      first_name_kana: Type.Optional(Type.String({ description: '名カナ' })),
      zipcode1: Type.Optional(
        Type.Union([
          Type.String({ description: '住民票住所の郵便番号1', examples: ['000'] }),
          Type.Null(),
        ]),
      ),
      zipcode2: Type.Optional(
        Type.Union([
          Type.String({ description: '住民票住所の郵便番号2', examples: ['0000'] }),
          Type.Null(),
        ]),
      ),
      prefecture_code: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
            examples: [4],
          }),
          Type.Null(),
        ]),
      ),
      address: Type.Optional(
        Type.Union([Type.String({ description: '住民票住所の市区町村以降の住所' }), Type.Null()]),
      ),
      address_kana: Type.Optional(
        Type.String({ description: '住民票住所の市区町村以降の住所カナ' }),
      ),
      phone1: Type.Optional(
        Type.Union([
          Type.String({
            description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
            examples: ['000'],
          }),
          Type.Null(),
        ]),
      ),
      phone2: Type.Optional(
        Type.Union([
          Type.String({
            description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
            examples: ['0000'],
          }),
          Type.Null(),
        ]),
      ),
      phone3: Type.Optional(
        Type.Union([
          Type.String({
            description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
            examples: ['0000'],
          }),
          Type.Null(),
        ]),
      ),
      residential_zipcode1: Type.Optional(
        Type.Union([
          Type.String({ description: '現住所の郵便番号１', examples: ['000'] }),
          Type.Null(),
        ]),
      ),
      residential_zipcode2: Type.Optional(
        Type.Union([
          Type.String({ description: '現住所の郵便番号２', examples: ['0000'] }),
          Type.Null(),
        ]),
      ),
      residential_prefecture_code: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
            examples: [4],
          }),
          Type.Null(),
        ]),
      ),
      residential_address: Type.Optional(
        Type.Union([Type.String({ description: '現住所の住所' }), Type.Null()]),
      ),
      residential_address_kana: Type.Optional(
        Type.Union([Type.String({ description: '現住所の住所カナ' }), Type.Null()]),
      ),
      employment_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
          }),
          Type.Null(),
        ]),
      ),
      title: Type.Optional(Type.Union([Type.String({ description: '肩書' }), Type.Null()])),
      gender: Type.Optional(
        Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
          description: '性別　unselected: 未選択, male: 男性, female: 女性',
          examples: ['male'],
        }),
      ),
      married: Type.Optional(Type.Boolean({ description: '配偶者の有無' })),
      is_working_student: Type.Optional(Type.Boolean({ description: '勤労学生かどうか' })),
      widow_type: Type.Optional(
        Type.String({
          description:
            '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
        }),
      ),
      disability_type: Type.Optional(
        Type.String({ description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者' }),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'メールアドレス',
            examples: ['test@example.com'],
          }),
          Type.Null(),
        ]),
      ),
      householder_name: Type.Optional(
        Type.String({
          maxLength: 255,
          description: '世帯主の名前 世帯主の続柄がmyselfの場合は空白',
          examples: ['山田 吾郎'],
        }),
      ),
      householder: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('myself'),
              Type.Literal('husband'),
              Type.Literal('wife'),
              Type.Literal('father'),
              Type.Literal('mother'),
              Type.Literal('child'),
              Type.Literal('senior_brother'),
              Type.Literal('junior_brother'),
              Type.Literal('senior_sister'),
              Type.Literal('junior_sister'),
              Type.Literal('grandchild'),
              Type.Literal('grandfather'),
              Type.Literal('grandmother'),
              Type.Literal('father_in_law'),
              Type.Literal('mother_in_law'),
              Type.Literal('grandfather_in_law'),
              Type.Literal('grandmother_in_law'),
              Type.Literal('other'),
            ],
            {
              description:
                '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
              examples: ['father'],
            },
          ),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ApiV1EmployeesProfileRuleSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeesProfileRuleSerializer = Static<
  typeof ApiV1EmployeesProfileRuleSerializerSchema
>

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '健康保険ルールID',
        }),
      ),
      company_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
      ),
      employee_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
      ),
      entried: Type.Optional(Type.Boolean({ description: '健康保険に加入しているかどうか' })),
      health_insurance_salary_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '給与計算時の健康保険料の計算方法',
          examples: ['manual'],
        }),
      ),
      health_insurance_bonus_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '賞与計算時の健康保険料の計算方法',
          examples: ['manual'],
        }),
      ),
      health_insurance_qualification_required: Type.Optional(
        Type.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
      ),
      manual_health_insurance_amount_of_employee_salary: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
            examples: [8888],
          }),
          Type.Null(),
        ]),
      ),
      manual_health_insurance_amount_of_employee_bonus: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
            examples: [7777],
          }),
          Type.Null(),
        ]),
      ),
      manual_health_insurance_amount_of_company_salary: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
            examples: [6666.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_health_insurance_amount_of_company_bonus: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
            examples: [5555.0001],
          }),
          Type.Null(),
        ]),
      ),
      care_insurance_salary_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '給与計算時の介護保険料の計算方法',
          examples: ['manual'],
        }),
      ),
      care_insurance_bonus_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '賞与計算時の介護保険料の計算方法',
          examples: ['manual'],
        }),
      ),
      manual_care_insurance_amount_of_employee_salary: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
            examples: [4444],
          }),
          Type.Null(),
        ]),
      ),
      manual_care_insurance_amount_of_employee_bonus: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
            examples: [3333],
          }),
          Type.Null(),
        ]),
      ),
      manual_care_insurance_amount_of_company_salary: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
            examples: [2222.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_care_insurance_amount_of_company_bonus: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
            examples: [1111.0001],
          }),
          Type.Null(),
        ]),
      ),
      child_support_fund_salary_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '給与計算時の子ども・子育て支援金の計算方法',
          examples: ['manual'],
        }),
      ),
      child_support_fund_bonus_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '賞与計算時の子ども・子育て支援金の計算方法',
          examples: ['manual'],
        }),
      ),
      manual_child_support_fund_amount_of_employee_salary: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
            examples: [4000],
          }),
          Type.Null(),
        ]),
      ),
      manual_child_support_fund_amount_of_employee_bonus: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
            examples: [3000],
          }),
          Type.Null(),
        ]),
      ),
      manual_child_support_fund_amount_of_company_salary: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
            examples: [2000.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_child_support_fund_amount_of_company_bonus: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
            examples: [1000.0001],
          }),
          Type.Null(),
        ]),
      ),
      reference_num: Type.Optional(
        Type.Union([Type.String({ description: '健康保険の被保険者整理番号' }), Type.Null()]),
      ),
      standard_monthly_remuneration: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '標準報酬月額' }),
      ),
    },
    { ref: 'ApiV1EmployeesHealthInsuranceRuleSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeesHealthInsuranceRuleSerializer = Static<
  typeof ApiV1EmployeesHealthInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      child_allowance_contribution_bonus_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '賞与計算時の子ども・子育て拠出金の計算方法',
          examples: ['manual'],
        }),
      ),
      child_allowance_contribution_salary_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '給与計算時の子ども・子育て拠出金の計算方法',
          examples: ['manual'],
        }),
      ),
      company_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
      ),
      employee_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
      ),
      entried: Type.Optional(Type.Boolean({ description: '厚生年金保険に加入しているかどうか' })),
      manual_child_allowance_contribution_amount_bonus: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
            examples: [111.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_child_allowance_contribution_amount_salary: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '給与計算時の子ども・子育て拠出金の直接指定金額',
            examples: [222.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_welfare_pension_insurance_amount_of_company_bonus: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
            examples: [333.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_welfare_pension_insurance_amount_of_company_salary: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: -999999999.9999,
            maximum: 999999999.9999,
            description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
            examples: [444.0001],
          }),
          Type.Null(),
        ]),
      ),
      manual_welfare_pension_insurance_amount_of_employee_bonus: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
            examples: [555],
          }),
          Type.Null(),
        ]),
      ),
      manual_welfare_pension_insurance_amount_of_employee_salary: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: -999999999,
            maximum: 999999999,
            description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
            examples: [666],
          }),
          Type.Null(),
        ]),
      ),
      reference_num: Type.Optional(
        Type.Union([Type.String({ description: '厚生年金保険の被保険者整理番号' }), Type.Null()]),
      ),
      standard_monthly_remuneration: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '標準報酬月額' }),
      ),
      welfare_pension_insurance_bonus_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '賞与計算時の厚生年金保険料の計算方法',
          examples: ['manual'],
        }),
      ),
      welfare_pension_insurance_salary_calc_type: Type.Optional(
        Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
          description: '給与計算時の厚生年金保険料の計算方法',
          examples: ['manual'],
        }),
      ),
    },
    { ref: 'ApiV1EmployeesWelfarePensionInsuranceRuleSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeesWelfarePensionInsuranceRuleSerializer = Static<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesDependentRuleSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '家族情報ルールID' }),
    ),
    company_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
    ),
    employee_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    last_name: Type.Optional(Type.String({ description: '姓' })),
    first_name: Type.Optional(Type.String({ description: '名' })),
    last_name_kana: Type.Optional(
      Type.Union([Type.String({ description: '姓カナ' }), Type.Null()]),
    ),
    first_name_kana: Type.Optional(
      Type.Union([Type.String({ description: '名カナ' }), Type.Null()]),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
        description: '性別　unselected: 未選択, male: 男性, female: 女性',
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description:
          '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      }),
    ),
    birth_date: Type.Optional(Type.String({ format: 'date', description: '生年月日' })),
    residence_type: Type.Optional(
      Type.String({
        description: '同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
      }),
    ),
    zipcode1: Type.Optional(
      Type.Union([Type.String({ description: '住民票住所の郵便番号1' }), Type.Null()]),
    ),
    zipcode2: Type.Optional(
      Type.Union([Type.String({ description: '住民票住所の郵便番号2' }), Type.Null()]),
    ),
    prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    address: Type.Optional(
      Type.Union([Type.String({ description: '住民票住所の市区町村以降の住所' }), Type.Null()]),
    ),
    address_kana: Type.Optional(
      Type.Union([Type.String({ description: '住民票住所の市区町村以降の住所カナ' }), Type.Null()]),
    ),
    base_pension_num: Type.Optional(
      Type.Union([Type.String({ description: '基礎年金番号' }), Type.Null()]),
    ),
    income: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '年間所得' }),
    ),
    annual_revenue: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '年間収入' }),
    ),
    disability_type: Type.Optional(
      Type.String({
        description: '障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      }),
    ),
    occupation: Type.Optional(Type.Union([Type.String({ description: '職業' }), Type.Null()])),
    annual_remittance_amount: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '一年間の送金額' }),
    ),
    employment_insurance_receive_status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unselected'),
            Type.Literal('receiving_employment_insurance'),
            Type.Literal('not_receiving_employment_insurance'),
            Type.Literal('pending_employment_insurance'),
          ],
          {
            description:
              '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
          },
        ),
        Type.Null(),
      ]),
    ),
    employment_insurance_receives_from: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
        }),
        Type.Null(),
      ]),
    ),
    health_insurance_qualification_required: Type.Optional(
      Type.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
    ),
    phone_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unselected'),
            Type.Literal('home'),
            Type.Literal('office'),
            Type.Literal('mobile'),
            Type.Literal('other'),
          ],
          {
            description:
              '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
          },
        ),
        Type.Null(),
      ]),
    ),
    phone1: Type.Optional(
      Type.Union([
        Type.String({
          description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
          examples: ['000'],
        }),
        Type.Null(),
      ]),
    ),
    phone2: Type.Optional(
      Type.Union([
        Type.String({
          description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
          examples: ['0000'],
        }),
        Type.Null(),
      ]),
    ),
    phone3: Type.Optional(
      Type.Union([
        Type.String({
          description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
          examples: ['0000'],
        }),
        Type.Null(),
      ]),
    ),
    social_insurance_and_tax_dependent: Type.Optional(
      Type.String({
        description:
          '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
      }),
    ),
    social_insurance_dependent_acquisition_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '社会保険の扶養加入日' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_acquisition_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('start_working'),
          Type.Literal('marriage'),
          Type.Literal('turnover'),
          Type.Literal('decrease_in_income'),
          Type.Literal('other'),
          Type.Literal('birth'),
          Type.Literal('live_in'),
        ],
        {
          description:
            '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        },
      ),
    ),
    social_insurance_other_dependent_acquisition_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '社会保険のその他の扶養加入理由' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_disqualification_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '社会保険の扶養喪失日' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_disqualification_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('death'),
          Type.Literal('divorce'),
          Type.Literal('start_working_or_increase_in_income'),
          Type.Literal('reach_75_years_old'),
          Type.Literal('disability'),
          Type.Literal('other'),
          Type.Literal('start_working'),
          Type.Literal('increase_in_income'),
        ],
        {
          description:
            '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        },
      ),
    ),
    social_insurance_other_dependent_disqualification_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '社会保険のその他の扶養喪失理由' }),
        Type.Null(),
      ]),
    ),
    tax_dependent_acquisition_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '税扶養の加入日' }), Type.Null()]),
    ),
    tax_dependent_acquisition_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('start_working'),
          Type.Literal('marriage'),
          Type.Literal('turnover'),
          Type.Literal('decrease_in_income'),
          Type.Literal('other'),
          Type.Literal('birth'),
          Type.Literal('live_in'),
        ],
        {
          description:
            '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        },
      ),
    ),
    tax_other_dependent_acquisition_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '税扶養のその他の加入理由' }),
        Type.Null(),
      ]),
    ),
    tax_dependent_disqualification_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '税扶養の喪失日' }), Type.Null()]),
    ),
    tax_dependent_disqualification_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('death'),
          Type.Literal('divorce'),
          Type.Literal('start_working_or_increase_in_income'),
          Type.Literal('reach_75_years_old'),
          Type.Literal('disability'),
          Type.Literal('other'),
          Type.Literal('start_working'),
          Type.Literal('increase_in_income'),
        ],
        {
          description:
            '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        },
      ),
    ),
    tax_other_dependent_disqualification_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '税扶養のその他の喪失理由' }),
        Type.Null(),
      ]),
    ),
    non_resident_dependents_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('over_16_to_under_30_or_over_70'),
          Type.Literal('study_abroad'),
          Type.Literal('handicapped'),
          Type.Literal('over_38_man'),
        ],
        {
          description:
            '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
        },
      ),
    ),
  },
  { ref: 'ApiV1EmployeesDependentRuleSerializer' },
)

export type ApiV1EmployeesDependentRuleSerializer = Static<
  typeof ApiV1EmployeesDependentRuleSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleSerializerSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '銀行口座ルールID',
        }),
      ),
      company_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
      ),
      employee_id: Type.Optional(
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
      ),
      bank_name: Type.Optional(
        Type.Union([Type.String({ description: '金融機関名' }), Type.Null()]),
      ),
      bank_name_kana: Type.Optional(
        Type.Union([Type.String({ description: '金融機関名カナ' }), Type.Null()]),
      ),
      bank_code: Type.Optional(
        Type.Union([Type.String({ description: '金融機関コード' }), Type.Null()]),
      ),
      branch_name: Type.Optional(Type.Union([Type.String({ description: '支店名' }), Type.Null()])),
      branch_name_kana: Type.Optional(
        Type.Union([Type.String({ description: '支店名カナ' }), Type.Null()]),
      ),
      branch_code: Type.Optional(
        Type.Union([Type.String({ description: '支店コード' }), Type.Null()]),
      ),
      account_number: Type.Optional(
        Type.Union([Type.String({ description: '口座番号' }), Type.Null()]),
      ),
      account_name: Type.Optional(
        Type.Union([Type.String({ description: '口座名義カナ' }), Type.Null()]),
      ),
      account_type: Type.Optional(
        Type.Union([
          Type.String({
            description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ApiV1EmployeesBankAccountRuleSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeesBankAccountRuleSerializer = Static<
  typeof ApiV1EmployeesBankAccountRuleSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleSerializerSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '従業員の基本給ID' }),
      ),
      company_id: Type.Optional(
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '事業所ID' }),
      ),
      employee_id: Type.Optional(
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '従業員ID' }),
      ),
      pay_calc_type: Type.Optional(
        Type.Union([Type.Literal('monthly'), Type.Literal('daily'), Type.Literal('hourly')], {
          description: '給与方式 monthly: 月給, daily: 日給, hourly: 時給',
        }),
      ),
      pay_amount: Type.Optional(
        Type.Integer({ minimum: 0, maximum: 99999999, description: '基本給' }),
      ),
    },
    { ref: 'ApiV1EmployeesBasicPayRuleSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeesBasicPayRuleSerializer = Static<
  typeof ApiV1EmployeesBasicPayRuleSerializerSchema
>

export const ApiV1EmployeeSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    company_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
    ),
    num: Type.Optional(Type.String({ description: '従業員番号' })),
    display_name: Type.Optional(Type.String({ description: '従業員名（表示名）' })),
    base_pension_num: Type.Optional(
      Type.Union([Type.String({ description: '基礎年金番号' }), Type.Null()]),
    ),
    employment_insurance_reference_number: Type.Optional(
      Type.String({ description: '被保険者番号（雇用保険）' }),
    ),
    birth_date: Type.Optional(Type.String({ format: 'date', description: '生年月日' })),
    entry_date: Type.Optional(Type.String({ format: 'date', description: '入社日' })),
    retire_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '退職日' }), Type.Null()]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
        }),
        Type.Null(),
      ]),
    ),
    profile_rule: Type.Optional(ApiV1EmployeesProfileRuleSerializerSchema),
    health_insurance_rule: Type.Optional(ApiV1EmployeesHealthInsuranceRuleSerializerSchema),
    welfare_pension_insurance_rule: Type.Optional(
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ),
    dependent_rules: Type.Optional(
      Type.Array(ApiV1EmployeesDependentRuleSerializerSchema, { description: '家族情報' }),
    ),
    bank_account_rule: Type.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema),
    basic_pay_rule: Type.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema),
    payroll_calculation: Type.Optional(
      Type.Boolean({ description: '給与計算対象従業員の場合trueを返します', examples: [true] }),
    ),
    company_reference_date_rule_name: Type.Optional(
      Type.Union([
        Type.String({
          description: '締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)',
          examples: ['当月締め翌月払い'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1EmployeeSerializer' },
)

export type ApiV1EmployeeSerializer = Static<typeof ApiV1EmployeeSerializerSchema>

export const ApiV1EmployeesIndexSerializerSchema = Type.Object(
  {
    employees: Type.Optional(Type.Array(ApiV1EmployeeSerializerSchema)),
    total_count: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '合計件数' }),
    ),
  },
  { ref: 'ApiV1EmployeesIndexSerializer' },
)

export type ApiV1EmployeesIndexSerializer = Static<typeof ApiV1EmployeesIndexSerializerSchema>

export const ApiV1GroupResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID', examples: [3] }),
    code: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '部門コード', examples: ['group2'] }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ maxLength: 255, description: '部門名称', examples: ['営業部門'] }),
    level: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '部門階層レベル（数字が大きいほど階層が深いです。）',
      examples: [2],
    }),
    parent_group_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '親部門ID', examples: [2] }),
        Type.Null(),
      ]),
    ),
    parent_group_code: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '親部門コード', examples: ['group1'] }),
        Type.Null(),
      ]),
    ),
    parent_group_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '親部門名称', examples: ['営業統括'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1GroupResponseParams' },
)

export type ApiV1GroupResponseParams = Static<typeof ApiV1GroupResponseParamsSchema>

export const ApiV1GroupsIndexResponseSchema = Type.Object(
  {
    groups: Type.Array(ApiV1GroupResponseParamsSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1GroupsIndexResponse' },
)

export type ApiV1GroupsIndexResponse = Static<typeof ApiV1GroupsIndexResponseSchema>

export const ApiV1GroupCreateRequestParamsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: '部門コード（入力しない場合、空文字が入力されます。）',
          examples: ['group2'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: '部門名称（必須）',
      examples: ['営業部門'],
    }),
    parent_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1GroupCreateRequestParams' },
)

export type ApiV1GroupCreateRequestParams = Static<typeof ApiV1GroupCreateRequestParamsSchema>

export const ApiV1GroupUpdateRequestParamsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: '部門コード（入力しない場合、空文字が入力されます。）',
          examples: ['group2'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: '部門名称',
      examples: ['営業部門'],
    }),
  },
  { ref: 'ApiV1GroupUpdateRequestParams' },
)

export type ApiV1GroupUpdateRequestParams = Static<typeof ApiV1GroupUpdateRequestParamsSchema>

export const ApiV1PositionResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '役職ID', examples: [1] }),
    code: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '役職コード', examples: ['position1'] }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ maxLength: 255, description: '役職名称', examples: ['部長'] }),
  },
  { ref: 'ApiV1PositionResponseParams' },
)

export type ApiV1PositionResponseParams = Static<typeof ApiV1PositionResponseParamsSchema>

export const ApiV1PositionIndexResponseSchema = Type.Object(
  {
    positions: Type.Array(ApiV1PositionResponseParamsSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1PositionIndexResponse' },
)

export type ApiV1PositionIndexResponse = Static<typeof ApiV1PositionIndexResponseSchema>

export const ApiV1PositionRequestParamsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: '役職コード（入力しない場合、空文字が入力されます。）',
          examples: ['position1'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: '役職名称（必須）',
      examples: ['部長'],
    }),
  },
  { ref: 'ApiV1PositionRequestParams' },
)

export type ApiV1PositionRequestParams = Static<typeof ApiV1PositionRequestParamsSchema>

export const ApiV1EmployeeGroupMembershipSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '従業員ID',
        examples: [1],
      }),
    ),
    num: Type.Optional(Type.String({ description: '従業員番号', examples: ['A-001'] })),
    display_name: Type.Optional(
      Type.String({ description: '従業員名（表示名）', examples: ['山田 太郎'] }),
    ),
    entry_date: Type.Optional(
      Type.String({ format: 'date', description: '入社日', examples: ['2021-04-01'] }),
    ),
    retire_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '退職日', examples: ['2022-03-31'] }),
        Type.Null(),
      ]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    login_email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
          examples: ['example@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    birth_date: Type.Optional(
      Type.String({ format: 'date', description: '生年月日', examples: ['2000-01-01'] }),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
        description: '性別　unselected: 未選択, male: 男性, female: 女性',
        examples: ['male'],
      }),
    ),
    payroll_calculation: Type.Optional(
      Type.Boolean({ description: '給与計算対象従業員の場合trueを返します', examples: [true] }),
    ),
    group_memberships: Type.Optional(Type.Array(ApiV1GroupMembershipSerializerSchema)),
  },
  { ref: 'ApiV1EmployeeGroupMembershipSerializer' },
)

export type ApiV1EmployeeGroupMembershipSerializer = Static<
  typeof ApiV1EmployeeGroupMembershipSerializerSchema
>

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
      examples: ['2022-02-01'],
    }),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
  },
  { ref: 'ApiV1MonthlyAttendanceIndexResponseParams' },
)

export type ApiV1MonthlyAttendanceIndexResponseParams = Static<
  typeof ApiV1MonthlyAttendanceIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowLogsParamsSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '申請操作をしたユーザーのユーザーID',
        examples: [1],
      }),
    ),
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('apply'),
          Type.Literal('approve'),
          Type.Literal('cancel'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）',
          examples: ['approve'],
        },
      ),
    ),
    update_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '申請操作をした日付時間',
        examples: ['2022-06-08T09:46:46.000+09:00'],
      }),
    ),
  },
  { ref: 'ApiV1ApprovalFlowLogsParams' },
)

export type ApiV1ApprovalFlowLogsParams = Static<typeof ApiV1ApprovalFlowLogsParamsSchema>

export const ApiV1ApprovalFlowCommentsParamsSchema = Type.Object(
  {
    comment: Type.String({ description: 'コメント本文', examples: ['確認しました。'] }),
    user_id: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
        examples: [1],
      }),
      Type.Null(),
    ]),
    posted_at: Type.String({
      format: 'date-time',
      description: 'コメントを書いた日付時間',
      examples: ['2022-06-08T09:46:46.000+09:00'],
    }),
  },
  { ref: 'ApiV1ApprovalFlowCommentsParams' },
)

export type ApiV1ApprovalFlowCommentsParams = Static<typeof ApiV1ApprovalFlowCommentsParamsSchema>

export const ApiV1MonthlyAttendanceResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
      examples: ['2022-02-01'],
    }),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID',
      examples: [1],
    }),
    approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    current_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
  },
  { ref: 'ApiV1MonthlyAttendanceResponseParams' },
)

export type ApiV1MonthlyAttendanceResponseParams = Static<
  typeof ApiV1MonthlyAttendanceResponseParamsSchema
>

export const ApiV1PaidHolidayIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    values: Type.Array(
      Type.Object({
        type: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('half'),
            Type.Literal('morning'),
            Type.Literal('afternoon'),
            Type.Literal('hourly'),
          ],
          {
            description:
              '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
            examples: ['half'],
          },
        ),
        start_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定開始時間',
              examples: ['12:00'],
            }),
            Type.Null(),
          ]),
        ),
        end_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定終了時間',
              examples: ['23:59'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1PaidHolidayIndexResponseParams' },
)

export type ApiV1PaidHolidayIndexResponseParams = Static<
  typeof ApiV1PaidHolidayIndexResponseParamsSchema
>

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    holiday_type: Type.Union(
      [
        Type.Literal('full'),
        Type.Literal('half'),
        Type.Literal('morning'),
        Type.Literal('afternoon'),
        Type.Literal('hour'),
      ],
      {
        description:
          '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
        examples: ['half'],
      },
    ),
    start_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    end_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LegacyApiV1PaidHolidayIndexResponseParams' },
)

export type LegacyApiV1PaidHolidayIndexResponseParams = Static<
  typeof LegacyApiV1PaidHolidayIndexResponseParamsSchema
>

export const ApiV1PaidHolidayResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    values: Type.Array(
      Type.Object({
        type: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('half'),
            Type.Literal('morning'),
            Type.Literal('afternoon'),
            Type.Literal('hourly'),
          ],
          {
            description:
              '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
            examples: ['half'],
          },
        ),
        start_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定開始時間',
              examples: ['12:00'],
            }),
            Type.Null(),
          ]),
        ),
        end_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定終了時間',
              examples: ['23:59'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID',
      examples: [1],
    }),
    approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    current_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1PaidHolidayResponseParams' },
)

export type ApiV1PaidHolidayResponseParams = Static<typeof ApiV1PaidHolidayResponseParamsSchema>

export const LegacyApiV1PaidHolidayResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    holiday_type: Type.Union(
      [
        Type.Literal('full'),
        Type.Literal('half'),
        Type.Literal('morning'),
        Type.Literal('afternoon'),
        Type.Literal('hour'),
      ],
      {
        description:
          '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
        examples: ['half'],
      },
    ),
    start_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    end_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID',
      examples: [1],
    }),
    approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    current_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LegacyApiV1PaidHolidayResponseParams' },
)

export type LegacyApiV1PaidHolidayResponseParams = Static<
  typeof LegacyApiV1PaidHolidayResponseParamsSchema
>

export const ApiV1OvertimeWorkIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    start_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定開始時間（必須）',
        examples: ['12:00'],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定終了時間（必須）',
        examples: ['23:59'],
      }),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
  },
  { ref: 'ApiV1OvertimeWorkIndexResponseParams' },
)

export type ApiV1OvertimeWorkIndexResponseParams = Static<
  typeof ApiV1OvertimeWorkIndexResponseParamsSchema
>

export const ApiV1OvertimeWorkResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    start_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定開始時間（必須）',
        examples: ['12:00'],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定終了時間（必須）',
        examples: ['23:59'],
      }),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    revoke_status: Type.Union([
      Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
      Type.Null(),
    ]),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID',
      examples: [1],
    }),
    approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    current_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
  },
  { ref: 'ApiV1OvertimeWorkResponseParams' },
)

export type ApiV1OvertimeWorkResponseParams = Static<typeof ApiV1OvertimeWorkResponseParamsSchema>

export const ApiV1UsersCompanySerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
    ),
    name: Type.Optional(Type.String({ description: '事業所名' })),
    role: Type.Optional(
      Type.String({
        description:
          '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
      }),
    ),
    external_cid: Type.Optional(Type.String({ description: '事業所番号(半角英数字10桁)' })),
    employee_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(
      Type.Union([Type.String({ description: '事業所に所属する従業員の表示名' }), Type.Null()]),
    ),
  },
  { ref: 'ApiV1UsersCompanySerializer' },
)

export type ApiV1UsersCompanySerializer = Static<typeof ApiV1UsersCompanySerializerSchema>

export const ApiV1UsersMeSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: 'ユーザーID' }),
    ),
    companies: Type.Optional(
      Type.Array(ApiV1UsersCompanySerializerSchema, {
        description: 'ユーザーが属する事業所の一覧',
      }),
    ),
  },
  { ref: 'ApiV1UsersMeSerializer' },
)

export type ApiV1UsersMeSerializer = Static<typeof ApiV1UsersMeSerializerSchema>

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = Type.Object(
  {
    employee_group_memberships: Type.Optional(
      Type.Array(ApiV1EmployeeGroupMembershipSerializerSchema),
    ),
    total_count: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '合計件数',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1EmployeeGroupMembershipsIndexSerializer' },
)

export type ApiV1EmployeeGroupMembershipsIndexSerializer = Static<
  typeof ApiV1EmployeeGroupMembershipsIndexSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '賞与明細ID' }),
    ),
    company_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '事業所ID' }),
    ),
    employee_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    employee_name: Type.Optional(Type.String({ description: '従業員の姓名' })),
    employee_display_name: Type.Optional(Type.String({ description: '従業員の表示名' })),
    employee_num: Type.Optional(Type.String({ description: '従業員番号' })),
    closing_date: Type.Optional(Type.String({ format: 'date', description: '確定日' })),
    pay_date: Type.Optional(Type.String({ format: 'date', description: '支払日' })),
    fixed: Type.Optional(Type.Boolean({ description: '賞与明細が確定されているかどうか' })),
    calc_status: Type.Optional(
      Type.String({
        description: '計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー',
      }),
    ),
    calculated_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '計算状況ステータスの更新日' }),
        Type.Null(),
      ]),
    ),
    bonus_amount: Type.Optional(Type.Union([Type.String({ description: '賞与額' }), Type.Null()])),
    total_allowance_amount: Type.Optional(
      Type.Union([Type.String({ description: '手当額合計' }), Type.Null()]),
    ),
    total_deduction_amount: Type.Optional(
      Type.Union([Type.String({ description: '控除額合計' }), Type.Null()]),
    ),
    net_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '差引支給額(手取り額)' }), Type.Null()]),
    ),
    gross_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '総支給額(額面)' }), Type.Null()]),
    ),
    total_taxable_payment_amount: Type.Optional(
      Type.Union([Type.String({ description: '課税対象支給額' }), Type.Null()]),
    ),
    allowances: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
        description: '手当',
      }),
    ),
    deductions: Type.Optional(
      Type.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
        description: '控除項目（所得税、社会保険料等）',
      }),
    ),
    remark: Type.Optional(Type.String({ description: '備考' })),
  },
  { ref: 'ApiV1BonusesEmployeePayrollStatementSerializer' },
)

export type ApiV1BonusesEmployeePayrollStatementSerializer = Static<
  typeof ApiV1BonusesEmployeePayrollStatementSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = Type.Object(
  {
    employee_payroll_statements: Type.Optional(
      Type.Array(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
    ),
    total_count: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '合計件数' }),
    ),
  },
  { ref: 'ApiV1BonusesEmployeePayrollStatementsIndexSerializer' },
)

export type ApiV1BonusesEmployeePayrollStatementsIndexSerializer = Static<
  typeof ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema
>

export const ApiV1CompaniesEmployeeSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    num: Type.Optional(Type.String({ description: '従業員番号' })),
    display_name: Type.Optional(Type.String({ description: '従業員名（表示名）' })),
    entry_date: Type.Optional(Type.String({ format: 'date', description: '入社日' })),
    retire_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '退職日' }), Type.Null()]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
        }),
        Type.Null(),
      ]),
    ),
    payroll_calculation: Type.Optional(
      Type.Boolean({ description: '給与計算対象従業員の場合trueを返します', examples: [true] }),
    ),
    closing_day: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '締め日(給与計算対象外従業員の場合、nullを返します)',
          examples: [31],
        }),
        Type.Null(),
      ]),
    ),
    pay_day: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '支払日(給与計算対象外従業員の場合、nullを返します)',
          examples: [15],
        }),
        Type.Null(),
      ]),
    ),
    month_of_pay_day: Type.Optional(
      Type.Union([
        Type.String({
          description: '翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)',
          examples: ['next_month'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1CompaniesEmployeeSerializer' },
)

export type ApiV1CompaniesEmployeeSerializer = Static<typeof ApiV1CompaniesEmployeeSerializerSchema>

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = Type.Object(
  {
    last_name: Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    first_name: Type.String({ maxLength: 255, description: '名 null不可', examples: ['太郎'] }),
    last_name_kana: Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    first_name_kana: Type.String({ maxLength: 255, description: '名カナ', examples: ['タロウ'] }),
    zipcode1: Type.Optional(
      Type.String({ maxLength: 3, description: '住民票住所の郵便番号1', examples: ['000'] }),
    ),
    zipcode2: Type.Optional(
      Type.String({ maxLength: 4, description: '住民票住所の郵便番号2', examples: ['0000'] }),
    ),
    prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        examples: [4],
      }),
    ),
    address: Type.Optional(
      Type.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所' }),
    ),
    address_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所カナ' }),
    ),
    phone1: Type.Optional(
      Type.String({
        maxLength: 5,
        description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
        examples: ['000'],
      }),
    ),
    phone2: Type.Optional(
      Type.String({
        maxLength: 4,
        description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
        examples: ['0000'],
      }),
    ),
    phone3: Type.Optional(
      Type.String({
        maxLength: 4,
        description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
        examples: ['0000'],
      }),
    ),
    residential_zipcode1: Type.Optional(
      Type.String({ maxLength: 3, description: '現住所の郵便番号１', examples: ['000'] }),
    ),
    residential_zipcode2: Type.Optional(
      Type.String({ maxLength: 4, description: '現住所の郵便番号２', examples: ['0000'] }),
    ),
    residential_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        examples: [4],
      }),
    ),
    residential_address: Type.Optional(
      Type.String({ maxLength: 255, description: '現住所の住所' }),
    ),
    residential_address_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '現住所の住所カナ' }),
    ),
    employment_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('board-member'),
          Type.Literal('regular'),
          Type.Literal('fixed-term'),
          Type.Literal('part-time'),
          Type.Literal('temporary'),
          Type.Literal(''),
        ],
        {
          description:
            '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
        },
      ),
    ),
    title: Type.Optional(Type.String({ maxLength: 255, description: '肩書' })),
    gender: Type.Optional(
      Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
        description:
          '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
        examples: ['male'],
      }),
    ),
    married: Type.Optional(Type.Boolean({ description: 'null不可 配偶者の有無' })),
    is_working_student: Type.Optional(Type.Boolean({ description: 'null不可 勤労学生かどうか' })),
    widow_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('na'),
          Type.Literal('widower'),
          Type.Literal('widow'),
          Type.Literal('special_widow'),
          Type.Literal('one_parent'),
        ],
        {
          description:
            '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
        },
      ),
    ),
    disability_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')], {
        description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
      }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'メールアドレス',
          examples: ['test@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    householder_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
        examples: ['山田 吾郎'],
      }),
    ),
    householder: Type.Optional(
      Type.Union(
        [
          Type.Literal('myself'),
          Type.Literal('husband'),
          Type.Literal('wife'),
          Type.Literal('father'),
          Type.Literal('mother'),
          Type.Literal('child'),
          Type.Literal('senior_brother'),
          Type.Literal('junior_brother'),
          Type.Literal('senior_sister'),
          Type.Literal('junior_sister'),
          Type.Literal('grandchild'),
          Type.Literal('grandfather'),
          Type.Literal('grandmother'),
          Type.Literal('father_in_law'),
          Type.Literal('mother_in_law'),
          Type.Literal('grandfather_in_law'),
          Type.Literal('grandmother_in_law'),
          Type.Literal('other'),
        ],
        {
          description:
            '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
          examples: ['father'],
        },
      ),
    ),
  },
  { ref: 'ApiV1EmployeesProfileRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesProfileRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: '時給名' })),
    total_normal_time_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定内労働時間（分）',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer' },
)

export type ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer = Static<
  typeof ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = Type.Object(
  {
    clock_in_at: Type.String({
      format: 'date-time',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '開始時刻',
      examples: ['2018-07-31 08:00:00'],
    }),
    clock_out_at: Type.String({
      format: 'date-time',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '終了時刻',
      examples: ['2018-07-31 08:00:00'],
    }),
  },
  { ref: 'ApiV1EmployeesWorkRecordTimeRangeSerializer' },
)

export type ApiV1EmployeesWorkRecordTimeRangeSerializer = Static<
  typeof ApiV1EmployeesWorkRecordTimeRangeSerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = Type.Object(
  {
    clock_in_at: Type.Optional(Type.String({ format: 'date-time', description: '開始時刻' })),
    clock_out_at: Type.Optional(Type.String({ format: 'date-time', description: '終了時刻' })),
  },
  { ref: 'ApiV1EmployeesWorkRecordTimeRangeResponseSerializer' },
)

export type ApiV1EmployeesWorkRecordTimeRangeResponseSerializer = Static<
  typeof ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = Type.Union(
  [
    Type.Literal('full'),
    Type.Literal('half'),
    Type.Literal('morning_off'),
    Type.Literal('afternoon_off'),
    Type.Literal('hourly'),
  ],
  {
    ref: 'ApiV1EmployeesWorkRecordHolidayType',
    description:
      '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
  },
)

export type ApiV1EmployeesWorkRecordHolidayType = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = Type.Object(
  { holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema },
  { ref: 'ApiV1EmployeesWorkRecordHolidayTypeFields' },
)

export type ApiV1EmployeesWorkRecordHolidayTypeFields = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
>

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = Type.Integer({
  ref: 'ApiV1EmployeesWorkRecordHolidayMins',
  minimum: 1,
  maximum: 1440,
  description: '休暇により計上する時間（分単位）',
})

export type ApiV1EmployeesWorkRecordHolidayMins = Static<
  typeof ApiV1EmployeesWorkRecordHolidayMinsSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = Type.Object(
  {
    start_at: Type.String({
      format: 'date-time',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '取得開始時刻',
      examples: ['2018-07-31 08:00:00'],
    }),
    end_at: Type.String({
      format: 'date-time',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '取得終了時刻',
      examples: ['2018-07-31 09:00:00'],
    }),
  },
  { ref: 'ApiV1EmployeesWorkRecordHolidayTimeRangeRequest', additionalProperties: false },
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangeRequest = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = Type.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema,
  {
    ref: 'ApiV1EmployeesWorkRecordHolidayTimeRangesRequest',
    minItems: 1,
    description: '時間休の取得時間帯',
  },
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangesRequest = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = Type.Object(
  {
    mins: Type.Optional(ApiV1EmployeesWorkRecordHolidayMinsSchema),
    time_ranges: Type.Optional(ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema),
  },
  { ref: 'ApiV1EmployeesWorkRecordHolidayTimeRequestFields' },
)

export type ApiV1EmployeesWorkRecordHolidayTimeRequestFields = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = Type.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
    Type.Object({
      holiday_category: Type.Literal('annual_paid_holiday', { description: '休暇カテゴリ' }),
    }),
  ],
  { ref: 'ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest' },
)

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest = Static<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = Type.Integer({
  ref: 'ApiV1EmployeesWorkRecordSpecialHolidaySettingId',
  minimum: 1,
  maximum: 2147483647,
  description: '特別休暇設定ID',
})

export type ApiV1EmployeesWorkRecordSpecialHolidaySettingId = Static<
  typeof ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = Type.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
    Type.Object({
      holiday_category: Type.Literal('special_holiday', { description: '休暇カテゴリ' }),
      special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
    }),
  ],
  { ref: 'ApiV1EmployeesWorkRecordSpecialHolidayRequest' },
)

export type ApiV1EmployeesWorkRecordSpecialHolidayRequest = Static<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = Type.Union(
  [
    Type.Literal('full'),
    Type.Literal('half'),
    Type.Literal('morning_off'),
    Type.Literal('afternoon_off'),
  ],
  {
    ref: 'ApiV1EmployeesWorkRecordCompensatoryHolidayType',
    description: '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）',
  },
)

export type ApiV1EmployeesWorkRecordCompensatoryHolidayType = Static<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = Type.String({
  ref: 'ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate',
  format: 'date',
  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
  description: '代休の元となる休日出勤日',
  examples: ['2018-07-31'],
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate = Static<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = Type.Object(
  {
    holiday_category: Type.Literal('compensatory_holiday', { description: '休暇カテゴリ' }),
    holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
    source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
  },
  { ref: 'ApiV1EmployeesWorkRecordCompensatoryHolidayRequest' },
)

export type ApiV1EmployeesWorkRecordCompensatoryHolidayRequest = Static<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = Type.Union(
  [
    Type.Intersect([
      ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
      Type.Object({ holiday_category: Type.Literal('annual_paid_holiday') }),
    ]),
    Type.Intersect([
      ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
      Type.Object({ holiday_category: Type.Literal('special_holiday') }),
    ]),
    Type.Intersect([
      ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
      Type.Object({ holiday_category: Type.Literal('compensatory_holiday') }),
    ]),
  ],
  {
    ref: 'ApiV1EmployeesWorkRecordHolidayRequest',
    description:
      '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
  },
)

export type ApiV1EmployeesWorkRecordHolidayRequest = Static<
  typeof ApiV1EmployeesWorkRecordHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = Type.Object(
  {
    start_at: Type.String({ format: 'date-time', description: '取得開始時刻' }),
    end_at: Type.String({ format: 'date-time', description: '取得終了時刻' }),
  },
  { ref: 'ApiV1EmployeesWorkRecordHolidayTimeRangeResponse', additionalProperties: false },
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangeResponse = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = Type.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
  { ref: 'ApiV1EmployeesWorkRecordHolidayTimeRangesResponse', description: '時間休の取得時間帯' },
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangesResponse = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = Type.Object(
  {
    mins: Type.Optional(ApiV1EmployeesWorkRecordHolidayMinsSchema),
    time_ranges: Type.Optional(ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema),
  },
  { ref: 'ApiV1EmployeesWorkRecordHolidayTimeResponseFields' },
)

export type ApiV1EmployeesWorkRecordHolidayTimeResponseFields = Static<
  typeof ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = Type.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
    Type.Object({
      holiday_category: Type.Literal('annual_paid_holiday', { description: '休暇カテゴリ' }),
    }),
  ],
  { ref: 'ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse' },
)

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse = Static<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = Type.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
    Type.Object({
      holiday_category: Type.Literal('special_holiday', { description: '休暇カテゴリ' }),
      special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
    }),
  ],
  { ref: 'ApiV1EmployeesWorkRecordSpecialHolidayResponse' },
)

export type ApiV1EmployeesWorkRecordSpecialHolidayResponse = Static<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = Type.Object(
  {
    holiday_category: Type.Literal('compensatory_holiday', { description: '休暇カテゴリ' }),
    holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
    source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
  },
  { ref: 'ApiV1EmployeesWorkRecordCompensatoryHolidayResponse' },
)

export type ApiV1EmployeesWorkRecordCompensatoryHolidayResponse = Static<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = Type.Union(
  [
    Type.Intersect([
      ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
      Type.Object({ holiday_category: Type.Literal('annual_paid_holiday') }),
    ]),
    Type.Intersect([
      ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
      Type.Object({ holiday_category: Type.Literal('special_holiday') }),
    ]),
    Type.Intersect([
      ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
      Type.Object({ holiday_category: Type.Literal('compensatory_holiday') }),
    ]),
  ],
  {
    ref: 'ApiV1EmployeesWorkRecordHolidayResponse',
    description:
      '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
  },
)

export type ApiV1EmployeesWorkRecordHolidayResponse = Static<
  typeof ApiV1EmployeesWorkRecordHolidayResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = Type.Object(
  {
    entried: Type.Optional(
      Type.Boolean({ description: '健康保険に加入しているかどうか null不可' }),
    ),
    health_insurance_salary_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '給与計算時の健康保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    health_insurance_bonus_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '賞与計算時の健康保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    manual_health_insurance_amount_of_employee_salary: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
          examples: [8888],
        }),
        Type.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_employee_bonus: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
          examples: [7777],
        }),
        Type.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_company_salary: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
          examples: [6666.0001],
        }),
        Type.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_company_bonus: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
          examples: [5555.0001],
        }),
        Type.Null(),
      ]),
    ),
    care_insurance_salary_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '給与計算時の介護保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    care_insurance_bonus_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '賞与計算時の介護保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    manual_care_insurance_amount_of_employee_salary: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
          examples: [4444],
        }),
        Type.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_employee_bonus: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
          examples: [3333],
        }),
        Type.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_company_salary: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
          examples: [2222.0001],
        }),
        Type.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_company_bonus: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
          examples: [1111.0001],
        }),
        Type.Null(),
      ]),
    ),
    child_support_fund_salary_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '給与計算時の子ども・子育て支援金の計算方法',
        examples: ['manual'],
      }),
    ),
    child_support_fund_bonus_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '賞与計算時の子ども・子育て支援金の計算方法',
        examples: ['manual'],
      }),
    ),
    manual_child_support_fund_amount_of_employee_salary: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
          examples: [4000],
        }),
        Type.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_employee_bonus: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
          examples: [3000],
        }),
        Type.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_company_salary: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
          examples: [2000.0001],
        }),
        Type.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_company_bonus: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
          examples: [1000.0001],
        }),
        Type.Null(),
      ]),
    ),
    reference_num: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '健康保険の被保険者整理番号',
        examples: ['0000000000'],
      }),
    ),
    standard_monthly_remuneration: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '標準報酬月額 null不可',
      examples: [58000],
    }),
    health_insurance_qualification_required: Type.Optional(
      Type.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
    ),
  },
  { ref: 'ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '家族情報ルールID（idがない場合は新規作成になる)',
        examples: [1],
      }),
    ),
    last_name: Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    first_name: Type.String({ maxLength: 255, description: '名 null不可', examples: ['花子'] }),
    last_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    ),
    first_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '名カナ', examples: ['ハナコ'] }),
    ),
    gender: Type.Union([Type.Literal('unselected'), Type.Literal('male'), Type.Literal('female')], {
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      examples: ['male'],
    }),
    relationship: Type.Union(
      [
        Type.Literal('spouse'),
        Type.Literal('father'),
        Type.Literal('mother'),
        Type.Literal('child'),
        Type.Literal('senior_brother'),
        Type.Literal('junior_brother'),
        Type.Literal('senior_sister'),
        Type.Literal('junior_sister'),
        Type.Literal('grandchild'),
        Type.Literal('grandfather'),
        Type.Literal('grandmother'),
        Type.Literal('father_in_law'),
        Type.Literal('mother_in_law'),
        Type.Literal('grandfather_in_law'),
        Type.Literal('grandmother_in_law'),
        Type.Literal('other'),
        Type.Literal('great_grandfather'),
        Type.Literal('great_grandmother'),
        Type.Literal('spouses_child'),
      ],
      {
        description:
          '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      },
    ),
    birth_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      maxLength: 10,
      description: '生年月日 null不可',
      examples: ['1999-01-01'],
    }),
    residence_type: Type.Union(
      [Type.Literal('live_in'), Type.Literal('resident'), Type.Literal('non_resident')],
      {
        description:
          '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
      },
    ),
    zipcode1: Type.Optional(
      Type.String({ maxLength: 3, description: '住民票住所の郵便番号1', examples: ['000'] }),
    ),
    zipcode2: Type.Optional(
      Type.String({ maxLength: 4, description: '住民票住所の郵便番号2', examples: ['0000'] }),
    ),
    prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        examples: [4],
      }),
    ),
    address: Type.Optional(
      Type.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所' }),
    ),
    address_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所カナ' }),
    ),
    base_pension_num: Type.Optional(
      Type.String({ maxLength: 10, description: '基礎年金番号', examples: ['1234567890'] }),
    ),
    income: Type.Integer({ minimum: 0, maximum: 999999999, description: '年間所得 null不可' }),
    annual_revenue: Type.Integer({
      minimum: 0,
      maximum: 999999999,
      description: '年間収入 null不可',
    }),
    disability_type: Type.Union(
      [Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')],
      {
        description:
          '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      },
    ),
    occupation: Type.Optional(Type.String({ maxLength: 255, description: '職業' })),
    annual_remittance_amount: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 999999999, description: '一年間の送金額' }),
    ),
    employment_insurance_receive_status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unselected'),
            Type.Literal('receiving_employment_insurance'),
            Type.Literal('not_receiving_employment_insurance'),
            Type.Literal('pending_employment_insurance'),
          ],
          {
            description:
              '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
            examples: ['receiving_employment_insurance'],
          },
        ),
        Type.Null(),
      ]),
    ),
    employment_insurance_receives_from: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
          examples: ['2021-04-01'],
        }),
        Type.Null(),
      ]),
    ),
    health_insurance_qualification_required: Type.Optional(
      Type.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
    ),
    phone_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unselected'),
            Type.Literal('home'),
            Type.Literal('office'),
            Type.Literal('mobile'),
            Type.Literal('other'),
          ],
          {
            description:
              '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
          },
        ),
        Type.Null(),
      ]),
    ),
    phone1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4,
          description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
          examples: ['000'],
        }),
        Type.Null(),
      ]),
    ),
    phone2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4,
          description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
          examples: ['0000'],
        }),
        Type.Null(),
      ]),
    ),
    phone3: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4,
          description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
          examples: ['0000'],
        }),
        Type.Null(),
      ]),
    ),
    destroy: Type.Optional(
      Type.Boolean({ description: '家族情報を削除するか', examples: [false] }),
    ),
    social_insurance_and_tax_dependent: Type.Union(
      [
        Type.Literal('social_insurance_and_tax'),
        Type.Literal('tax_only'),
        Type.Literal('social_insurance_only'),
        Type.Literal('not_dependent'),
      ],
      {
        description:
          '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
      },
    ),
    social_insurance_dependent_acquisition_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '社会保険の扶養加入日' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_acquisition_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('start_working'),
          Type.Literal('marriage'),
          Type.Literal('turnover'),
          Type.Literal('decrease_in_income'),
          Type.Literal('other'),
          Type.Literal('birth'),
          Type.Literal('live_in'),
        ],
        {
          description:
            '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        },
      ),
    ),
    social_insurance_other_dependent_acquisition_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '社会保険のその他の扶養加入理由' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_disqualification_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: '社会保険の扶養喪失日' }),
        Type.Null(),
      ]),
    ),
    social_insurance_dependent_disqualification_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('death'),
          Type.Literal('divorce'),
          Type.Literal('start_working_or_increase_in_income'),
          Type.Literal('reach_75_years_old'),
          Type.Literal('disability'),
          Type.Literal('other'),
          Type.Literal('start_working'),
          Type.Literal('increase_in_income'),
        ],
        {
          description:
            '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        },
      ),
    ),
    social_insurance_other_dependent_disqualification_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '社会保険のその他の扶養喪失理由' }),
        Type.Null(),
      ]),
    ),
    tax_dependent_acquisition_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '税扶養の加入日' }), Type.Null()]),
    ),
    tax_dependent_acquisition_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('start_working'),
          Type.Literal('marriage'),
          Type.Literal('turnover'),
          Type.Literal('decrease_in_income'),
          Type.Literal('other'),
          Type.Literal('birth'),
          Type.Literal('live_in'),
        ],
        {
          description:
            '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        },
      ),
    ),
    tax_other_dependent_acquisition_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '税扶養のその他の加入理由' }),
        Type.Null(),
      ]),
    ),
    tax_dependent_disqualification_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '税扶養の喪失日' }), Type.Null()]),
    ),
    tax_dependent_disqualification_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('death'),
          Type.Literal('divorce'),
          Type.Literal('start_working_or_increase_in_income'),
          Type.Literal('reach_75_years_old'),
          Type.Literal('disability'),
          Type.Literal('other'),
          Type.Literal('start_working'),
          Type.Literal('increase_in_income'),
        ],
        {
          description:
            '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        },
      ),
    ),
    tax_other_dependent_disqualification_reason: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '税扶養のその他の喪失理由' }),
        Type.Null(),
      ]),
    ),
    non_resident_dependents_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('over_16_to_under_30_or_over_70'),
          Type.Literal('study_abroad'),
          Type.Literal('handicapped'),
          Type.Literal('over_38_man'),
        ],
        {
          description:
            '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
        },
      ),
    ),
  },
  { ref: 'ApiV1EmployeesDependentRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesDependentRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesTimeClockSerializerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647, description: '打刻ID' })),
    date: Type.Optional(Type.String({ format: 'date', description: '打刻日' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('clock_in'),
          Type.Literal('break_begin'),
          Type.Literal('break_end'),
          Type.Literal('clock_out'),
        ],
        {
          description:
            '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
        },
      ),
    ),
    datetime: Type.Optional(Type.String({ format: 'date-time', description: '打刻時刻' })),
    original_datetime: Type.Optional(
      Type.String({ format: 'date-time', description: 'オリジナルの打刻時間' }),
    ),
    note: Type.Optional(Type.String({ maxLength: 255, description: '打刻メモ' })),
  },
  { ref: 'ApiV1EmployeesTimeClockSerializer' },
)

export type ApiV1EmployeesTimeClockSerializer = Static<
  typeof ApiV1EmployeesTimeClockSerializerSchema
>

export const ApiV1EmployeesWorkRecordSerializerSchema = Type.Object(
  {
    break_records: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
        description: '休憩時間のリスト',
      }),
    ),
    work_record_segments: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
        description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
      }),
    ),
    clock_in_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
        }),
        Type.Null(),
      ]),
    ),
    clock_out_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
        }),
        Type.Null(),
      ]),
    ),
    date: Type.Optional(Type.String({ format: 'date-time', description: '対象日付' })),
    day_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('normal_day'),
          Type.Literal('prescribed_holiday'),
          Type.Literal('legal_holiday'),
        ],
        {
          description:
            '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
        },
      ),
    ),
    schedule_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('substitute_holiday_work'),
          Type.Literal('substitute_holiday'),
          Type.Literal('compensatory_holiday_work'),
          Type.Literal('compensatory_holiday'),
          Type.Literal('special_holiday'),
        ],
        {
          description:
            'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
        },
      ),
    ),
    early_leaving_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '早退分の時間（分単位）',
      }),
    ),
    half_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    half_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    hourly_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    hourly_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    is_absence: Type.Optional(Type.Boolean({ description: '欠勤かどうか', examples: [false] })),
    is_editable: Type.Optional(Type.Boolean({ description: '勤怠データが編集可能かどうか' })),
    lateness_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '遅刻分の時間（分単位）',
      }),
    ),
    normal_work_clock_in_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '所定労働開始時刻' }),
        Type.Null(),
      ]),
    ),
    normal_work_clock_out_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '所定労働終了時刻' }),
        Type.Null(),
      ]),
    ),
    normal_work_mins: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '所定労働時間' }),
    ),
    note: Type.Optional(Type.String({ maxLength: 255, description: '勤怠メモ' })),
    paid_holiday: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description:
          '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    paid_holidays: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('half'),
              Type.Literal('morning_off'),
              Type.Literal('afternoon_off'),
              Type.Literal('hourly'),
            ],
            {
              description:
                '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
              examples: ['half'],
            },
          ),
          mins: Type.Integer({
            minimum: -2147483648,
            maximum: 2147483647,
            description: '年次有給休暇の休暇時間（分単位）',
            examples: [240],
          }),
          days: Type.Number({
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
            description: '年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）',
            examples: [0.5],
          }),
        }),
        {
          description:
            '[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください',
          deprecated: true,
        },
      ),
    ),
    holidays: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordHolidayResponseSchema, {
        description:
          '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
      }),
    ),
    special_holiday: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description:
          '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    special_holiday_setting_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    use_attendance_deduction: Type.Optional(
      Type.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
    ),
    use_default_work_pattern: Type.Optional(
      Type.Boolean({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
    ),
    use_half_compensatory_holiday: Type.Optional(
      Type.Boolean({
        description:
          '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
        examples: [false],
        deprecated: true,
      }),
    ),
    total_overtime_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
      }),
    ),
    total_prescribed_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定休日労働時間（分）',
      }),
    ),
    total_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '法定休日労働時間（分）',
      }),
    ),
    total_latenight_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜労働時間（分）',
      }),
    ),
    not_auto_calc_work_time: Type.Optional(
      Type.Boolean({
        description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
        examples: [false],
      }),
    ),
    total_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
    ),
    total_latenight_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
    ),
    total_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '法定内残業時間（分）',
      }),
    ),
    total_latenight_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜の法定内残業時間（分）',
      }),
    ),
    total_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定外法定外労働時間（分）',
      }),
    ),
    total_latenight_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜の所定外法定外労働時間（分）',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesWorkRecordSerializer' },
)

export type ApiV1EmployeesWorkRecordSerializer = Static<
  typeof ApiV1EmployeesWorkRecordSerializerSchema
>

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = Type.Object(
  {
    break_records: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
        description: '休憩時間のリスト',
      }),
    ),
    work_record_segments: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
        description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
      }),
    ),
    clock_in_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
        }),
        Type.Null(),
      ]),
    ),
    clock_out_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
        }),
        Type.Null(),
      ]),
    ),
    date: Type.Optional(Type.String({ format: 'date-time', description: '対象日付' })),
    day_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('normal_day'),
          Type.Literal('prescribed_holiday'),
          Type.Literal('legal_holiday'),
        ],
        {
          description:
            '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
        },
      ),
    ),
    schedule_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('substitute_holiday_work'),
          Type.Literal('substitute_holiday'),
          Type.Literal('compensatory_holiday_work'),
          Type.Literal('compensatory_holiday'),
          Type.Literal('special_holiday'),
        ],
        {
          description:
            'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
        },
      ),
    ),
    early_leaving_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '早退分の時間（分単位）',
      }),
    ),
    half_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    half_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    hourly_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    hourly_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    is_absence: Type.Optional(Type.Boolean({ description: '欠勤かどうか', examples: [false] })),
    is_editable: Type.Optional(Type.Boolean({ description: '勤怠データが編集可能かどうか' })),
    lateness_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '遅刻分の時間（分単位）',
      }),
    ),
    normal_work_clock_in_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '所定労働開始時刻' }),
        Type.Null(),
      ]),
    ),
    normal_work_clock_out_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: '所定労働終了時刻' }),
        Type.Null(),
      ]),
    ),
    normal_work_mins: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '所定労働時間' }),
    ),
    note: Type.Optional(Type.String({ maxLength: 255, description: '勤怠メモ' })),
    paid_holiday: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description:
          '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    special_holiday: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description:
          '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
    ),
    special_holiday_setting_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    use_attendance_deduction: Type.Optional(
      Type.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
    ),
    use_default_work_pattern: Type.Optional(
      Type.Boolean({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
    ),
    use_half_compensatory_holiday: Type.Optional(
      Type.Boolean({
        description:
          '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
        examples: [false],
        deprecated: true,
      }),
    ),
    total_overtime_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
      }),
    ),
    total_prescribed_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定休日労働時間（分）',
      }),
    ),
    total_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '法定休日労働時間（分）',
      }),
    ),
    total_latenight_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜労働時間（分）',
      }),
    ),
    not_auto_calc_work_time: Type.Optional(
      Type.Boolean({
        description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
        examples: [false],
      }),
    ),
    total_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
    ),
    total_latenight_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
    ),
    total_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '法定内残業時間（分）',
      }),
    ),
    total_latenight_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜の法定内残業時間（分）',
      }),
    ),
    total_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定外法定外労働時間（分）',
      }),
    ),
    total_latenight_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜の所定外法定外労働時間（分）',
      }),
    ),
  },
  { ref: 'LegacyApiV1EmployeesWorkRecordSerializer' },
)

export type LegacyApiV1EmployeesWorkRecordSerializer = Static<
  typeof LegacyApiV1EmployeesWorkRecordSerializerSchema
>

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = Type.Object(
  {
    year: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '給与支払い年' }),
    ),
    month: Type.Optional(Type.Integer({ minimum: 1, maximum: 12, description: '給与支払い月' })),
    start_date: Type.Optional(Type.String({ format: 'date', description: '集計開始日' })),
    end_date: Type.Optional(Type.String({ format: 'date', description: '集計終了日' })),
    work_days: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '労働日数',
      }),
    ),
    total_work_mins: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '総勤務時間（分）' }),
    ),
    total_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定内労働時間（分）',
      }),
    ),
    total_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
    ),
    total_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '給与計算に用いられる法定内残業時間（分）',
      }),
    ),
    total_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定外法定外労働時間',
      }),
    ),
    total_overtime_within_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定内法定外労働時間（裁量労働制の場合はみなしベース）',
      }),
    ),
    total_prescribed_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '所定休日労働時間（分）',
      }),
    ),
    total_holiday_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '法定休日労働時間（分）',
      }),
    ),
    total_latenight_work_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '深夜労働allow(company)時間（分）',
      }),
    ),
    num_absences: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '欠勤日数',
      }),
    ),
    num_paid_holidays: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '有給取得日数',
      }),
    ),
    num_paid_holidays_and_hours: Type.Optional(ApiV1HolidaysAndHoursSerializerSchema),
    num_paid_holidays_left: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '有給残日数',
      }),
    ),
    num_paid_holidays_and_hours_left: Type.Optional(ApiV1HolidaysAndHoursSerializerSchema),
    num_substitute_holidays_used: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '振替休日の使用日数',
      }),
    ),
    num_compensatory_holidays_used: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '代休の使用日数',
      }),
    ),
    num_special_holidays_used: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: '特別休暇の使用日数',
      }),
    ),
    num_special_holidays_and_hours_used: Type.Optional(ApiV1HolidaysAndHoursSerializerSchema),
    total_lateness_and_early_leaving_mins: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '遅刻早退時間（分）',
      }),
    ),
    multi_hourly_wages: Type.Optional(
      Type.Array(ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema, {
        description: '複数時給の労働時間の内訳（複数時給を設定している従業員のみ）',
      }),
    ),
    work_records: Type.Optional(
      Type.Array(
        Type.Union([
          ApiV1EmployeesWorkRecordSerializerSchema,
          LegacyApiV1EmployeesWorkRecordSerializerSchema,
        ]),
        { description: '日々の勤怠情報' },
      ),
    ),
    total_shortage_work_mins: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '不足時間（分）' }),
        Type.Null(),
      ]),
    ),
    total_deemed_paid_excess_statutory_work_mins: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    total_deemed_paid_overtime_within_statutory_work_mins: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'みなし外の法定内残業時間（分）',
        }),
        Type.Null(),
      ]),
    ),
    total_deemed_paid_overtime_except_normal_work_mins: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'みなし外の時間外労働時間（分）',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1EmployeesWorkRecordSummarySerializer' },
)

export type ApiV1EmployeesWorkRecordSummarySerializer = Static<
  typeof ApiV1EmployeesWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = Type.Object(
  {
    entried: Type.Optional(
      Type.Boolean({ description: '厚生年金保険に加入しているかどうか null不可' }),
    ),
    welfare_pension_insurance_salary_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '給与計算時の厚生年金保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    welfare_pension_insurance_bonus_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '賞与計算時の厚生年金保険料の計算方法',
        examples: ['manual'],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_employee_salary: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
          examples: [1111],
        }),
        Type.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_employee_bonus: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
          examples: [2222],
        }),
        Type.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_company_salary: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
          examples: [3333.0001],
        }),
        Type.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_company_bonus: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
          examples: [4444.0001],
        }),
        Type.Null(),
      ]),
    ),
    child_allowance_contribution_salary_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '給与計算時の子ども・子育て拠出金の計算方法',
        examples: ['manual'],
      }),
    ),
    child_allowance_contribution_bonus_calc_type: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
        description: '賞与計算時の子ども・子育て拠出金の計算方法',
        examples: ['manual'],
      }),
    ),
    manual_child_allowance_contribution_amount_salary: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '給与計算時の子ども・子育て拠出金の直接指定金額',
          examples: [5555.0001],
        }),
        Type.Null(),
      ]),
    ),
    manual_child_allowance_contribution_amount_bonus: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
          examples: [6666.0001],
        }),
        Type.Null(),
      ]),
    ),
    reference_num: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '厚生年金保険の被保険者整理番号',
        examples: ['0000000000'],
      }),
    ),
    standard_monthly_remuneration: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '標準報酬月額 null不可',
      examples: [88000],
    }),
  },
  { ref: 'ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = Type.Object(
  {
    bank_name: Type.Optional(Type.String({ maxLength: 255, description: '金融機関名' })),
    bank_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '金融機関名カナ 英字カナのみ' }),
    ),
    bank_code: Type.Optional(
      Type.String({
        maxLength: 4,
        description: '金融機関コード 数値文字列4桁',
        examples: ['0000'],
      }),
    ),
    branch_name: Type.Optional(Type.String({ maxLength: 255, description: '支店名' })),
    branch_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '支店名カナ　英字カナのみ' }),
    ),
    branch_code: Type.Optional(
      Type.String({ maxLength: 3, description: '支店コード 数値文字列3桁', examples: ['000'] }),
    ),
    account_number: Type.Optional(
      Type.String({ maxLength: 7, description: '口座番号 数値文字列7桁', examples: ['0000000'] }),
    ),
    account_name: Type.Optional(
      Type.String({ maxLength: 50, description: '口座名義カナ　英字カナのみ' }),
    ),
    account_type: Type.Optional(
      Type.Union([Type.Literal('ordinary'), Type.Literal('current'), Type.Literal('saving')], {
        description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesBankAccountRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesBankAccountRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = Type.Object(
  {
    pay_calc_type: Type.Union(
      [Type.Literal('monthly'), Type.Literal('daily'), Type.Literal('hourly')],
      {
        description: '給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給',
        examples: ['monthly'],
      },
    ),
    pay_amount: Type.Integer({
      minimum: 0,
      maximum: 99999999,
      description: '基本給 null不可',
      examples: [220000],
    }),
  },
  { ref: 'ApiV1EmployeesBasicPayRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesBasicPayRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'カスタム項目ID',
        examples: [1],
      }),
    ),
    field_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('file'),
          Type.Literal('text'),
          Type.Literal('number'),
          Type.Literal('date'),
          Type.Literal('selector'),
          Type.Literal('time'),
        ],
        {
          description:
            '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
          examples: ['file'],
        },
      ),
    ),
    name: Type.Optional(Type.String({ description: '項目名', examples: ['証明書ファイル'] })),
    value: Type.Optional(
      Type.Union([
        Type.String({
          description: '値（項目タイプがfileの場合、nullを返します）',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    file_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'ファイル名（項目タイプがfile以外の場合、nullを返します）',
          examples: ['証明書ファイル.jpeg'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1EmployeeProfileCustomFieldSerializer' },
)

export type ApiV1EmployeeProfileCustomFieldSerializer = Static<
  typeof ApiV1EmployeeProfileCustomFieldSerializerSchema
>

export const ApiV1ProfileCustomFieldGroupSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'グループID',
        examples: [1],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'グループ名', examples: ['資格取得結果'] })),
    profile_custom_field_rules: Type.Optional(
      Type.Array(ApiV1EmployeeProfileCustomFieldSerializerSchema, { description: 'カスタム項目' }),
    ),
  },
  { ref: 'ApiV1ProfileCustomFieldGroupSerializer' },
)

export type ApiV1ProfileCustomFieldGroupSerializer = Static<
  typeof ApiV1ProfileCustomFieldGroupSerializerSchema
>

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = Type.Object(
  {
    profile_custom_field_groups: Type.Optional(
      Type.Array(ApiV1ProfileCustomFieldGroupSerializerSchema),
    ),
  },
  { ref: 'ApiV1EmployeesProfileCustomFieldRulesController.index_response' },
)

export type ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse = Static<
  typeof ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesControllerShowResponseSchema = Type.Object(
  { employee: Type.Optional(ApiV1EmployeeSerializerSchema) },
  { ref: 'ApiV1EmployeesController.show_response' },
)

export type ApiV1EmployeesControllerShowResponse = Static<
  typeof ApiV1EmployeesControllerShowResponseSchema
>

export const ApiV1EmployeesControllerCreateResponseSchema = Type.Object(
  { employee: Type.Optional(ApiV1EmployeeSerializerSchema) },
  { ref: 'ApiV1EmployeesController.create_response' },
)

export type ApiV1EmployeesControllerCreateResponse = Static<
  typeof ApiV1EmployeesControllerCreateResponseSchema
>

export const ApiV1EmployeesControllerCreateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '作成対象事業所ID（必須）',
    }),
    employee: ApiV1EmployeeCreateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesController.create_body' },
)

export type ApiV1EmployeesControllerCreateBody = Static<
  typeof ApiV1EmployeesControllerCreateBodySchema
>

export const ApiV1EmployeesControllerUpdateResponseSchema = Type.Object(
  { employee: Type.Optional(ApiV1EmployeeSerializerSchema) },
  { ref: 'ApiV1EmployeesController.update_response' },
)

export type ApiV1EmployeesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesControllerUpdateResponseSchema
>

export const ApiV1EmployeesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    year: Type.Optional(
      Type.Integer({
        minimum: 2000,
        maximum: 2100,
        description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
        examples: [2021],
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 12,
        description:
          '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
        examples: [1],
      }),
    ),
    employee: ApiV1EmployeeUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesController.update_body' },
)

export type ApiV1EmployeesControllerUpdateBody = Static<
  typeof ApiV1EmployeesControllerUpdateBodySchema
>

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = Type.Object(
  { employee_profile_rule: Type.Optional(ApiV1EmployeesProfileRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesProfileRulesController.show_response' },
)

export type ApiV1EmployeesProfileRulesControllerShowResponse = Static<
  typeof ApiV1EmployeesProfileRulesControllerShowResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = Type.Object(
  { employee_profile_rule: Type.Optional(ApiV1EmployeesProfileRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesProfileRulesController.update_response' },
)

export type ApiV1EmployeesProfileRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesProfileRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesProfileRulesController.update_body' },
)

export type ApiV1EmployeesProfileRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesProfileRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = Type.Object(
  {
    employee_health_insurance_rule: Type.Optional(
      ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
    ),
  },
  { ref: 'ApiV1EmployeesHealthInsuranceRulesController.show_response' },
)

export type ApiV1EmployeesHealthInsuranceRulesControllerShowResponse = Static<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = Type.Object(
  {
    employee_health_insurance_rule: Type.Optional(
      ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
    ),
  },
  { ref: 'ApiV1EmployeesHealthInsuranceRulesController.update_response' },
)

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesHealthInsuranceRulesController.update_body' },
)

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = Type.Object(
  {
    employee_welfare_pension_insurance_rule: Type.Optional(
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ),
  },
  { ref: 'ApiV1EmployeesWelfarePensionInsuranceRulesController.show_response' },
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse = Static<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema = Type.Object(
  {
    employee_welfare_pension_insurance_rule: Type.Optional(
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ),
  },
  { ref: 'ApiV1EmployeesWelfarePensionInsuranceRulesController.update_response' },
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_welfare_pension_insurance_rule:
      ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesWelfarePensionInsuranceRulesController.update_body' },
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = Type.Object(
  {
    employee_dependent_rules: Type.Optional(
      Type.Array(ApiV1EmployeesDependentRuleSerializerSchema),
    ),
  },
  { ref: 'ApiV1EmployeesDependentRulesController.index_response' },
)

export type ApiV1EmployeesDependentRulesControllerIndexResponse = Static<
  typeof ApiV1EmployeesDependentRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = Type.Object(
  {
    employee_dependent_rules: Type.Optional(
      Type.Array(ApiV1EmployeesDependentRuleSerializerSchema, { description: '家族情報ルール' }),
    ),
  },
  { ref: 'ApiV1EmployeesDependentRulesController.bulk_update_response' },
)

export type ApiV1EmployeesDependentRulesControllerBulkUpdateResponse = Static<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_dependent_rules: Type.Array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema, {
      description: '家族情報ルール',
    }),
  },
  { ref: 'ApiV1EmployeesDependentRulesController.bulk_update_body' },
)

export type ApiV1EmployeesDependentRulesControllerBulkUpdateBody = Static<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema
>

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = Type.Object(
  { employee_bank_account_rule: Type.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesBankAccountRulesController.show_response' },
)

export type ApiV1EmployeesBankAccountRulesControllerShowResponse = Static<
  typeof ApiV1EmployeesBankAccountRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = Type.Object(
  { employee_bank_account_rule: Type.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesBankAccountRulesController.update_response' },
)

export type ApiV1EmployeesBankAccountRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesBankAccountRulesController.update_body' },
)

export type ApiV1EmployeesBankAccountRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = Type.Object(
  { employee_basic_pay_rule: Type.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesBasicPayRulesController.show_response' },
)

export type ApiV1EmployeesBasicPayRulesControllerShowResponse = Static<
  typeof ApiV1EmployeesBasicPayRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = Type.Object(
  { employee_basic_pay_rule: Type.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesBasicPayRulesController.update_response' },
)

export type ApiV1EmployeesBasicPayRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '更新対象年（必須）',
      examples: [2021],
    }),
    month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
    employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesBasicPayRulesController.update_body' },
)

export type ApiV1EmployeesBasicPayRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '事業所ID（必須）' }),
    break_records: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, {
        description: '休憩時間のリスト',
      }),
    ),
    work_record_segments: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, {
        description: '出退勤のリスト',
      }),
    ),
    clock_in_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    clock_out_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    day_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('normal_day'),
          Type.Literal('prescribed_holiday'),
          Type.Literal('legal_holiday'),
        ],
        {
          description:
            '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
        },
      ),
    ),
    early_leaving_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1440, description: '早退分の時間（分単位）' }),
    ),
    is_absence: Type.Optional(
      Type.Boolean({
        description:
          '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
      }),
    ),
    lateness_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1440, description: '遅刻分の時間（分単位）' }),
    ),
    normal_work_clock_in_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    normal_work_clock_out_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      }),
    ),
    note: Type.Optional(Type.String({ maxLength: 255, description: '勤怠メモ' })),
    paid_holidays: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('half'),
              Type.Literal('morning_off'),
              Type.Literal('afternoon_off'),
              Type.Literal('hourly'),
            ],
            {
              description:
                '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
              examples: ['half'],
            },
          ),
          mins: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description:
                '有給休暇を利用した時間（分単位） ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
            }),
          ),
        }),
        {
          description: '[deprecated] 年次有給休暇の内訳 ※ 削除予定のため holidays をご利用ください',
          deprecated: true,
        },
      ),
    ),
    holidays: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordHolidayRequestSchema, {
        description:
          '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
      }),
    ),
    special_holiday: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
        examples: ['1.0'],
        deprecated: true,
      }),
    ),
    special_holiday_setting_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    half_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    hourly_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    use_attendance_deduction: Type.Optional(
      Type.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
    ),
    use_default_work_pattern: Type.Optional(
      Type.Boolean({
        description:
          'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesWorkRecordsController.update_body' },
)

export type ApiV1EmployeesWorkRecordsControllerUpdateBody = Static<
  typeof ApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 2147483647, description: '事業所ID（必須）' }),
    ),
    break_records: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, {
        description: '休憩時間のリスト',
      }),
    ),
    work_record_segments: Type.Optional(
      Type.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, {
        description: '出退勤のリスト',
      }),
    ),
    clock_in_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    clock_out_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    day_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('normal_day'),
          Type.Literal('prescribed_holiday'),
          Type.Literal('legal_holiday'),
        ],
        {
          description:
            '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
        },
      ),
    ),
    early_leaving_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1440, description: '早退分の時間（分単位）' }),
    ),
    is_absence: Type.Optional(
      Type.Boolean({
        description:
          '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
      }),
    ),
    lateness_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1440, description: '遅刻分の時間（分単位）' }),
    ),
    normal_work_clock_in_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    normal_work_clock_out_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description:
          '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
    normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      }),
    ),
    note: Type.Optional(Type.String({ maxLength: 255, description: '勤怠メモ' })),
    paid_holiday: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
        examples: ['1.0'],
        deprecated: true,
      }),
    ),
    half_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    hourly_paid_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    special_holiday: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
        examples: ['1.0'],
        deprecated: true,
      }),
    ),
    special_holiday_setting_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    half_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    hourly_special_holiday_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1440,
        description:
          '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
    ),
    use_attendance_deduction: Type.Optional(
      Type.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
    ),
    use_default_work_pattern: Type.Optional(
      Type.Boolean({
        description:
          'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
      }),
    ),
  },
  { ref: 'LegacyApiV1EmployeesWorkRecordsController.update_body' },
)

export type LegacyApiV1EmployeesWorkRecordsControllerUpdateBody = Static<
  typeof LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    work_days: Type.Optional(Type.Number({ minimum: 0, maximum: 31, description: '総勤務日数' })),
    work_days_on_weekdays: Type.Optional(
      Type.Number({ minimum: 0, maximum: 31, description: '所定労働日の勤務日数' }),
    ),
    work_days_on_prescribed_holidays: Type.Optional(
      Type.Number({ minimum: 0, maximum: 31, description: '所定休日の勤務日数' }),
    ),
    work_days_on_legal_holidays: Type.Optional(
      Type.Number({ minimum: 0, maximum: 31, description: '法定休日の勤務日数' }),
    ),
    total_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '労働時間（分）' }),
    ),
    total_normal_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '所定労働時間（分）' }),
    ),
    total_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        deprecated: true,
      }),
    ),
    total_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '給与計算に用いられる法定内残業時間（分）',
      }),
    ),
    total_holiday_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '法定休日労働時間（分）' }),
    ),
    total_latenight_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '深夜労働時間（分）' }),
    ),
    total_actual_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        deprecated: true,
      }),
    ),
    total_actual_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '実労働時間ベースの法定内残業時間（分）',
      }),
    ),
    total_overtime_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        deprecated: true,
      }),
    ),
    total_overtime_excess_statutory_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '時間外労働時間（分）' }),
    ),
    total_prescribed_holiday_work_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '所定休日労働時間（分）' }),
    ),
    num_absences: Type.Optional(Type.Number({ minimum: 0, maximum: 31, description: '欠勤日数' })),
    num_absences_for_deduction: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 9999.999,
        description:
          '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
      }),
    ),
    total_lateness_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '遅刻時間（分）' }),
    ),
    total_lateness_mins_for_deduction: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
      }),
    ),
    total_early_leaving_mins: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '早退時間（分）' }),
    ),
    total_early_leaving_mins_for_deduction: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
      }),
    ),
    num_paid_holidays: Type.Optional(
      Type.Number({ minimum: 0, maximum: 31, description: '有給取得日数' }),
    ),
    total_shortage_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '不足時間（分）（フレックスタイム制でのみ使用）',
      }),
    ),
    total_deemed_paid_excess_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        deprecated: true,
      }),
    ),
    total_deemed_paid_overtime_within_statutory_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）',
      }),
    ),
    total_deemed_paid_overtime_except_normal_work_mins: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesWorkRecordSummaryController.update_body' },
)

export type ApiV1EmployeesWorkRecordSummaryControllerUpdateBody = Static<
  typeof ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema
>

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = Type.Array(
  ApiV1EmployeesTimeClockSerializerSchema,
  { ref: 'ApiV1EmployeesTimeClocksController.index_response' },
)

export type ApiV1EmployeesTimeClocksControllerIndexResponse = Static<
  typeof ApiV1EmployeesTimeClocksControllerIndexResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = Type.Object(
  { employee_time_clock: Type.Optional(ApiV1EmployeesTimeClockSerializerSchema) },
  { ref: 'ApiV1EmployeesTimeClocksController.show_response' },
)

export type ApiV1EmployeesTimeClocksControllerShowResponse = Static<
  typeof ApiV1EmployeesTimeClocksControllerShowResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = Type.Object(
  {
    available_types: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('clock_in'),
            Type.Literal('break_begin'),
            Type.Literal('break_end'),
            Type.Literal('clock_out'),
          ],
          { examples: ['clock_in'] },
        ),
        {
          description:
            '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
        },
      ),
    ),
    base_date: Type.Optional(
      Type.String({ format: 'date', description: '打刻基準日', examples: ['2018-07-31'] }),
    ),
  },
  { ref: 'ApiV1EmployeesTimeClocksController.available_types_response' },
)

export type ApiV1EmployeesTimeClocksControllerAvailableTypesResponse = Static<
  typeof ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = Type.Object(
  { employee_time_clock: Type.Optional(ApiV1EmployeesTimeClockSerializerSchema) },
  { ref: 'ApiV1EmployeesTimeClocksController.create_response' },
)

export type ApiV1EmployeesTimeClocksControllerCreateResponse = Static<
  typeof ApiV1EmployeesTimeClocksControllerCreateResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '(required)' }),
    type: Type.Union(
      [
        Type.Literal('clock_in'),
        Type.Literal('break_begin'),
        Type.Literal('break_end'),
        Type.Literal('clock_out'),
      ],
      {
        description:
          '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
      },
    ),
    base_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
        examples: ['2018-07-31'],
      }),
    ),
    datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
        examples: ['2018-07-31 08:00:00'],
      }),
    ),
  },
  { ref: 'ApiV1EmployeesTimeClocksController.create_body' },
)

export type ApiV1EmployeesTimeClocksControllerCreateBody = Static<
  typeof ApiV1EmployeesTimeClocksControllerCreateBodySchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = Type.Object(
  {
    employee_payroll_statements: Type.Optional(
      Type.Array(ApiV1SalariesEmployeePayrollStatementSerializerSchema),
    ),
    total_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '指定した年月に支払いのある給与明細の合計件数',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1SalariesEmployeePayrollStatementsController.index_response' },
)

export type ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse = Static<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = Type.Object(
  {
    employee_payroll_statement: Type.Optional(
      ApiV1SalariesEmployeePayrollStatementSerializerSchema,
    ),
  },
  { ref: 'ApiV1SalariesEmployeePayrollStatementsController.show_response' },
)

export type ApiV1SalariesEmployeePayrollStatementsControllerShowResponse = Static<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = Type.Object(
  {
    employee_payroll_statement: Type.Optional(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
  },
  { ref: 'ApiV1BonusesEmployeePayrollStatementsController.show_response' },
)

export type ApiV1BonusesEmployeePayrollStatementsControllerShowResponse = Static<
  typeof ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1GroupCreateRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '作成対象事業所ID（必須）',
      examples: [1],
    }),
    group: ApiV1GroupCreateRequestParamsSchema,
  },
  { ref: 'ApiV1GroupCreateRequest' },
)

export type ApiV1GroupCreateRequest = Static<typeof ApiV1GroupCreateRequestSchema>

export const ApiV1GroupResponseSchema = Type.Object(
  { group: ApiV1GroupResponseParamsSchema },
  { ref: 'ApiV1GroupResponse' },
)

export type ApiV1GroupResponse = Static<typeof ApiV1GroupResponseSchema>

export const ApiV1GroupUpdateRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '作成対象事業所ID（必須）',
      examples: [1],
    }),
    group: ApiV1GroupUpdateRequestParamsSchema,
  },
  { ref: 'ApiV1GroupUpdateRequest' },
)

export type ApiV1GroupUpdateRequest = Static<typeof ApiV1GroupUpdateRequestSchema>

export const ApiV1PositionResponseSchema = Type.Object(
  { position: ApiV1PositionResponseParamsSchema },
  { ref: 'ApiV1PositionResponse' },
)

export type ApiV1PositionResponse = Static<typeof ApiV1PositionResponseSchema>

export const ApiV1PositionRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '作成対象事業所ID（必須）',
      examples: [1],
    }),
    position: ApiV1PositionRequestParamsSchema,
  },
  { ref: 'ApiV1PositionRequest' },
)

export type ApiV1PositionRequest = Static<typeof ApiV1PositionRequestSchema>

export const ApiV1MonthlyAttendanceIndexResponseSchema = Type.Object(
  {
    monthly_attendances: Type.Array(ApiV1MonthlyAttendanceIndexResponseParamsSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1MonthlyAttendanceIndexResponse' },
)

export type ApiV1MonthlyAttendanceIndexResponse = Static<
  typeof ApiV1MonthlyAttendanceIndexResponseSchema
>

export const ApiV1MonthlyAttendanceResponseSchema = Type.Object(
  { monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema },
  { ref: 'ApiV1MonthlyAttendanceResponse' },
)

export type ApiV1MonthlyAttendanceResponse = Static<typeof ApiV1MonthlyAttendanceResponseSchema>

export const ApiV1MonthlyAttendanceCreateRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    target_year: Type.Integer({
      minimum: 2000,
      maximum: 2100,
      description: '対象年（必須）',
      examples: [2022],
    }),
    target_month: Type.Integer({
      minimum: 1,
      maximum: 12,
      description: '対象月（必須）',
      examples: [1],
    }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1MonthlyAttendanceCreateRequest' },
)

export type ApiV1MonthlyAttendanceCreateRequest = Static<
  typeof ApiV1MonthlyAttendanceCreateRequestSchema
>

export const ApiV1MonthlyAttendanceUpdateRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1MonthlyAttendanceUpdateRequest' },
)

export type ApiV1MonthlyAttendanceUpdateRequest = Static<
  typeof ApiV1MonthlyAttendanceUpdateRequestSchema
>

export const ApiV1WorkTimeIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    clear_work_time: Type.Boolean({
      description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
    }),
    clock_in_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    clock_out_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    work_records: Type.Optional(
      Type.Array(
        Type.Object({
          clock_in_at: Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '開始時刻',
            examples: ['12:00'],
          }),
          clock_out_at: Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '終了時刻',
            examples: ['23:59'],
          }),
        }),
        { description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。' },
      ),
    ),
    lateness_mins: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '遅刻分の時間（分単位）',
    }),
    early_leaving_mins: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '早退分の時間（分単位）',
    }),
    break_records: Type.Optional(
      Type.Array(
        Type.Object({
          clock_in_at: Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '開始時刻',
            examples: ['12:00'],
          }),
          clock_out_at: Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '終了時刻',
            examples: ['23:59'],
          }),
        }),
        { description: '休憩時間のリスト' },
      ),
    ),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1WorkTimeIndexResponseParams' },
)

export type ApiV1WorkTimeIndexResponseParams = Static<typeof ApiV1WorkTimeIndexResponseParamsSchema>

export const ApiV1WorkTimeResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    application_number: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請No',
      examples: [1],
    }),
    applicant_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請者のユーザーID',
      examples: [1],
    }),
    approver_ids: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '承認者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日',
    }),
    clear_work_time: Type.Boolean({
      description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
      examples: [false],
    }),
    clock_in_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    clock_out_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    work_records: Type.Optional(
      Type.Array(Type.Unknown(), {
        description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。',
      }),
    ),
    lateness_mins: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '遅刻分の時間（分単位）',
    }),
    early_leaving_mins: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '早退分の時間（分単位）',
    }),
    break_records: Type.Optional(Type.Array(Type.Unknown(), { description: '休憩時間のリスト' })),
    issue_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '申請日',
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('in_progress'),
        Type.Literal('approved'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      },
    ),
    passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID',
      examples: [1],
    }),
    approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    current_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
    proxy_applicant_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '代理申請者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1WorkTimeResponseParams' },
)

export type ApiV1WorkTimeResponseParams = Static<typeof ApiV1WorkTimeResponseParamsSchema>

export const ApiV1PaidHolidayIndexResponseSchema = Type.Object(
  {
    paid_holidays: Type.Array(
      Type.Union([
        ApiV1PaidHolidayIndexResponseParamsSchema,
        LegacyApiV1PaidHolidayIndexResponseParamsSchema,
      ]),
    ),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1PaidHolidayIndexResponse' },
)

export type ApiV1PaidHolidayIndexResponse = Static<typeof ApiV1PaidHolidayIndexResponseSchema>

export const ApiV1PaidHolidayResponseSchema = Type.Object(
  {
    paid_holiday: Type.Union([
      ApiV1PaidHolidayResponseParamsSchema,
      LegacyApiV1PaidHolidayResponseParamsSchema,
    ]),
  },
  { ref: 'ApiV1PaidHolidayResponse' },
)

export type ApiV1PaidHolidayResponse = Static<typeof ApiV1PaidHolidayResponseSchema>

export const ApiV1PaidHolidayRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日（必須）',
      examples: ['2018-07-31'],
    }),
    values: Type.Array(
      Type.Object({
        type: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('half'),
            Type.Literal('morning'),
            Type.Literal('afternoon'),
            Type.Literal('hourly'),
          ],
          {
            description:
              '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
            examples: ['half'],
          },
        ),
        start_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description:
                '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
              examples: ['12:00'],
            }),
            Type.Null(),
          ]),
        ),
        end_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description:
                '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
              examples: ['23:59'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    comment: Type.Optional(
      Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1PaidHolidayRequest' },
)

export type ApiV1PaidHolidayRequest = Static<typeof ApiV1PaidHolidayRequestSchema>

export const LegacyApiV1PaidHolidayRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日（必須）',
      examples: ['2018-07-31'],
    }),
    holiday_type: Type.Union(
      [
        Type.Literal('full'),
        Type.Literal('half'),
        Type.Literal('morning'),
        Type.Literal('afternoon'),
        Type.Literal('hour'),
      ],
      {
        description:
          '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
        examples: ['half'],
      },
    ),
    start_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}?$',
        description:
          '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
        examples: ['12:00'],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}?$',
        description:
          '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
        examples: ['23:59'],
      }),
    ),
    comment: Type.Optional(
      Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'LegacyApiV1PaidHolidayRequest' },
)

export type LegacyApiV1PaidHolidayRequest = Static<typeof LegacyApiV1PaidHolidayRequestSchema>

export const ApiV1specialHolidayIndexResponseSchema = Type.Object(
  {
    special_holidays: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
        company_id: Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '事業所ID',
          examples: [1],
        }),
        application_number: Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '申請No',
          examples: [1],
        }),
        applicant_id: Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '申請者のユーザーID',
          examples: [1],
        }),
        approver_ids: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Integer({
                minimum: 1,
                maximum: 2147483647,
                description: '承認者のユーザーID',
                examples: [1],
              }),
              Type.Null(),
            ]),
            {
              description:
                '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
            },
          ),
        ),
        target_date: Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '対象日',
        }),
        special_holiday_setting_id: Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '特別休暇設定ID',
          examples: [1],
        }),
        special_holiday_name: Type.String({
          maxLength: 255,
          description: '特別休暇名称',
          examples: ['特別休暇名称'],
        }),
        holiday_type: Type.Union(
          [
            Type.Literal('full'),
            Type.Literal('half'),
            Type.Literal('morning'),
            Type.Literal('afternoon'),
            Type.Literal('hour'),
          ],
          {
            description:
              '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
            examples: ['half'],
          },
        ),
        start_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定開始時間',
              examples: ['12:00'],
            }),
            Type.Null(),
          ]),
        ),
        end_at: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
              description: '取得予定終了時間',
              examples: ['23:59'],
            }),
            Type.Null(),
          ]),
        ),
        issue_date: Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '申請日',
        }),
        comment: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
            Type.Null(),
          ]),
        ),
        status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('in_progress'),
            Type.Literal('approved'),
            Type.Literal('feedback'),
          ],
          {
            description:
              '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
            examples: ['in_progress'],
          },
        ),
        revoke_status: Type.Union([
          Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
            description:
              '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
            examples: [null],
          }),
          Type.Null(),
        ]),
        passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
        proxy_applicant_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 2147483647,
              description: '代理申請者のユーザーID',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1specialHolidayIndexResponse' },
)

export type ApiV1specialHolidayIndexResponse = Static<typeof ApiV1specialHolidayIndexResponseSchema>

export const ApiV1specialHolidayResponseSchema = Type.Object(
  {
    special_holiday: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請ID', examples: [1] }),
      company_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '事業所ID',
        examples: [1],
      }),
      application_number: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '申請No',
        examples: [1],
      }),
      applicant_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '申請者のユーザーID',
        examples: [1],
      }),
      approver_ids: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 2147483647,
              description: '承認者のユーザーID',
              examples: [1],
            }),
            Type.Null(),
          ]),
          {
            description:
              '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
          },
        ),
      ),
      target_date: Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '対象日',
      }),
      special_holiday_setting_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '特別休暇設定ID',
        examples: [1],
      }),
      special_holiday_name: Type.String({
        maxLength: 255,
        description: '特別休暇名称',
        examples: ['特別休暇名称'],
      }),
      holiday_type: Type.Union(
        [
          Type.Literal('full'),
          Type.Literal('half'),
          Type.Literal('morning'),
          Type.Literal('afternoon'),
          Type.Literal('hour'),
        ],
        {
          description:
            '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
          examples: ['half'],
        },
      ),
      start_at: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '取得予定開始時間',
            examples: ['12:00'],
          }),
          Type.Null(),
        ]),
      ),
      end_at: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            description: '取得予定終了時間',
            examples: ['23:59'],
          }),
          Type.Null(),
        ]),
      ),
      issue_date: Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '申請日',
      }),
      comment: Type.Optional(
        Type.Union([
          Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
          Type.Null(),
        ]),
      ),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in_progress'),
          Type.Literal('approved'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
          examples: ['in_progress'],
        },
      ),
      revoke_status: Type.Union([
        Type.Union([Type.Literal('revoking'), Type.Literal('revoked')], {
          description:
            '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
          examples: [null],
        }),
        Type.Null(),
      ]),
      passed_auto_check: Type.Boolean({ description: '自動チェック結果', examples: [true] }),
      approval_flow_route_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '申請経路ID',
        examples: [1],
      }),
      approval_flow_route_name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
      approval_flow_logs: Type.Array(ApiV1ApprovalFlowLogsParamsSchema, {
        description: '承認履歴',
      }),
      comments: Type.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
        description:
          '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
      }),
      current_step_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
      current_round: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
        examples: [1],
      }),
      proxy_applicant_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2147483647,
            description: '代理申請者のユーザーID',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'ApiV1specialHolidayResponse' },
)

export type ApiV1specialHolidayResponse = Static<typeof ApiV1specialHolidayResponseSchema>

export const ApiV1specialHolidayRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日（必須）',
      examples: ['2018-07-31'],
    }),
    special_holiday_setting_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '特別休暇設定ID（必須）',
      examples: [1],
    }),
    holiday_type: Type.Union(
      [
        Type.Literal('full'),
        Type.Literal('half'),
        Type.Literal('morning'),
        Type.Literal('afternoon'),
        Type.Literal('hour'),
      ],
      {
        description:
          '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
        examples: ['half'],
      },
    ),
    start_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}?$',
        description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
        examples: ['12:00'],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}?$',
        description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
        examples: ['23:59'],
      }),
    ),
    comment: Type.Optional(
      Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1specialHolidayRequest' },
)

export type ApiV1specialHolidayRequest = Static<typeof ApiV1specialHolidayRequestSchema>

export const ApiV1OvertimeWorkIndexResponseSchema = Type.Object(
  {
    overtime_works: Type.Array(ApiV1OvertimeWorkIndexResponseParamsSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1OvertimeWorkIndexResponse' },
)

export type ApiV1OvertimeWorkIndexResponse = Static<typeof ApiV1OvertimeWorkIndexResponseSchema>

export const ApiV1OvertimeWorkResponseSchema = Type.Object(
  { overtime_work: ApiV1OvertimeWorkResponseParamsSchema },
  { ref: 'ApiV1OvertimeWorkResponse' },
)

export type ApiV1OvertimeWorkResponse = Static<typeof ApiV1OvertimeWorkResponseSchema>

export const ApiV1OvertimeWorkRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
      examples: [1],
    }),
    target_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '対象日（必須）',
    }),
    start_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定開始時間',
        examples: ['12:00'],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: '取得予定終了時間',
        examples: ['23:59'],
      }),
    ),
    early_work_start_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    early_work_end_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    overtime_work_start_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    overtime_work_end_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description:
            '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
          examples: ['23:59'],
        }),
        Type.Null(),
      ]),
    ),
    comment: Type.Optional(
      Type.String({ maxLength: 255, description: '申請理由', examples: ['申請理由'] }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '申請経路ID（必須）',
      examples: [1],
    }),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '承認者のユーザーID',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiV1OvertimeWorkRequest' },
)

export type ApiV1OvertimeWorkRequest = Static<typeof ApiV1OvertimeWorkRequestSchema>

export const ApiV1ApprovalActionRequestSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    approval_action: Type.Union(
      [
        Type.Literal('approve'),
        Type.Literal('cancel'),
        Type.Literal('feedback'),
        Type.Literal('force_feedback'),
      ],
      {
        description:
          '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
        examples: ['approve'],
      },
    ),
    target_round: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
        examples: [1],
      }),
      Type.Null(),
    ]),
    target_step_id: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
        examples: [1],
      }),
      Type.Null(),
    ]),
    next_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '次のステップの承認者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1ApprovalActionRequest' },
)

export type ApiV1ApprovalActionRequest = Static<typeof ApiV1ApprovalActionRequestSchema>

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請経路ID', examples: [1] }),
    name: Type.Optional(Type.String({ description: '申請経路名', examples: ['申請経路'] })),
    description: Type.Optional(
      Type.String({ description: '申請経路の説明', examples: ['申請経路の説明'] }),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '更新したユーザーのユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    definition_system: Type.Optional(
      Type.Boolean({ description: 'システム作成の申請経路かどうか', examples: [true] }),
    ),
    first_step_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '最初の承認ステップのID',
        examples: [1],
      }),
    ),
    usages: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('AttendanceWorkflow'), Type.Literal('PersonalDataWorkflow')], {
          examples: ['AttendanceWorkflow'],
        }),
        {
          description:
            '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
        },
      ),
    ),
  },
  { ref: 'ApiV1ApprovalFlowRouteIndexResponseParams' },
)

export type ApiV1ApprovalFlowRouteIndexResponseParams = Static<
  typeof ApiV1ApprovalFlowRouteIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = Type.Object(
  { approval_flow_routes: Type.Array(ApiV1ApprovalFlowRouteIndexResponseParamsSchema) },
  { ref: 'ApiV1ApprovalFlowRoutesIndexResponse' },
)

export type ApiV1ApprovalFlowRoutesIndexResponse = Static<
  typeof ApiV1ApprovalFlowRoutesIndexResponseSchema
>

export const ApiV1FlowRouteStepSrializerSchema = Type.Array(
  Type.Object({
    id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '承認ステップID',
      examples: [1],
    }),
    next_step_id: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '次の承認ステップID',
        examples: [2],
      }),
      Type.Null(),
    ]),
    resource_type: Type.Union(
      [
        Type.Literal('predefined_user'),
        Type.Literal('selected_user'),
        Type.Literal('unspecified'),
        Type.Literal('and_resource'),
        Type.Literal('or_resource'),
        Type.Literal('and_position'),
        Type.Literal('or_position'),
      ],
      {
        description:
          '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
        examples: ['predefined_user'],
      },
    ),
    user_ids: Type.Optional(
      Type.Array(
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '承認者のユーザーID',
          examples: [3],
        }),
        { description: '承認者のユーザーID (配列)' },
      ),
    ),
  }),
  { ref: 'ApiV1FlowRouteStepSrializer', description: '承認ステップ（配列）' },
)

export type ApiV1FlowRouteStepSrializer = Static<typeof ApiV1FlowRouteStepSrializerSchema>

export const ApiV1ApprovalFlowRouteResponseParamsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '申請経路ID', examples: [1] }),
    name: Type.Optional(Type.String({ description: '申請経路名', examples: ['申請経路'] })),
    description: Type.Optional(
      Type.String({ description: '申請経路の説明', examples: ['申請経路の説明'] }),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 2147483647,
          description: '更新したユーザーのユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    definition_system: Type.Optional(
      Type.Boolean({ description: 'システム作成の申請経路かどうか', examples: [true] }),
    ),
    first_step_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '最初の承認ステップのID',
        examples: [1],
      }),
    ),
    usages: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('AttendanceWorkflow'), Type.Literal('PersonalDataWorkflow')], {
          examples: ['AttendanceWorkflow'],
        }),
        {
          description:
            '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
        },
      ),
    ),
    steps: Type.Optional(ApiV1FlowRouteStepSrializerSchema),
  },
  { ref: 'ApiV1ApprovalFlowRouteResponseParams' },
)

export type ApiV1ApprovalFlowRouteResponseParams = Static<
  typeof ApiV1ApprovalFlowRouteResponseParamsSchema
>

export const ApiV1ApprovalFlowRouteResponseSchema = Type.Object(
  { approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema },
  { ref: 'ApiV1ApprovalFlowRouteResponse' },
)

export type ApiV1ApprovalFlowRouteResponse = Static<typeof ApiV1ApprovalFlowRouteResponseSchema>

export const ApiV1EmployeeYearendAdjustmentParamsSchema = Type.Object(
  {
    employee_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    num: Type.Optional(Type.String({ description: '従業員番号' })),
    employee_display_name: Type.Optional(Type.String({ description: '従業員名' })),
    is_not_adjust: Type.Optional(
      Type.Boolean({
        description: '年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('initialized'),
          Type.Literal('in_employee_progress'),
          Type.Literal('submitted'),
          Type.Literal('fixed'),
        ],
        {
          description:
            '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
        },
      ),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentParams' },
)

export type ApiV1EmployeeYearendAdjustmentParams = Static<
  typeof ApiV1EmployeeYearendAdjustmentParamsSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = Type.Object(
  {
    employees: Type.Optional(Type.Array(ApiV1EmployeeYearendAdjustmentParamsSchema)),
    total_count: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '合計件数' }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.index_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerIndexResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = Type.Object(
  {
    last_name: Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    first_name: Type.String({ maxLength: 255, description: '名 null不可', examples: ['太郎'] }),
    last_name_kana: Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    first_name_kana: Type.String({ maxLength: 255, description: '名カナ', examples: ['タロウ'] }),
    zipcode1: Type.String({
      maxLength: 3,
      description: '住民票住所の郵便番号1',
      examples: ['141'],
    }),
    zipcode2: Type.String({
      maxLength: 4,
      description: '住民票住所の郵便番号2',
      examples: ['0031'],
    }),
    prefecture_code: Type.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [12],
    }),
    address: Type.String({
      maxLength: 255,
      description: '住民票住所の市区町村以降の住所',
      examples: ['品川区大崎1-2-2'],
    }),
    address_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '住民票住所の市区町村以降の住所カナ',
        examples: ['シナガワクオオサキ1-2-2'],
      }),
    ),
    payer_type: Type.Optional(
      Type.Union([Type.Literal('kou'), Type.Literal('otsu'), Type.Literal('hei')], {
        description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
      }),
    ),
    widow_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('widow'), Type.Literal('one_parent')], {
        description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
      }),
    ),
    disability_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')], {
        description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
      }),
    ),
    married: Type.Optional(Type.Boolean({ description: '配偶者の有無 null不可' })),
    is_working_student: Type.Optional(Type.Boolean({ description: '勤労学生かどうか null不可' })),
    is_foreigner: Type.Optional(Type.Boolean({ description: '外国人かどうか null不可' })),
    other_company_revenue: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 1999999999,
          description: 'その他の事業所の給与収入',
          examples: [1000000],
        }),
        Type.Null(),
      ]),
    ),
    all_other_income: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 1999999999,
          description: '給与以外の所得',
          examples: [1000000],
        }),
        Type.Null(),
      ]),
    ),
    householder: Type.Optional(
      Type.Union(
        [
          Type.Literal('myself'),
          Type.Literal('husband'),
          Type.Literal('wife'),
          Type.Literal('father'),
          Type.Literal('mother'),
          Type.Literal('child'),
          Type.Literal('senior_brother'),
          Type.Literal('junior_brother'),
          Type.Literal('senior_sister'),
          Type.Literal('junior_sister'),
          Type.Literal('grandchild'),
          Type.Literal('grandfather'),
          Type.Literal('grandmother'),
          Type.Literal('father_in_law'),
          Type.Literal('mother_in_law'),
          Type.Literal('grandfather_in_law'),
          Type.Literal('grandmother_in_law'),
          Type.Literal('other'),
        ],
        {
          description:
            '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
        },
      ),
    ),
    householder_name: Type.Optional(
      Type.String({ maxLength: 255, description: '世帯主の名前', examples: ['山田 太郎'] }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_employee_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = Type.Object(
  {
    employee_id: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '従業員ID' }),
    ),
    num: Type.Optional(
      Type.String({
        description:
          '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
        examples: ['A-001'],
      }),
    ),
    last_name: Type.Optional(
      Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    ),
    first_name: Type.Optional(
      Type.String({ maxLength: 255, description: '名 null不可', examples: ['太郎'] }),
    ),
    last_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    ),
    first_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '名カナ', examples: ['タロウ'] }),
    ),
    birth_date: Type.Optional(Type.String({ format: 'date', description: '生年月日' })),
    entry_date: Type.Optional(Type.String({ format: 'date', description: '入社日' })),
    retire_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: '退職日' }), Type.Null()]),
    ),
    employment_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(Type.Union([Type.String({ description: '肩書' }), Type.Null()])),
    zipcode1: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 3, description: '住民票住所の郵便番号1', examples: ['141'] }),
        Type.Null(),
      ]),
    ),
    zipcode2: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 4, description: '住民票住所の郵便番号2', examples: ['0031'] }),
        Type.Null(),
      ]),
    ),
    prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
          examples: [12],
        }),
        Type.Null(),
      ]),
    ),
    address: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: '住民票住所の市区町村以降の住所',
          examples: ['品川区大崎1-2-2'],
        }),
        Type.Null(),
      ]),
    ),
    address_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '住民票住所の市区町村以降の住所カナ',
        examples: ['シナガワクオオサキ1-2-2'],
      }),
    ),
    payer_type: Type.Optional(
      Type.Union([Type.Literal('kou'), Type.Literal('otsu'), Type.Literal('hei')], {
        description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
      }),
    ),
    widow_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('widow'), Type.Literal('one_parent')], {
        description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
      }),
    ),
    disability_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')], {
        description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
      }),
    ),
    married: Type.Optional(Type.Boolean({ description: '配偶者の有無' })),
    is_working_student: Type.Optional(Type.Boolean({ description: '勤労学生かどうか' })),
    is_foreigner: Type.Optional(Type.Boolean({ description: '外国人かどうか' })),
    other_company_revenue: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 1999999999,
          description: 'その他の事業所の給与収入',
          examples: [1000000],
        }),
        Type.Null(),
      ]),
    ),
    all_other_income: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999,
          maximum: 1999999999,
          description: '給与以外の所得',
          examples: [1000000],
        }),
        Type.Null(),
      ]),
    ),
    householder: Type.Optional(
      Type.Union(
        [
          Type.Literal('myself'),
          Type.Literal('husband'),
          Type.Literal('wife'),
          Type.Literal('father'),
          Type.Literal('mother'),
          Type.Literal('child'),
          Type.Literal('senior_brother'),
          Type.Literal('junior_brother'),
          Type.Literal('senior_sister'),
          Type.Literal('junior_sister'),
          Type.Literal('grandchild'),
          Type.Literal('grandfather'),
          Type.Literal('grandmother'),
          Type.Literal('father_in_law'),
          Type.Literal('mother_in_law'),
          Type.Literal('grandfather_in_law'),
          Type.Literal('grandmother_in_law'),
          Type.Literal('other'),
        ],
        {
          description:
            '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
        },
      ),
    ),
    householder_name: Type.Optional(
      Type.String({ maxLength: 255, description: '世帯主の名前', examples: ['山田 太郎'] }),
    ),
    is_calc_income_tax: Type.Optional(Type.Boolean({ description: '所得税の計算対象かどうか' })),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentEmployeeSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentEmployeeSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = Type.Object(
  { employees: Type.Optional(ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema) },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_employee_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '家族情報ID',
        examples: [1],
      }),
    ),
    last_name: Type.Optional(
      Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    ),
    first_name: Type.Optional(
      Type.String({ maxLength: 255, description: '名 null不可', examples: ['花子'] }),
    ),
    last_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    ),
    first_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '名カナ', examples: ['ハナコ'] }),
    ),
    relationship: Type.Optional(
      Type.Union(
        [
          Type.Literal('spouse'),
          Type.Literal('father'),
          Type.Literal('mother'),
          Type.Literal('child'),
          Type.Literal('senior_brother'),
          Type.Literal('junior_brother'),
          Type.Literal('senior_sister'),
          Type.Literal('junior_sister'),
          Type.Literal('grandchild'),
          Type.Literal('grandfather'),
          Type.Literal('grandmother'),
          Type.Literal('father_in_law'),
          Type.Literal('mother_in_law'),
          Type.Literal('grandfather_in_law'),
          Type.Literal('grandmother_in_law'),
          Type.Literal('other'),
          Type.Literal('great_grandfather'),
          Type.Literal('great_grandmother'),
          Type.Literal('spouses_child'),
        ],
        {
          description:
            '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
        },
      ),
    ),
    birth_date: Type.Optional(
      Type.String({
        format: 'date',
        description: '生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能',
        examples: ['1999-01-01'],
      }),
    ),
    social_insurance_and_tax_dependent: Type.Optional(
      Type.Union(
        [
          Type.Literal('social_insurance_and_tax'),
          Type.Literal('tax_only'),
          Type.Literal('social_insurance_only'),
          Type.Literal('not_dependent'),
        ],
        {
          description:
            '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
        },
      ),
    ),
    income: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
      }),
    ),
    employment_revenue: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      }),
    ),
    all_other_income: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description:
          '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      }),
    ),
    disability_type: Type.Optional(
      Type.Union([Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')], {
        description:
          '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      }),
    ),
    residence_type: Type.Optional(
      Type.Union(
        [Type.Literal('live_in'), Type.Literal('resident'), Type.Literal('non_resident')],
        {
          description:
            '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
        },
      ),
    ),
    zipcode1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
          examples: ['141'],
        }),
        Type.Null(),
      ]),
    ),
    zipcode2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4,
          description:
            '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
          examples: ['0031'],
        }),
        Type.Null(),
      ]),
    ),
    prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
        examples: [12],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
        examples: ['品川区大崎1-2-2'],
      }),
    ),
    address_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
        examples: ['シナガワクオオサキ1-2-2'],
      }),
    ),
    annual_remittance_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      }),
    ),
    non_resident_dependents_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('over_16_to_under_30_or_over_70'),
          Type.Literal('study_abroad'),
          Type.Literal('handicapped'),
          Type.Literal('over_38_man'),
        ],
        {
          description:
            '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
        },
      ),
    ),
    is_resident_tax_only_deduction: Type.Optional(
      Type.Boolean({
        description:
          '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
      }),
    ),
    retirement_income: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 999999999, description: '退職所得' }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentDependentSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentDependentSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentDependentSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647, description: '保険料id' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('life_care_pension_insurance'),
          Type.Literal('earthquake_non_life_insurance'),
          Type.Literal('social_insurance'),
          Type.Literal('other_insurance'),
        ],
        {
          description:
            '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
        },
      ),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('life'),
          Type.Literal('care'),
          Type.Literal('pension'),
          Type.Literal('earthquake'),
          Type.Literal('old_long_term_non_life'),
          Type.Literal('national_pension'),
          Type.Literal('national_pension_fund_premium'),
          Type.Literal('national_health'),
          Type.Literal('care_insurance_deduction_of_pension'),
          Type.Literal('health'),
          Type.Literal('employee_pension'),
          Type.Literal('advanced_elderly_medical'),
          Type.Literal('sema'),
          Type.Literal('idc'),
          Type.Literal('cdc'),
          Type.Literal('dsma'),
          Type.Literal('none'),
        ],
        {
          description:
            '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
          examples: ['life'],
        },
      ),
    ),
    new_or_old: Type.Optional(
      Type.Union([Type.Literal('new'), Type.Literal('old'), Type.Literal('none')], {
        description:
          '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
      }),
    ),
    company_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['freee生命保険株式会社'],
        }),
        Type.Null(),
      ]),
    ),
    kind_of_purpose: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['利差配当付終身'],
        }),
        Type.Null(),
      ]),
    ),
    period: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('終身'),
            Type.Literal('0年'),
            Type.Literal('1年'),
            Type.Literal('2年'),
            Type.Literal('3年'),
            Type.Literal('4年'),
            Type.Literal('5年'),
            Type.Literal('6年'),
            Type.Literal('7年'),
            Type.Literal('8年'),
            Type.Literal('9年'),
            Type.Literal('10年'),
            Type.Literal('11年'),
            Type.Literal('12年'),
            Type.Literal('13年'),
            Type.Literal('14年'),
            Type.Literal('15年'),
            Type.Literal('16年'),
            Type.Literal('17年'),
            Type.Literal('18年'),
            Type.Literal('19年'),
            Type.Literal('20年'),
            Type.Literal('21年'),
            Type.Literal('22年'),
            Type.Literal('23年'),
            Type.Literal('24年'),
            Type.Literal('25年'),
            Type.Literal('26年'),
            Type.Literal('27年'),
            Type.Literal('28年'),
            Type.Literal('29年'),
            Type.Literal('30年'),
            Type.Literal('31年'),
            Type.Literal('32年'),
            Type.Literal('33年'),
            Type.Literal('34年'),
            Type.Literal('35年'),
            Type.Literal('36年'),
            Type.Literal('37年'),
            Type.Literal('38年'),
            Type.Literal('39年'),
            Type.Literal('40年'),
            Type.Literal('41年'),
            Type.Literal('42年'),
            Type.Literal('43年'),
            Type.Literal('44年'),
            Type.Literal('45年'),
            Type.Literal('46年'),
            Type.Literal('47年'),
            Type.Literal('48年'),
            Type.Literal('49年'),
            Type.Literal('50年'),
            Type.Literal('51年'),
            Type.Literal('52年'),
            Type.Literal('53年'),
            Type.Literal('54年'),
            Type.Literal('55年'),
            Type.Literal('56年'),
            Type.Literal('57年'),
            Type.Literal('58年'),
            Type.Literal('59年'),
            Type.Literal('60年'),
            Type.Literal('61年'),
            Type.Literal('62年'),
            Type.Literal('63年'),
            Type.Literal('64年'),
            Type.Literal('65年'),
            Type.Literal('66年'),
            Type.Literal('67年'),
            Type.Literal('68年'),
            Type.Literal('69年'),
            Type.Literal('70年'),
            Type.Literal('71年'),
            Type.Literal('72年'),
            Type.Literal('73年'),
            Type.Literal('74年'),
            Type.Literal('75年'),
            Type.Literal('76年'),
            Type.Literal('77年'),
            Type.Literal('78年'),
            Type.Literal('79年'),
            Type.Literal('80年'),
            Type.Literal('81年'),
            Type.Literal('82年'),
            Type.Literal('83年'),
            Type.Literal('84年'),
            Type.Literal('85年'),
            Type.Literal('86年'),
            Type.Literal('87年'),
            Type.Literal('88年'),
            Type.Literal('89年'),
            Type.Literal('90年'),
            Type.Literal('91年'),
            Type.Literal('92年'),
            Type.Literal('93年'),
            Type.Literal('94年'),
            Type.Literal('95年'),
            Type.Literal('96年'),
            Type.Literal('97年'),
            Type.Literal('98年'),
            Type.Literal('99年'),
            Type.Literal('100年'),
            Type.Literal('0ヶ月'),
            Type.Literal('1ヶ月'),
            Type.Literal('2ヶ月'),
            Type.Literal('3ヶ月'),
            Type.Literal('4ヶ月'),
            Type.Literal('5ヶ月'),
            Type.Literal('6ヶ月'),
            Type.Literal('7ヶ月'),
            Type.Literal('8ヶ月'),
            Type.Literal('9ヶ月'),
            Type.Literal('10ヶ月'),
            Type.Literal('11ヶ月'),
            Type.Literal(''),
          ],
          {
            description:
              '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
            examples: ['終身'],
          },
        ),
        Type.Null(),
      ]),
    ),
    policyholder_last_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['契約'],
        }),
        Type.Null(),
      ]),
    ),
    policyholder_first_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['太郎'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_last_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['受取'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_first_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['太郎'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_relationship: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('myself'),
            Type.Literal('husband'),
            Type.Literal('wife'),
            Type.Literal('father'),
            Type.Literal('mother'),
            Type.Literal('child'),
            Type.Literal('senior_brother'),
            Type.Literal('junior_brother'),
            Type.Literal('senior_sister'),
            Type.Literal('junior_sister'),
            Type.Literal('grandchild'),
            Type.Literal('grandfather'),
            Type.Literal('grandmother'),
            Type.Literal('father_in_law'),
            Type.Literal('mother_in_law'),
            Type.Literal('grandfather_in_law'),
            Type.Literal('grandmother_in_law'),
            Type.Literal('other'),
            Type.Literal(''),
          ],
          {
            description:
              '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
            examples: ['child'],
          },
        ),
        Type.Null(),
      ]),
    ),
    payment_start_date: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$',
          description:
            '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['2000-04-01'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 99999999, description: '保険料額', examples: [1000000] }),
    ),
    certification_type: Type.Optional(
      Type.Union([
        Type.Literal('xml', {
          description:
            '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
        }),
        Type.Null(),
      ]),
    ),
    is_group_insurance: Type.Optional(
      Type.Union([Type.Boolean({ description: '団体保険に該当するかどうか' }), Type.Null()]),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentInsuranceSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentInsuranceSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 2147483647, description: '住宅ローンID', examples: [1] }),
    ),
    residence_start_date: Type.Optional(
      Type.String({ format: 'date', description: '居住開始の年月日', examples: ['2022-03-31'] }),
    ),
    remaining_balance_at_yearend: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '住宅借入金等年末残高',
        examples: [5000000],
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('general'),
          Type.Literal('qualified'),
          Type.Literal('extension'),
          Type.Literal('earthquake'),
        ],
        {
          description:
            '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
        },
      ),
    ),
    specific_case_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_qualified'),
          Type.Literal('specified'),
          Type.Literal('special_specified_or_special_exception'),
          Type.Literal('exception_special_exception'),
          Type.Literal('special_residential_house'),
        ],
        {
          description:
            '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
        },
      ),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentHousingLoanSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentHousingLoanSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = Type.Object(
  {
    fixed_payroll: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定給与額',
        examples: [10000000],
      }),
    ),
    fixed_payroll_deduction: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定給与控除額',
        examples: [1000000],
      }),
    ),
    fixed_payroll_income_tax: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定給与所得税額',
        examples: [1000000],
      }),
    ),
    fixed_bonus: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定賞与額',
        examples: [10000000],
      }),
    ),
    fixed_bonus_deduction: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定賞与控除額',
        examples: [1000000],
      }),
    ),
    fixed_bonus_income_tax: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '確定賞与所得税額',
        examples: [1000000],
      }),
    ),
    unentered_payroll_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力給与額',
        examples: [500000],
      }),
    ),
    unentered_payroll_deduction_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力給与控除額',
        examples: [500000],
      }),
    ),
    unentered_payroll_income_tax_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力給与所得税額',
        examples: [500000],
      }),
    ),
    unentered_bonus_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力賞与額',
        examples: [500000],
      }),
    ),
    unentered_bonus_deduction_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力賞与控除額',
        examples: [500000],
      }),
    ),
    unentered_bonus_income_tax_amount: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description: '未入力賞与所得税額',
        examples: [500000],
      }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = Type.Union([
  Type.Object(
    {
      income: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '前職の支払金額',
          examples: [5000000],
        }),
      ),
      deduction: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '前職の社会保険料等の金額',
          examples: [1200000],
        }),
      ),
      withholding_tax_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '前職の源泉徴収額',
          examples: [100000],
        }),
      ),
      company_name: Type.Optional(
        Type.String({ maxLength: 255, description: '前職の社名', examples: ['株式会社 前職'] }),
      ),
      company_address: Type.Optional(
        Type.String({
          maxLength: 255,
          description: '前職の事業所住所',
          examples: ['品川区大崎1-2-2'],
        }),
      ),
      retire_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
            examples: ['2022-03-31'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ApiV1EmployeeYearendAdjustmentPreviousJobSerializer' },
  ),
  Type.Null(),
])

export type ApiV1EmployeeYearendAdjustmentPreviousJobSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = Type.Object(
  {
    employee: Type.Optional(ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema),
    dependents: Type.Optional(
      Type.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema, {
        description: '家族情報(年末調整対象外の場合は取得できません。)',
      }),
    ),
    insurances: Type.Optional(
      Type.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema, {
        description: '保険料情報(年末調整対象外の場合は取得できません。)',
      }),
    ),
    housing_loan_deduction: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description: '住宅借入金等特別控除(年末調整対象外の場合は取得できません。)',
        examples: [500000],
      }),
    ),
    housing_loans: Type.Optional(
      Type.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema, {
        description: '住宅ローン(年末調整対象外の場合は取得できません。)',
      }),
    ),
    payroll_and_bonus: Type.Optional(ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema),
    previous_job: Type.Optional(
      Type.Union([ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema, Type.Null()]),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.show_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerShowResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema =
  Type.Object(
    {
      unentered_payroll_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力給与額',
          examples: [1000000],
        }),
      ),
      unentered_payroll_deduction_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力給与控除額',
          examples: [1000000],
        }),
      ),
      unentered_payroll_income_tax_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力給与所得税額',
          examples: [1000000],
        }),
      ),
      unentered_bonus_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力賞与額',
          examples: [1000000],
        }),
      ),
      unentered_bonus_deduction_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力賞与控除額',
          examples: [1000000],
        }),
      ),
      unentered_bonus_income_tax_amount: Type.Optional(
        Type.Integer({
          minimum: -999999999,
          maximum: 999999999,
          description: '未入力賞与所得税額',
          examples: [1000000],
        }),
      ),
    },
    { ref: 'ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer' },
  )

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_payroll_and_bonus_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema =
  Type.Object(
    {
      payroll_and_bonus: Type.Optional(
        ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
      ),
    },
    { ref: 'ApiV1EmployeeYearendAdjustmentController.update_payroll_and_bonus_response' },
  )

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '家族情報ID（idがない場合は新規作成になる)',
        examples: [1],
      }),
    ),
    destroy: Type.Optional(
      Type.Boolean({
        description: '家族情報を削除するか true: 削除する, false: 削除しない',
        examples: [false],
      }),
    ),
    last_name: Type.String({ maxLength: 255, description: '姓 null不可', examples: ['山田'] }),
    first_name: Type.String({ maxLength: 255, description: '名 null不可', examples: ['花子'] }),
    last_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '姓カナ', examples: ['ヤマダ'] }),
    ),
    first_name_kana: Type.Optional(
      Type.String({ maxLength: 255, description: '名カナ', examples: ['ハナコ'] }),
    ),
    relationship: Type.Union(
      [
        Type.Literal('spouse'),
        Type.Literal('father'),
        Type.Literal('mother'),
        Type.Literal('child'),
        Type.Literal('senior_brother'),
        Type.Literal('junior_brother'),
        Type.Literal('senior_sister'),
        Type.Literal('junior_sister'),
        Type.Literal('grandchild'),
        Type.Literal('grandfather'),
        Type.Literal('grandmother'),
        Type.Literal('father_in_law'),
        Type.Literal('mother_in_law'),
        Type.Literal('grandfather_in_law'),
        Type.Literal('grandmother_in_law'),
        Type.Literal('other'),
        Type.Literal('great_grandfather'),
        Type.Literal('great_grandmother'),
        Type.Literal('spouses_child'),
      ],
      {
        description:
          '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      },
    ),
    birth_date: Type.String({
      format: 'date',
      pattern: '^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$',
      description: '生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能',
      examples: ['1999-01-01'],
    }),
    social_insurance_and_tax_dependent: Type.Union(
      [
        Type.Literal('social_insurance_and_tax'),
        Type.Literal('tax_only'),
        Type.Literal('social_insurance_only'),
        Type.Literal('not_dependent'),
      ],
      {
        description:
          '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
      },
    ),
    income: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
      }),
    ),
    employment_revenue: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      }),
    ),
    all_other_income: Type.Optional(
      Type.Integer({
        minimum: -999999999,
        maximum: 999999999,
        description:
          '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      }),
    ),
    disability_type: Type.Union(
      [Type.Literal('na'), Type.Literal('general'), Type.Literal('heavy')],
      {
        description:
          '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      },
    ),
    residence_type: Type.Union(
      [Type.Literal('live_in'), Type.Literal('resident'), Type.Literal('non_resident')],
      {
        description:
          '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
      },
    ),
    zipcode1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
          examples: ['141'],
        }),
        Type.Null(),
      ]),
    ),
    zipcode2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 4,
          description:
            '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
          examples: ['0031'],
        }),
        Type.Null(),
      ]),
    ),
    prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
        examples: [12],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
        examples: ['品川区大崎1-2-2'],
      }),
    ),
    address_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
        examples: ['シナガワクオオサキ1-2-2'],
      }),
    ),
    annual_remittance_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description:
          '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      }),
    ),
    non_resident_dependents_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('over_16_to_under_30_or_over_70'),
          Type.Literal('study_abroad'),
          Type.Literal('handicapped'),
          Type.Literal('over_38_man'),
        ],
        {
          description:
            '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
        },
      ),
    ),
    is_resident_tax_only_deduction: Type.Optional(
      Type.Boolean({
        description:
          '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
      }),
    ),
    retirement_income: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 999999999, description: '退職所得' }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    dependents: Type.Array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema, {
      description: '家族情報',
    }),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_dependents_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = Type.Object(
  {
    dependents: Type.Optional(
      Type.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema, {
        description: '家族情報',
      }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_dependents_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = Type.Object(
  {
    income: Type.Integer({
      minimum: -999999999,
      maximum: 999999999,
      description: '前職の支払金額',
      examples: [5000000],
    }),
    deduction: Type.Integer({
      minimum: -999999999,
      maximum: 999999999,
      description: '前職の社会保険料等の金額',
      examples: [1200000],
    }),
    withholding_tax_amount: Type.Integer({
      minimum: -999999999,
      maximum: 999999999,
      description: '前職の源泉徴収額',
      examples: [100000],
    }),
    company_name: Type.String({
      maxLength: 255,
      description: '前職の社名',
      examples: ['株式会社 前職'],
    }),
    company_address: Type.String({
      maxLength: 255,
      description: '前職の事業所住所',
      examples: ['品川区大崎1-2-2'],
    }),
    retire_date: Type.String({
      format: 'date',
      description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
      examples: ['2022-03-31'],
    }),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_previous_job_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema = Type.Object(
  { previous_job: Type.Optional(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema) },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_previous_job_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('life_care_pension_insurance'),
        Type.Literal('earthquake_non_life_insurance'),
        Type.Literal('social_insurance'),
        Type.Literal('other_insurance'),
      ],
      {
        description:
          '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
      },
    ),
    category: Type.Union(
      [
        Type.Literal('life'),
        Type.Literal('care'),
        Type.Literal('pension'),
        Type.Literal('earthquake'),
        Type.Literal('old_long_term_non_life'),
        Type.Literal('national_pension'),
        Type.Literal('national_pension_fund_premium'),
        Type.Literal('national_health'),
        Type.Literal('care_insurance_deduction_of_pension'),
        Type.Literal('health'),
        Type.Literal('employee_pension'),
        Type.Literal('advanced_elderly_medical'),
        Type.Literal('sema'),
        Type.Literal('idc'),
        Type.Literal('cdc'),
        Type.Literal('dsma'),
        Type.Literal('none'),
      ],
      {
        description:
          '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
        examples: ['life'],
      },
    ),
    new_or_old: Type.Union([Type.Literal('new'), Type.Literal('old'), Type.Literal('none')], {
      description:
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    }),
    company_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['freee生命保険株式会社'],
        }),
        Type.Null(),
      ]),
    ),
    kind_of_purpose: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['利差配当付終身'],
        }),
        Type.Null(),
      ]),
    ),
    period: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('終身'),
            Type.Literal('0年'),
            Type.Literal('1年'),
            Type.Literal('2年'),
            Type.Literal('3年'),
            Type.Literal('4年'),
            Type.Literal('5年'),
            Type.Literal('6年'),
            Type.Literal('7年'),
            Type.Literal('8年'),
            Type.Literal('9年'),
            Type.Literal('10年'),
            Type.Literal('11年'),
            Type.Literal('12年'),
            Type.Literal('13年'),
            Type.Literal('14年'),
            Type.Literal('15年'),
            Type.Literal('16年'),
            Type.Literal('17年'),
            Type.Literal('18年'),
            Type.Literal('19年'),
            Type.Literal('20年'),
            Type.Literal('21年'),
            Type.Literal('22年'),
            Type.Literal('23年'),
            Type.Literal('24年'),
            Type.Literal('25年'),
            Type.Literal('26年'),
            Type.Literal('27年'),
            Type.Literal('28年'),
            Type.Literal('29年'),
            Type.Literal('30年'),
            Type.Literal('31年'),
            Type.Literal('32年'),
            Type.Literal('33年'),
            Type.Literal('34年'),
            Type.Literal('35年'),
            Type.Literal('36年'),
            Type.Literal('37年'),
            Type.Literal('38年'),
            Type.Literal('39年'),
            Type.Literal('40年'),
            Type.Literal('41年'),
            Type.Literal('42年'),
            Type.Literal('43年'),
            Type.Literal('44年'),
            Type.Literal('45年'),
            Type.Literal('46年'),
            Type.Literal('47年'),
            Type.Literal('48年'),
            Type.Literal('49年'),
            Type.Literal('50年'),
            Type.Literal('51年'),
            Type.Literal('52年'),
            Type.Literal('53年'),
            Type.Literal('54年'),
            Type.Literal('55年'),
            Type.Literal('56年'),
            Type.Literal('57年'),
            Type.Literal('58年'),
            Type.Literal('59年'),
            Type.Literal('60年'),
            Type.Literal('61年'),
            Type.Literal('62年'),
            Type.Literal('63年'),
            Type.Literal('64年'),
            Type.Literal('65年'),
            Type.Literal('66年'),
            Type.Literal('67年'),
            Type.Literal('68年'),
            Type.Literal('69年'),
            Type.Literal('70年'),
            Type.Literal('71年'),
            Type.Literal('72年'),
            Type.Literal('73年'),
            Type.Literal('74年'),
            Type.Literal('75年'),
            Type.Literal('76年'),
            Type.Literal('77年'),
            Type.Literal('78年'),
            Type.Literal('79年'),
            Type.Literal('80年'),
            Type.Literal('81年'),
            Type.Literal('82年'),
            Type.Literal('83年'),
            Type.Literal('84年'),
            Type.Literal('85年'),
            Type.Literal('86年'),
            Type.Literal('87年'),
            Type.Literal('88年'),
            Type.Literal('89年'),
            Type.Literal('90年'),
            Type.Literal('91年'),
            Type.Literal('92年'),
            Type.Literal('93年'),
            Type.Literal('94年'),
            Type.Literal('95年'),
            Type.Literal('96年'),
            Type.Literal('97年'),
            Type.Literal('98年'),
            Type.Literal('99年'),
            Type.Literal('100年'),
            Type.Literal('0ヶ月'),
            Type.Literal('1ヶ月'),
            Type.Literal('2ヶ月'),
            Type.Literal('3ヶ月'),
            Type.Literal('4ヶ月'),
            Type.Literal('5ヶ月'),
            Type.Literal('6ヶ月'),
            Type.Literal('7ヶ月'),
            Type.Literal('8ヶ月'),
            Type.Literal('9ヶ月'),
            Type.Literal('10ヶ月'),
            Type.Literal('11ヶ月'),
            Type.Literal(''),
          ],
          {
            description:
              '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
            examples: ['終身'],
          },
        ),
        Type.Null(),
      ]),
    ),
    policyholder_last_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['契約'],
        }),
        Type.Null(),
      ]),
    ),
    policyholder_first_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['太郎'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_last_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['受取'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_first_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['太郎'],
        }),
        Type.Null(),
      ]),
    ),
    recipient_relationship: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('myself'),
            Type.Literal('husband'),
            Type.Literal('wife'),
            Type.Literal('father'),
            Type.Literal('mother'),
            Type.Literal('child'),
            Type.Literal('senior_brother'),
            Type.Literal('junior_brother'),
            Type.Literal('senior_sister'),
            Type.Literal('junior_sister'),
            Type.Literal('grandchild'),
            Type.Literal('grandfather'),
            Type.Literal('grandmother'),
            Type.Literal('father_in_law'),
            Type.Literal('mother_in_law'),
            Type.Literal('grandfather_in_law'),
            Type.Literal('grandmother_in_law'),
            Type.Literal('other'),
            Type.Literal(''),
          ],
          {
            description:
              '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
            examples: ['child'],
          },
        ),
        Type.Null(),
      ]),
    ),
    payment_start_date: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$',
          description:
            '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          examples: ['2000-04-01'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      minimum: 0,
      maximum: 99999999,
      description: '保険料額',
      examples: [1000000],
    }),
    is_group_insurance: Type.Optional(
      Type.Union([Type.Boolean({ description: '団体保険に該当するかどうか' }), Type.Null()]),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_insurance_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = Type.Object(
  {
    insurances: Type.Optional(Type.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema)),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_insurance_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = Type.Object(
  {
    residence_start_date: Type.String({
      format: 'date',
      pattern: '^[2-9][0-9]{3}-[0-9]{2}-[0-9]{2}$',
      description: '居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能',
      examples: ['2022-03-31'],
    }),
    remaining_balance_at_yearend: Type.Integer({
      minimum: -999999999,
      maximum: 999999999,
      description: '住宅借入金等年末残高',
      examples: [5000000],
    }),
    category: Type.Union(
      [
        Type.Literal('general'),
        Type.Literal('qualified'),
        Type.Literal('extension'),
        Type.Literal('earthquake'),
      ],
      {
        description:
          '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
      },
    ),
    specific_case_type: Type.Union(
      [
        Type.Literal('not_qualified'),
        Type.Literal('specified'),
        Type.Literal('special_specified_or_special_exception'),
        Type.Literal('exception_special_exception'),
        Type.Literal('special_residential_house'),
      ],
      {
        description:
          '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
      },
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer' },
)

export type ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer = Static<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '更新対象事業所ID（必須）',
      examples: [1],
    }),
    housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_housing_loan_body' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema = Type.Object(
  {
    housing_loan_deduction: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999999999,
        description: '住宅借入金等特別控除',
        examples: [500000],
      }),
    ),
    housing_loans: Type.Optional(
      Type.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema, {
        description: '住宅ローン',
      }),
    ),
  },
  { ref: 'ApiV1EmployeeYearendAdjustmentController.update_housing_loan_response' },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse = Static<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema
>

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = Type.Object(
  {
    attendance_tag: Type.Object({
      id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勤怠タグID',
        examples: [1],
      }),
      company_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '事業所ID',
        examples: [1],
      }),
      name: Type.String({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
      description: Type.String({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
      max_amount: Type.Integer({
        minimum: 1,
        maximum: 999,
        description: '勤怠タグ回数上限',
        examples: [1],
      }),
      published: Type.Boolean({ description: '勤怠タグ公開ステータス', examples: [true] }),
      is_employee_usable: Type.Boolean({
        description: '対象従業員が利用可能かどうか',
        examples: [true],
      }),
    }),
    amount: Type.Integer({ minimum: 0, maximum: 999, description: '勤怠タグ回数', examples: [1] }),
  },
  { ref: 'ApiV1EmployeesAssignedAttendanceTagSerializer' },
)

export type ApiV1EmployeesAssignedAttendanceTagSerializer = Static<
  typeof ApiV1EmployeesAssignedAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '勤怠タグID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    name: Type.String({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
    description: Type.String({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
    input_unit_mins: Type.Union(
      [
        Type.Literal(1),
        Type.Literal(5),
        Type.Literal(10),
        Type.Literal(15),
        Type.Literal(30),
        Type.Literal(60),
      ],
      { description: '勤怠タグ時間数入力単位（分）', examples: [15] },
    ),
    max_mins: Type.Integer({
      minimum: 1,
      maximum: 5999,
      description: '勤怠タグ時間数上限（分）',
      examples: [480],
    }),
    published: Type.Boolean({ description: '勤怠タグ公開ステータス', examples: [true] }),
    is_employee_usable: Type.Boolean({
      description: '対象従業員が利用可能かどうか',
      examples: [true],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceMinsTagSerializer' },
)

export type ApiV1EmployeesAttendanceMinsTagSerializer = Static<
  typeof ApiV1EmployeesAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = Type.Object(
  {
    attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
    mins: Type.Integer({
      minimum: 1,
      maximum: 5999,
      description: '勤怠タグ時間数（分）',
      examples: [60],
    }),
  },
  { ref: 'ApiV1EmployeesAssignedAttendanceMinsTagSerializer' },
)

export type ApiV1EmployeesAssignedAttendanceMinsTagSerializer = Static<
  typeof ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = Type.Object(
  {
    attendance_tag_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勤怠タグID',
      examples: [1],
    }),
    mins: Type.Integer({
      minimum: 1,
      maximum: 5999,
      description: '勤怠タグ時間数（分）',
      examples: [60],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer' },
)

export type ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSerializerSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '勤怠タグID', examples: [1] }),
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    name: Type.String({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
    description: Type.String({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
    max_amount: Type.Integer({
      minimum: 1,
      maximum: 999,
      description: '勤怠タグ回数上限',
      examples: [1],
    }),
    published: Type.Boolean({ description: '勤怠タグ公開ステータス', examples: [true] }),
    is_employee_usable: Type.Boolean({
      description: '対象従業員が利用可能かどうか',
      examples: [true],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSerializer' },
)

export type ApiV1EmployeesAttendanceTagSerializer = Static<
  typeof ApiV1EmployeesAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = Type.Object(
  {
    employee_attendance_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceTagSerializerSchema),
    ),
    employee_attendance_mins_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceMinsTagSerializerSchema),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagsController.index_response' },
)

export type ApiV1EmployeesAttendanceTagsControllerIndexResponse = Static<
  typeof ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema
>

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = Type.Object(
  {
    employee_attendance_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
    ),
    employee_attendance_mins_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagsController.show_response' },
)

export type ApiV1EmployeesAttendanceTagsControllerShowResponse = Static<
  typeof ApiV1EmployeesAttendanceTagsControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = Type.Object(
  {
    attendance_tag_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勤怠タグID',
      examples: [1],
    }),
    amount: Type.Integer({ minimum: 0, maximum: 999, description: '勤怠タグ回数', examples: [1] }),
  },
  { ref: 'ApiV1EmployeesAttendanceTagUpdateRequestSerializer' },
)

export type ApiV1EmployeesAttendanceTagUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    employee_attendance_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema, {
        description: '更新対象の勤怠タグのリスト',
      }),
    ),
    employee_attendance_mins_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema, {
        description: '更新対象の勤怠時間数タグのリスト',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagsController.update_body' },
)

export type ApiV1EmployeesAttendanceTagsControllerUpdateBody = Static<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = Type.Object(
  {
    employee_attendance_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
    ),
    employee_attendance_mins_tags: Type.Optional(
      Type.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagsController.update_response' },
)

export type ApiV1EmployeesAttendanceTagsControllerUpdateResponse = Static<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummarySchema = Type.Object(
  {
    attendance_tag: Type.Object({
      id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勤怠タグID',
        examples: [1],
      }),
      company_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '事業所ID',
        examples: [1],
      }),
      name: Type.String({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
      description: Type.String({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
      max_amount: Type.Integer({
        minimum: 1,
        maximum: 999,
        description: '勤怠タグ回数上限',
        examples: [1],
      }),
      published: Type.Boolean({ description: '勤怠タグ公開ステータス', examples: [true] }),
      is_employee_usable: Type.Boolean({
        description: '対象従業員が利用可能かどうか',
        examples: [true],
      }),
    }),
    amount: Type.Integer({
      minimum: 0,
      maximum: 99999,
      description: '勤怠タグ回数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSummary' },
)

export type ApiV1EmployeesAttendanceTagSummary = Static<
  typeof ApiV1EmployeesAttendanceTagSummarySchema
>

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = Type.Object(
  {
    attendance_mins_tag: Type.Object({
      id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勤怠タグID',
        examples: [1],
      }),
      company_id: Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '事業所ID',
        examples: [1],
      }),
      name: Type.String({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
      description: Type.String({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
      input_unit_mins: Type.Union(
        [
          Type.Literal(1),
          Type.Literal(5),
          Type.Literal(10),
          Type.Literal(15),
          Type.Literal(30),
          Type.Literal(60),
        ],
        { description: '時間数入力単位（分）', examples: [15] },
      ),
      max_mins: Type.Integer({
        minimum: 1,
        maximum: 5999,
        description: '時間数上限（分）',
        examples: [180],
      }),
      published: Type.Boolean({ description: '勤怠タグ公開ステータス', examples: [true] }),
      is_employee_usable: Type.Boolean({
        description: '対象従業員が利用可能かどうか',
        examples: [true],
      }),
    }),
    mins: Type.Integer({
      minimum: 0,
      maximum: 44640,
      description: '勤怠タグ時間数（分）',
      examples: [60],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceMinsTagSummary' },
)

export type ApiV1EmployeesAttendanceMinsTagSummary = Static<
  typeof ApiV1EmployeesAttendanceMinsTagSummarySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = Type.Object(
  {
    employee_attendance_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceTagSummarySchema),
    ),
    employee_attendance_mins_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSummariesController.show_response' },
)

export type ApiV1EmployeesAttendanceTagSummariesControllerShowResponse = Static<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = Type.Object(
  {
    attendance_tag_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勤怠タグID',
      examples: [1],
    }),
    amount: Type.Integer({
      minimum: 0,
      maximum: 99999,
      description: '勤怠タグ回数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer' },
)

export type ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = Type.Object(
  {
    attendance_tag_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勤怠タグID',
      examples: [1],
    }),
    mins: Type.Integer({
      minimum: 0,
      maximum: 44640,
      description: '勤怠タグ時間数（分）',
      examples: [60],
    }),
  },
  { ref: 'ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer' },
)

export type ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    employee_attendance_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema, {
        description: '更新対象の勤怠タグサマリのリスト',
      }),
    ),
    employee_attendance_mins_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema, {
        description: '更新対象の時間数タグサマリのリスト',
      }),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSummariesController.update_body' },
)

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody = Static<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = Type.Object(
  {
    employee_attendance_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceTagSummarySchema),
    ),
    employee_attendance_mins_tag_summaries: Type.Optional(
      Type.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
    ),
  },
  { ref: 'ApiV1EmployeesAttendanceTagSummariesController.update_response' },
)

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema
>

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = Type.Object(
  {
    group_memberships: Type.Array(
      Type.Object({
        id: Type.Integer({ description: 'グループ所属ID', examples: [1] }),
        start_date: Type.String({
          format: 'date',
          description: '開始日',
          examples: ['2000-01-01'],
        }),
        end_date: Type.Union([
          Type.String({ format: 'date', description: '終了日', examples: ['2020-01-01'] }),
          Type.Null(),
        ]),
        boss_id: Type.Optional(
          Type.Union([Type.Integer({ description: '上司ID', examples: [1] }), Type.Null()]),
        ),
        main_duty: Type.Union(
          [Type.Literal('unspecified'), Type.Literal('sub_duty'), Type.Literal('main_duty')],
          { description: '主務', examples: ['main_duty'] },
        ),
        group_id: Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '部門ID',
          examples: [10],
        }),
        group_code: Type.String({ description: '部門コード', examples: ['group2'] }),
        group_name: Type.String({ description: '部門名称', examples: ['営業部'] }),
        position_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description: '役職ID',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        position_code: Type.Optional(
          Type.Union([
            Type.String({ description: '役職コード', examples: ['position1'] }),
            Type.Null(),
          ]),
        ),
        position_name: Type.Optional(
          Type.Union([Type.String({ description: '役職名称', examples: ['部長'] }), Type.Null()]),
        ),
      }),
    ),
    total_count: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1EmployeesGroupMembershipsIndexSerializer' },
)

export type ApiV1EmployeesGroupMembershipsIndexSerializer = Static<
  typeof ApiV1EmployeesGroupMembershipsIndexSerializerSchema
>

export const ApiV1AllowanceSerializerSchema = Type.Object(
  {
    id: Type.Integer({ description: 'その他手当ID' }),
    company_id: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
    name: Type.String({ description: 'その他手当名' }),
    description: Type.Optional(Type.Union([Type.String({ description: '説明' }), Type.Null()])),
    frequency: Type.Union(
      [Type.Literal('salary_this_month'), Type.Literal('salary_monthly'), Type.Literal('bonus')],
      { description: '支給タイミング' },
    ),
    calc_type: Type.Union(
      [
        Type.Literal('fixed'),
        Type.Literal('variable'),
        Type.Literal('custom'),
        Type.Literal('attendance_day_tag'),
        Type.Literal('attendance_time_tag'),
      ],
      { description: '計算タイプ' },
    ),
    is_active: Type.Boolean({ description: '表示状態' }),
    amount: Type.Optional(
      Type.Union([Type.Integer({ description: '金額（変動手当の場合はnull）' }), Type.Null()]),
    ),
    amount_source: Type.Union(
      [
        Type.Literal('direct'),
        Type.Literal('system_overtime_charge'),
        Type.Literal('system_deduction_charge'),
      ],
      { description: '金額ソース' },
    ),
    is_daily_prorated: Type.Boolean({
      description: '日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）',
    }),
    formula_element: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('num_absences'),
            Type.Literal('num_paid_holidays'),
            Type.Literal('num_total_workdays'),
            Type.Literal('num_work_days_with_early_leaving'),
            Type.Literal('num_work_days_with_lateness'),
            Type.Literal('total_excess_statutory_work_mins'),
            Type.Literal('total_holiday_work_mins'),
            Type.Literal('total_lateness_and_early_leaving_mins'),
            Type.Literal('total_latenight_work_mins'),
            Type.Literal('total_normal_work_mins'),
            Type.Literal('total_overtime_work_mins'),
            Type.Literal('total_prescribed_holiday_work_mins'),
            Type.Literal('total_work_mins'),
            Type.Literal('company_profile_custom_field'),
            Type.Literal('attendance_tag_total_count'),
            Type.Literal('attendance_tag_assigned_days'),
            Type.Literal('attendance_tag_total_excess_statutory_work_mins'),
            Type.Literal('attendance_tag_total_prescribed_holiday_work_mins'),
            Type.Literal('attendance_tag_total_holiday_work_mins'),
            Type.Literal('attendance_tag_total_latenight_work_mins'),
            Type.Literal('attendance_tag_total_normal_work_mins'),
            Type.Literal('attendance_tag_total_overtime_work_mins'),
            Type.Literal('attendance_tag_total_work_mins'),
          ],
          {
            description:
              '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
            deprecated: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    formula_element_code: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('num_absences'),
            Type.Literal('num_paid_holidays'),
            Type.Literal('num_total_workdays'),
            Type.Literal('num_work_days_with_early_leaving'),
            Type.Literal('num_work_days_with_lateness'),
            Type.Literal('total_overtime_within_statutory_work_mins'),
            Type.Literal('total_holiday_work_mins'),
            Type.Literal('total_lateness_and_early_leaving_mins'),
            Type.Literal('total_latenight_work_mins'),
            Type.Literal('total_normal_work_mins'),
            Type.Literal('total_overtime_excess_statutory_work_mins'),
            Type.Literal('total_prescribed_holiday_work_mins'),
            Type.Literal('total_work_mins'),
            Type.Literal('company_profile_custom_field'),
            Type.Literal('attendance_tag_total_count'),
            Type.Literal('attendance_tag_assigned_days'),
            Type.Literal('attendance_tag_total_overtime_within_statutory_work_mins'),
            Type.Literal('attendance_tag_total_prescribed_holiday_work_mins'),
            Type.Literal('attendance_tag_total_holiday_work_mins'),
            Type.Literal('attendance_tag_total_latenight_work_mins'),
            Type.Literal('attendance_tag_total_normal_work_mins'),
            Type.Literal('attendance_tag_total_overtime_excess_statutory_work_mins'),
            Type.Literal('attendance_tag_total_work_mins'),
          ],
          {
            description:
              '計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）',
          },
        ),
        Type.Null(),
      ]),
    ),
    round_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('round'), Type.Literal('floor'), Type.Literal('ceil')], {
          description: '端数処理（calc_typeがfixedの場合はnull）',
        }),
        Type.Null(),
      ]),
    ),
    rate_multiplier: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
        }),
        Type.Null(),
      ]),
    ),
    company_profile_custom_field_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'カスタム項目ID（calc_typeがcustomの場合のみ）' }),
        Type.Null(),
      ]),
    ),
    attendance_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）',
        }),
        Type.Null(),
      ]),
    ),
    is_affect_income_tax: Type.Boolean({ description: '所得税の計算に含める' }),
    is_affect_employment_insurance: Type.Boolean({ description: '社会保険料の計算に含める' }),
    is_affect_labor_insurance: Type.Boolean({ description: '労働保険料の計算に含める' }),
    is_affect_overtime_wage_base: Type.Boolean({
      description: '割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
    }),
    is_affect_attendance_deduction_base: Type.Boolean({
      description: '勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）',
    }),
    is_affect_fixed_wage: Type.Boolean({
      description: '固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
    }),
  },
  { ref: 'ApiV1AllowanceSerializer' },
)

export type ApiV1AllowanceSerializer = Static<typeof ApiV1AllowanceSerializerSchema>

export const ApiV1AllowancesIndexResponseSchema = Type.Object(
  {
    allowances: Type.Array(ApiV1AllowanceSerializerSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1AllowancesIndexResponse' },
)

export type ApiV1AllowancesIndexResponse = Static<typeof ApiV1AllowancesIndexResponseSchema>

export const ApiV1AllowanceResponseSchema = Type.Object(
  { allowance: ApiV1AllowanceSerializerSchema },
  { ref: 'ApiV1AllowanceResponse' },
)

export type ApiV1AllowanceResponse = Static<typeof ApiV1AllowanceResponseSchema>

export const ApiV1DeductionSerializerSchema = Type.Object(
  {
    id: Type.Integer({ description: '控除ID' }),
    company_id: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
    name: Type.String({ description: '控除名' }),
    description: Type.Optional(Type.Union([Type.String({ description: '説明' }), Type.Null()])),
    frequency: Type.Union(
      [Type.Literal('salary_this_month'), Type.Literal('salary_monthly'), Type.Literal('bonus')],
      { description: '控除タイミング' },
    ),
    calc_type: Type.Union([Type.Literal('fixed'), Type.Literal('attendance_day_tag')], {
      description: '計算タイプ',
    }),
    is_active: Type.Boolean({ description: '表示状態' }),
    amount: Type.Union([Type.Integer({ description: '金額' }), Type.Null()]),
    is_affect_income_tax: Type.Boolean({ description: '所得税の計算に含める' }),
    attendance_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '勤怠タグID（calc_typeがattendance_day_tagの場合のみ）' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiV1DeductionSerializer' },
)

export type ApiV1DeductionSerializer = Static<typeof ApiV1DeductionSerializerSchema>

export const ApiV1DeductionsIndexResponseSchema = Type.Object(
  {
    deductions: Type.Array(ApiV1DeductionSerializerSchema),
    total_count: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '合計件数',
      examples: [1],
    }),
  },
  { ref: 'ApiV1DeductionsIndexResponse' },
)

export type ApiV1DeductionsIndexResponse = Static<typeof ApiV1DeductionsIndexResponseSchema>

export const ApiV1DeductionResponseSchema = Type.Object(
  { deduction: ApiV1DeductionSerializerSchema },
  { ref: 'ApiV1DeductionResponse' },
)

export type ApiV1DeductionResponse = Static<typeof ApiV1DeductionResponseSchema>

export const ApiV1DeductionCreateRequestSerializerSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 240,
      description: '控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可',
    }),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 255, description: '説明。最大255文字' }), Type.Null()]),
    ),
    frequency: Type.Union(
      [Type.Literal('salary_this_month'), Type.Literal('salary_monthly'), Type.Literal('bonus')],
      { description: '控除タイミング' },
    ),
    calc_type: Type.Literal('fixed', { description: '計算タイプ' }),
    amount: Type.Integer({
      minimum: -99999999,
      maximum: 99999999,
      description: '金額。-100,000,000 より大きく 100,000,000 未満',
    }),
    is_affect_income_tax: Type.Boolean({ description: '所得税の計算に含める' }),
  },
  { ref: 'ApiV1DeductionCreateRequestSerializer' },
)

export type ApiV1DeductionCreateRequestSerializer = Static<
  typeof ApiV1DeductionCreateRequestSerializerSchema
>

export const ApiV1DeductionsControllerCreateBodySchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '事業所ID' }),
    deduction: ApiV1DeductionCreateRequestSerializerSchema,
  },
  { ref: 'ApiV1DeductionsController.create_body' },
)

export type ApiV1DeductionsControllerCreateBody = Static<
  typeof ApiV1DeductionsControllerCreateBodySchema
>

export const ApiV1AllowanceCreateRequestSerializerSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 240,
      description:
        'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
    }),
    description: Type.Optional(
      Type.Union([Type.String({ maxLength: 255, description: '説明。最大255文字' }), Type.Null()]),
    ),
    frequency: Type.Union([Type.Literal('salary_this_month'), Type.Literal('salary_monthly')], {
      description: '支給タイミング（bonus は指定不可）',
    }),
    calc_type: Type.Literal('fixed', { description: '計算タイプ（fixed のみ対応）' }),
    amount_source: Type.Literal('direct', { description: '金額ソース（direct のみ対応）' }),
    amount: Type.Integer({
      minimum: -99999999,
      maximum: 99999999,
      description: '金額。-100,000,000 より大きく 100,000,000 未満',
    }),
    is_daily_prorated: Type.Optional(
      Type.Boolean({ description: '日割り計算対象フラグ（デフォルト false）' }),
    ),
    is_affect_income_tax: Type.Optional(
      Type.Boolean({ description: '所得税の計算に含める（デフォルト true）' }),
    ),
    is_affect_employment_insurance: Type.Optional(
      Type.Boolean({ description: '社会保険料の計算に含める（デフォルト true）' }),
    ),
    is_affect_labor_insurance: Type.Optional(
      Type.Boolean({ description: '労働保険料の計算に含める（デフォルト true）' }),
    ),
    is_affect_overtime_wage_base: Type.Optional(
      Type.Boolean({ description: '割増賃金の計算に含める（デフォルト true）' }),
    ),
    is_affect_attendance_deduction_base: Type.Optional(
      Type.Boolean({ description: '勤怠控除の基礎に含める（デフォルト true）' }),
    ),
    is_affect_fixed_wage: Type.Optional(
      Type.Boolean({ description: '固定的賃金の計算に含める（デフォルト true）' }),
    ),
  },
  { ref: 'ApiV1AllowanceCreateRequestSerializer' },
)

export type ApiV1AllowanceCreateRequestSerializer = Static<
  typeof ApiV1AllowanceCreateRequestSerializerSchema
>

export const ApiV1AllowancesControllerCreateBodySchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '事業所ID' }),
    allowance: ApiV1AllowanceCreateRequestSerializerSchema,
  },
  { ref: 'ApiV1AllowancesController.create_body' },
)

export type ApiV1AllowancesControllerCreateBody = Static<
  typeof ApiV1AllowancesControllerCreateBodySchema
>

export const ApiV1EmployeesAllowanceRuleSerializerSchema = Type.Object(
  {
    id: Type.Integer({ description: '従業員手当ID' }),
    employee_id: Type.Integer({ description: '従業員ID' }),
    allowance_id: Type.Integer({ description: '手当ID' }),
    allowance_name: Type.String({ description: '手当名' }),
    amount: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）',
        }),
        Type.Null(),
      ]),
    ),
    frequency: Type.Union(
      [Type.Literal('salary_this_month'), Type.Literal('salary_monthly'), Type.Literal('bonus')],
      { description: '支給タイミング' },
    ),
    calc_type: Type.Union(
      [
        Type.Literal('fixed'),
        Type.Literal('variable'),
        Type.Literal('custom'),
        Type.Literal('attendance_day_tag'),
        Type.Literal('attendance_time_tag'),
      ],
      { description: '計算タイプ' },
    ),
  },
  { ref: 'ApiV1EmployeesAllowanceRuleSerializer' },
)

export type ApiV1EmployeesAllowanceRuleSerializer = Static<
  typeof ApiV1EmployeesAllowanceRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleSerializerSchema = Type.Object(
  {
    id: Type.Integer({ description: '従業員控除ID' }),
    employee_id: Type.Integer({ description: '従業員ID' }),
    deduction_id: Type.Integer({ description: '控除ID' }),
    deduction_name: Type.String({ description: '控除名' }),
    amount: Type.Optional(Type.Integer({ description: '控除の金額' })),
    frequency: Type.Union(
      [Type.Literal('salary_this_month'), Type.Literal('salary_monthly'), Type.Literal('bonus')],
      { description: '控除タイミング' },
    ),
    calc_type: Type.Union([Type.Literal('fixed'), Type.Literal('attendance_day_tag')], {
      description: '計算タイプ',
    }),
  },
  { ref: 'ApiV1EmployeesDeductionRuleSerializer' },
)

export type ApiV1EmployeesDeductionRuleSerializer = Static<
  typeof ApiV1EmployeesDeductionRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = Type.Object(
  {
    deduction_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '控除ID',
      examples: [1],
    }),
    amount: Type.Integer({
      minimum: -99999999,
      maximum: 99999999,
      description: '金額（数値のみ）',
      examples: [30000],
    }),
  },
  { ref: 'ApiV1EmployeesDeductionRuleUpdateRequestSerializer' },
)

export type ApiV1EmployeesDeductionRuleUpdateRequestSerializer = Static<
  typeof ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID',
      examples: [1],
    }),
    year: Type.Integer({ minimum: 2000, maximum: 2100, description: '対象年', examples: [2024] }),
    month: Type.Integer({ minimum: 1, maximum: 12, description: '対象月', examples: [6] }),
    employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
  },
  { ref: 'ApiV1EmployeesDeductionRulesController.update_body' },
)

export type ApiV1EmployeesDeductionRulesControllerUpdateBody = Static<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = Type.Object(
  { employee_deduction_rule: Type.Optional(ApiV1EmployeesDeductionRuleSerializerSchema) },
  { ref: 'ApiV1EmployeesDeductionRulesController.update_response' },
)

export type ApiV1EmployeesDeductionRulesControllerUpdateResponse = Static<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema
>

export const ErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [400] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(Type.String({ examples: ['リクエストの形式が不正です。'] })),
          ),
        }),
      ),
    ),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const UnauthorizedErrorSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['ログインをしてください。'] })),
    messages: Type.Optional(Type.String()),
  },
  { ref: 'unauthorizedError' },
)

export type UnauthorizedError = Static<typeof UnauthorizedErrorSchema>

export const ForbiddenErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [403] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(Type.String({ examples: ['アクセス権限がありません。'] })),
          ),
        }),
      ),
    ),
  },
  { ref: 'forbiddenError' },
)

export type ForbiddenError = Static<typeof ForbiddenErrorSchema>

export const AccessDeniedErrorSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ examples: ['access_denied'] })),
    message: Type.Optional(Type.String({ examples: ['アクセスする権限がありません'] })),
    code: Type.Optional(Type.String({ examples: ['expired_access_token'] })),
  },
  { ref: 'accessDeniedError' },
)

export type AccessDeniedError = Static<typeof AccessDeniedErrorSchema>

export const NotfoundErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [404] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String({ examples: ['not_found'] })),
          messages: Type.Optional(
            Type.Array(Type.String({ examples: ['存在しないか既に削除されたレコードです。'] })),
          ),
        }),
      ),
    ),
  },
  { ref: 'notfoundError' },
)

export type NotfoundError = Static<typeof NotfoundErrorSchema>

export const InternalServerErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [500] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String({ examples: ['internal_server_error'] })),
          messages: Type.Optional(
            Type.Array(
              Type.String({
                examples: [
                  'エラーが発生しました。再試行しても解消しない場合は、サポートセンターまでご連絡ください。',
                ],
              }),
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'internalServerError' },
)

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const BearerSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }
