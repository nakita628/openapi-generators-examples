import { t } from 'elysia'

export const ApiV1EmployeeUpdateRequestSerializerSchema = t.Object({
  num: t.Optional(
    t.String({
      maxLength: 255,
      example: 'A-001',
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
    }),
  ),
  display_name: t.Optional(
    t.String({
      maxLength: 255,
      example: '山田 太郎',
      description:
        '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
    }),
  ),
  base_pension_num: t.Optional(
    t.String({
      maxLength: 10,
      example: '1111111111',
      description: '基礎年金番号 数値文字列10桁固定長 例: 1111111111',
    }),
  ),
  employment_insurance_reference_number: t.Optional(
    t.String({
      maxLength: 11,
      example: '11111111111',
      description:
        '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
    }),
  ),
  birth_date: t.Date({ example: '2000-01-01', description: '生年月日 null不可' }),
  entry_date: t.Date({ example: '2021-04-01', description: '入社日 null不可' }),
  retire_date: t.Optional(
    t.Union([
      t.Date({
        example: '2022-03-31',
        description:
          '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
      }),
      t.Null(),
    ]),
  ),
  company_reference_date_rule_name: t.Optional(
    t.String({
      maxLength: 15,
      example: '当月締め翌月払い',
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
    }),
  ),
})

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = t.Object({
  name: t.Optional(t.String({ description: '項目名' })),
  time: t.Optional(t.String({ description: '時間' })),
  amount: t.Optional(t.String({ description: '控除額' })),
})

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema = t.Object({
  name: t.Optional(t.String({ description: '項目名' })),
  amount: t.Optional(t.String({ description: '金額' })),
})

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = t.Object({
  name: t.Optional(t.String({ example: '時間外労働', description: '項目名' })),
  time: t.Optional(
    t.Union([
      t.String({
        example: '60.0',
        description: '時間(単位: 分)。固定残業代の場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(t.String({ example: '1000.0', description: '手当金額' })),
  code: t.Optional(
    t.Union([
      t.String({
        example: '12345abcde',
        description: 'コード（事業所毎に設定可能な小文字英数最大10桁のコード）',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1EmployeeCreateRequestSerializerSchema = t.Object({
  num: t.Optional(
    t.String({
      maxLength: 255,
      example: 'A-001',
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
    }),
  ),
  working_hours_system_name: t.Optional(
    t.String({
      maxLength: 30,
      example: '固定',
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
    }),
  ),
  company_reference_date_rule_name: t.Optional(
    t.String({
      maxLength: 15,
      example: '15日締め（当月25日払い）',
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
    }),
  ),
  last_name: t.String({
    maxLength: 255,
    example: '山田',
    description:
      '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
  }),
  first_name: t.String({
    maxLength: 255,
    example: '太郎',
    description:
      '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
  }),
  last_name_kana: t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ（必須）' }),
  first_name_kana: t.String({ maxLength: 255, example: 'タロウ', description: '名カナ（必須）' }),
  birth_date: t.Date({ example: '2000-01-01', description: '生年月日（必須）' }),
  entry_date: t.Date({ example: '2021-04-01', description: '入社日（必須）' }),
  pay_calc_type: t.Optional(
    t.UnionEnum(['monthly', 'daily', 'hourly'], {
      example: 'monthly',
      description:
        '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      default: undefined,
    }),
  ),
  pay_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 99999999,
      example: 220000,
      description:
        '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
    }),
  ),
  gender: t.Optional(
    t.UnionEnum(['unselected', 'male', 'female'], {
      example: 'male',
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      default: undefined,
    }),
  ),
  married: t.Optional(t.Boolean({ description: '配偶者の有無（デフォルト: false）' })),
  no_payroll_calculation: t.Optional(
    t.Boolean({
      example: true,
      description: '給与計算対象外の従業員情報を作成する場合はtrueを指定します',
      default: false,
    }),
  ),
})

export const ApiV1GroupMembershipSerializerSchema = t.Object({
  start_date: t.Optional(t.Date({ example: '2000-01-01', description: '開始日' })),
  end_date: t.Optional(t.Date({ example: '2020-01-01', description: '終了日' })),
  boss_id: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1, description: '上司ID' }),
      t.Null(),
    ]),
  ),
  main_duty: t.Optional(
    t.UnionEnum(['unspecified', 'sub_duty', 'main_duty'], {
      example: 'main_duty',
      description: '主務',
      default: undefined,
    }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 10,
      description: '部門ID',
    }),
  ),
  group_code: t.Optional(t.String({ example: 'group2', description: '部門コード' })),
  group_name: t.Optional(t.String({ example: '営業部', description: '部門名称' })),
  level: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
      description: '部門階層レベル',
    }),
  ),
  position_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: '役職ID',
      }),
      t.Null(),
    ]),
  ),
  position_code: t.Optional(
    t.Union([t.String({ example: 'position1', description: '役職コード' }), t.Null()]),
  ),
  position_name: t.Optional(
    t.Union([t.String({ example: '部長', description: '役職名称' }), t.Null()]),
  ),
  parent_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: '親部門ID',
      }),
      t.Null(),
    ]),
  ),
  parent_group_code: t.Optional(
    t.Union([t.String({ example: 'group1', description: '親部門コード' }), t.Null()]),
  ),
  parent_group_name: t.Optional(
    t.Union([t.String({ example: '営業統括', description: '親部門名称' }), t.Null()]),
  ),
})

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '給与明細ID',
    }),
  ),
  company_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
  ),
  employee_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  employee_name: t.Optional(t.String({ description: '従業員の姓名' })),
  employee_display_name: t.Optional(t.String({ description: '従業員の表示名' })),
  employee_num: t.Optional(t.String({ description: '従業員番号' })),
  pay_date: t.Optional(t.Date({ description: '支払日' })),
  start_date: t.Optional(t.Date({ description: '給与計算開始日（固定給）' })),
  closing_date: t.Optional(t.Date({ description: '給与計算締日（固定給）' })),
  variable_pay_start_date: t.Optional(
    t.Date({
      description: '給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間',
    }),
  ),
  variable_pay_closing_date: t.Optional(t.Date({ description: '給与計算締日（変動給）' })),
  fixed: t.Optional(t.Boolean({ description: '給与明細が確定されているかどうか' })),
  calc_status: t.Optional(
    t.String({
      description:
        '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
    }),
  ),
  calculated_at: t.Optional(
    t.Union([t.Date({ description: '計算状況ステータスの更新日' }), t.Null()]),
  ),
  pay_calc_type: t.Optional(
    t.UnionEnum(['monthly', 'daily', 'hourly', ''], {
      example: 'monthly',
      description: '給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中',
      default: undefined,
    }),
  ),
  board_member_remuneration_amount: t.Optional(
    t.Union([t.String({ description: '役員報酬' }), t.Null()]),
  ),
  basic_pay_amount: t.Optional(t.Union([t.String({ description: '基本給' }), t.Null()])),
  work_days: t.Optional(t.Union([t.String({ description: '労働日数' }), t.Null()])),
  normal_work_time: t.Optional(
    t.Union([t.String({ description: '労働時間のうち、所定労働時間に該当するもの' }), t.Null()]),
  ),
  normal_work_days: t.Optional(t.Union([t.String({ description: '所定労働出勤日数' }), t.Null()])),
  work_mins_by_paid_holiday: t.Optional(
    t.Union([t.String({ description: '有給休暇時間数' }), t.Null()]),
  ),
  num_paid_holidays: t.Optional(t.Union([t.String({ description: '有給日数' }), t.Null()])),
  is_board_member: t.Optional(t.Boolean({ description: '役員かどうか' })),
  total_attendance_deduction_amount: t.Optional(
    t.Union([t.String({ description: '勤怠控除額合計' }), t.Null()]),
  ),
  total_allowance_amount: t.Optional(
    t.Union([t.String({ description: '支給手当額合計' }), t.Null()]),
  ),
  total_deduction_amount: t.Optional(t.Union([t.String({ description: '控除額合計' }), t.Null()])),
  total_deduction_employer_share: t.Optional(
    t.Union([
      t.String({ description: '法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）' }),
      t.Null(),
    ]),
  ),
  net_payment_amount: t.Optional(
    t.Union([t.String({ description: '差引支給額(手取り額)' }), t.Null()]),
  ),
  gross_payment_amount: t.Optional(
    t.Union([t.String({ description: '総支給額(額面)' }), t.Null()]),
  ),
  total_worked_days_count: t.Optional(
    t.Union([t.String({ description: '平日と休日の合計労働日数（日給用）' }), t.Null()]),
  ),
  total_taxable_payment_amount: t.Optional(
    t.Union([t.String({ description: '課税対象支給額' }), t.Null()]),
  ),
  total_expense_amount: t.Optional(t.Union([t.String({ description: '総経費精算額' }), t.Null()])),
  total_transfer_amount: t.Optional(t.Union([t.String({ description: '総振込額' }), t.Null()])),
  total_annual_payment_amount: t.Optional(
    t.Union([t.String({ description: '課税支給累計額' }), t.Null()]),
  ),
  payments: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
      description: '支給項目（基本給、残業代、通勤手当等）',
    }),
  ),
  deductions: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
      description: '控除項目（健康保険、厚生年金、雇用保険等）',
    }),
  ),
  deductions_employer_share: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
      description: '法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）',
    }),
  ),
  attendances: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema, {
      description: '勤怠控除項目（遅刻早退控除、欠勤控除等）',
    }),
  ),
  overtime_pays: t.Optional(
    t.Union([
      t.Array(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema, {
        description: '時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)',
      }),
      t.Null(),
    ]),
  ),
  remark: t.Optional(t.Union([t.String({ description: '備考' }), t.Null()])),
})

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '給与明細備考ID',
    }),
  ),
  employee_payroll_statement_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '給与明細ID',
    }),
  ),
  body: t.Optional(t.String({ description: '備考本文' })),
})

export const ApiV1HolidaysAndHoursSerializerSchema = t.Object({
  days: t.Optional(t.Number({ format: 'float', description: '日数 0.5は半休を表す' })),
  hours: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '時間数',
    }),
  ),
})

export const ApiV1EmployeesProfileRuleSerializerSchema = t.Union([
  t.Object({
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    company_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '事業所ID',
      }),
    ),
    employee_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '従業員ID',
      }),
    ),
    last_name: t.Optional(t.String({ description: '姓' })),
    first_name: t.Optional(t.String({ description: '名' })),
    last_name_kana: t.Optional(t.String({ description: '姓カナ' })),
    first_name_kana: t.Optional(t.String({ description: '名カナ' })),
    zipcode1: t.Optional(
      t.Union([t.String({ example: '000', description: '住民票住所の郵便番号1' }), t.Null()]),
    ),
    zipcode2: t.Optional(
      t.Union([t.String({ example: '0000', description: '住民票住所の郵便番号2' }), t.Null()]),
    ),
    prefecture_code: t.Optional(
      t.Union([
        t.Integer({
          minimum: -1,
          maximum: 46,
          example: 4,
          description:
            '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        }),
        t.Null(),
      ]),
    ),
    address: t.Optional(
      t.Union([t.String({ description: '住民票住所の市区町村以降の住所' }), t.Null()]),
    ),
    address_kana: t.Optional(t.String({ description: '住民票住所の市区町村以降の住所カナ' })),
    phone1: t.Optional(
      t.Union([
        t.String({
          example: '000',
          description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
        }),
        t.Null(),
      ]),
    ),
    phone2: t.Optional(
      t.Union([
        t.String({
          example: '0000',
          description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
        }),
        t.Null(),
      ]),
    ),
    phone3: t.Optional(
      t.Union([
        t.String({
          example: '0000',
          description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
        }),
        t.Null(),
      ]),
    ),
    residential_zipcode1: t.Optional(
      t.Union([t.String({ example: '000', description: '現住所の郵便番号１' }), t.Null()]),
    ),
    residential_zipcode2: t.Optional(
      t.Union([t.String({ example: '0000', description: '現住所の郵便番号２' }), t.Null()]),
    ),
    residential_prefecture_code: t.Optional(
      t.Union([
        t.Integer({
          minimum: -1,
          maximum: 46,
          example: 4,
          description:
            '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        }),
        t.Null(),
      ]),
    ),
    residential_address: t.Optional(t.Union([t.String({ description: '現住所の住所' }), t.Null()])),
    residential_address_kana: t.Optional(
      t.Union([t.String({ description: '現住所の住所カナ' }), t.Null()]),
    ),
    employment_type: t.Optional(
      t.Union([
        t.String({
          description:
            '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String({ description: '肩書' }), t.Null()])),
    gender: t.Optional(
      t.UnionEnum(['unselected', 'male', 'female'], {
        example: 'male',
        description: '性別　unselected: 未選択, male: 男性, female: 女性',
        default: undefined,
      }),
    ),
    married: t.Optional(t.Boolean({ description: '配偶者の有無' })),
    is_working_student: t.Optional(t.Boolean({ description: '勤労学生かどうか' })),
    widow_type: t.Optional(
      t.String({
        description:
          '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
      }),
    ),
    disability_type: t.Optional(
      t.String({ description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者' }),
    ),
    email: t.Optional(
      t.Union([
        t.String({ maxLength: 255, example: 'test@example.com', description: 'メールアドレス' }),
        t.Null(),
      ]),
    ),
    householder_name: t.Optional(
      t.String({
        maxLength: 255,
        example: '山田 吾郎',
        description: '世帯主の名前 世帯主の続柄がmyselfの場合は空白',
      }),
    ),
    householder: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'myself',
            'husband',
            'wife',
            'father',
            'mother',
            'child',
            'senior_brother',
            'junior_brother',
            'senior_sister',
            'junior_sister',
            'grandchild',
            'grandfather',
            'grandmother',
            'father_in_law',
            'mother_in_law',
            'grandfather_in_law',
            'grandmother_in_law',
            'other',
          ],
          {
            example: 'father',
            description:
              '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = t.Union([
  t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '健康保険ルールID',
      }),
    ),
    company_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '事業所ID',
      }),
    ),
    employee_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '従業員ID',
      }),
    ),
    entried: t.Optional(t.Boolean({ description: '健康保険に加入しているかどうか' })),
    health_insurance_salary_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '給与計算時の健康保険料の計算方法',
        default: undefined,
      }),
    ),
    health_insurance_bonus_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '賞与計算時の健康保険料の計算方法',
        default: undefined,
      }),
    ),
    health_insurance_qualification_required: t.Optional(
      t.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
    ),
    manual_health_insurance_amount_of_employee_salary: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 8888,
          description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_employee_bonus: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 7777,
          description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_company_salary: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 6666.0001,
          description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_health_insurance_amount_of_company_bonus: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 5555.0001,
          description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    care_insurance_salary_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '給与計算時の介護保険料の計算方法',
        default: undefined,
      }),
    ),
    care_insurance_bonus_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '賞与計算時の介護保険料の計算方法',
        default: undefined,
      }),
    ),
    manual_care_insurance_amount_of_employee_salary: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 4444,
          description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_employee_bonus: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 3333,
          description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_company_salary: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 2222.0001,
          description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_care_insurance_amount_of_company_bonus: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 1111.0001,
          description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    child_support_fund_salary_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '給与計算時の子ども・子育て支援金の計算方法',
        default: undefined,
      }),
    ),
    child_support_fund_bonus_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '賞与計算時の子ども・子育て支援金の計算方法',
        default: undefined,
      }),
    ),
    manual_child_support_fund_amount_of_employee_salary: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 4000,
          description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_employee_bonus: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 3000,
          description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_company_salary: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 2000.0001,
          description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_child_support_fund_amount_of_company_bonus: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 1000.0001,
          description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    reference_num: t.Optional(
      t.Union([t.String({ description: '健康保険の被保険者整理番号' }), t.Null()]),
    ),
    standard_monthly_remuneration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '標準報酬月額',
      }),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = t.Union([
  t.Object({
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    child_allowance_contribution_bonus_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '賞与計算時の子ども・子育て拠出金の計算方法',
        default: undefined,
      }),
    ),
    child_allowance_contribution_salary_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '給与計算時の子ども・子育て拠出金の計算方法',
        default: undefined,
      }),
    ),
    company_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '事業所ID',
      }),
    ),
    employee_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '従業員ID',
      }),
    ),
    entried: t.Optional(t.Boolean({ description: '厚生年金保険に加入しているかどうか' })),
    manual_child_allowance_contribution_amount_bonus: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 111.0001,
          description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
        }),
        t.Null(),
      ]),
    ),
    manual_child_allowance_contribution_amount_salary: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 222.0001,
          description: '給与計算時の子ども・子育て拠出金の直接指定金額',
        }),
        t.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_company_bonus: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 333.0001,
          description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_company_salary: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: -999999999.9999,
          maximum: 999999999.9999,
          example: 444.0001,
          description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_employee_bonus: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 555,
          description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    manual_welfare_pension_insurance_amount_of_employee_salary: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -999999999,
          maximum: 999999999,
          example: 666,
          description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        }),
        t.Null(),
      ]),
    ),
    reference_num: t.Optional(
      t.Union([t.String({ description: '厚生年金保険の被保険者整理番号' }), t.Null()]),
    ),
    standard_monthly_remuneration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '標準報酬月額',
      }),
    ),
    welfare_pension_insurance_bonus_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '賞与計算時の厚生年金保険料の計算方法',
        default: undefined,
      }),
    ),
    welfare_pension_insurance_salary_calc_type: t.Optional(
      t.UnionEnum(['auto', 'manual'], {
        example: 'manual',
        description: '給与計算時の厚生年金保険料の計算方法',
        default: undefined,
      }),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeesDependentRuleSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '家族情報ルールID',
    }),
  ),
  company_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
  ),
  employee_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  last_name: t.Optional(t.String({ description: '姓' })),
  first_name: t.Optional(t.String({ description: '名' })),
  last_name_kana: t.Optional(t.Union([t.String({ description: '姓カナ' }), t.Null()])),
  first_name_kana: t.Optional(t.Union([t.String({ description: '名カナ' }), t.Null()])),
  gender: t.Optional(
    t.UnionEnum(['unselected', 'male', 'female'], {
      description: '性別　unselected: 未選択, male: 男性, female: 女性',
      default: undefined,
    }),
  ),
  relationship: t.Optional(
    t.String({
      description:
        '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    }),
  ),
  birth_date: t.Optional(t.Date({ description: '生年月日' })),
  residence_type: t.Optional(
    t.String({
      description: '同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    }),
  ),
  zipcode1: t.Optional(t.Union([t.String({ description: '住民票住所の郵便番号1' }), t.Null()])),
  zipcode2: t.Optional(t.Union([t.String({ description: '住民票住所の郵便番号2' }), t.Null()])),
  prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 46,
        example: 4,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      }),
      t.Null(),
    ]),
  ),
  address: t.Optional(
    t.Union([t.String({ description: '住民票住所の市区町村以降の住所' }), t.Null()]),
  ),
  address_kana: t.Optional(
    t.Union([t.String({ description: '住民票住所の市区町村以降の住所カナ' }), t.Null()]),
  ),
  base_pension_num: t.Optional(t.Union([t.String({ description: '基礎年金番号' }), t.Null()])),
  income: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '年間所得',
    }),
  ),
  annual_revenue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '年間収入',
    }),
  ),
  disability_type: t.Optional(
    t.String({
      description: '障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    }),
  ),
  occupation: t.Optional(t.Union([t.String({ description: '職業' }), t.Null()])),
  annual_remittance_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '一年間の送金額',
    }),
  ),
  employment_insurance_receive_status: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'unselected',
          'receiving_employment_insurance',
          'not_receiving_employment_insurance',
          'pending_employment_insurance',
        ],
        {
          description:
            '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  employment_insurance_receives_from: t.Optional(
    t.Union([
      t.Date({
        description:
          '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      }),
      t.Null(),
    ]),
  ),
  health_insurance_qualification_required: t.Optional(
    t.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
  phone_type: t.Optional(
    t.Union([
      t.UnionEnum(['unselected', 'home', 'office', 'mobile', 'other'], {
        description:
          '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  phone1: t.Optional(
    t.Union([
      t.String({ example: '000', description: '電話番号1（先頭番号、例:03-1111-222x の03部分）' }),
      t.Null(),
    ]),
  ),
  phone2: t.Optional(
    t.Union([
      t.String({
        example: '0000',
        description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
      }),
      t.Null(),
    ]),
  ),
  phone3: t.Optional(
    t.Union([
      t.String({
        example: '0000',
        description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
      }),
      t.Null(),
    ]),
  ),
  social_insurance_and_tax_dependent: t.Optional(
    t.String({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
    }),
  ),
  social_insurance_dependent_acquisition_date: t.Optional(
    t.Union([t.Date({ description: '社会保険の扶養加入日' }), t.Null()]),
  ),
  social_insurance_dependent_acquisition_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ],
      {
        description:
          '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        default: undefined,
      },
    ),
  ),
  social_insurance_other_dependent_acquisition_reason: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: '社会保険のその他の扶養加入理由' }),
      t.Null(),
    ]),
  ),
  social_insurance_dependent_disqualification_date: t.Optional(
    t.Union([t.Date({ description: '社会保険の扶養喪失日' }), t.Null()]),
  ),
  social_insurance_dependent_disqualification_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ],
      {
        description:
          '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        default: undefined,
      },
    ),
  ),
  social_insurance_other_dependent_disqualification_reason: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: '社会保険のその他の扶養喪失理由' }),
      t.Null(),
    ]),
  ),
  tax_dependent_acquisition_date: t.Optional(
    t.Union([t.Date({ description: '税扶養の加入日' }), t.Null()]),
  ),
  tax_dependent_acquisition_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ],
      {
        description:
          '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        default: undefined,
      },
    ),
  ),
  tax_other_dependent_acquisition_reason: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '税扶養のその他の加入理由' }), t.Null()]),
  ),
  tax_dependent_disqualification_date: t.Optional(
    t.Union([t.Date({ description: '税扶養の喪失日' }), t.Null()]),
  ),
  tax_dependent_disqualification_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ],
      {
        description:
          '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        default: undefined,
      },
    ),
  ),
  tax_other_dependent_disqualification_reason: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '税扶養のその他の喪失理由' }), t.Null()]),
  ),
  non_resident_dependents_reason: t.Optional(
    t.UnionEnum(
      ['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'],
      {
        description:
          '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
        default: undefined,
      },
    ),
  ),
})

export const ApiV1EmployeesBankAccountRuleSerializerSchema = t.Union([
  t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '銀行口座ルールID',
      }),
    ),
    company_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '事業所ID',
      }),
    ),
    employee_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '従業員ID',
      }),
    ),
    bank_name: t.Optional(t.Union([t.String({ description: '金融機関名' }), t.Null()])),
    bank_name_kana: t.Optional(t.Union([t.String({ description: '金融機関名カナ' }), t.Null()])),
    bank_code: t.Optional(t.Union([t.String({ description: '金融機関コード' }), t.Null()])),
    branch_name: t.Optional(t.Union([t.String({ description: '支店名' }), t.Null()])),
    branch_name_kana: t.Optional(t.Union([t.String({ description: '支店名カナ' }), t.Null()])),
    branch_code: t.Optional(t.Union([t.String({ description: '支店コード' }), t.Null()])),
    account_number: t.Optional(t.Union([t.String({ description: '口座番号' }), t.Null()])),
    account_name: t.Optional(t.Union([t.String({ description: '口座名義カナ' }), t.Null()])),
    account_type: t.Optional(
      t.Union([
        t.String({
          description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeesBasicPayRuleSerializerSchema = t.Union([
  t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description: '従業員の基本給ID',
      }),
    ),
    company_id: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, description: '事業所ID' }),
    ),
    employee_id: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, description: '従業員ID' }),
    ),
    pay_calc_type: t.Optional(
      t.UnionEnum(['monthly', 'daily', 'hourly'], {
        description: '給与方式 monthly: 月給, daily: 日給, hourly: 時給',
        default: undefined,
      }),
    ),
    pay_amount: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 99999999, description: '基本給' }),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeeSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  company_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
  ),
  num: t.Optional(t.String({ description: '従業員番号' })),
  display_name: t.Optional(t.String({ description: '従業員名（表示名）' })),
  base_pension_num: t.Optional(t.Union([t.String({ description: '基礎年金番号' }), t.Null()])),
  employment_insurance_reference_number: t.Optional(
    t.String({ description: '被保険者番号（雇用保険）' }),
  ),
  birth_date: t.Optional(t.Date({ description: '生年月日' })),
  entry_date: t.Optional(t.Date({ description: '入社日' })),
  retire_date: t.Optional(t.Union([t.Date({ description: '退職日' }), t.Null()])),
  user_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
      }),
      t.Null(),
    ]),
  ),
  profile_rule: t.Optional(ApiV1EmployeesProfileRuleSerializerSchema),
  health_insurance_rule: t.Optional(ApiV1EmployeesHealthInsuranceRuleSerializerSchema),
  welfare_pension_insurance_rule: t.Optional(
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  ),
  dependent_rules: t.Optional(
    t.Array(ApiV1EmployeesDependentRuleSerializerSchema, { description: '家族情報' }),
  ),
  bank_account_rule: t.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema),
  basic_pay_rule: t.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema),
  payroll_calculation: t.Optional(
    t.Boolean({ example: true, description: '給与計算対象従業員の場合trueを返します' }),
  ),
  company_reference_date_rule_name: t.Optional(
    t.Union([
      t.String({
        example: '当月締め翌月払い',
        description: '締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1EmployeesIndexSerializerSchema = t.Object({
  employees: t.Optional(t.Array(ApiV1EmployeeSerializerSchema)),
  total_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '合計件数',
    }),
  ),
})

export const ApiV1GroupResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 3,
    description: '部門ID',
  }),
  code: t.Optional(
    t.Union([t.String({ maxLength: 255, example: 'group2', description: '部門コード' }), t.Null()]),
  ),
  name: t.String({ maxLength: 255, example: '営業部門', description: '部門名称' }),
  level: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 2,
    description: '部門階層レベル（数字が大きいほど階層が深いです。）',
  }),
  parent_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 2,
        description: '親部門ID',
      }),
      t.Null(),
    ]),
  ),
  parent_group_code: t.Optional(
    t.Union([
      t.String({ maxLength: 255, example: 'group1', description: '親部門コード' }),
      t.Null(),
    ]),
  ),
  parent_group_name: t.Optional(
    t.Union([
      t.String({ maxLength: 255, example: '営業統括', description: '親部門名称' }),
      t.Null(),
    ]),
  ),
})

export const ApiV1GroupsIndexResponseSchema = t.Object({
  groups: t.Array(ApiV1GroupResponseParamsSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1GroupCreateRequestParamsSchema = t.Object({
  code: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'group2',
        description: '部門コード（入力しない場合、空文字が入力されます。）',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 255,
    example: '営業部門',
    description: '部門名称（必須）',
  }),
  parent_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 2,
        description: '親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1GroupUpdateRequestParamsSchema = t.Object({
  code: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'group2',
        description: '部門コード（入力しない場合、空文字が入力されます。）',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ minLength: 1, maxLength: 255, example: '営業部門', description: '部門名称' }),
})

export const ApiV1PositionResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '役職ID',
  }),
  code: t.Optional(
    t.Union([
      t.String({ maxLength: 255, example: 'position1', description: '役職コード' }),
      t.Null(),
    ]),
  ),
  name: t.String({ maxLength: 255, example: '部長', description: '役職名称' }),
})

export const ApiV1PositionIndexResponseSchema = t.Object({
  positions: t.Array(ApiV1PositionResponseParamsSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1PositionRequestParamsSchema = t.Object({
  code: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'position1',
        description: '役職コード（入力しない場合、空文字が入力されます。）',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 255,
    example: '部長',
    description: '役職名称（必須）',
  }),
})

export const ApiV1EmployeeGroupMembershipSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '従業員ID',
    }),
  ),
  num: t.Optional(t.String({ example: 'A-001', description: '従業員番号' })),
  display_name: t.Optional(t.String({ example: '山田 太郎', description: '従業員名（表示名）' })),
  entry_date: t.Optional(t.Date({ example: '2021-04-01', description: '入社日' })),
  retire_date: t.Optional(
    t.Union([t.Date({ example: '2022-03-31', description: '退職日' }), t.Null()]),
  ),
  user_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
      }),
      t.Null(),
    ]),
  ),
  login_email: t.Optional(
    t.Union([
      t.String({
        example: 'example@example.com',
        description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
      }),
      t.Null(),
    ]),
  ),
  birth_date: t.Optional(t.Date({ example: '2000-01-01', description: '生年月日' })),
  gender: t.Optional(
    t.UnionEnum(['unselected', 'male', 'female'], {
      example: 'male',
      description: '性別　unselected: 未選択, male: 男性, female: 女性',
      default: undefined,
    }),
  ),
  payroll_calculation: t.Optional(
    t.Boolean({ example: true, description: '給与計算対象従業員の場合trueを返します' }),
  ),
  group_memberships: t.Optional(t.Array(ApiV1GroupMembershipSerializerSchema)),
})

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ example: '2022-02-01', description: '対象日' }),
  issue_date: t.Date({ description: '申請日' }),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
})

export const ApiV1ApprovalFlowLogsParamsSchema = t.Object({
  user_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '申請操作をしたユーザーのユーザーID',
    }),
  ),
  action: t.Optional(
    t.UnionEnum(['apply', 'approve', 'cancel', 'feedback'], {
      example: 'approve',
      description: '申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）',
      default: undefined,
    }),
  ),
  update_at: t.Optional(
    t.Date({ example: '2022-06-08T09:46:46.000+09:00', description: '申請操作をした日付時間' }),
  ),
})

export const ApiV1ApprovalFlowCommentsParamsSchema = t.Object({
  comment: t.String({ example: '確認しました。', description: 'コメント本文' }),
  user_id: t.Union([
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description:
        'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
    }),
    t.Null(),
  ]),
  posted_at: t.Date({
    example: '2022-06-08T09:46:46.000+09:00',
    description: 'コメントを書いた日付時間',
  }),
})

export const ApiV1MonthlyAttendanceResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ example: '2022-02-01', description: '対象日' }),
  issue_date: t.Date({ description: '申請日' }),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  approval_flow_route_id: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID',
  }),
  approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
  approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
  comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  current_round: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  }),
})

export const ApiV1PaidHolidayIndexResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  values: t.Array(
    t.Object({
      type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hourly'], {
        example: 'half',
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        default: undefined,
      }),
      start_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '12:00',
            description: '取得予定開始時間',
          }),
          t.Null(),
        ]),
      ),
      end_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '23:59',
            description: '取得予定終了時間',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
    example: 'half',
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    default: undefined,
  }),
  start_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description:
          '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      }),
      t.Null(),
    ]),
  ),
  end_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description:
          '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      }),
      t.Null(),
    ]),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1PaidHolidayResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  values: t.Array(
    t.Object({
      type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hourly'], {
        example: 'half',
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        default: undefined,
      }),
      start_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '12:00',
            description: '取得予定開始時間',
          }),
          t.Null(),
        ]),
      ),
      end_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '23:59',
            description: '取得予定終了時間',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  approval_flow_route_id: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID',
  }),
  approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
  approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
  comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  current_round: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const LegacyApiV1PaidHolidayResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
    example: 'half',
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    default: undefined,
  }),
  start_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description:
          '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      }),
      t.Null(),
    ]),
  ),
  end_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description:
          '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      }),
      t.Null(),
    ]),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  approval_flow_route_id: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID',
  }),
  approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
  approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
  comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  current_round: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1OvertimeWorkIndexResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  start_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '12:00',
      description: '取得予定開始時間（必須）',
    }),
  ),
  end_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '23:59',
      description: '取得予定終了時間（必須）',
    }),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
})

export const ApiV1OvertimeWorkResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  start_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '12:00',
      description: '取得予定開始時間（必須）',
    }),
  ),
  end_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '23:59',
      description: '取得予定終了時間（必須）',
    }),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  revoke_status: t.Union([
    t.UnionEnum(['revoking', 'revoked'], {
      example: null,
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      default: undefined,
    }),
    t.Null(),
  ]),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  approval_flow_route_id: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID',
  }),
  approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
  approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
  comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  current_round: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  }),
})

export const ApiV1UsersCompanySerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
  ),
  name: t.Optional(t.String({ description: '事業所名' })),
  role: t.Optional(
    t.String({
      description:
        '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
    }),
  ),
  external_cid: t.Optional(t.String({ description: '事業所番号(半角英数字10桁)' })),
  employee_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。',
      }),
      t.Null(),
    ]),
  ),
  display_name: t.Optional(
    t.Union([t.String({ description: '事業所に所属する従業員の表示名' }), t.Null()]),
  ),
})

export const ApiV1UsersMeSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ユーザーID',
    }),
  ),
  companies: t.Optional(
    t.Array(ApiV1UsersCompanySerializerSchema, { description: 'ユーザーが属する事業所の一覧' }),
  ),
})

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = t.Object({
  employee_group_memberships: t.Optional(t.Array(ApiV1EmployeeGroupMembershipSerializerSchema)),
  total_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '合計件数',
    }),
  ),
})

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '賞与明細ID',
    }),
  ),
  company_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '事業所ID',
    }),
  ),
  employee_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  employee_name: t.Optional(t.String({ description: '従業員の姓名' })),
  employee_display_name: t.Optional(t.String({ description: '従業員の表示名' })),
  employee_num: t.Optional(t.String({ description: '従業員番号' })),
  closing_date: t.Optional(t.Date({ description: '確定日' })),
  pay_date: t.Optional(t.Date({ description: '支払日' })),
  fixed: t.Optional(t.Boolean({ description: '賞与明細が確定されているかどうか' })),
  calc_status: t.Optional(
    t.String({
      description: '計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー',
    }),
  ),
  calculated_at: t.Optional(
    t.Union([t.Date({ description: '計算状況ステータスの更新日' }), t.Null()]),
  ),
  bonus_amount: t.Optional(t.Union([t.String({ description: '賞与額' }), t.Null()])),
  total_allowance_amount: t.Optional(t.Union([t.String({ description: '手当額合計' }), t.Null()])),
  total_deduction_amount: t.Optional(t.Union([t.String({ description: '控除額合計' }), t.Null()])),
  net_payment_amount: t.Optional(
    t.Union([t.String({ description: '差引支給額(手取り額)' }), t.Null()]),
  ),
  gross_payment_amount: t.Optional(
    t.Union([t.String({ description: '総支給額(額面)' }), t.Null()]),
  ),
  total_taxable_payment_amount: t.Optional(
    t.Union([t.String({ description: '課税対象支給額' }), t.Null()]),
  ),
  allowances: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
      description: '手当',
    }),
  ),
  deductions: t.Optional(
    t.Array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema, {
      description: '控除項目（所得税、社会保険料等）',
    }),
  ),
  remark: t.Optional(t.String({ description: '備考' })),
})

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = t.Object({
  employee_payroll_statements: t.Optional(
    t.Array(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
  ),
  total_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '合計件数',
    }),
  ),
})

export const ApiV1CompaniesEmployeeSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  num: t.Optional(t.String({ description: '従業員番号' })),
  display_name: t.Optional(t.String({ description: '従業員名（表示名）' })),
  entry_date: t.Optional(t.Date({ description: '入社日' })),
  retire_date: t.Optional(t.Union([t.Date({ description: '退職日' }), t.Null()])),
  user_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
      }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([
      t.String({
        description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
      }),
      t.Null(),
    ]),
  ),
  payroll_calculation: t.Optional(
    t.Boolean({ example: true, description: '給与計算対象従業員の場合trueを返します' }),
  ),
  closing_day: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 31,
        description: '締め日(給与計算対象外従業員の場合、nullを返します)',
      }),
      t.Null(),
    ]),
  ),
  pay_day: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 15,
        description: '支払日(給与計算対象外従業員の場合、nullを返します)',
      }),
      t.Null(),
    ]),
  ),
  month_of_pay_day: t.Optional(
    t.Union([
      t.String({
        example: 'next_month',
        description: '翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = t.Object({
  last_name: t.String({ maxLength: 255, example: '山田', description: '姓 null不可' }),
  first_name: t.String({ maxLength: 255, example: '太郎', description: '名 null不可' }),
  last_name_kana: t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  first_name_kana: t.String({ maxLength: 255, example: 'タロウ', description: '名カナ' }),
  zipcode1: t.Optional(
    t.String({ maxLength: 3, example: '000', description: '住民票住所の郵便番号1' }),
  ),
  zipcode2: t.Optional(
    t.String({ maxLength: 4, example: '0000', description: '住民票住所の郵便番号2' }),
  ),
  prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      example: 4,
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    }),
  ),
  address: t.Optional(t.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所' })),
  address_kana: t.Optional(
    t.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所カナ' }),
  ),
  phone1: t.Optional(
    t.String({
      maxLength: 5,
      example: '000',
      description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
    }),
  ),
  phone2: t.Optional(
    t.String({
      maxLength: 4,
      example: '0000',
      description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
    }),
  ),
  phone3: t.Optional(
    t.String({
      maxLength: 4,
      example: '0000',
      description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
    }),
  ),
  residential_zipcode1: t.Optional(
    t.String({ maxLength: 3, example: '000', description: '現住所の郵便番号１' }),
  ),
  residential_zipcode2: t.Optional(
    t.String({ maxLength: 4, example: '0000', description: '現住所の郵便番号２' }),
  ),
  residential_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      example: 4,
      description:
        '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    }),
  ),
  residential_address: t.Optional(t.String({ maxLength: 255, description: '現住所の住所' })),
  residential_address_kana: t.Optional(
    t.String({ maxLength: 255, description: '現住所の住所カナ' }),
  ),
  employment_type: t.Optional(
    t.UnionEnum(['board-member', 'regular', 'fixed-term', 'part-time', 'temporary', ''], {
      description:
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      default: undefined,
    }),
  ),
  title: t.Optional(t.String({ maxLength: 255, description: '肩書' })),
  gender: t.Optional(
    t.UnionEnum(['unselected', 'male', 'female'], {
      example: 'male',
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      default: undefined,
    }),
  ),
  married: t.Optional(t.Boolean({ description: 'null不可 配偶者の有無' })),
  is_working_student: t.Optional(t.Boolean({ description: 'null不可 勤労学生かどうか' })),
  widow_type: t.Optional(
    t.UnionEnum(['na', 'widower', 'widow', 'special_widow', 'one_parent'], {
      description:
        '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
      default: undefined,
    }),
  ),
  disability_type: t.Optional(
    t.UnionEnum(['na', 'general', 'heavy'], {
      description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
      default: undefined,
    }),
  ),
  email: t.Optional(
    t.Union([
      t.String({ maxLength: 255, example: 'test@example.com', description: 'メールアドレス' }),
      t.Null(),
    ]),
  ),
  householder_name: t.Optional(
    t.String({
      maxLength: 255,
      example: '山田 吾郎',
      description:
        '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
    }),
  ),
  householder: t.Optional(
    t.UnionEnum(
      [
        'myself',
        'husband',
        'wife',
        'father',
        'mother',
        'child',
        'senior_brother',
        'junior_brother',
        'senior_sister',
        'junior_sister',
        'grandchild',
        'grandfather',
        'grandmother',
        'father_in_law',
        'mother_in_law',
        'grandfather_in_law',
        'grandmother_in_law',
        'other',
      ],
      {
        example: 'father',
        description:
          '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
        default: undefined,
      },
    ),
  ),
})

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = t.Object({
  name: t.Optional(t.String({ description: '時給名' })),
  total_normal_time_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定内労働時間（分）',
    }),
  ),
})

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = t.Object({
  clock_in_at: t.Date({ example: '2018-07-31 08:00:00', description: '開始時刻' }),
  clock_out_at: t.Date({ example: '2018-07-31 08:00:00', description: '終了時刻' }),
})

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = t.Object({
  clock_in_at: t.Optional(t.Date({ description: '開始時刻' })),
  clock_out_at: t.Optional(t.Date({ description: '終了時刻' })),
})

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = t.UnionEnum(
  ['full', 'half', 'morning_off', 'afternoon_off', 'hourly'],
  {
    description:
      '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
    default: undefined,
  },
)

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = t.Object({
  holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema,
})

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1440,
  description: '休暇により計上する時間（分単位）',
})

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = t.Object(
  {
    start_at: t.Date({ example: '2018-07-31 08:00:00', description: '取得開始時刻' }),
    end_at: t.Date({ example: '2018-07-31 09:00:00', description: '取得終了時刻' }),
  },
  { additionalProperties: false },
)

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = t.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema,
  { minItems: 1, description: '時間休の取得時間帯' },
)

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = t.Object({
  mins: t.Optional(ApiV1EmployeesWorkRecordHolidayMinsSchema),
  time_ranges: t.Optional(ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema),
})

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = t.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
    t.Object({
      holiday_category: t.Literal('annual_paid_holiday', { description: '休暇カテゴリ' }),
    }),
  ],
  { title: '年次有給休暇' },
)

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  description: '特別休暇設定ID',
})

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = t.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
    t.Object({
      holiday_category: t.Literal('special_holiday', { description: '休暇カテゴリ' }),
      special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
    }),
  ],
  { title: '特別休暇' },
)

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = t.UnionEnum(
  ['full', 'half', 'morning_off', 'afternoon_off'],
  {
    description: '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）',
    default: undefined,
  },
)

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = t.Date({
  example: '2018-07-31',
  description: '代休の元となる休日出勤日',
})

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = t.Object(
  {
    holiday_category: t.Literal('compensatory_holiday', { description: '休暇カテゴリ' }),
    holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
    source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
  },
  { title: '代休' },
)

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = t.Union(
  [
    ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
    ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
  ],
  {
    description:
      '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
  },
)

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = t.Object(
  {
    start_at: t.Date({ description: '取得開始時刻' }),
    end_at: t.Date({ description: '取得終了時刻' }),
  },
  { additionalProperties: false },
)

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = t.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
  { description: '時間休の取得時間帯' },
)

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = t.Object({
  mins: t.Optional(ApiV1EmployeesWorkRecordHolidayMinsSchema),
  time_ranges: t.Optional(ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema),
})

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = t.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
    t.Object({
      holiday_category: t.Literal('annual_paid_holiday', { description: '休暇カテゴリ' }),
    }),
  ],
  { title: '年次有給休暇' },
)

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = t.Intersect(
  [
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
    t.Object({
      holiday_category: t.Literal('special_holiday', { description: '休暇カテゴリ' }),
      special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
    }),
  ],
  { title: '特別休暇' },
)

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = t.Object(
  {
    holiday_category: t.Literal('compensatory_holiday', { description: '休暇カテゴリ' }),
    holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
    source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
  },
  { title: '代休' },
)

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = t.Union(
  [
    ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
    ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
  ],
  {
    description:
      '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
  },
)

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = t.Object({
  entried: t.Optional(t.Boolean({ description: '健康保険に加入しているかどうか null不可' })),
  health_insurance_salary_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '給与計算時の健康保険料の計算方法',
      default: undefined,
    }),
  ),
  health_insurance_bonus_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '賞与計算時の健康保険料の計算方法',
      default: undefined,
    }),
  ),
  manual_health_insurance_amount_of_employee_salary: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 8888,
        description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_health_insurance_amount_of_employee_bonus: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 7777,
        description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_health_insurance_amount_of_company_salary: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 6666.0001,
        description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_health_insurance_amount_of_company_bonus: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 5555.0001,
        description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  care_insurance_salary_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '給与計算時の介護保険料の計算方法',
      default: undefined,
    }),
  ),
  care_insurance_bonus_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '賞与計算時の介護保険料の計算方法',
      default: undefined,
    }),
  ),
  manual_care_insurance_amount_of_employee_salary: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 4444,
        description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_care_insurance_amount_of_employee_bonus: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 3333,
        description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_care_insurance_amount_of_company_salary: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 2222.0001,
        description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_care_insurance_amount_of_company_bonus: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 1111.0001,
        description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  child_support_fund_salary_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '給与計算時の子ども・子育て支援金の計算方法',
      default: undefined,
    }),
  ),
  child_support_fund_bonus_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '賞与計算時の子ども・子育て支援金の計算方法',
      default: undefined,
    }),
  ),
  manual_child_support_fund_amount_of_employee_salary: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 4000,
        description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_child_support_fund_amount_of_employee_bonus: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 3000,
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_child_support_fund_amount_of_company_salary: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 2000.0001,
        description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_child_support_fund_amount_of_company_bonus: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 1000.0001,
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  reference_num: t.Optional(
    t.String({ maxLength: 255, example: '0000000000', description: '健康保険の被保険者整理番号' }),
  ),
  standard_monthly_remuneration: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 58000,
    description: '標準報酬月額 null不可',
  }),
  health_insurance_qualification_required: t.Optional(
    t.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
})

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '家族情報ルールID（idがない場合は新規作成になる)',
    }),
  ),
  last_name: t.String({ maxLength: 255, example: '山田', description: '姓 null不可' }),
  first_name: t.String({ maxLength: 255, example: '花子', description: '名 null不可' }),
  last_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  ),
  first_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ハナコ', description: '名カナ' }),
  ),
  gender: t.UnionEnum(['unselected', 'male', 'female'], {
    example: 'male',
    description:
      '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
    default: undefined,
  }),
  relationship: t.UnionEnum(
    [
      'spouse',
      'father',
      'mother',
      'child',
      'senior_brother',
      'junior_brother',
      'senior_sister',
      'junior_sister',
      'grandchild',
      'grandfather',
      'grandmother',
      'father_in_law',
      'mother_in_law',
      'grandfather_in_law',
      'grandmother_in_law',
      'other',
      'great_grandfather',
      'great_grandmother',
      'spouses_child',
    ],
    {
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      default: undefined,
    },
  ),
  birth_date: t.Date({ example: '1999-01-01', description: '生年月日 null不可' }),
  residence_type: t.UnionEnum(['live_in', 'resident', 'non_resident'], {
    description:
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    default: undefined,
  }),
  zipcode1: t.Optional(
    t.String({ maxLength: 3, example: '000', description: '住民票住所の郵便番号1' }),
  ),
  zipcode2: t.Optional(
    t.String({ maxLength: 4, example: '0000', description: '住民票住所の郵便番号2' }),
  ),
  prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      example: 4,
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    }),
  ),
  address: t.Optional(t.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所' })),
  address_kana: t.Optional(
    t.String({ maxLength: 255, description: '住民票住所の市区町村以降の住所カナ' }),
  ),
  base_pension_num: t.Optional(
    t.String({ maxLength: 10, example: '1234567890', description: '基礎年金番号' }),
  ),
  income: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 999999999,
    description: '年間所得 null不可',
  }),
  annual_revenue: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 999999999,
    description: '年間収入 null不可',
  }),
  disability_type: t.UnionEnum(['na', 'general', 'heavy'], {
    description: '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    default: undefined,
  }),
  occupation: t.Optional(t.String({ maxLength: 255, description: '職業' })),
  annual_remittance_amount: t.Optional(
    t.Integer({ format: 'int32', minimum: 0, maximum: 999999999, description: '一年間の送金額' }),
  ),
  employment_insurance_receive_status: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'unselected',
          'receiving_employment_insurance',
          'not_receiving_employment_insurance',
          'pending_employment_insurance',
        ],
        {
          example: 'receiving_employment_insurance',
          description:
            '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  employment_insurance_receives_from: t.Optional(
    t.Union([
      t.Date({
        example: '2021-04-01',
        description:
          '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      }),
      t.Null(),
    ]),
  ),
  health_insurance_qualification_required: t.Optional(
    t.Boolean({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
  phone_type: t.Optional(
    t.Union([
      t.UnionEnum(['unselected', 'home', 'office', 'mobile', 'other'], {
        description:
          '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  phone1: t.Optional(
    t.Union([
      t.String({
        maxLength: 4,
        example: '000',
        description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
      }),
      t.Null(),
    ]),
  ),
  phone2: t.Optional(
    t.Union([
      t.String({
        maxLength: 4,
        example: '0000',
        description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
      }),
      t.Null(),
    ]),
  ),
  phone3: t.Optional(
    t.Union([
      t.String({
        maxLength: 4,
        example: '0000',
        description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
      }),
      t.Null(),
    ]),
  ),
  destroy: t.Optional(t.Boolean({ example: false, description: '家族情報を削除するか' })),
  social_insurance_and_tax_dependent: t.UnionEnum(
    ['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'],
    {
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
      default: undefined,
    },
  ),
  social_insurance_dependent_acquisition_date: t.Optional(
    t.Union([t.Date({ description: '社会保険の扶養加入日' }), t.Null()]),
  ),
  social_insurance_dependent_acquisition_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ],
      {
        description:
          '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        default: undefined,
      },
    ),
  ),
  social_insurance_other_dependent_acquisition_reason: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: '社会保険のその他の扶養加入理由' }),
      t.Null(),
    ]),
  ),
  social_insurance_dependent_disqualification_date: t.Optional(
    t.Union([t.Date({ description: '社会保険の扶養喪失日' }), t.Null()]),
  ),
  social_insurance_dependent_disqualification_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ],
      {
        description:
          '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        default: undefined,
      },
    ),
  ),
  social_insurance_other_dependent_disqualification_reason: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: '社会保険のその他の扶養喪失理由' }),
      t.Null(),
    ]),
  ),
  tax_dependent_acquisition_date: t.Optional(
    t.Union([t.Date({ description: '税扶養の加入日' }), t.Null()]),
  ),
  tax_dependent_acquisition_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ],
      {
        description:
          '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
        default: undefined,
      },
    ),
  ),
  tax_other_dependent_acquisition_reason: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '税扶養のその他の加入理由' }), t.Null()]),
  ),
  tax_dependent_disqualification_date: t.Optional(
    t.Union([t.Date({ description: '税扶養の喪失日' }), t.Null()]),
  ),
  tax_dependent_disqualification_reason: t.Optional(
    t.UnionEnum(
      [
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ],
      {
        description:
          '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
        default: undefined,
      },
    ),
  ),
  tax_other_dependent_disqualification_reason: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '税扶養のその他の喪失理由' }), t.Null()]),
  ),
  non_resident_dependents_reason: t.Optional(
    t.UnionEnum(
      ['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'],
      {
        description:
          '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
        default: undefined,
      },
    ),
  ),
})

export const ApiV1EmployeesTimeClockSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, description: '打刻ID' }),
  ),
  date: t.Optional(t.Date({ description: '打刻日' })),
  type: t.Optional(
    t.UnionEnum(['clock_in', 'break_begin', 'break_end', 'clock_out'], {
      description:
        '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
      default: undefined,
    }),
  ),
  datetime: t.Optional(t.Date({ description: '打刻時刻' })),
  original_datetime: t.Optional(t.Date({ description: 'オリジナルの打刻時間' })),
  note: t.Optional(t.String({ maxLength: 255, description: '打刻メモ' })),
})

export const ApiV1EmployeesWorkRecordSerializerSchema = t.Object({
  break_records: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
      description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
    }),
  ),
  clock_in_at: t.Optional(
    t.Union([
      t.Date({
        description:
          '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  clock_out_at: t.Optional(
    t.Union([
      t.Date({
        description:
          '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  date: t.Optional(t.Date({ description: '対象日付' })),
  day_pattern: t.Optional(
    t.UnionEnum(['normal_day', 'prescribed_holiday', 'legal_holiday'], {
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
      default: undefined,
    }),
  ),
  schedule_pattern: t.Optional(
    t.UnionEnum(
      [
        '',
        'substitute_holiday_work',
        'substitute_holiday',
        'compensatory_holiday_work',
        'compensatory_holiday',
        'special_holiday',
      ],
      {
        description:
          'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
        default: undefined,
      },
    ),
  ),
  early_leaving_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '早退分の時間（分単位）',
    }),
  ),
  half_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  half_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  hourly_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  is_absence: t.Optional(t.Boolean({ example: false, description: '欠勤かどうか' })),
  is_editable: t.Optional(t.Boolean({ description: '勤怠データが編集可能かどうか' })),
  lateness_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '遅刻分の時間（分単位）',
    }),
  ),
  normal_work_clock_in_at: t.Optional(
    t.Union([t.Date({ description: '所定労働開始時刻' }), t.Null()]),
  ),
  normal_work_clock_out_at: t.Optional(
    t.Union([t.Date({ description: '所定労働終了時刻' }), t.Null()]),
  ),
  normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定労働時間',
    }),
  ),
  note: t.Optional(t.String({ maxLength: 255, description: '勤怠メモ' })),
  paid_holiday: t.Optional(
    t.Number({
      format: 'float',
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  paid_holidays: t.Optional(
    t.Array(
      t.Object({
        type: t.UnionEnum(['full', 'half', 'morning_off', 'afternoon_off', 'hourly'], {
          example: 'half',
          description:
            '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
          default: undefined,
        }),
        mins: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 240,
          description: '年次有給休暇の休暇時間（分単位）',
        }),
        days: t.Number({
          format: 'float',
          example: 0.5,
          description: '年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）',
        }),
      }),
      {
        description: '[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      },
    ),
  ),
  holidays: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordHolidayResponseSchema, {
      description:
        '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
    }),
  ),
  special_holiday: t.Optional(
    t.Number({
      format: 'float',
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  special_holiday_setting_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  use_attendance_deduction: t.Optional(
    t.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: t.Optional(
    t.Boolean({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
  ),
  use_half_compensatory_holiday: t.Optional(
    t.Boolean({
      example: false,
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  total_overtime_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    }),
  ),
  total_prescribed_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定休日労働時間（分）',
    }),
  ),
  total_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '法定休日労働時間（分）',
    }),
  ),
  total_latenight_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜労働時間（分）',
    }),
  ),
  not_auto_calc_work_time: t.Optional(
    t.Boolean({
      example: false,
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
    }),
  ),
  total_excess_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    }),
  ),
  total_latenight_excess_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '法定内残業時間（分）',
    }),
  ),
  total_latenight_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜の法定内残業時間（分）',
    }),
  ),
  total_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定外法定外労働時間（分）',
    }),
  ),
  total_latenight_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜の所定外法定外労働時間（分）',
    }),
  ),
})

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = t.Object({
  break_records: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema, {
      description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
    }),
  ),
  clock_in_at: t.Optional(
    t.Union([
      t.Date({
        description:
          '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  clock_out_at: t.Optional(
    t.Union([
      t.Date({
        description:
          '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  date: t.Optional(t.Date({ description: '対象日付' })),
  day_pattern: t.Optional(
    t.UnionEnum(['normal_day', 'prescribed_holiday', 'legal_holiday'], {
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
      default: undefined,
    }),
  ),
  schedule_pattern: t.Optional(
    t.UnionEnum(
      [
        '',
        'substitute_holiday_work',
        'substitute_holiday',
        'compensatory_holiday_work',
        'compensatory_holiday',
        'special_holiday',
      ],
      {
        description:
          'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
        default: undefined,
      },
    ),
  ),
  early_leaving_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '早退分の時間（分単位）',
    }),
  ),
  half_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  half_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  hourly_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  is_absence: t.Optional(t.Boolean({ example: false, description: '欠勤かどうか' })),
  is_editable: t.Optional(t.Boolean({ description: '勤怠データが編集可能かどうか' })),
  lateness_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '遅刻分の時間（分単位）',
    }),
  ),
  normal_work_clock_in_at: t.Optional(
    t.Union([t.Date({ description: '所定労働開始時刻' }), t.Null()]),
  ),
  normal_work_clock_out_at: t.Optional(
    t.Union([t.Date({ description: '所定労働終了時刻' }), t.Null()]),
  ),
  normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定労働時間',
    }),
  ),
  note: t.Optional(t.String({ maxLength: 255, description: '勤怠メモ' })),
  paid_holiday: t.Optional(
    t.Number({
      format: 'float',
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  special_holiday: t.Optional(
    t.Number({
      format: 'float',
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  special_holiday_setting_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  use_attendance_deduction: t.Optional(
    t.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: t.Optional(
    t.Boolean({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
  ),
  use_half_compensatory_holiday: t.Optional(
    t.Boolean({
      example: false,
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    }),
  ),
  total_overtime_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    }),
  ),
  total_prescribed_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定休日労働時間（分）',
    }),
  ),
  total_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '法定休日労働時間（分）',
    }),
  ),
  total_latenight_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜労働時間（分）',
    }),
  ),
  not_auto_calc_work_time: t.Optional(
    t.Boolean({
      example: false,
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
    }),
  ),
  total_excess_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    }),
  ),
  total_latenight_excess_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '法定内残業時間（分）',
    }),
  ),
  total_latenight_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜の法定内残業時間（分）',
    }),
  ),
  total_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定外法定外労働時間（分）',
    }),
  ),
  total_latenight_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜の所定外法定外労働時間（分）',
    }),
  ),
})

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = t.Object({
  year: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '給与支払い年',
    }),
  ),
  month: t.Optional(
    t.Integer({ format: 'int32', minimum: 1, maximum: 12, description: '給与支払い月' }),
  ),
  start_date: t.Optional(t.Date({ description: '集計開始日' })),
  end_date: t.Optional(t.Date({ description: '集計終了日' })),
  work_days: t.Optional(t.Number({ format: 'float', description: '労働日数' })),
  total_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '総勤務時間（分）',
    }),
  ),
  total_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定内労働時間（分）',
    }),
  ),
  total_excess_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '給与計算に用いられる法定内残業時間（分）',
    }),
  ),
  total_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定外法定外労働時間',
    }),
  ),
  total_overtime_within_normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定内法定外労働時間（裁量労働制の場合はみなしベース）',
    }),
  ),
  total_prescribed_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '所定休日労働時間（分）',
    }),
  ),
  total_holiday_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '法定休日労働時間（分）',
    }),
  ),
  total_latenight_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '深夜労働allow(company)時間（分）',
    }),
  ),
  num_absences: t.Optional(t.Number({ format: 'float', description: '欠勤日数' })),
  num_paid_holidays: t.Optional(t.Number({ format: 'float', description: '有給取得日数' })),
  num_paid_holidays_and_hours: t.Optional(ApiV1HolidaysAndHoursSerializerSchema),
  num_paid_holidays_left: t.Optional(t.Number({ format: 'float', description: '有給残日数' })),
  num_paid_holidays_and_hours_left: t.Optional(ApiV1HolidaysAndHoursSerializerSchema),
  num_substitute_holidays_used: t.Optional(
    t.Number({ format: 'float', description: '振替休日の使用日数' }),
  ),
  num_compensatory_holidays_used: t.Optional(
    t.Number({ format: 'float', description: '代休の使用日数' }),
  ),
  num_special_holidays_used: t.Optional(
    t.Number({ format: 'float', description: '特別休暇の使用日数' }),
  ),
  num_special_holidays_and_hours_used: t.Optional(ApiV1HolidaysAndHoursSerializerSchema),
  total_lateness_and_early_leaving_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '遅刻早退時間（分）',
    }),
  ),
  multi_hourly_wages: t.Optional(
    t.Array(ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema, {
      description: '複数時給の労働時間の内訳（複数時給を設定している従業員のみ）',
    }),
  ),
  work_records: t.Optional(
    t.Array(
      t.Union([
        ApiV1EmployeesWorkRecordSerializerSchema,
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ]),
      { description: '日々の勤怠情報' },
    ),
  ),
  total_shortage_work_mins: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '不足時間（分）',
      }),
      t.Null(),
    ]),
  ),
  total_deemed_paid_excess_statutory_work_mins: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  total_deemed_paid_overtime_within_statutory_work_mins: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'みなし外の法定内残業時間（分）',
      }),
      t.Null(),
    ]),
  ),
  total_deemed_paid_overtime_except_normal_work_mins: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'みなし外の時間外労働時間（分）',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = t.Object({
  entried: t.Optional(t.Boolean({ description: '厚生年金保険に加入しているかどうか null不可' })),
  welfare_pension_insurance_salary_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '給与計算時の厚生年金保険料の計算方法',
      default: undefined,
    }),
  ),
  welfare_pension_insurance_bonus_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '賞与計算時の厚生年金保険料の計算方法',
      default: undefined,
    }),
  ),
  manual_welfare_pension_insurance_amount_of_employee_salary: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 1111,
        description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_welfare_pension_insurance_amount_of_employee_bonus: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -999999999,
        maximum: 999999999,
        example: 2222,
        description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_welfare_pension_insurance_amount_of_company_salary: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 3333.0001,
        description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  manual_welfare_pension_insurance_amount_of_company_bonus: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 4444.0001,
        description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
      }),
      t.Null(),
    ]),
  ),
  child_allowance_contribution_salary_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '給与計算時の子ども・子育て拠出金の計算方法',
      default: undefined,
    }),
  ),
  child_allowance_contribution_bonus_calc_type: t.Optional(
    t.UnionEnum(['auto', 'manual'], {
      example: 'manual',
      description: '賞与計算時の子ども・子育て拠出金の計算方法',
      default: undefined,
    }),
  ),
  manual_child_allowance_contribution_amount_salary: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 5555.0001,
        description: '給与計算時の子ども・子育て拠出金の直接指定金額',
      }),
      t.Null(),
    ]),
  ),
  manual_child_allowance_contribution_amount_bonus: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: -999999999.9999,
        maximum: 999999999.9999,
        example: 6666.0001,
        description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
      }),
      t.Null(),
    ]),
  ),
  reference_num: t.Optional(
    t.String({
      maxLength: 255,
      example: '0000000000',
      description: '厚生年金保険の被保険者整理番号',
    }),
  ),
  standard_monthly_remuneration: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 88000,
    description: '標準報酬月額 null不可',
  }),
})

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = t.Object({
  bank_name: t.Optional(t.String({ maxLength: 255, description: '金融機関名' })),
  bank_name_kana: t.Optional(
    t.String({ maxLength: 255, description: '金融機関名カナ 英字カナのみ' }),
  ),
  bank_code: t.Optional(
    t.String({ maxLength: 4, example: '0000', description: '金融機関コード 数値文字列4桁' }),
  ),
  branch_name: t.Optional(t.String({ maxLength: 255, description: '支店名' })),
  branch_name_kana: t.Optional(
    t.String({ maxLength: 255, description: '支店名カナ　英字カナのみ' }),
  ),
  branch_code: t.Optional(
    t.String({ maxLength: 3, example: '000', description: '支店コード 数値文字列3桁' }),
  ),
  account_number: t.Optional(
    t.String({ maxLength: 7, example: '0000000', description: '口座番号 数値文字列7桁' }),
  ),
  account_name: t.Optional(t.String({ maxLength: 50, description: '口座名義カナ　英字カナのみ' })),
  account_type: t.Optional(
    t.UnionEnum(['ordinary', 'current', 'saving'], {
      description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
      default: undefined,
    }),
  ),
})

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = t.Object({
  pay_calc_type: t.UnionEnum(['monthly', 'daily', 'hourly'], {
    example: 'monthly',
    description: '給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給',
    default: undefined,
  }),
  pay_amount: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 99999999,
    example: 220000,
    description: '基本給 null不可',
  }),
})

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'カスタム項目ID',
    }),
  ),
  field_type: t.Optional(
    t.UnionEnum(['file', 'text', 'number', 'date', 'selector', 'time'], {
      example: 'file',
      description:
        '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
      default: undefined,
    }),
  ),
  name: t.Optional(t.String({ example: '証明書ファイル', description: '項目名' })),
  value: t.Optional(
    t.Union([
      t.String({ example: 'null', description: '値（項目タイプがfileの場合、nullを返します）' }),
      t.Null(),
    ]),
  ),
  file_name: t.Optional(
    t.Union([
      t.String({
        example: '証明書ファイル.jpeg',
        description: 'ファイル名（項目タイプがfile以外の場合、nullを返します）',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1ProfileCustomFieldGroupSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'グループID',
    }),
  ),
  name: t.Optional(t.String({ example: '資格取得結果', description: 'グループ名' })),
  profile_custom_field_rules: t.Optional(
    t.Array(ApiV1EmployeeProfileCustomFieldSerializerSchema, { description: 'カスタム項目' }),
  ),
})

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = t.Object({
  profile_custom_field_groups: t.Optional(t.Array(ApiV1ProfileCustomFieldGroupSerializerSchema)),
})

export const ApiV1EmployeesControllerShowResponseSchema = t.Object({
  employee: t.Optional(ApiV1EmployeeSerializerSchema),
})

export const ApiV1EmployeesControllerCreateResponseSchema = t.Object({
  employee: t.Optional(ApiV1EmployeeSerializerSchema),
})

export const ApiV1EmployeesControllerCreateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '作成対象事業所ID（必須）',
  }),
  employee: ApiV1EmployeeCreateRequestSerializerSchema,
})

export const ApiV1EmployeesControllerUpdateResponseSchema = t.Object({
  employee: t.Optional(ApiV1EmployeeSerializerSchema),
})

export const ApiV1EmployeesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 2000,
      maximum: 2100,
      example: 2021,
      description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
    }),
  ),
  month: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 12,
      example: 1,
      description:
        '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
    }),
  ),
  employee: ApiV1EmployeeUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = t.Object({
  employee_profile_rule: t.Optional(ApiV1EmployeesProfileRuleSerializerSchema),
})

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = t.Object({
  employee_profile_rule: t.Optional(ApiV1EmployeesProfileRuleSerializerSchema),
})

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = t.Object({
  employee_health_insurance_rule: t.Optional(ApiV1EmployeesHealthInsuranceRuleSerializerSchema),
})

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = t.Object({
  employee_health_insurance_rule: t.Optional(ApiV1EmployeesHealthInsuranceRuleSerializerSchema),
})

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = t.Object({
  employee_welfare_pension_insurance_rule: t.Optional(
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  ),
})

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema = t.Object({
  employee_welfare_pension_insurance_rule: t.Optional(
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  ),
})

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = t.Object({
  employee_dependent_rules: t.Optional(t.Array(ApiV1EmployeesDependentRuleSerializerSchema)),
})

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = t.Object({
  employee_dependent_rules: t.Optional(
    t.Array(ApiV1EmployeesDependentRuleSerializerSchema, { description: '家族情報ルール' }),
  ),
})

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_dependent_rules: t.Array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema, {
    description: '家族情報ルール',
  }),
})

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = t.Object({
  employee_bank_account_rule: t.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema),
})

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = t.Object({
  employee_bank_account_rule: t.Optional(ApiV1EmployeesBankAccountRuleSerializerSchema),
})

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = t.Object({
  employee_basic_pay_rule: t.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema),
})

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = t.Object({
  employee_basic_pay_rule: t.Optional(ApiV1EmployeesBasicPayRuleSerializerSchema),
})

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2021,
    description: '更新対象年（必須）',
  }),
  month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  }),
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '事業所ID（必須）',
  }),
  break_records: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, { description: '休憩時間のリスト' }),
  ),
  work_record_segments: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, { description: '出退勤のリスト' }),
  ),
  clock_in_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    }),
  ),
  clock_out_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    }),
  ),
  day_pattern: t.Optional(
    t.UnionEnum(['normal_day', 'prescribed_holiday', 'legal_holiday'], {
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
      default: undefined,
    }),
  ),
  early_leaving_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description: '早退分の時間（分単位）',
    }),
  ),
  is_absence: t.Optional(
    t.Boolean({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    }),
  ),
  lateness_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description: '遅刻分の時間（分単位）',
    }),
  ),
  normal_work_clock_in_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  normal_work_clock_out_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  note: t.Optional(t.String({ maxLength: 255, description: '勤怠メモ' })),
  paid_holidays: t.Optional(
    t.Array(
      t.Object({
        type: t.UnionEnum(['full', 'half', 'morning_off', 'afternoon_off', 'hourly'], {
          example: 'half',
          description:
            '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
          default: undefined,
        }),
        mins: t.Optional(
          t.Integer({
            format: 'int32',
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
  holidays: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordHolidayRequestSchema, {
      description:
        '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
    }),
  ),
  special_holiday: t.Optional(
    t.UnionEnum([0, 1], {
      example: '1.0',
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
      default: undefined,
    }),
  ),
  special_holiday_setting_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  half_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  hourly_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  use_attendance_deduction: t.Optional(
    t.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: t.Optional(
    t.Boolean({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    }),
  ),
})

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = t.Object({
  company_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: '事業所ID（必須）',
    }),
  ),
  break_records: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, { description: '休憩時間のリスト' }),
  ),
  work_record_segments: t.Optional(
    t.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema, { description: '出退勤のリスト' }),
  ),
  clock_in_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    }),
  ),
  clock_out_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    }),
  ),
  day_pattern: t.Optional(
    t.UnionEnum(['normal_day', 'prescribed_holiday', 'legal_holiday'], {
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
      default: undefined,
    }),
  ),
  early_leaving_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description: '早退分の時間（分単位）',
    }),
  ),
  is_absence: t.Optional(
    t.Boolean({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    }),
  ),
  lateness_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description: '遅刻分の時間（分単位）',
    }),
  ),
  normal_work_clock_in_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  normal_work_clock_out_at: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  normal_work_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  note: t.Optional(t.String({ maxLength: 255, description: '勤怠メモ' })),
  paid_holiday: t.Optional(
    t.UnionEnum([0, 1], {
      example: '1.0',
      description:
        '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
      default: undefined,
    }),
  ),
  half_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  special_holiday: t.Optional(
    t.UnionEnum([0, 1], {
      example: '1.0',
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
      default: undefined,
    }),
  ),
  special_holiday_setting_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  half_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  hourly_special_holiday_mins: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 1440,
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    }),
  ),
  use_attendance_deduction: t.Optional(
    t.Boolean({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: t.Optional(
    t.Boolean({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    }),
  ),
})

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  work_days: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '総勤務日数' }),
  ),
  work_days_on_weekdays: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '所定労働日の勤務日数' }),
  ),
  work_days_on_prescribed_holidays: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '所定休日の勤務日数' }),
  ),
  work_days_on_legal_holidays: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '法定休日の勤務日数' }),
  ),
  total_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '労働時間（分）' }),
  ),
  total_normal_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '所定労働時間（分）' }),
  ),
  total_excess_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '給与計算に用いられる法定内残業時間（分）',
    }),
  ),
  total_holiday_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '法定休日労働時間（分）' }),
  ),
  total_latenight_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '深夜労働時間（分）' }),
  ),
  total_actual_excess_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    }),
  ),
  total_actual_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '実労働時間ベースの法定内残業時間（分）',
    }),
  ),
  total_overtime_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    }),
  ),
  total_overtime_excess_statutory_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '時間外労働時間（分）' }),
  ),
  total_prescribed_holiday_work_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '所定休日労働時間（分）' }),
  ),
  num_absences: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '欠勤日数' }),
  ),
  num_absences_for_deduction: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 9999.999,
      description:
        '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  total_lateness_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '遅刻時間（分）' }),
  ),
  total_lateness_mins_for_deduction: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  total_early_leaving_mins: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, description: '早退時間（分）' }),
  ),
  total_early_leaving_mins_for_deduction: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  num_paid_holidays: t.Optional(
    t.Number({ format: 'float', minimum: 0, maximum: 31, description: '有給取得日数' }),
  ),
  total_shortage_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '不足時間（分）（フレックスタイム制でのみ使用）',
    }),
  ),
  total_deemed_paid_excess_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    }),
  ),
  total_deemed_paid_overtime_within_statutory_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）',
    }),
  ),
  total_deemed_paid_overtime_except_normal_work_mins: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）',
    }),
  ),
})

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = t.Array(
  ApiV1EmployeesTimeClockSerializerSchema,
)

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = t.Object({
  employee_time_clock: t.Optional(ApiV1EmployeesTimeClockSerializerSchema),
})

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = t.Object({
  available_types: t.Optional(
    t.Array(
      t.UnionEnum(['clock_in', 'break_begin', 'break_end', 'clock_out'], {
        example: 'clock_in',
        default: undefined,
      }),
      {
        description:
          '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
      },
    ),
  ),
  base_date: t.Optional(t.Date({ example: '2018-07-31', description: '打刻基準日' })),
})

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = t.Object({
  employee_time_clock: t.Optional(ApiV1EmployeesTimeClockSerializerSchema),
})

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '(required)',
  }),
  type: t.UnionEnum(['clock_in', 'break_begin', 'break_end', 'clock_out'], {
    description:
      '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
    default: undefined,
  }),
  base_date: t.Optional(
    t.Date({
      example: '2018-07-31',
      description:
        '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
    }),
  ),
  datetime: t.Optional(
    t.Date({
      example: '2018-07-31 08:00:00',
      description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
    }),
  ),
})

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = t.Object({
  employee_payroll_statements: t.Optional(
    t.Array(ApiV1SalariesEmployeePayrollStatementSerializerSchema),
  ),
  total_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '指定した年月に支払いのある給与明細の合計件数',
    }),
  ),
})

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = t.Object({
  employee_payroll_statement: t.Optional(ApiV1SalariesEmployeePayrollStatementSerializerSchema),
})

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = t.Object({
  employee_payroll_statement: t.Optional(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
})

export const ApiV1GroupCreateRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '作成対象事業所ID（必須）',
  }),
  group: ApiV1GroupCreateRequestParamsSchema,
})

export const ApiV1GroupResponseSchema = t.Object({ group: ApiV1GroupResponseParamsSchema })

export const ApiV1GroupUpdateRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '作成対象事業所ID（必須）',
  }),
  group: ApiV1GroupUpdateRequestParamsSchema,
})

export const ApiV1PositionResponseSchema = t.Object({ position: ApiV1PositionResponseParamsSchema })

export const ApiV1PositionRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '作成対象事業所ID（必須）',
  }),
  position: ApiV1PositionRequestParamsSchema,
})

export const ApiV1MonthlyAttendanceIndexResponseSchema = t.Object({
  monthly_attendances: t.Array(ApiV1MonthlyAttendanceIndexResponseParamsSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1MonthlyAttendanceResponseSchema = t.Object({
  monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema,
})

export const ApiV1MonthlyAttendanceCreateRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  target_year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2022,
    description: '対象年（必須）',
  }),
  target_month: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 12,
    example: 1,
    description: '対象月（必須）',
  }),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const ApiV1MonthlyAttendanceUpdateRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const ApiV1WorkTimeIndexResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  clear_work_time: t.Boolean({
    description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
  }),
  clock_in_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description:
          '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  clock_out_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description:
          '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  work_records: t.Optional(
    t.Array(
      t.Object({
        clock_in_at: t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '12:00',
          description: '開始時刻',
        }),
        clock_out_at: t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '23:59',
          description: '終了時刻',
        }),
      }),
      { description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。' },
    ),
  ),
  lateness_mins: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '遅刻分の時間（分単位）',
  }),
  early_leaving_mins: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '早退分の時間（分単位）',
  }),
  break_records: t.Optional(
    t.Array(
      t.Object({
        clock_in_at: t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '12:00',
          description: '開始時刻',
        }),
        clock_out_at: t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '23:59',
          description: '終了時刻',
        }),
      }),
      { description: '休憩時間のリスト' },
    ),
  ),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1WorkTimeResponseParamsSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請ID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  application_number: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請No',
  }),
  applicant_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請者のユーザーID',
  }),
  approver_ids: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '承認者のユーザーID',
        }),
        t.Null(),
      ]),
      {
        description:
          '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      },
    ),
  ),
  target_date: t.Date({ description: '対象日' }),
  clear_work_time: t.Boolean({
    example: false,
    description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
  }),
  clock_in_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description:
          '勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  clock_out_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description:
          '勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      }),
      t.Null(),
    ]),
  ),
  work_records: t.Optional(
    t.Array(t.Unknown(), {
      description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。',
    }),
  ),
  lateness_mins: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '遅刻分の時間（分単位）',
  }),
  early_leaving_mins: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '早退分の時間（分単位）',
  }),
  break_records: t.Optional(t.Array(t.Unknown(), { description: '休憩時間のリスト' })),
  issue_date: t.Date({ description: '申請日' }),
  comment: t.Optional(
    t.Union([t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }), t.Null()]),
  ),
  status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
    example: 'in_progress',
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    default: undefined,
  }),
  passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
  approval_flow_route_id: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID',
  }),
  approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
  approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
  comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      }),
      t.Null(),
    ]),
  ),
  current_round: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  }),
  proxy_applicant_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '代理申請者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1PaidHolidayIndexResponseSchema = t.Object({
  paid_holidays: t.Array(
    t.Union([
      ApiV1PaidHolidayIndexResponseParamsSchema,
      LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    ]),
  ),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1PaidHolidayResponseSchema = t.Object({
  paid_holiday: t.Union([
    ApiV1PaidHolidayResponseParamsSchema,
    LegacyApiV1PaidHolidayResponseParamsSchema,
  ]),
})

export const ApiV1PaidHolidayRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  target_date: t.Date({ example: '2018-07-31', description: '対象日（必須）' }),
  values: t.Array(
    t.Object({
      type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hourly'], {
        example: 'half',
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        default: undefined,
      }),
      start_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '12:00',
            description:
              '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          }),
          t.Null(),
        ]),
      ),
      end_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '23:59',
            description:
              '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  comment: t.Optional(t.String({ maxLength: 255, example: '申請理由', description: '申請理由' })),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const LegacyApiV1PaidHolidayRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  target_date: t.Date({ example: '2018-07-31', description: '対象日（必須）' }),
  holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
    example: 'half',
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
    default: undefined,
  }),
  start_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}?$',
      example: '12:00',
      description:
        '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
    }),
  ),
  end_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}?$',
      example: '23:59',
      description:
        '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
    }),
  ),
  comment: t.Optional(t.String({ maxLength: 255, example: '申請理由', description: '申請理由' })),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const ApiV1specialHolidayIndexResponseSchema = t.Object({
  special_holidays: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '申請ID',
      }),
      company_id: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '事業所ID',
      }),
      application_number: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '申請No',
      }),
      applicant_id: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '申請者のユーザーID',
      }),
      approver_ids: t.Optional(
        t.Array(
          t.Union([
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '承認者のユーザーID',
            }),
            t.Null(),
          ]),
          {
            description:
              '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
          },
        ),
      ),
      target_date: t.Date({ description: '対象日' }),
      special_holiday_setting_id: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '特別休暇設定ID',
      }),
      special_holiday_name: t.String({
        maxLength: 255,
        example: '特別休暇名称',
        description: '特別休暇名称',
      }),
      holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
        example: 'half',
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
        default: undefined,
      }),
      start_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '12:00',
            description: '取得予定開始時間',
          }),
          t.Null(),
        ]),
      ),
      end_at: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
            example: '23:59',
            description: '取得予定終了時間',
          }),
          t.Null(),
        ]),
      ),
      issue_date: t.Date({ description: '申請日' }),
      comment: t.Optional(
        t.Union([
          t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }),
          t.Null(),
        ]),
      ),
      status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        default: undefined,
      }),
      revoke_status: t.Union([
        t.UnionEnum(['revoking', 'revoked'], {
          example: null,
          description:
            '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
          default: undefined,
        }),
        t.Null(),
      ]),
      passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
      proxy_applicant_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            example: 1,
            description: '代理申請者のユーザーID',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1specialHolidayResponseSchema = t.Object({
  special_holiday: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '申請ID',
    }),
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '事業所ID',
    }),
    application_number: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '申請No',
    }),
    applicant_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '申請者のユーザーID',
    }),
    approver_ids: t.Optional(
      t.Array(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            example: 1,
            description: '承認者のユーザーID',
          }),
          t.Null(),
        ]),
        {
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        },
      ),
    ),
    target_date: t.Date({ description: '対象日' }),
    special_holiday_setting_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '特別休暇設定ID',
    }),
    special_holiday_name: t.String({
      maxLength: 255,
      example: '特別休暇名称',
      description: '特別休暇名称',
    }),
    holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
      example: 'half',
      description:
        '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
      default: undefined,
    }),
    start_at: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '12:00',
          description: '取得予定開始時間',
        }),
        t.Null(),
      ]),
    ),
    end_at: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          example: '23:59',
          description: '取得予定終了時間',
        }),
        t.Null(),
      ]),
    ),
    issue_date: t.Date({ description: '申請日' }),
    comment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, example: '申請理由', description: '申請理由' }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
      example: 'in_progress',
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      default: undefined,
    }),
    revoke_status: t.Union([
      t.UnionEnum(['revoking', 'revoked'], {
        example: null,
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        default: undefined,
      }),
      t.Null(),
    ]),
    passed_auto_check: t.Boolean({ example: true, description: '自動チェック結果' }),
    approval_flow_route_id: t.Integer({
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '申請経路ID',
    }),
    approval_flow_route_name: t.String({ example: '申請経路', description: '申請経路名' }),
    approval_flow_logs: t.Array(ApiV1ApprovalFlowLogsParamsSchema, { description: '承認履歴' }),
    comments: t.Array(ApiV1ApprovalFlowCommentsParamsSchema, {
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
        }),
        t.Null(),
      ]),
    ),
    current_round: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    }),
    proxy_applicant_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: 1,
          description: '代理申請者のユーザーID',
        }),
        t.Null(),
      ]),
    ),
  }),
})

export const ApiV1specialHolidayRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  target_date: t.Date({ example: '2018-07-31', description: '対象日（必須）' }),
  special_holiday_setting_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '特別休暇設定ID（必須）',
  }),
  holiday_type: t.UnionEnum(['full', 'half', 'morning', 'afternoon', 'hour'], {
    example: 'half',
    description:
      '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
    default: undefined,
  }),
  start_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}?$',
      example: '12:00',
      description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
    }),
  ),
  end_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}?$',
      example: '23:59',
      description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
    }),
  ),
  comment: t.Optional(t.String({ maxLength: 255, example: '申請理由', description: '申請理由' })),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const ApiV1OvertimeWorkIndexResponseSchema = t.Object({
  overtime_works: t.Array(ApiV1OvertimeWorkIndexResponseParamsSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1OvertimeWorkResponseSchema = t.Object({
  overtime_work: ApiV1OvertimeWorkResponseParamsSchema,
})

export const ApiV1OvertimeWorkRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID（必須）',
  }),
  target_date: t.Date({ description: '対象日（必須）' }),
  start_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '12:00',
      description: '取得予定開始時間',
    }),
  ),
  end_at: t.Optional(
    t.String({
      pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      example: '23:59',
      description: '取得予定終了時間',
    }),
  ),
  early_work_start_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description: '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
      }),
      t.Null(),
    ]),
  ),
  early_work_end_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description: '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
      }),
      t.Null(),
    ]),
  ),
  overtime_work_start_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '12:00',
        description: '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
      }),
      t.Null(),
    ]),
  ),
  overtime_work_end_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        example: '23:59',
        description: '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
      }),
      t.Null(),
    ]),
  ),
  comment: t.Optional(t.String({ maxLength: 255, example: '申請理由', description: '申請理由' })),
  approval_flow_route_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '申請経路ID（必須）',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
})

export const ApiV1ApprovalActionRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  approval_action: t.UnionEnum(['approve', 'cancel', 'feedback', 'force_feedback'], {
    example: 'approve',
    description:
      '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
    default: undefined,
  }),
  target_round: t.Union([
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description:
        '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
    }),
    t.Null(),
  ]),
  target_step_id: t.Union([
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
    }),
    t.Null(),
  ]),
  next_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '次のステップの承認者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = t.Object({
  id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1, description: '申請経路ID' }),
  name: t.Optional(t.String({ example: '申請経路', description: '申請経路名' })),
  description: t.Optional(t.String({ example: '申請経路の説明', description: '申請経路の説明' })),
  user_id: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '更新したユーザーのユーザーID',
      }),
      t.Null(),
    ]),
  ),
  definition_system: t.Optional(
    t.Boolean({ example: true, description: 'システム作成の申請経路かどうか' }),
  ),
  first_step_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '最初の承認ステップのID',
    }),
  ),
  usages: t.Optional(
    t.Array(
      t.UnionEnum(['AttendanceWorkflow', 'PersonalDataWorkflow'], {
        example: 'AttendanceWorkflow',
        default: undefined,
      }),
      {
        description:
          '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
      },
    ),
  ),
})

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = t.Object({
  approval_flow_routes: t.Array(ApiV1ApprovalFlowRouteIndexResponseParamsSchema),
})

export const ApiV1FlowRouteStepSrializerSchema = t.Array(
  t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1, description: '承認ステップID' }),
    next_step_id: t.Union([
      t.Integer({ minimum: 1, maximum: 2147483647, example: 2, description: '次の承認ステップID' }),
      t.Null(),
    ]),
    resource_type: t.UnionEnum(
      [
        'predefined_user',
        'selected_user',
        'unspecified',
        'and_resource',
        'or_resource',
        'and_position',
        'or_position',
      ],
      {
        example: 'predefined_user',
        description:
          '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
        default: undefined,
      },
    ),
    user_ids: t.Optional(
      t.Array(
        t.Integer({
          minimum: 1,
          maximum: 2147483647,
          example: 3,
          description: '承認者のユーザーID',
        }),
        { description: '承認者のユーザーID (配列)' },
      ),
    ),
  }),
  { description: '承認ステップ（配列）' },
)

export const ApiV1ApprovalFlowRouteResponseParamsSchema = t.Object({
  id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1, description: '申請経路ID' }),
  name: t.Optional(t.String({ example: '申請経路', description: '申請経路名' })),
  description: t.Optional(t.String({ example: '申請経路の説明', description: '申請経路の説明' })),
  user_id: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '更新したユーザーのユーザーID',
      }),
      t.Null(),
    ]),
  ),
  definition_system: t.Optional(
    t.Boolean({ example: true, description: 'システム作成の申請経路かどうか' }),
  ),
  first_step_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '最初の承認ステップのID',
    }),
  ),
  usages: t.Optional(
    t.Array(
      t.UnionEnum(['AttendanceWorkflow', 'PersonalDataWorkflow'], {
        example: 'AttendanceWorkflow',
        default: undefined,
      }),
      {
        description:
          '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
      },
    ),
  ),
  steps: t.Optional(ApiV1FlowRouteStepSrializerSchema),
})

export const ApiV1ApprovalFlowRouteResponseSchema = t.Object({
  approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema,
})

export const ApiV1EmployeeYearendAdjustmentParamsSchema = t.Object({
  employee_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  num: t.Optional(t.String({ description: '従業員番号' })),
  employee_display_name: t.Optional(t.String({ description: '従業員名' })),
  is_not_adjust: t.Optional(
    t.Boolean({ description: '年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象' }),
  ),
  status: t.Optional(
    t.UnionEnum(['initialized', 'in_employee_progress', 'submitted', 'fixed'], {
      description:
        '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
      default: undefined,
    }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = t.Object({
  employees: t.Optional(t.Array(ApiV1EmployeeYearendAdjustmentParamsSchema)),
  total_count: t.Optional(
    t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, description: '合計件数' }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = t.Object({
  last_name: t.String({ maxLength: 255, example: '山田', description: '姓 null不可' }),
  first_name: t.String({ maxLength: 255, example: '太郎', description: '名 null不可' }),
  last_name_kana: t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  first_name_kana: t.String({ maxLength: 255, example: 'タロウ', description: '名カナ' }),
  zipcode1: t.String({ maxLength: 3, example: '141', description: '住民票住所の郵便番号1' }),
  zipcode2: t.String({ maxLength: 4, example: '0031', description: '住民票住所の郵便番号2' }),
  prefecture_code: t.Integer({
    minimum: -1,
    maximum: 46,
    example: 12,
    description:
      '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  }),
  address: t.String({
    maxLength: 255,
    example: '品川区大崎1-2-2',
    description: '住民票住所の市区町村以降の住所',
  }),
  address_kana: t.Optional(
    t.String({
      maxLength: 255,
      example: 'シナガワクオオサキ1-2-2',
      description: '住民票住所の市区町村以降の住所カナ',
    }),
  ),
  payer_type: t.Optional(
    t.UnionEnum(['kou', 'otsu', 'hei'], {
      description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
      default: undefined,
    }),
  ),
  widow_type: t.Optional(
    t.UnionEnum(['na', 'widow', 'one_parent'], {
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
      default: undefined,
    }),
  ),
  disability_type: t.Optional(
    t.UnionEnum(['na', 'general', 'heavy'], {
      description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
      default: undefined,
    }),
  ),
  married: t.Optional(t.Boolean({ description: '配偶者の有無 null不可' })),
  is_working_student: t.Optional(t.Boolean({ description: '勤労学生かどうか null不可' })),
  is_foreigner: t.Optional(t.Boolean({ description: '外国人かどうか null不可' })),
  other_company_revenue: t.Optional(
    t.Union([
      t.Integer({
        minimum: -999999999,
        maximum: 1999999999,
        example: 1000000,
        description: 'その他の事業所の給与収入',
      }),
      t.Null(),
    ]),
  ),
  all_other_income: t.Optional(
    t.Union([
      t.Integer({
        minimum: -999999999,
        maximum: 1999999999,
        example: 1000000,
        description: '給与以外の所得',
      }),
      t.Null(),
    ]),
  ),
  householder: t.Optional(
    t.UnionEnum(
      [
        'myself',
        'husband',
        'wife',
        'father',
        'mother',
        'child',
        'senior_brother',
        'junior_brother',
        'senior_sister',
        'junior_sister',
        'grandchild',
        'grandfather',
        'grandmother',
        'father_in_law',
        'mother_in_law',
        'grandfather_in_law',
        'grandmother_in_law',
        'other',
      ],
      {
        description:
          '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
        default: undefined,
      },
    ),
  ),
  householder_name: t.Optional(
    t.String({ maxLength: 255, example: '山田 太郎', description: '世帯主の名前' }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
})

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = t.Object({
  employee_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '従業員ID',
    }),
  ),
  num: t.Optional(
    t.String({
      example: 'A-001',
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
    }),
  ),
  last_name: t.Optional(t.String({ maxLength: 255, example: '山田', description: '姓 null不可' })),
  first_name: t.Optional(t.String({ maxLength: 255, example: '太郎', description: '名 null不可' })),
  last_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  ),
  first_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'タロウ', description: '名カナ' }),
  ),
  birth_date: t.Optional(t.Date({ description: '生年月日' })),
  entry_date: t.Optional(t.Date({ description: '入社日' })),
  retire_date: t.Optional(t.Union([t.Date({ description: '退職日' }), t.Null()])),
  employment_type: t.Optional(
    t.Union([
      t.String({
        description:
          '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(t.Union([t.String({ description: '肩書' }), t.Null()])),
  zipcode1: t.Optional(
    t.Union([
      t.String({ maxLength: 3, example: '141', description: '住民票住所の郵便番号1' }),
      t.Null(),
    ]),
  ),
  zipcode2: t.Optional(
    t.Union([
      t.String({ maxLength: 4, example: '0031', description: '住民票住所の郵便番号2' }),
      t.Null(),
    ]),
  ),
  prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 46,
        example: 12,
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      }),
      t.Null(),
    ]),
  ),
  address: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '品川区大崎1-2-2',
        description: '住民票住所の市区町村以降の住所',
      }),
      t.Null(),
    ]),
  ),
  address_kana: t.Optional(
    t.String({
      maxLength: 255,
      example: 'シナガワクオオサキ1-2-2',
      description: '住民票住所の市区町村以降の住所カナ',
    }),
  ),
  payer_type: t.Optional(
    t.UnionEnum(['kou', 'otsu', 'hei'], {
      description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
      default: undefined,
    }),
  ),
  widow_type: t.Optional(
    t.UnionEnum(['na', 'widow', 'one_parent'], {
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
      default: undefined,
    }),
  ),
  disability_type: t.Optional(
    t.UnionEnum(['na', 'general', 'heavy'], {
      description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
      default: undefined,
    }),
  ),
  married: t.Optional(t.Boolean({ description: '配偶者の有無' })),
  is_working_student: t.Optional(t.Boolean({ description: '勤労学生かどうか' })),
  is_foreigner: t.Optional(t.Boolean({ description: '外国人かどうか' })),
  other_company_revenue: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 1999999999,
        example: 1000000,
        description: 'その他の事業所の給与収入',
      }),
      t.Null(),
    ]),
  ),
  all_other_income: t.Optional(
    t.Union([
      t.Integer({
        minimum: -999999999,
        maximum: 1999999999,
        example: 1000000,
        description: '給与以外の所得',
      }),
      t.Null(),
    ]),
  ),
  householder: t.Optional(
    t.UnionEnum(
      [
        'myself',
        'husband',
        'wife',
        'father',
        'mother',
        'child',
        'senior_brother',
        'junior_brother',
        'senior_sister',
        'junior_sister',
        'grandchild',
        'grandfather',
        'grandmother',
        'father_in_law',
        'mother_in_law',
        'grandfather_in_law',
        'grandmother_in_law',
        'other',
      ],
      {
        description:
          '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
        default: undefined,
      },
    ),
  ),
  householder_name: t.Optional(
    t.String({ maxLength: 255, example: '山田 太郎', description: '世帯主の名前' }),
  ),
  is_calc_income_tax: t.Optional(t.Boolean({ description: '所得税の計算対象かどうか' })),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = t.Object({
  employees: t.Optional(ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema),
})

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: '家族情報ID',
    }),
  ),
  last_name: t.Optional(t.String({ maxLength: 255, example: '山田', description: '姓 null不可' })),
  first_name: t.Optional(t.String({ maxLength: 255, example: '花子', description: '名 null不可' })),
  last_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  ),
  first_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ハナコ', description: '名カナ' }),
  ),
  relationship: t.Optional(
    t.UnionEnum(
      [
        'spouse',
        'father',
        'mother',
        'child',
        'senior_brother',
        'junior_brother',
        'senior_sister',
        'junior_sister',
        'grandchild',
        'grandfather',
        'grandmother',
        'father_in_law',
        'mother_in_law',
        'grandfather_in_law',
        'grandmother_in_law',
        'other',
        'great_grandfather',
        'great_grandmother',
        'spouses_child',
      ],
      {
        description:
          '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
        default: undefined,
      },
    ),
  ),
  birth_date: t.Optional(
    t.Date({
      example: '1999-01-01',
      description: '生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能',
    }),
  ),
  social_insurance_and_tax_dependent: t.Optional(
    t.UnionEnum(
      ['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'],
      {
        description:
          '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
        default: undefined,
      },
    ),
  ),
  income: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
    }),
  ),
  employment_revenue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  all_other_income: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  disability_type: t.Optional(
    t.UnionEnum(['na', 'general', 'heavy'], {
      description:
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      default: undefined,
    }),
  ),
  residence_type: t.Optional(
    t.UnionEnum(['live_in', 'resident', 'non_resident'], {
      description:
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
      default: undefined,
    }),
  ),
  zipcode1: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        example: '141',
        description:
          '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      }),
      t.Null(),
    ]),
  ),
  zipcode2: t.Optional(
    t.Union([
      t.String({
        maxLength: 4,
        example: '0031',
        description:
          '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      }),
      t.Null(),
    ]),
  ),
  prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      example: 12,
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
    }),
  ),
  address: t.Optional(
    t.String({
      maxLength: 255,
      example: '品川区大崎1-2-2',
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
    }),
  ),
  address_kana: t.Optional(
    t.String({
      maxLength: 255,
      example: 'シナガワクオオサキ1-2-2',
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
    }),
  ),
  annual_remittance_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  non_resident_dependents_reason: t.Optional(
    t.UnionEnum(
      ['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'],
      {
        description:
          '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
        default: undefined,
      },
    ),
  ),
  is_resident_tax_only_deduction: t.Optional(
    t.Boolean({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
    }),
  ),
  retirement_income: t.Optional(
    t.Integer({ format: 'int32', minimum: 0, maximum: 999999999, description: '退職所得' }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = t.Object({
  id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647, description: '保険料id' })),
  type: t.Optional(
    t.UnionEnum(
      [
        'life_care_pension_insurance',
        'earthquake_non_life_insurance',
        'social_insurance',
        'other_insurance',
      ],
      {
        description:
          '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
        default: undefined,
      },
    ),
  ),
  category: t.Optional(
    t.UnionEnum(
      [
        'life',
        'care',
        'pension',
        'earthquake',
        'old_long_term_non_life',
        'national_pension',
        'national_pension_fund_premium',
        'national_health',
        'care_insurance_deduction_of_pension',
        'health',
        'employee_pension',
        'advanced_elderly_medical',
        'sema',
        'idc',
        'cdc',
        'dsma',
        'none',
      ],
      {
        example: 'life',
        description:
          '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
        default: undefined,
      },
    ),
  ),
  new_or_old: t.Optional(
    t.UnionEnum(['new', 'old', 'none'], {
      description:
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
      default: undefined,
    }),
  ),
  company_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'freee生命保険株式会社',
        description:
          '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  kind_of_purpose: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '利差配当付終身',
        description:
          '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  period: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          '終身',
          '0年',
          '1年',
          '2年',
          '3年',
          '4年',
          '5年',
          '6年',
          '7年',
          '8年',
          '9年',
          '10年',
          '11年',
          '12年',
          '13年',
          '14年',
          '15年',
          '16年',
          '17年',
          '18年',
          '19年',
          '20年',
          '21年',
          '22年',
          '23年',
          '24年',
          '25年',
          '26年',
          '27年',
          '28年',
          '29年',
          '30年',
          '31年',
          '32年',
          '33年',
          '34年',
          '35年',
          '36年',
          '37年',
          '38年',
          '39年',
          '40年',
          '41年',
          '42年',
          '43年',
          '44年',
          '45年',
          '46年',
          '47年',
          '48年',
          '49年',
          '50年',
          '51年',
          '52年',
          '53年',
          '54年',
          '55年',
          '56年',
          '57年',
          '58年',
          '59年',
          '60年',
          '61年',
          '62年',
          '63年',
          '64年',
          '65年',
          '66年',
          '67年',
          '68年',
          '69年',
          '70年',
          '71年',
          '72年',
          '73年',
          '74年',
          '75年',
          '76年',
          '77年',
          '78年',
          '79年',
          '80年',
          '81年',
          '82年',
          '83年',
          '84年',
          '85年',
          '86年',
          '87年',
          '88年',
          '89年',
          '90年',
          '91年',
          '92年',
          '93年',
          '94年',
          '95年',
          '96年',
          '97年',
          '98年',
          '99年',
          '100年',
          '0ヶ月',
          '1ヶ月',
          '2ヶ月',
          '3ヶ月',
          '4ヶ月',
          '5ヶ月',
          '6ヶ月',
          '7ヶ月',
          '8ヶ月',
          '9ヶ月',
          '10ヶ月',
          '11ヶ月',
          '',
        ],
        {
          example: '終身',
          description:
            '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  policyholder_last_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '契約',
        description:
          '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  policyholder_first_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '太郎',
        description:
          '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_last_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '受取',
        description:
          '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_first_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '太郎',
        description:
          '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_relationship: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'myself',
          'husband',
          'wife',
          'father',
          'mother',
          'child',
          'senior_brother',
          'junior_brother',
          'senior_sister',
          'junior_sister',
          'grandchild',
          'grandfather',
          'grandmother',
          'father_in_law',
          'mother_in_law',
          'grandfather_in_law',
          'grandmother_in_law',
          'other',
          '',
        ],
        {
          example: 'child',
          description:
            '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  payment_start_date: t.Optional(
    t.Union([
      t.String({
        pattern: '^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$',
        example: '2000-04-01',
        description:
          '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(
    t.Integer({ minimum: 0, maximum: 99999999, example: 1000000, description: '保険料額' }),
  ),
  certification_type: t.Optional(
    t.Union([
      t.Literal('xml', {
        description:
          '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
      }),
      t.Null(),
    ]),
  ),
  is_group_insurance: t.Optional(
    t.Union([t.Boolean({ description: '団体保険に該当するかどうか' }), t.Null()]),
  ),
})

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '住宅ローンID',
    }),
  ),
  residence_start_date: t.Optional(
    t.Date({ example: '2022-03-31', description: '居住開始の年月日' }),
  ),
  remaining_balance_at_yearend: t.Optional(
    t.Integer({
      minimum: -999999999,
      maximum: 999999999,
      example: 5000000,
      description: '住宅借入金等年末残高',
    }),
  ),
  category: t.Optional(
    t.UnionEnum(['general', 'qualified', 'extension', 'earthquake'], {
      description:
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
      default: undefined,
    }),
  ),
  specific_case_type: t.Optional(
    t.UnionEnum(
      [
        'not_qualified',
        'specified',
        'special_specified_or_special_exception',
        'exception_special_exception',
        'special_residential_house',
      ],
      {
        description:
          '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
        default: undefined,
      },
    ),
  ),
})

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = t.Object({
  fixed_payroll: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 10000000,
      description: '確定給与額',
    }),
  ),
  fixed_payroll_deduction: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '確定給与控除額',
    }),
  ),
  fixed_payroll_income_tax: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '確定給与所得税額',
    }),
  ),
  fixed_bonus: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 10000000,
      description: '確定賞与額',
    }),
  ),
  fixed_bonus_deduction: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '確定賞与控除額',
    }),
  ),
  fixed_bonus_income_tax: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '確定賞与所得税額',
    }),
  ),
  unentered_payroll_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力給与額',
    }),
  ),
  unentered_payroll_deduction_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力給与控除額',
    }),
  ),
  unentered_payroll_income_tax_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力給与所得税額',
    }),
  ),
  unentered_bonus_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力賞与額',
    }),
  ),
  unentered_bonus_deduction_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力賞与控除額',
    }),
  ),
  unentered_bonus_income_tax_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 500000,
      description: '未入力賞与所得税額',
    }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = t.Union([
  t.Object({
    income: t.Optional(
      t.Integer({
        minimum: -999999999,
        maximum: 999999999,
        example: 5000000,
        description: '前職の支払金額',
      }),
    ),
    deduction: t.Optional(
      t.Integer({
        minimum: -999999999,
        maximum: 999999999,
        example: 1200000,
        description: '前職の社会保険料等の金額',
      }),
    ),
    withholding_tax_amount: t.Optional(
      t.Integer({
        minimum: -999999999,
        maximum: 999999999,
        example: 100000,
        description: '前職の源泉徴収額',
      }),
    ),
    company_name: t.Optional(
      t.String({ maxLength: 255, example: '株式会社 前職', description: '前職の社名' }),
    ),
    company_address: t.Optional(
      t.String({ maxLength: 255, example: '品川区大崎1-2-2', description: '前職の事業所住所' }),
    ),
    retire_date: t.Optional(
      t.Union([
        t.Date({
          example: '2022-03-31',
          description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = t.Object({
  employee: t.Optional(ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema),
  dependents: t.Optional(
    t.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema, {
      description: '家族情報(年末調整対象外の場合は取得できません。)',
    }),
  ),
  insurances: t.Optional(
    t.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema, {
      description: '保険料情報(年末調整対象外の場合は取得できません。)',
    }),
  ),
  housing_loan_deduction: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      example: 500000,
      description: '住宅借入金等特別控除(年末調整対象外の場合は取得できません。)',
    }),
  ),
  housing_loans: t.Optional(
    t.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema, {
      description: '住宅ローン(年末調整対象外の場合は取得できません。)',
    }),
  ),
  payroll_and_bonus: t.Optional(ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema),
  previous_job: t.Optional(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema),
})

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema = t.Object({
  unentered_payroll_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力給与額',
    }),
  ),
  unentered_payroll_deduction_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力給与控除額',
    }),
  ),
  unentered_payroll_income_tax_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力給与所得税額',
    }),
  ),
  unentered_bonus_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力賞与額',
    }),
  ),
  unentered_bonus_deduction_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力賞与控除額',
    }),
  ),
  unentered_bonus_income_tax_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      example: 1000000,
      description: '未入力賞与所得税額',
    }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema = t.Object(
  { payroll_and_bonus: t.Optional(ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema) },
)

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '家族情報ID（idがない場合は新規作成になる)',
    }),
  ),
  destroy: t.Optional(
    t.Boolean({
      example: false,
      description: '家族情報を削除するか true: 削除する, false: 削除しない',
    }),
  ),
  last_name: t.String({ maxLength: 255, example: '山田', description: '姓 null不可' }),
  first_name: t.String({ maxLength: 255, example: '花子', description: '名 null不可' }),
  last_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ヤマダ', description: '姓カナ' }),
  ),
  first_name_kana: t.Optional(
    t.String({ maxLength: 255, example: 'ハナコ', description: '名カナ' }),
  ),
  relationship: t.UnionEnum(
    [
      'spouse',
      'father',
      'mother',
      'child',
      'senior_brother',
      'junior_brother',
      'senior_sister',
      'junior_sister',
      'grandchild',
      'grandfather',
      'grandmother',
      'father_in_law',
      'mother_in_law',
      'grandfather_in_law',
      'grandmother_in_law',
      'other',
      'great_grandfather',
      'great_grandmother',
      'spouses_child',
    ],
    {
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      default: undefined,
    },
  ),
  birth_date: t.Date({
    example: '1999-01-01',
    description: '生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能',
  }),
  social_insurance_and_tax_dependent: t.UnionEnum(
    ['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'],
    {
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
      default: undefined,
    },
  ),
  income: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
    }),
  ),
  employment_revenue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  all_other_income: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -999999999,
      maximum: 999999999,
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  disability_type: t.UnionEnum(['na', 'general', 'heavy'], {
    description: '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    default: undefined,
  }),
  residence_type: t.UnionEnum(['live_in', 'resident', 'non_resident'], {
    description:
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    default: undefined,
  }),
  zipcode1: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        example: '141',
        description:
          '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      }),
      t.Null(),
    ]),
  ),
  zipcode2: t.Optional(
    t.Union([
      t.String({
        maxLength: 4,
        example: '0031',
        description:
          '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      }),
      t.Null(),
    ]),
  ),
  prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      example: 12,
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
    }),
  ),
  address: t.Optional(
    t.String({
      maxLength: 255,
      example: '品川区大崎1-2-2',
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
    }),
  ),
  address_kana: t.Optional(
    t.String({
      maxLength: 255,
      example: 'シナガワクオオサキ1-2-2',
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
    }),
  ),
  annual_remittance_amount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  non_resident_dependents_reason: t.Optional(
    t.UnionEnum(
      ['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'],
      {
        description:
          '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
        default: undefined,
      },
    ),
  ),
  is_resident_tax_only_deduction: t.Optional(
    t.Boolean({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
    }),
  ),
  retirement_income: t.Optional(
    t.Integer({ format: 'int32', minimum: 0, maximum: 999999999, description: '退職所得' }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  dependents: t.Array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema, {
    description: '家族情報',
  }),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = t.Object({
  dependents: t.Optional(
    t.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema, { description: '家族情報' }),
  ),
})

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = t.Object({
  income: t.Integer({
    minimum: -999999999,
    maximum: 999999999,
    example: 5000000,
    description: '前職の支払金額',
  }),
  deduction: t.Integer({
    minimum: -999999999,
    maximum: 999999999,
    example: 1200000,
    description: '前職の社会保険料等の金額',
  }),
  withholding_tax_amount: t.Integer({
    minimum: -999999999,
    maximum: 999999999,
    example: 100000,
    description: '前職の源泉徴収額',
  }),
  company_name: t.String({ maxLength: 255, example: '株式会社 前職', description: '前職の社名' }),
  company_address: t.String({
    maxLength: 255,
    example: '品川区大崎1-2-2',
    description: '前職の事業所住所',
  }),
  retire_date: t.Date({
    example: '2022-03-31',
    description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
  }),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema = t.Object({
  previous_job: t.Optional(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema),
})

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = t.Object({
  type: t.UnionEnum(
    [
      'life_care_pension_insurance',
      'earthquake_non_life_insurance',
      'social_insurance',
      'other_insurance',
    ],
    {
      description:
        '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
      default: undefined,
    },
  ),
  category: t.UnionEnum(
    [
      'life',
      'care',
      'pension',
      'earthquake',
      'old_long_term_non_life',
      'national_pension',
      'national_pension_fund_premium',
      'national_health',
      'care_insurance_deduction_of_pension',
      'health',
      'employee_pension',
      'advanced_elderly_medical',
      'sema',
      'idc',
      'cdc',
      'dsma',
      'none',
    ],
    {
      example: 'life',
      description:
        '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
      default: undefined,
    },
  ),
  new_or_old: t.UnionEnum(['new', 'old', 'none'], {
    description:
      '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    default: undefined,
  }),
  company_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'freee生命保険株式会社',
        description:
          '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  kind_of_purpose: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '利差配当付終身',
        description:
          '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  period: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          '終身',
          '0年',
          '1年',
          '2年',
          '3年',
          '4年',
          '5年',
          '6年',
          '7年',
          '8年',
          '9年',
          '10年',
          '11年',
          '12年',
          '13年',
          '14年',
          '15年',
          '16年',
          '17年',
          '18年',
          '19年',
          '20年',
          '21年',
          '22年',
          '23年',
          '24年',
          '25年',
          '26年',
          '27年',
          '28年',
          '29年',
          '30年',
          '31年',
          '32年',
          '33年',
          '34年',
          '35年',
          '36年',
          '37年',
          '38年',
          '39年',
          '40年',
          '41年',
          '42年',
          '43年',
          '44年',
          '45年',
          '46年',
          '47年',
          '48年',
          '49年',
          '50年',
          '51年',
          '52年',
          '53年',
          '54年',
          '55年',
          '56年',
          '57年',
          '58年',
          '59年',
          '60年',
          '61年',
          '62年',
          '63年',
          '64年',
          '65年',
          '66年',
          '67年',
          '68年',
          '69年',
          '70年',
          '71年',
          '72年',
          '73年',
          '74年',
          '75年',
          '76年',
          '77年',
          '78年',
          '79年',
          '80年',
          '81年',
          '82年',
          '83年',
          '84年',
          '85年',
          '86年',
          '87年',
          '88年',
          '89年',
          '90年',
          '91年',
          '92年',
          '93年',
          '94年',
          '95年',
          '96年',
          '97年',
          '98年',
          '99年',
          '100年',
          '0ヶ月',
          '1ヶ月',
          '2ヶ月',
          '3ヶ月',
          '4ヶ月',
          '5ヶ月',
          '6ヶ月',
          '7ヶ月',
          '8ヶ月',
          '9ヶ月',
          '10ヶ月',
          '11ヶ月',
          '',
        ],
        {
          example: '終身',
          description:
            '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  policyholder_last_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '契約',
        description:
          '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  policyholder_first_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '太郎',
        description:
          '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_last_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '受取',
        description:
          '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_first_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '太郎',
        description:
          '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  recipient_relationship: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'myself',
          'husband',
          'wife',
          'father',
          'mother',
          'child',
          'senior_brother',
          'junior_brother',
          'senior_sister',
          'junior_sister',
          'grandchild',
          'grandfather',
          'grandmother',
          'father_in_law',
          'mother_in_law',
          'grandfather_in_law',
          'grandmother_in_law',
          'other',
          '',
        ],
        {
          example: 'child',
          description:
            '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  payment_start_date: t.Optional(
    t.Union([
      t.String({
        pattern: '^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$',
        example: '2000-04-01',
        description:
          '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Integer({ minimum: 0, maximum: 99999999, example: 1000000, description: '保険料額' }),
  is_group_insurance: t.Optional(
    t.Union([t.Boolean({ description: '団体保険に該当するかどうか' }), t.Null()]),
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = t.Object({
  insurances: t.Optional(t.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema)),
})

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = t.Object({
  residence_start_date: t.Date({
    example: '2022-03-31',
    description: '居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能',
  }),
  remaining_balance_at_yearend: t.Integer({
    minimum: -999999999,
    maximum: 999999999,
    example: 5000000,
    description: '住宅借入金等年末残高',
  }),
  category: t.UnionEnum(['general', 'qualified', 'extension', 'earthquake'], {
    description:
      '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
    default: undefined,
  }),
  specific_case_type: t.UnionEnum(
    [
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ],
    {
      description:
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
      default: undefined,
    },
  ),
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '更新対象事業所ID（必須）',
  }),
  housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
})

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema = t.Object({
  housing_loan_deduction: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      example: 500000,
      description: '住宅借入金等特別控除',
    }),
  ),
  housing_loans: t.Optional(
    t.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema, {
      description: '住宅ローン',
    }),
  ),
})

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = t.Object({
  attendance_tag: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '勤怠タグID',
    }),
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '事業所ID',
    }),
    name: t.String({ example: '勤怠タグの名称', description: '勤怠タグ名称' }),
    description: t.String({ example: '勤怠タグの備考', description: '勤怠タグ備考' }),
    max_amount: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 999,
      example: 1,
      description: '勤怠タグ回数上限',
    }),
    published: t.Boolean({ example: true, description: '勤怠タグ公開ステータス' }),
    is_employee_usable: t.Boolean({ example: true, description: '対象従業員が利用可能かどうか' }),
  }),
  amount: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 999,
    example: 1,
    description: '勤怠タグ回数',
  }),
})

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  name: t.String({ example: '勤怠タグの名称', description: '勤怠タグ名称' }),
  description: t.String({ example: '勤怠タグの備考', description: '勤怠タグ備考' }),
  input_unit_mins: t.UnionEnum([1, 5, 10, 15, 30, 60], {
    example: 15,
    description: '勤怠タグ時間数入力単位（分）',
    default: undefined,
  }),
  max_mins: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 5999,
    example: 480,
    description: '勤怠タグ時間数上限（分）',
  }),
  published: t.Boolean({ example: true, description: '勤怠タグ公開ステータス' }),
  is_employee_usable: t.Boolean({ example: true, description: '対象従業員が利用可能かどうか' }),
})

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = t.Object({
  attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  mins: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 5999,
    example: 60,
    description: '勤怠タグ時間数（分）',
  }),
})

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = t.Object({
  attendance_tag_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  mins: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 5999,
    example: 60,
    description: '勤怠タグ時間数（分）',
  }),
})

export const ApiV1EmployeesAttendanceTagSerializerSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  name: t.String({ example: '勤怠タグの名称', description: '勤怠タグ名称' }),
  description: t.String({ example: '勤怠タグの備考', description: '勤怠タグ備考' }),
  max_amount: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 999,
    example: 1,
    description: '勤怠タグ回数上限',
  }),
  published: t.Boolean({ example: true, description: '勤怠タグ公開ステータス' }),
  is_employee_usable: t.Boolean({ example: true, description: '対象従業員が利用可能かどうか' }),
})

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = t.Object({
  employee_attendance_tags: t.Optional(t.Array(ApiV1EmployeesAttendanceTagSerializerSchema)),
  employee_attendance_mins_tags: t.Optional(
    t.Array(ApiV1EmployeesAttendanceMinsTagSerializerSchema),
  ),
})

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = t.Object({
  employee_attendance_tags: t.Optional(
    t.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
  ),
  employee_attendance_mins_tags: t.Optional(
    t.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  ),
})

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = t.Object({
  attendance_tag_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  amount: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 999,
    example: 1,
    description: '勤怠タグ回数',
  }),
})

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  employee_attendance_tags: t.Optional(
    t.Array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema, {
      description: '更新対象の勤怠タグのリスト',
    }),
  ),
  employee_attendance_mins_tags: t.Optional(
    t.Array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema, {
      description: '更新対象の勤怠時間数タグのリスト',
    }),
  ),
})

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = t.Object({
  employee_attendance_tags: t.Optional(
    t.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
  ),
  employee_attendance_mins_tags: t.Optional(
    t.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  ),
})

export const ApiV1EmployeesAttendanceTagSummarySchema = t.Object({
  attendance_tag: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '勤怠タグID',
    }),
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '事業所ID',
    }),
    name: t.String({ example: '勤怠タグの名称', description: '勤怠タグ名称' }),
    description: t.String({ example: '勤怠タグの備考', description: '勤怠タグ備考' }),
    max_amount: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 999,
      example: 1,
      description: '勤怠タグ回数上限',
    }),
    published: t.Boolean({ example: true, description: '勤怠タグ公開ステータス' }),
    is_employee_usable: t.Boolean({ example: true, description: '対象従業員が利用可能かどうか' }),
  }),
  amount: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 99999,
    example: 1,
    description: '勤怠タグ回数',
  }),
})

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = t.Object({
  attendance_mins_tag: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '勤怠タグID',
    }),
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '事業所ID',
    }),
    name: t.String({ example: '勤怠タグの名称', description: '勤怠タグ名称' }),
    description: t.String({ example: '勤怠タグの備考', description: '勤怠タグ備考' }),
    input_unit_mins: t.UnionEnum([1, 5, 10, 15, 30, 60], {
      example: 15,
      description: '時間数入力単位（分）',
      default: undefined,
    }),
    max_mins: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 5999,
      example: 180,
      description: '時間数上限（分）',
    }),
    published: t.Boolean({ example: true, description: '勤怠タグ公開ステータス' }),
    is_employee_usable: t.Boolean({ example: true, description: '対象従業員が利用可能かどうか' }),
  }),
  mins: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 44640,
    example: 60,
    description: '勤怠タグ時間数（分）',
  }),
})

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = t.Object({
  employee_attendance_tag_summaries: t.Optional(t.Array(ApiV1EmployeesAttendanceTagSummarySchema)),
  employee_attendance_mins_tag_summaries: t.Optional(
    t.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  ),
})

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = t.Object({
  attendance_tag_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  amount: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 99999,
    example: 1,
    description: '勤怠タグ回数',
  }),
})

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = t.Object({
  attendance_tag_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '勤怠タグID',
  }),
  mins: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 44640,
    example: 60,
    description: '勤怠タグ時間数（分）',
  }),
})

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  employee_attendance_tag_summaries: t.Optional(
    t.Array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema, {
      description: '更新対象の勤怠タグサマリのリスト',
    }),
  ),
  employee_attendance_mins_tag_summaries: t.Optional(
    t.Array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema, {
      description: '更新対象の時間数タグサマリのリスト',
    }),
  ),
})

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = t.Object({
  employee_attendance_tag_summaries: t.Optional(t.Array(ApiV1EmployeesAttendanceTagSummarySchema)),
  employee_attendance_mins_tag_summaries: t.Optional(
    t.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  ),
})

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = t.Object({
  group_memberships: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'グループ所属ID',
      }),
      start_date: t.Date({ example: '2000-01-01', description: '開始日' }),
      end_date: t.Union([t.Date({ example: '2020-01-01', description: '終了日' }), t.Null()]),
      boss_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '上司ID',
          }),
          t.Null(),
        ]),
      ),
      main_duty: t.UnionEnum(['unspecified', 'sub_duty', 'main_duty'], {
        example: 'main_duty',
        description: '主務',
        default: undefined,
      }),
      group_id: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description: '部門ID',
      }),
      group_code: t.String({ example: 'group2', description: '部門コード' }),
      group_name: t.String({ example: '営業部', description: '部門名称' }),
      position_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: '役職ID',
          }),
          t.Null(),
        ]),
      ),
      position_code: t.Optional(
        t.Union([t.String({ example: 'position1', description: '役職コード' }), t.Null()]),
      ),
      position_name: t.Optional(
        t.Union([t.String({ example: '部長', description: '役職名称' }), t.Null()]),
      ),
    }),
  ),
  total_count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1AllowanceSerializerSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'その他手当ID' }),
  company_id: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '事業所ID',
  }),
  name: t.String({ description: 'その他手当名' }),
  description: t.Optional(t.Union([t.String({ description: '説明' }), t.Null()])),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly', 'bonus'], {
    description: '支給タイミング',
    default: undefined,
  }),
  calc_type: t.UnionEnum(
    ['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag'],
    { description: '計算タイプ', default: undefined },
  ),
  is_active: t.Boolean({ description: '表示状態' }),
  amount: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: '金額（変動手当の場合はnull）' }),
      t.Null(),
    ]),
  ),
  amount_source: t.UnionEnum(['direct', 'system_overtime_charge', 'system_deduction_charge'], {
    description: '金額ソース',
    default: undefined,
  }),
  is_daily_prorated: t.Boolean({
    description: '日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）',
  }),
  formula_element: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'num_absences',
          'num_paid_holidays',
          'num_total_workdays',
          'num_work_days_with_early_leaving',
          'num_work_days_with_lateness',
          'total_excess_statutory_work_mins',
          'total_holiday_work_mins',
          'total_lateness_and_early_leaving_mins',
          'total_latenight_work_mins',
          'total_normal_work_mins',
          'total_overtime_work_mins',
          'total_prescribed_holiday_work_mins',
          'total_work_mins',
          'company_profile_custom_field',
          'attendance_tag_total_count',
          'attendance_tag_assigned_days',
          'attendance_tag_total_excess_statutory_work_mins',
          'attendance_tag_total_prescribed_holiday_work_mins',
          'attendance_tag_total_holiday_work_mins',
          'attendance_tag_total_latenight_work_mins',
          'attendance_tag_total_normal_work_mins',
          'attendance_tag_total_overtime_work_mins',
          'attendance_tag_total_work_mins',
        ],
        {
          description:
            '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
          deprecated: true,
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  formula_element_code: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'num_absences',
          'num_paid_holidays',
          'num_total_workdays',
          'num_work_days_with_early_leaving',
          'num_work_days_with_lateness',
          'total_overtime_within_statutory_work_mins',
          'total_holiday_work_mins',
          'total_lateness_and_early_leaving_mins',
          'total_latenight_work_mins',
          'total_normal_work_mins',
          'total_overtime_excess_statutory_work_mins',
          'total_prescribed_holiday_work_mins',
          'total_work_mins',
          'company_profile_custom_field',
          'attendance_tag_total_count',
          'attendance_tag_assigned_days',
          'attendance_tag_total_overtime_within_statutory_work_mins',
          'attendance_tag_total_prescribed_holiday_work_mins',
          'attendance_tag_total_holiday_work_mins',
          'attendance_tag_total_latenight_work_mins',
          'attendance_tag_total_normal_work_mins',
          'attendance_tag_total_overtime_excess_statutory_work_mins',
          'attendance_tag_total_work_mins',
        ],
        {
          description:
            '計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  round_type: t.Optional(
    t.Union([
      t.UnionEnum(['round', 'floor', 'ceil'], {
        description: '端数処理（calc_typeがfixedの場合はnull）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  rate_multiplier: t.Optional(
    t.Union([
      t.Number({
        description:
          '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
      }),
      t.Null(),
    ]),
  ),
  company_profile_custom_field_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'カスタム項目ID（calc_typeがcustomの場合のみ）',
      }),
      t.Null(),
    ]),
  ),
  attendance_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）',
      }),
      t.Null(),
    ]),
  ),
  is_affect_income_tax: t.Boolean({ description: '所得税の計算に含める' }),
  is_affect_employment_insurance: t.Boolean({ description: '社会保険料の計算に含める' }),
  is_affect_labor_insurance: t.Boolean({ description: '労働保険料の計算に含める' }),
  is_affect_overtime_wage_base: t.Boolean({
    description: '割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  }),
  is_affect_attendance_deduction_base: t.Boolean({
    description: '勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）',
  }),
  is_affect_fixed_wage: t.Boolean({
    description: '固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  }),
})

export const ApiV1AllowancesIndexResponseSchema = t.Object({
  allowances: t.Array(ApiV1AllowanceSerializerSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1AllowanceResponseSchema = t.Object({ allowance: ApiV1AllowanceSerializerSchema })

export const ApiV1DeductionSerializerSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '控除ID' }),
  company_id: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: '事業所ID',
  }),
  name: t.String({ description: '控除名' }),
  description: t.Optional(t.Union([t.String({ description: '説明' }), t.Null()])),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly', 'bonus'], {
    description: '控除タイミング',
    default: undefined,
  }),
  calc_type: t.UnionEnum(['fixed', 'attendance_day_tag'], {
    description: '計算タイプ',
    default: undefined,
  }),
  is_active: t.Boolean({ description: '表示状態' }),
  amount: t.Union([t.Integer({ maximum: 9007199254740991, description: '金額' }), t.Null()]),
  is_affect_income_tax: t.Boolean({ description: '所得税の計算に含める' }),
  attendance_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '勤怠タグID（calc_typeがattendance_day_tagの場合のみ）',
      }),
      t.Null(),
    ]),
  ),
})

export const ApiV1DeductionsIndexResponseSchema = t.Object({
  deductions: t.Array(ApiV1DeductionSerializerSchema),
  total_count: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '合計件数',
  }),
})

export const ApiV1DeductionResponseSchema = t.Object({ deduction: ApiV1DeductionSerializerSchema })

export const ApiV1DeductionCreateRequestSerializerSchema = t.Object({
  name: t.String({
    maxLength: 240,
    description: '控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可',
  }),
  description: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '説明。最大255文字' }), t.Null()]),
  ),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly', 'bonus'], {
    description: '控除タイミング',
    default: undefined,
  }),
  calc_type: t.Literal('fixed', { description: '計算タイプ' }),
  amount: t.Integer({
    minimum: -99999999,
    maximum: 99999999,
    description: '金額。-100,000,000 より大きく 100,000,000 未満',
  }),
  is_affect_income_tax: t.Boolean({ description: '所得税の計算に含める' }),
})

export const ApiV1DeductionsControllerCreateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '事業所ID',
  }),
  deduction: ApiV1DeductionCreateRequestSerializerSchema,
})

export const ApiV1AllowanceCreateRequestSerializerSchema = t.Object({
  name: t.String({
    maxLength: 240,
    description:
      'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
  }),
  description: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '説明。最大255文字' }), t.Null()]),
  ),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly'], {
    description: '支給タイミング（bonus は指定不可）',
    default: undefined,
  }),
  calc_type: t.Literal('fixed', { description: '計算タイプ（fixed のみ対応）' }),
  amount_source: t.Literal('direct', { description: '金額ソース（direct のみ対応）' }),
  amount: t.Integer({
    minimum: -99999999,
    maximum: 99999999,
    description: '金額。-100,000,000 より大きく 100,000,000 未満',
  }),
  is_daily_prorated: t.Optional(
    t.Boolean({ description: '日割り計算対象フラグ（デフォルト false）' }),
  ),
  is_affect_income_tax: t.Optional(
    t.Boolean({ description: '所得税の計算に含める（デフォルト true）' }),
  ),
  is_affect_employment_insurance: t.Optional(
    t.Boolean({ description: '社会保険料の計算に含める（デフォルト true）' }),
  ),
  is_affect_labor_insurance: t.Optional(
    t.Boolean({ description: '労働保険料の計算に含める（デフォルト true）' }),
  ),
  is_affect_overtime_wage_base: t.Optional(
    t.Boolean({ description: '割増賃金の計算に含める（デフォルト true）' }),
  ),
  is_affect_attendance_deduction_base: t.Optional(
    t.Boolean({ description: '勤怠控除の基礎に含める（デフォルト true）' }),
  ),
  is_affect_fixed_wage: t.Optional(
    t.Boolean({ description: '固定的賃金の計算に含める（デフォルト true）' }),
  ),
})

export const ApiV1AllowancesControllerCreateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    description: '事業所ID',
  }),
  allowance: ApiV1AllowanceCreateRequestSerializerSchema,
})

export const ApiV1EmployeesAllowanceRuleSerializerSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '従業員手当ID' }),
  employee_id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '従業員ID' }),
  allowance_id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '手当ID' }),
  allowance_name: t.String({ description: '手当名' }),
  amount: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: '手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）',
      }),
      t.Null(),
    ]),
  ),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly', 'bonus'], {
    description: '支給タイミング',
    default: undefined,
  }),
  calc_type: t.UnionEnum(
    ['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag'],
    { description: '計算タイプ', default: undefined },
  ),
})

export const ApiV1EmployeesDeductionRuleSerializerSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '従業員控除ID' }),
  employee_id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '従業員ID' }),
  deduction_id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '控除ID' }),
  deduction_name: t.String({ description: '控除名' }),
  amount: t.Optional(t.Integer({ maximum: 9007199254740991, description: '控除の金額' })),
  frequency: t.UnionEnum(['salary_this_month', 'salary_monthly', 'bonus'], {
    description: '控除タイミング',
    default: undefined,
  }),
  calc_type: t.UnionEnum(['fixed', 'attendance_day_tag'], {
    description: '計算タイプ',
    default: undefined,
  }),
})

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = t.Object({
  deduction_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '控除ID',
  }),
  amount: t.Integer({
    format: 'int32',
    minimum: -99999999,
    maximum: 99999999,
    example: 30000,
    description: '金額（数値のみ）',
  }),
})

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = t.Object({
  company_id: t.Integer({
    format: 'int32',
    minimum: 1,
    maximum: 2147483647,
    example: 1,
    description: '事業所ID',
  }),
  year: t.Integer({
    format: 'int32',
    minimum: 2000,
    maximum: 2100,
    example: 2024,
    description: '対象年',
  }),
  month: t.Integer({ format: 'int32', minimum: 1, maximum: 12, example: 6, description: '対象月' }),
  employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
})

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = t.Object({
  employee_deduction_rule: t.Optional(ApiV1EmployeesDeductionRuleSerializerSchema),
})

export const ErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        messages: t.Optional(t.Array(t.String({ example: 'リクエストの形式が不正です。' }))),
      }),
    ),
  ),
})

export const UnauthorizedErrorSchema = t.Object({
  message: t.Optional(t.String({ example: 'ログインをしてください。' })),
  messages: t.Optional(t.String()),
})

export const ForbiddenErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 403 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        messages: t.Optional(t.Array(t.String({ example: 'アクセス権限がありません。' }))),
      }),
    ),
  ),
})

export const AccessDeniedErrorSchema = t.Object({
  error: t.Optional(t.String({ example: 'access_denied' })),
  message: t.Optional(t.String({ example: 'アクセスする権限がありません' })),
  code: t.Optional(t.String({ example: 'expired_access_token' })),
})

export const NotfoundErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 404 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String({ example: 'not_found' })),
        messages: t.Optional(
          t.Array(t.String({ example: '存在しないか既に削除されたレコードです。' })),
        ),
      }),
    ),
  ),
})

export const InternalServerErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 500 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String({ example: 'internal_server_error' })),
        messages: t.Optional(
          t.Array(
            t.String({
              example:
                'エラーが発生しました。再試行しても解消しない場合は、サポートセンターまでご連絡ください。',
            }),
          ),
        ),
      }),
    ),
  ),
})
