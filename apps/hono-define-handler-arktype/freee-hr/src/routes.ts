import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiV1EmployeeUpdateRequestSerializerSchema = type({
  'num?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
    ),
  'display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
    ),
  'base_pension_num?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('基礎年金番号 数値文字列10桁固定長 例: 1111111111'),
  'employment_insurance_reference_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe(
      '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
    ),
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('生年月日 null不可'),
  entry_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('入社日 null不可'),
  'retire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
    ),
  'company_reference_date_rule_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
    ),
})

export type ApiV1EmployeeUpdateRequestSerializer =
  typeof ApiV1EmployeeUpdateRequestSerializerSchema.infer

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = type({
  'name?': type('string').describe('項目名'),
  'time?': type('string').describe('時間'),
  'amount?': type('string').describe('控除額'),
})

export type ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer =
  typeof ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema.infer

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema = type({
  'name?': type('string').describe('項目名'),
  'amount?': type('string').describe('金額'),
})

export type ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer =
  typeof ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema.infer

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = type({
  'name?': type('string').describe('項目名'),
  'time?': type('string | null').describe('時間(単位: 分)。固定残業代の場合、nullになります。'),
  'amount?': type('string').describe('手当金額'),
  'code?': type('string | null').describe(
    'コード（事業所毎に設定可能な小文字英数最大10桁のコード）',
  ),
})

export type ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer =
  typeof ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema.infer

export const ApiV1EmployeeCreateRequestSerializerSchema = type({
  'num?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
    ),
  'working_hours_system_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
    ),
  'company_reference_date_rule_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
    ),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    ),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    ),
  last_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ（必須）'),
  first_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ（必須）'),
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('生年月日（必須）'),
  entry_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('入社日（必須）'),
  'pay_calc_type?': type("'monthly' | 'daily' | 'hourly'").describe(
    '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
  ),
  'pay_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99999999',
  ).describe(
    '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
  ),
  'gender?': type("'unselected' | 'male' | 'female'").describe(
    '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
  ),
  'married?': type('boolean').describe('配偶者の有無（デフォルト: false）'),
  'no_payroll_calculation?': type('boolean').describe(
    '給与計算対象外の従業員情報を作成する場合はtrueを指定します',
  ),
})

export type ApiV1EmployeeCreateRequestSerializer =
  typeof ApiV1EmployeeCreateRequestSerializerSchema.infer

export const ApiV1GroupMembershipSerializerSchema = type({
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('開始日'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('終了日'),
  'boss_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('上司ID'),
  'main_duty?': type("'unspecified' | 'sub_duty' | 'main_duty'").describe('主務'),
  'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '部門ID',
  ),
  'group_code?': type('string').describe('部門コード'),
  'group_name?': type('string').describe('部門名称'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '部門階層レベル',
  ),
  'position_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('役職ID'),
  'position_code?': type('string | null').describe('役職コード'),
  'position_name?': type('string | null').describe('役職名称'),
  'parent_group_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('親部門ID'),
  'parent_group_code?': type('string | null').describe('親部門コード'),
  'parent_group_name?': type('string | null').describe('親部門名称'),
})

export type ApiV1GroupMembershipSerializer = typeof ApiV1GroupMembershipSerializerSchema.infer

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '給与明細ID',
  ),
  'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '従業員ID',
  ),
  'employee_name?': type('string').describe('従業員の姓名'),
  'employee_display_name?': type('string').describe('従業員の表示名'),
  'employee_num?': type('string').describe('従業員番号'),
  'pay_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('支払日'),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('給与計算開始日（固定給）'),
  'closing_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('給与計算締日（固定給）'),
  'variable_pay_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間'),
  'variable_pay_closing_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('給与計算締日（変動給）'),
  'fixed?': type('boolean').describe('給与明細が確定されているかどうか'),
  'calc_status?': type('string').describe(
    '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
  ),
  'calculated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('計算状況ステータスの更新日'),
  'pay_calc_type?': type("'monthly' | 'daily' | 'hourly' | ''").describe(
    '給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中',
  ),
  'board_member_remuneration_amount?': type('string | null').describe('役員報酬'),
  'basic_pay_amount?': type('string | null').describe('基本給'),
  'work_days?': type('string | null').describe('労働日数'),
  'normal_work_time?': type('string | null').describe('労働時間のうち、所定労働時間に該当するもの'),
  'normal_work_days?': type('string | null').describe('所定労働出勤日数'),
  'work_mins_by_paid_holiday?': type('string | null').describe('有給休暇時間数'),
  'num_paid_holidays?': type('string | null').describe('有給日数'),
  'is_board_member?': type('boolean').describe('役員かどうか'),
  'total_attendance_deduction_amount?': type('string | null').describe('勤怠控除額合計'),
  'total_allowance_amount?': type('string | null').describe('支給手当額合計'),
  'total_deduction_amount?': type('string | null').describe('控除額合計'),
  'total_deduction_employer_share?': type('string | null').describe(
    '法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）',
  ),
  'net_payment_amount?': type('string | null').describe('差引支給額(手取り額)'),
  'gross_payment_amount?': type('string | null').describe('総支給額(額面)'),
  'total_worked_days_count?': type('string | null').describe('平日と休日の合計労働日数（日給用）'),
  'total_taxable_payment_amount?': type('string | null').describe('課税対象支給額'),
  'total_expense_amount?': type('string | null').describe('総経費精算額'),
  'total_transfer_amount?': type('string | null').describe('総振込額'),
  'total_annual_payment_amount?': type('string | null').describe('課税支給累計額'),
  'payments?': type(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .array()
    .describe('支給項目（基本給、残業代、通勤手当等）'),
  'deductions?': type(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .array()
    .describe('控除項目（健康保険、厚生年金、雇用保険等）'),
  'deductions_employer_share?': type(
    ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
  )
    .array()
    .describe('法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）'),
  'attendances?': type(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema)
    .array()
    .describe('勤怠控除項目（遅刻早退控除、欠勤控除等）'),
  'overtime_pays?': type(
    type(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema).array(),
  )
    .or('null')
    .describe('時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)'),
  'remark?': type('string | null').describe('備考'),
})

export type ApiV1SalariesEmployeePayrollStatementSerializer =
  typeof ApiV1SalariesEmployeePayrollStatementSerializerSchema.infer

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '給与明細備考ID',
  ),
  'employee_payroll_statement_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('給与明細ID'),
  'body?': type('string').describe('備考本文'),
})

export type ApiV1SalariesEmployeePayrollStatementRemarkSerializer =
  typeof ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema.infer

export const ApiV1HolidaysAndHoursSerializerSchema = type({
  'days?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('日数 0.5は半休を表す'),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('時間数'),
})

export type ApiV1HolidaysAndHoursSerializer = typeof ApiV1HolidaysAndHoursSerializerSchema.infer

export const ApiV1EmployeesProfileRuleSerializerSchema = type(
  type({
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '事業所ID',
    ),
    'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '従業員ID',
    ),
    'last_name?': type('string').describe('姓'),
    'first_name?': type('string').describe('名'),
    'last_name_kana?': type('string').describe('姓カナ'),
    'first_name_kana?': type('string').describe('名カナ'),
    'zipcode1?': type('string | null').describe('住民票住所の郵便番号1'),
    'zipcode2?': type('string | null').describe('住民票住所の郵便番号2'),
    'prefecture_code?': type('number.integer >= -1 & number.integer <= 46 | null').describe(
      '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    ),
    'address?': type('string | null').describe('住民票住所の市区町村以降の住所'),
    'address_kana?': type('string').describe('住民票住所の市区町村以降の住所カナ'),
    'phone1?': type('string | null').describe('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
    'phone2?': type('string | null').describe('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
    'phone3?': type('string | null').describe('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
    'residential_zipcode1?': type('string | null').describe('現住所の郵便番号１'),
    'residential_zipcode2?': type('string | null').describe('現住所の郵便番号２'),
    'residential_prefecture_code?': type(
      'number.integer >= -1 & number.integer <= 46 | null',
    ).describe(
      '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    ),
    'residential_address?': type('string | null').describe('現住所の住所'),
    'residential_address_kana?': type('string | null').describe('現住所の住所カナ'),
    'employment_type?': type('string | null').describe(
      '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
    ),
    'title?': type('string | null').describe('肩書'),
    'gender?': type("'unselected' | 'male' | 'female'").describe(
      '性別　unselected: 未選択, male: 男性, female: 女性',
    ),
    'married?': type('boolean').describe('配偶者の有無'),
    'is_working_student?': type('boolean').describe('勤労学生かどうか'),
    'widow_type?': type('string').describe(
      '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
    ),
    'disability_type?': type('string').describe(
      '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
    ),
    'email?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('メールアドレス'),
    'householder_name?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('世帯主の名前 世帯主の続柄がmyselfの場合は空白'),
    'householder?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe(
        '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
      ),
  }),
).or('null')

export type ApiV1EmployeesProfileRuleSerializer =
  typeof ApiV1EmployeesProfileRuleSerializerSchema.infer

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = type(
  type({
    'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '健康保険ルールID',
    ),
    'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '事業所ID',
    ),
    'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '従業員ID',
    ),
    'entried?': type('boolean').describe('健康保険に加入しているかどうか'),
    'health_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
      '給与計算時の健康保険料の計算方法',
    ),
    'health_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
      '賞与計算時の健康保険料の計算方法',
    ),
    'health_insurance_qualification_required?': type('boolean').describe(
      '健康保険の資格確認書の発行が必要かどうか',
    ),
    'manual_health_insurance_amount_of_employee_salary?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('給与計算時の健康保険料の直接指定金額（従業員負担分）'),
    'manual_health_insurance_amount_of_employee_bonus?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('賞与計算時の健康保険料の直接指定金額（従業員負担分）'),
    'manual_health_insurance_amount_of_company_salary?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('給与計算時の健康保険料の直接指定金額（会社負担分）'),
    'manual_health_insurance_amount_of_company_bonus?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('賞与計算時の健康保険料の直接指定金額（会社負担分）'),
    'care_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
      '給与計算時の介護保険料の計算方法',
    ),
    'care_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
      '賞与計算時の介護保険料の計算方法',
    ),
    'manual_care_insurance_amount_of_employee_salary?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('給与計算時の介護保険料の直接指定金額（従業員負担分）'),
    'manual_care_insurance_amount_of_employee_bonus?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('賞与計算時の介護保険料の直接指定金額（従業員負担分）'),
    'manual_care_insurance_amount_of_company_salary?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('給与計算時の介護保険料の直接指定金額（会社負担分）'),
    'manual_care_insurance_amount_of_company_bonus?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('賞与計算時の介護保険料の直接指定金額（会社負担分）'),
    'child_support_fund_salary_calc_type?': type("'auto' | 'manual'").describe(
      '給与計算時の子ども・子育て支援金の計算方法',
    ),
    'child_support_fund_bonus_calc_type?': type("'auto' | 'manual'").describe(
      '賞与計算時の子ども・子育て支援金の計算方法',
    ),
    'manual_child_support_fund_amount_of_employee_salary?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
    'manual_child_support_fund_amount_of_employee_bonus?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
    'manual_child_support_fund_amount_of_company_salary?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
    'manual_child_support_fund_amount_of_company_bonus?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
    'reference_num?': type('string | null').describe('健康保険の被保険者整理番号'),
    'standard_monthly_remuneration?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('標準報酬月額'),
  }),
).or('null')

export type ApiV1EmployeesHealthInsuranceRuleSerializer =
  typeof ApiV1EmployeesHealthInsuranceRuleSerializerSchema.infer

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = type(
  type({
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'child_allowance_contribution_bonus_calc_type?': type("'auto' | 'manual'").describe(
      '賞与計算時の子ども・子育て拠出金の計算方法',
    ),
    'child_allowance_contribution_salary_calc_type?': type("'auto' | 'manual'").describe(
      '給与計算時の子ども・子育て拠出金の計算方法',
    ),
    'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '事業所ID',
    ),
    'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '従業員ID',
    ),
    'entried?': type('boolean').describe('厚生年金保険に加入しているかどうか'),
    'manual_child_allowance_contribution_amount_bonus?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('賞与計算時の子ども・子育て拠出金の直接指定金額'),
    'manual_child_allowance_contribution_amount_salary?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('給与計算時の子ども・子育て拠出金の直接指定金額'),
    'manual_welfare_pension_insurance_amount_of_company_bonus?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('賞与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
    'manual_welfare_pension_insurance_amount_of_company_salary?': type(
      type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-999999999.9999)
        .atMost(999999999.9999),
    )
      .or('null')
      .describe('給与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
    'manual_welfare_pension_insurance_amount_of_employee_bonus?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
    'manual_welfare_pension_insurance_amount_of_employee_salary?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
    ).describe('給与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
    'reference_num?': type('string | null').describe('厚生年金保険の被保険者整理番号'),
    'standard_monthly_remuneration?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('標準報酬月額'),
    'welfare_pension_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
      '賞与計算時の厚生年金保険料の計算方法',
    ),
    'welfare_pension_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
      '給与計算時の厚生年金保険料の計算方法',
    ),
  }),
).or('null')

export type ApiV1EmployeesWelfarePensionInsuranceRuleSerializer =
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema.infer

export const ApiV1EmployeesDependentRuleSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '家族情報ルールID',
  ),
  'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '従業員ID',
  ),
  'last_name?': type('string').describe('姓'),
  'first_name?': type('string').describe('名'),
  'last_name_kana?': type('string | null').describe('姓カナ'),
  'first_name_kana?': type('string | null').describe('名カナ'),
  'gender?': type("'unselected' | 'male' | 'female'").describe(
    '性別　unselected: 未選択, male: 男性, female: 女性',
  ),
  'relationship?': type('string').describe(
    '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
  ),
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('生年月日'),
  'residence_type?': type('string').describe(
    '同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  ),
  'zipcode1?': type('string | null').describe('住民票住所の郵便番号1'),
  'zipcode2?': type('string | null').describe('住民票住所の郵便番号2'),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46 | null').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  'address?': type('string | null').describe('住民票住所の市区町村以降の住所'),
  'address_kana?': type('string | null').describe('住民票住所の市区町村以降の住所カナ'),
  'base_pension_num?': type('string | null').describe('基礎年金番号'),
  'income?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '年間所得',
  ),
  'annual_revenue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '年間収入',
  ),
  'disability_type?': type('string').describe(
    '障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  ),
  'occupation?': type('string | null').describe('職業'),
  'annual_remittance_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('一年間の送金額'),
  'employment_insurance_receive_status?': type(
    "'unselected' | 'receiving_employment_insurance' | 'not_receiving_employment_insurance' | 'pending_employment_insurance' | null",
  ).describe(
    '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
  ),
  'employment_insurance_receives_from?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
    ),
  'health_insurance_qualification_required?': type('boolean').describe(
    '健康保険の資格確認書の発行が必要かどうか',
  ),
  'phone_type?': type("'unselected' | 'home' | 'office' | 'mobile' | 'other' | null").describe(
    '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
  ),
  'phone1?': type('string | null').describe('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
  'phone2?': type('string | null').describe('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
  'phone3?': type('string | null').describe('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
  'social_insurance_and_tax_dependent?': type('string').describe(
    '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
  ),
  'social_insurance_dependent_acquisition_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('社会保険の扶養加入日'),
  'social_insurance_dependent_acquisition_reason?': type(
    "'' | 'start_working' | 'marriage' | 'turnover' | 'decrease_in_income' | 'other' | 'birth' | 'live_in'",
  ).describe(
    '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
  ),
  'social_insurance_other_dependent_acquisition_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('社会保険のその他の扶養加入理由'),
  'social_insurance_dependent_disqualification_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('社会保険の扶養喪失日'),
  'social_insurance_dependent_disqualification_reason?': type(
    "'' | 'death' | 'divorce' | 'start_working_or_increase_in_income' | 'reach_75_years_old' | 'disability' | 'other' | 'start_working' | 'increase_in_income'",
  ).describe(
    '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
  ),
  'social_insurance_other_dependent_disqualification_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('社会保険のその他の扶養喪失理由'),
  'tax_dependent_acquisition_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('税扶養の加入日'),
  'tax_dependent_acquisition_reason?': type(
    "'' | 'start_working' | 'marriage' | 'turnover' | 'decrease_in_income' | 'other' | 'birth' | 'live_in'",
  ).describe(
    '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
  ),
  'tax_other_dependent_acquisition_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('税扶養のその他の加入理由'),
  'tax_dependent_disqualification_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('税扶養の喪失日'),
  'tax_dependent_disqualification_reason?': type(
    "'' | 'death' | 'divorce' | 'start_working_or_increase_in_income' | 'reach_75_years_old' | 'disability' | 'other' | 'start_working' | 'increase_in_income'",
  ).describe(
    '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
  ),
  'tax_other_dependent_disqualification_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('税扶養のその他の喪失理由'),
  'non_resident_dependents_reason?': type(
    "'none' | 'over_16_to_under_30_or_over_70' | 'study_abroad' | 'handicapped' | 'over_38_man'",
  ).describe(
    '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
  ),
})

export type ApiV1EmployeesDependentRuleSerializer =
  typeof ApiV1EmployeesDependentRuleSerializerSchema.infer

export const ApiV1EmployeesBankAccountRuleSerializerSchema = type(
  type({
    'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '銀行口座ルールID',
    ),
    'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '事業所ID',
    ),
    'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '従業員ID',
    ),
    'bank_name?': type('string | null').describe('金融機関名'),
    'bank_name_kana?': type('string | null').describe('金融機関名カナ'),
    'bank_code?': type('string | null').describe('金融機関コード'),
    'branch_name?': type('string | null').describe('支店名'),
    'branch_name_kana?': type('string | null').describe('支店名カナ'),
    'branch_code?': type('string | null').describe('支店コード'),
    'account_number?': type('string | null').describe('口座番号'),
    'account_name?': type('string | null').describe('口座名義カナ'),
    'account_type?': type('string | null').describe(
      '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
    ),
  }),
).or('null')

export type ApiV1EmployeesBankAccountRuleSerializer =
  typeof ApiV1EmployeesBankAccountRuleSerializerSchema.infer

export const ApiV1EmployeesBasicPayRuleSerializerSchema = type(
  type({
    'id?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('従業員の基本給ID'),
    'company_id?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('事業所ID'),
    'employee_id?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('従業員ID'),
    'pay_calc_type?': type("'monthly' | 'daily' | 'hourly'").describe(
      '給与方式 monthly: 月給, daily: 日給, hourly: 時給',
    ),
    'pay_amount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99999999',
    ).describe('基本給'),
  }),
).or('null')

export type ApiV1EmployeesBasicPayRuleSerializer =
  typeof ApiV1EmployeesBasicPayRuleSerializerSchema.infer

export const ApiV1EmployeeSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('従業員ID'),
  'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  'num?': type('string').describe('従業員番号'),
  'display_name?': type('string').describe('従業員名（表示名）'),
  'base_pension_num?': type('string | null').describe('基礎年金番号'),
  'employment_insurance_reference_number?': type('string').describe('被保険者番号（雇用保険）'),
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('生年月日'),
  'entry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('入社日'),
  'retire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('退職日'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'ユーザーID(従業員詳細未設定の場合、nullになります。)',
  ),
  'profile_rule?': ApiV1EmployeesProfileRuleSerializerSchema,
  'health_insurance_rule?': ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
  'welfare_pension_insurance_rule?': ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  'dependent_rules?': type(ApiV1EmployeesDependentRuleSerializerSchema)
    .array()
    .describe('家族情報'),
  'bank_account_rule?': ApiV1EmployeesBankAccountRuleSerializerSchema,
  'basic_pay_rule?': ApiV1EmployeesBasicPayRuleSerializerSchema,
  'payroll_calculation?': type('boolean').describe('給与計算対象従業員の場合trueを返します'),
  'company_reference_date_rule_name?': type('string | null').describe(
    '締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)',
  ),
})

export type ApiV1EmployeeSerializer = typeof ApiV1EmployeeSerializerSchema.infer

export const ApiV1EmployeesIndexSerializerSchema = type({
  'employees?': type(ApiV1EmployeeSerializerSchema).array(),
  'total_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '合計件数',
  ),
})

export type ApiV1EmployeesIndexSerializer = typeof ApiV1EmployeesIndexSerializerSchema.infer

export const ApiV1GroupResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('部門ID'),
  'code?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('部門コード'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('部門名称'),
  level: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('部門階層レベル（数字が大きいほど階層が深いです。）'),
  'parent_group_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('親部門ID'),
  'parent_group_code?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('親部門コード'),
  'parent_group_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('親部門名称'),
})

export type ApiV1GroupResponseParams = typeof ApiV1GroupResponseParamsSchema.infer

export const ApiV1GroupsIndexResponseSchema = type({
  groups: type(ApiV1GroupResponseParamsSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1GroupsIndexResponse = typeof ApiV1GroupsIndexResponseSchema.infer

export const ApiV1GroupCreateRequestParamsSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('部門コード（入力しない場合、空文字が入力されます。）'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('部門名称（必須）'),
  'parent_group_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）'),
})

export type ApiV1GroupCreateRequestParams = typeof ApiV1GroupCreateRequestParamsSchema.infer

export const ApiV1GroupUpdateRequestParamsSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('部門コード（入力しない場合、空文字が入力されます。）'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('部門名称'),
})

export type ApiV1GroupUpdateRequestParams = typeof ApiV1GroupUpdateRequestParamsSchema.infer

export const ApiV1PositionResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('役職ID'),
  'code?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('役職コード'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('役職名称'),
})

export type ApiV1PositionResponseParams = typeof ApiV1PositionResponseParamsSchema.infer

export const ApiV1PositionIndexResponseSchema = type({
  positions: type(ApiV1PositionResponseParamsSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1PositionIndexResponse = typeof ApiV1PositionIndexResponseSchema.infer

export const ApiV1PositionRequestParamsSchema = type({
  'code?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('役職コード（入力しない場合、空文字が入力されます。）'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('役職名称（必須）'),
})

export type ApiV1PositionRequestParams = typeof ApiV1PositionRequestParamsSchema.infer

export const ApiV1EmployeeGroupMembershipSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('従業員ID'),
  'num?': type('string').describe('従業員番号'),
  'display_name?': type('string').describe('従業員名（表示名）'),
  'entry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('入社日'),
  'retire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('退職日'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'ユーザーID(従業員詳細未設定の場合、nullになります。)',
  ),
  'login_email?': type('string | null').describe(
    'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
  ),
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('生年月日'),
  'gender?': type("'unselected' | 'male' | 'female'").describe(
    '性別　unselected: 未選択, male: 男性, female: 女性',
  ),
  'payroll_calculation?': type('boolean').describe('給与計算対象従業員の場合trueを返します'),
  'group_memberships?': type(ApiV1GroupMembershipSerializerSchema).array(),
})

export type ApiV1EmployeeGroupMembershipSerializer =
  typeof ApiV1EmployeeGroupMembershipSerializerSchema.infer

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
})

export type ApiV1MonthlyAttendanceIndexResponseParams =
  typeof ApiV1MonthlyAttendanceIndexResponseParamsSchema.infer

export const ApiV1ApprovalFlowLogsParamsSchema = type({
  'user_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('申請操作をしたユーザーのユーザーID'),
  'action?': type("'apply' | 'approve' | 'cancel' | 'feedback'").describe(
    '申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）',
  ),
  'update_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('申請操作をした日付時間'),
})

export type ApiV1ApprovalFlowLogsParams = typeof ApiV1ApprovalFlowLogsParamsSchema.infer

export const ApiV1ApprovalFlowCommentsParamsSchema = type({
  comment: type('string').describe('コメント本文'),
  user_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe(
    'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
  ),
  posted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('コメントを書いた日付時間'),
})

export type ApiV1ApprovalFlowCommentsParams = typeof ApiV1ApprovalFlowCommentsParamsSchema.infer

export const ApiV1MonthlyAttendanceResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '申請経路ID',
  ),
  approval_flow_route_name: type('string').describe('申請経路名'),
  approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
  comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
    .array()
    .describe(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  'current_step_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
  current_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  ),
})

export type ApiV1MonthlyAttendanceResponseParams =
  typeof ApiV1MonthlyAttendanceResponseParamsSchema.infer

export const ApiV1PaidHolidayIndexResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  values: type(
    type({
      type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hourly'").describe(
        '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
      ),
      'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定開始時間'),
      'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定終了時間'),
    }),
  ).array(),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type ApiV1PaidHolidayIndexResponseParams =
  typeof ApiV1PaidHolidayIndexResponseParamsSchema.infer

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
    '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
  ),
  'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
    ),
  'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
    ),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type LegacyApiV1PaidHolidayIndexResponseParams =
  typeof LegacyApiV1PaidHolidayIndexResponseParamsSchema.infer

export const ApiV1PaidHolidayResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  values: type(
    type({
      type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hourly'").describe(
        '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
      ),
      'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定開始時間'),
      'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定終了時間'),
    }),
  ).array(),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '申請経路ID',
  ),
  approval_flow_route_name: type('string').describe('申請経路名'),
  approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
  comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
    .array()
    .describe(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  'current_step_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
  current_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  ),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type ApiV1PaidHolidayResponseParams = typeof ApiV1PaidHolidayResponseParamsSchema.infer

export const LegacyApiV1PaidHolidayResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
    '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
  ),
  'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
    ),
  'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
    ),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '申請経路ID',
  ),
  approval_flow_route_name: type('string').describe('申請経路名'),
  approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
  comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
    .array()
    .describe(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  'current_step_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
  current_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  ),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type LegacyApiV1PaidHolidayResponseParams =
  typeof LegacyApiV1PaidHolidayResponseParamsSchema.infer

export const ApiV1OvertimeWorkIndexResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  'start_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定開始時間（必須）'),
  'end_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定終了時間（必須）'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
})

export type ApiV1OvertimeWorkIndexResponseParams =
  typeof ApiV1OvertimeWorkIndexResponseParamsSchema.infer

export const ApiV1OvertimeWorkResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  'start_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定開始時間（必須）'),
  'end_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定終了時間（必須）'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  revoke_status: type("'revoking' | 'revoked' | null").describe(
    '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '申請経路ID',
  ),
  approval_flow_route_name: type('string').describe('申請経路名'),
  approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
  comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
    .array()
    .describe(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  'current_step_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
  current_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  ),
})

export type ApiV1OvertimeWorkResponseParams = typeof ApiV1OvertimeWorkResponseParamsSchema.infer

export const ApiV1UsersCompanySerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('事業所ID'),
  'name?': type('string').describe('事業所名'),
  'role?': type('string').describe(
    '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
  ),
  'external_cid?': type('string').describe('事業所番号(半角英数字10桁)'),
  'employee_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。'),
  'display_name?': type('string | null').describe('事業所に所属する従業員の表示名'),
})

export type ApiV1UsersCompanySerializer = typeof ApiV1UsersCompanySerializerSchema.infer

export const ApiV1UsersMeSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ユーザーID',
  ),
  'companies?': type(ApiV1UsersCompanySerializerSchema)
    .array()
    .describe('ユーザーが属する事業所の一覧'),
})

export type ApiV1UsersMeSerializer = typeof ApiV1UsersMeSerializerSchema.infer

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = type({
  'employee_group_memberships?': type(ApiV1EmployeeGroupMembershipSerializerSchema).array(),
  'total_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '合計件数',
  ),
})

export type ApiV1EmployeeGroupMembershipsIndexSerializer =
  typeof ApiV1EmployeeGroupMembershipsIndexSerializerSchema.infer

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '賞与明細ID',
  ),
  'company_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '従業員ID',
  ),
  'employee_name?': type('string').describe('従業員の姓名'),
  'employee_display_name?': type('string').describe('従業員の表示名'),
  'employee_num?': type('string').describe('従業員番号'),
  'closing_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('確定日'),
  'pay_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('支払日'),
  'fixed?': type('boolean').describe('賞与明細が確定されているかどうか'),
  'calc_status?': type('string').describe(
    '計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー',
  ),
  'calculated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('計算状況ステータスの更新日'),
  'bonus_amount?': type('string | null').describe('賞与額'),
  'total_allowance_amount?': type('string | null').describe('手当額合計'),
  'total_deduction_amount?': type('string | null').describe('控除額合計'),
  'net_payment_amount?': type('string | null').describe('差引支給額(手取り額)'),
  'gross_payment_amount?': type('string | null').describe('総支給額(額面)'),
  'total_taxable_payment_amount?': type('string | null').describe('課税対象支給額'),
  'allowances?': type(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .array()
    .describe('手当'),
  'deductions?': type(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .array()
    .describe('控除項目（所得税、社会保険料等）'),
  'remark?': type('string').describe('備考'),
})

export type ApiV1BonusesEmployeePayrollStatementSerializer =
  typeof ApiV1BonusesEmployeePayrollStatementSerializerSchema.infer

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = type({
  'employee_payroll_statements?': type(
    ApiV1BonusesEmployeePayrollStatementSerializerSchema,
  ).array(),
  'total_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '合計件数',
  ),
})

export type ApiV1BonusesEmployeePayrollStatementsIndexSerializer =
  typeof ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema.infer

export const ApiV1CompaniesEmployeeSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('従業員ID'),
  'num?': type('string').describe('従業員番号'),
  'display_name?': type('string').describe('従業員名（表示名）'),
  'entry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('入社日'),
  'retire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('退職日'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'ユーザーID(従業員詳細未設定の場合、nullになります。)',
  ),
  'email?': type('string | null').describe(
    'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
  ),
  'payroll_calculation?': type('boolean').describe('給与計算対象従業員の場合trueを返します'),
  'closing_day?': type('number.integer | null').describe(
    '締め日(給与計算対象外従業員の場合、nullを返します)',
  ),
  'pay_day?': type('number.integer | null').describe(
    '支払日(給与計算対象外従業員の場合、nullを返します)',
  ),
  'month_of_pay_day?': type('string | null').describe(
    '翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)',
  ),
})

export type ApiV1CompaniesEmployeeSerializer = typeof ApiV1CompaniesEmployeeSerializerSchema.infer

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = type({
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  last_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  first_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  'zipcode1?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('住民票住所の郵便番号1'),
  'zipcode2?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('住民票住所の郵便番号2'),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所'),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所カナ'),
  'phone1?': type('string')
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
  'phone2?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
  'phone3?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
  'residential_zipcode1?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('現住所の郵便番号１'),
  'residential_zipcode2?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('現住所の郵便番号２'),
  'residential_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  'residential_address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('現住所の住所'),
  'residential_address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('現住所の住所カナ'),
  'employment_type?': type(
    "'board-member' | 'regular' | 'fixed-term' | 'part-time' | 'temporary' | ''",
  ).describe(
    '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('肩書'),
  'gender?': type("'unselected' | 'male' | 'female'").describe(
    '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
  ),
  'married?': type('boolean').describe('null不可 配偶者の有無'),
  'is_working_student?': type('boolean').describe('null不可 勤労学生かどうか'),
  'widow_type?': type("'na' | 'widower' | 'widow' | 'special_widow' | 'one_parent'").describe(
    '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
  ),
  'disability_type?': type("'na' | 'general' | 'heavy'").describe(
    '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
  ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('メールアドレス'),
  'householder_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
    ),
  'householder?': type
    .enumerated(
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
    )
    .describe(
      '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
    ),
})

export type ApiV1EmployeesProfileRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = type({
  'name?': type('string').describe('時給名'),
  'total_normal_time_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定内労働時間（分）'),
})

export type ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer =
  typeof ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema.infer

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = type({
  clock_in_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('開始時刻'),
  clock_out_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('終了時刻'),
})

export type ApiV1EmployeesWorkRecordTimeRangeSerializer =
  typeof ApiV1EmployeesWorkRecordTimeRangeSerializerSchema.infer

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = type({
  'clock_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('開始時刻'),
  'clock_out_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('終了時刻'),
})

export type ApiV1EmployeesWorkRecordTimeRangeResponseSerializer =
  typeof ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = type(
  "'full' | 'half' | 'morning_off' | 'afternoon_off' | 'hourly'",
).describe(
  '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
)

export type ApiV1EmployeesWorkRecordHolidayType =
  typeof ApiV1EmployeesWorkRecordHolidayTypeSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = type({
  holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTypeFields =
  typeof ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema.infer

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1440',
).describe('休暇により計上する時間（分単位）')

export type ApiV1EmployeesWorkRecordHolidayMins =
  typeof ApiV1EmployeesWorkRecordHolidayMinsSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = type({
  start_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得開始時刻'),
  end_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得終了時刻'),
  '+': 'reject',
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeRequest =
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = type(
  type(ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('時間休の取得時間帯')

export type ApiV1EmployeesWorkRecordHolidayTimeRangesRequest =
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = type({
  'mins?': ApiV1EmployeesWorkRecordHolidayMinsSchema,
  'time_ranges?': ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTimeRequestFields =
  typeof ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema.infer

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = type(
  type(ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema).and(
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  ),
).and(type({ holiday_category: type("'annual_paid_holiday'").describe('休暇カテゴリ') }))

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest =
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema.infer

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
).describe('特別休暇設定ID')

export type ApiV1EmployeesWorkRecordSpecialHolidaySettingId =
  typeof ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema.infer

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = type(
  type(ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema).and(
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  ),
).and(
  type({
    holiday_category: type("'special_holiday'").describe('休暇カテゴリ'),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
)

export type ApiV1EmployeesWorkRecordSpecialHolidayRequest =
  typeof ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema.infer

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = type(
  "'full' | 'half' | 'morning_off' | 'afternoon_off'",
).describe('取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）')

export type ApiV1EmployeesWorkRecordCompensatoryHolidayType =
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema.infer

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
  .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
  .describe('代休の元となる休日出勤日')

export type ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate =
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema.infer

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = type({
  holiday_category: type("'compensatory_holiday'").describe('休暇カテゴリ'),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayRequest =
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema.infer

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = type(
  type(
    type(ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema).and({
      holiday_category: "'annual_paid_holiday'",
    }),
  ).or(
    type(ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema).and({
      holiday_category: "'special_holiday'",
    }),
  ),
)
  .or(
    type(ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema).and({
      holiday_category: "'compensatory_holiday'",
    }),
  )
  .describe(
    '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
  )

export type ApiV1EmployeesWorkRecordHolidayRequest =
  typeof ApiV1EmployeesWorkRecordHolidayRequestSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = type({
  start_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('取得開始時刻'),
  end_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('取得終了時刻'),
  '+': 'reject',
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeResponse =
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = type(
  ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
)
  .array()
  .describe('時間休の取得時間帯')

export type ApiV1EmployeesWorkRecordHolidayTimeRangesResponse =
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema.infer

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = type({
  'mins?': ApiV1EmployeesWorkRecordHolidayMinsSchema,
  'time_ranges?': ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTimeResponseFields =
  typeof ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema.infer

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = type(
  type(ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema).and(
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  ),
).and(type({ holiday_category: type("'annual_paid_holiday'").describe('休暇カテゴリ') }))

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse =
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema.infer

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = type(
  type(ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema).and(
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  ),
).and(
  type({
    holiday_category: type("'special_holiday'").describe('休暇カテゴリ'),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
)

export type ApiV1EmployeesWorkRecordSpecialHolidayResponse =
  typeof ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema.infer

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = type({
  holiday_category: type("'compensatory_holiday'").describe('休暇カテゴリ'),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayResponse =
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema.infer

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = type(
  type(
    type(ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema).and({
      holiday_category: "'annual_paid_holiday'",
    }),
  ).or(
    type(ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema).and({
      holiday_category: "'special_holiday'",
    }),
  ),
)
  .or(
    type(ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema).and({
      holiday_category: "'compensatory_holiday'",
    }),
  )
  .describe(
    '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
  )

export type ApiV1EmployeesWorkRecordHolidayResponse =
  typeof ApiV1EmployeesWorkRecordHolidayResponseSchema.infer

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = type({
  'entried?': type('boolean').describe('健康保険に加入しているかどうか null不可'),
  'health_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
    '給与計算時の健康保険料の計算方法',
  ),
  'health_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
    '賞与計算時の健康保険料の計算方法',
  ),
  'manual_health_insurance_amount_of_employee_salary?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('給与計算時の健康保険料の直接指定金額（従業員負担分）'),
  'manual_health_insurance_amount_of_employee_bonus?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('賞与計算時の健康保険料の直接指定金額（従業員負担分）'),
  'manual_health_insurance_amount_of_company_salary?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('給与計算時の健康保険料の直接指定金額（会社負担分）'),
  'manual_health_insurance_amount_of_company_bonus?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('賞与計算時の健康保険料の直接指定金額（会社負担分）'),
  'care_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
    '給与計算時の介護保険料の計算方法',
  ),
  'care_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
    '賞与計算時の介護保険料の計算方法',
  ),
  'manual_care_insurance_amount_of_employee_salary?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('給与計算時の介護保険料の直接指定金額（従業員負担分）'),
  'manual_care_insurance_amount_of_employee_bonus?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('賞与計算時の介護保険料の直接指定金額（従業員負担分）'),
  'manual_care_insurance_amount_of_company_salary?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('給与計算時の介護保険料の直接指定金額（会社負担分）'),
  'manual_care_insurance_amount_of_company_bonus?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('賞与計算時の介護保険料の直接指定金額（会社負担分）'),
  'child_support_fund_salary_calc_type?': type("'auto' | 'manual'").describe(
    '給与計算時の子ども・子育て支援金の計算方法',
  ),
  'child_support_fund_bonus_calc_type?': type("'auto' | 'manual'").describe(
    '賞与計算時の子ども・子育て支援金の計算方法',
  ),
  'manual_child_support_fund_amount_of_employee_salary?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
  'manual_child_support_fund_amount_of_employee_bonus?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
  'manual_child_support_fund_amount_of_company_salary?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
  'manual_child_support_fund_amount_of_company_bonus?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
  'reference_num?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('健康保険の被保険者整理番号'),
  standard_monthly_remuneration: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('標準報酬月額 null不可'),
  'health_insurance_qualification_required?': type('boolean').describe(
    '健康保険の資格確認書の発行が必要かどうか',
  ),
})

export type ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = type({
  'id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('家族情報ルールID（idがない場合は新規作成になる)'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  'last_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  'first_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  gender: type("'unselected' | 'male' | 'female'").describe(
    '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
  ),
  relationship: type
    .enumerated(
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
    )
    .describe(
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    ),
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('生年月日 null不可'),
  residence_type: type("'live_in' | 'resident' | 'non_resident'").describe(
    '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  ),
  'zipcode1?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('住民票住所の郵便番号1'),
  'zipcode2?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('住民票住所の郵便番号2'),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所'),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所カナ'),
  'base_pension_num?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('基礎年金番号'),
  income: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('年間所得 null不可'),
  annual_revenue: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('年間収入 null不可'),
  disability_type: type("'na' | 'general' | 'heavy'").describe(
    '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  ),
  'occupation?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('職業'),
  'annual_remittance_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('一年間の送金額'),
  'employment_insurance_receive_status?': type(
    "'unselected' | 'receiving_employment_insurance' | 'not_receiving_employment_insurance' | 'pending_employment_insurance' | null",
  ).describe(
    '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
  ),
  'employment_insurance_receives_from?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
    ),
  'health_insurance_qualification_required?': type('boolean').describe(
    '健康保険の資格確認書の発行が必要かどうか',
  ),
  'phone_type?': type("'unselected' | 'home' | 'office' | 'mobile' | 'other' | null").describe(
    '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
  ),
  'phone1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
  'phone2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
  'phone3?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
  'destroy?': type('boolean').describe('家族情報を削除するか'),
  social_insurance_and_tax_dependent: type(
    "'social_insurance_and_tax' | 'tax_only' | 'social_insurance_only' | 'not_dependent'",
  ).describe(
    '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
  ),
  'social_insurance_dependent_acquisition_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('社会保険の扶養加入日'),
  'social_insurance_dependent_acquisition_reason?': type(
    "'' | 'start_working' | 'marriage' | 'turnover' | 'decrease_in_income' | 'other' | 'birth' | 'live_in'",
  ).describe(
    '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
  ),
  'social_insurance_other_dependent_acquisition_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('社会保険のその他の扶養加入理由'),
  'social_insurance_dependent_disqualification_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('社会保険の扶養喪失日'),
  'social_insurance_dependent_disqualification_reason?': type(
    "'' | 'death' | 'divorce' | 'start_working_or_increase_in_income' | 'reach_75_years_old' | 'disability' | 'other' | 'start_working' | 'increase_in_income'",
  ).describe(
    '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
  ),
  'social_insurance_other_dependent_disqualification_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('社会保険のその他の扶養喪失理由'),
  'tax_dependent_acquisition_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('税扶養の加入日'),
  'tax_dependent_acquisition_reason?': type(
    "'' | 'start_working' | 'marriage' | 'turnover' | 'decrease_in_income' | 'other' | 'birth' | 'live_in'",
  ).describe(
    '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
  ),
  'tax_other_dependent_acquisition_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('税扶養のその他の加入理由'),
  'tax_dependent_disqualification_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('税扶養の喪失日'),
  'tax_dependent_disqualification_reason?': type(
    "'' | 'death' | 'divorce' | 'start_working_or_increase_in_income' | 'reach_75_years_old' | 'disability' | 'other' | 'start_working' | 'increase_in_income'",
  ).describe(
    '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
  ),
  'tax_other_dependent_disqualification_reason?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('税扶養のその他の喪失理由'),
  'non_resident_dependents_reason?': type(
    "'none' | 'over_16_to_under_30_or_over_70' | 'study_abroad' | 'handicapped' | 'over_38_man'",
  ).describe(
    '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
  ),
})

export type ApiV1EmployeesDependentRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesTimeClockSerializerSchema = type({
  'id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('打刻ID'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('打刻日'),
  'type?': type("'clock_in' | 'break_begin' | 'break_end' | 'clock_out'").describe(
    '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
  ),
  'datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('打刻時刻'),
  'original_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('オリジナルの打刻時間'),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('打刻メモ'),
})

export type ApiV1EmployeesTimeClockSerializer = typeof ApiV1EmployeesTimeClockSerializerSchema.infer

export const ApiV1EmployeesWorkRecordSerializerSchema = type({
  'break_records?': type(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .array()
    .describe('休憩時間のリスト'),
  'work_record_segments?': type(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .array()
    .describe('出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。'),
  'clock_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    ),
  'clock_out_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('対象日付'),
  'day_pattern?': type("'normal_day' | 'prescribed_holiday' | 'legal_holiday'").describe(
    '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
  ),
  'schedule_pattern?': type(
    "'' | 'substitute_holiday_work' | 'substitute_holiday' | 'compensatory_holiday_work' | 'compensatory_holiday' | 'special_holiday'",
  ).describe(
    'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
  ),
  'early_leaving_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('早退分の時間（分単位）'),
  'half_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'half_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'hourly_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'hourly_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'is_absence?': type('boolean').describe('欠勤かどうか'),
  'is_editable?': type('boolean').describe('勤怠データが編集可能かどうか'),
  'lateness_mins?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '遅刻分の時間（分単位）',
  ),
  'normal_work_clock_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('所定労働開始時刻'),
  'normal_work_clock_out_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('所定労働終了時刻'),
  'normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定労働時間'),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('勤怠メモ'),
  'paid_holiday?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
    ),
  'paid_holidays?': type(
    type({
      type: type("'full' | 'half' | 'morning_off' | 'afternoon_off' | 'hourly'").describe(
        '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
      ),
      mins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '年次有給休暇の休暇時間（分単位）',
      ),
      days: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）'),
    }),
  )
    .array()
    .describe('[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください'),
  'holidays?': type(ApiV1EmployeesWorkRecordHolidayResponseSchema)
    .array()
    .describe(
      '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
    ),
  'special_holiday?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
    ),
  'special_holiday_setting_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください'),
  'use_attendance_deduction?': type('boolean').describe(
    '欠勤・遅刻・早退を控除対象時間に算入するかどうか',
  ),
  'use_default_work_pattern?': type('boolean').describe(
    'デフォルトの勤務時間設定を使っているかどうか',
  ),
  'use_half_compensatory_holiday?': type('boolean').describe(
    '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
  ),
  'total_overtime_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
  ),
  'total_prescribed_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定休日労働時間（分）'),
  'total_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('法定休日労働時間（分）'),
  'total_latenight_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜労働時間（分）'),
  'not_auto_calc_work_time?': type('boolean').describe(
    '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
  ),
  'total_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_latenight_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('法定内残業時間（分）'),
  'total_latenight_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜の法定内残業時間（分）'),
  'total_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定外法定外労働時間（分）'),
  'total_latenight_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜の所定外法定外労働時間（分）'),
})

export type ApiV1EmployeesWorkRecordSerializer =
  typeof ApiV1EmployeesWorkRecordSerializerSchema.infer

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = type({
  'break_records?': type(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .array()
    .describe('休憩時間のリスト'),
  'work_record_segments?': type(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .array()
    .describe('出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。'),
  'clock_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    ),
  'clock_out_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('対象日付'),
  'day_pattern?': type("'normal_day' | 'prescribed_holiday' | 'legal_holiday'").describe(
    '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
  ),
  'schedule_pattern?': type(
    "'' | 'substitute_holiday_work' | 'substitute_holiday' | 'compensatory_holiday_work' | 'compensatory_holiday' | 'special_holiday'",
  ).describe(
    'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
  ),
  'early_leaving_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('早退分の時間（分単位）'),
  'half_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'half_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'hourly_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'hourly_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
  ),
  'is_absence?': type('boolean').describe('欠勤かどうか'),
  'is_editable?': type('boolean').describe('勤怠データが編集可能かどうか'),
  'lateness_mins?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '遅刻分の時間（分単位）',
  ),
  'normal_work_clock_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('所定労働開始時刻'),
  'normal_work_clock_out_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('所定労働終了時刻'),
  'normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定労働時間'),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('勤怠メモ'),
  'paid_holiday?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
    ),
  'special_holiday?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
    ),
  'special_holiday_setting_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください'),
  'use_attendance_deduction?': type('boolean').describe(
    '欠勤・遅刻・早退を控除対象時間に算入するかどうか',
  ),
  'use_default_work_pattern?': type('boolean').describe(
    'デフォルトの勤務時間設定を使っているかどうか',
  ),
  'use_half_compensatory_holiday?': type('boolean').describe(
    '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
  ),
  'total_overtime_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
  ),
  'total_prescribed_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定休日労働時間（分）'),
  'total_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('法定休日労働時間（分）'),
  'total_latenight_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜労働時間（分）'),
  'not_auto_calc_work_time?': type('boolean').describe(
    '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
  ),
  'total_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_latenight_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('法定内残業時間（分）'),
  'total_latenight_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜の法定内残業時間（分）'),
  'total_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定外法定外労働時間（分）'),
  'total_latenight_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜の所定外法定外労働時間（分）'),
})

export type LegacyApiV1EmployeesWorkRecordSerializer =
  typeof LegacyApiV1EmployeesWorkRecordSerializerSchema.infer

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = type({
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '給与支払い年',
  ),
  'month?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe('給与支払い月'),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('集計開始日'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('集計終了日'),
  'work_days?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('労働日数'),
  'total_work_mins?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '総勤務時間（分）',
  ),
  'total_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定内労働時間（分）'),
  'total_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('給与計算に用いられる法定内残業時間（分）'),
  'total_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定外法定外労働時間'),
  'total_overtime_within_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定内法定外労働時間（裁量労働制の場合はみなしベース）'),
  'total_prescribed_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('所定休日労働時間（分）'),
  'total_holiday_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('法定休日労働時間（分）'),
  'total_latenight_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('深夜労働allow(company)時間（分）'),
  'num_absences?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('欠勤日数'),
  'num_paid_holidays?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('有給取得日数'),
  'num_paid_holidays_and_hours?': ApiV1HolidaysAndHoursSerializerSchema,
  'num_paid_holidays_left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('有給残日数'),
  'num_paid_holidays_and_hours_left?': ApiV1HolidaysAndHoursSerializerSchema,
  'num_substitute_holidays_used?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('振替休日の使用日数'),
  'num_compensatory_holidays_used?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('代休の使用日数'),
  'num_special_holidays_used?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('特別休暇の使用日数'),
  'num_special_holidays_and_hours_used?': ApiV1HolidaysAndHoursSerializerSchema,
  'total_lateness_and_early_leaving_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('遅刻早退時間（分）'),
  'multi_hourly_wages?': type(
    ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema,
  )
    .array()
    .describe('複数時給の労働時間の内訳（複数時給を設定している従業員のみ）'),
  'work_records?': type(
    type(ApiV1EmployeesWorkRecordSerializerSchema).or(
      LegacyApiV1EmployeesWorkRecordSerializerSchema,
    ),
  )
    .array()
    .describe('日々の勤怠情報'),
  'total_shortage_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('不足時間（分）'),
  'total_deemed_paid_excess_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
  ),
  'total_deemed_paid_overtime_within_statutory_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('みなし外の法定内残業時間（分）'),
  'total_deemed_paid_overtime_except_normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('みなし外の時間外労働時間（分）'),
})

export type ApiV1EmployeesWorkRecordSummarySerializer =
  typeof ApiV1EmployeesWorkRecordSummarySerializerSchema.infer

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = type({
  'entried?': type('boolean').describe('厚生年金保険に加入しているかどうか null不可'),
  'welfare_pension_insurance_salary_calc_type?': type("'auto' | 'manual'").describe(
    '給与計算時の厚生年金保険料の計算方法',
  ),
  'welfare_pension_insurance_bonus_calc_type?': type("'auto' | 'manual'").describe(
    '賞与計算時の厚生年金保険料の計算方法',
  ),
  'manual_welfare_pension_insurance_amount_of_employee_salary?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('給与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
  'manual_welfare_pension_insurance_amount_of_employee_bonus?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999 | null',
  ).describe('賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
  'manual_welfare_pension_insurance_amount_of_company_salary?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('給与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
  'manual_welfare_pension_insurance_amount_of_company_bonus?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('賞与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
  'child_allowance_contribution_salary_calc_type?': type("'auto' | 'manual'").describe(
    '給与計算時の子ども・子育て拠出金の計算方法',
  ),
  'child_allowance_contribution_bonus_calc_type?': type("'auto' | 'manual'").describe(
    '賞与計算時の子ども・子育て拠出金の計算方法',
  ),
  'manual_child_allowance_contribution_amount_salary?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('給与計算時の子ども・子育て拠出金の直接指定金額'),
  'manual_child_allowance_contribution_amount_bonus?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-999999999.9999)
      .atMost(999999999.9999),
  )
    .or('null')
    .describe('賞与計算時の子ども・子育て拠出金の直接指定金額'),
  'reference_num?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('厚生年金保険の被保険者整理番号'),
  standard_monthly_remuneration: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('標準報酬月額 null不可'),
})

export type ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = type({
  'bank_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('金融機関名'),
  'bank_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('金融機関名カナ 英字カナのみ'),
  'bank_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('金融機関コード 数値文字列4桁'),
  'branch_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支店名'),
  'branch_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支店名カナ　英字カナのみ'),
  'branch_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('支店コード 数値文字列3桁'),
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('口座番号 数値文字列7桁'),
  'account_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('口座名義カナ　英字カナのみ'),
  'account_type?': type("'ordinary' | 'current' | 'saving'").describe(
    '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
  ),
})

export type ApiV1EmployeesBankAccountRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = type({
  pay_calc_type: type("'monthly' | 'daily' | 'hourly'").describe(
    '給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給',
  ),
  pay_amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99999999',
  ).describe('基本給 null不可'),
})

export type ApiV1EmployeesBasicPayRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'カスタム項目ID',
  ),
  'field_type?': type("'file' | 'text' | 'number' | 'date' | 'selector' | 'time'").describe(
    '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
  ),
  'name?': type('string').describe('項目名'),
  'value?': type('string | null').describe('値（項目タイプがfileの場合、nullを返します）'),
  'file_name?': type('string | null').describe(
    'ファイル名（項目タイプがfile以外の場合、nullを返します）',
  ),
})

export type ApiV1EmployeeProfileCustomFieldSerializer =
  typeof ApiV1EmployeeProfileCustomFieldSerializerSchema.infer

export const ApiV1ProfileCustomFieldGroupSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'グループID',
  ),
  'name?': type('string').describe('グループ名'),
  'profile_custom_field_rules?': type(ApiV1EmployeeProfileCustomFieldSerializerSchema)
    .array()
    .describe('カスタム項目'),
})

export type ApiV1ProfileCustomFieldGroupSerializer =
  typeof ApiV1ProfileCustomFieldGroupSerializerSchema.infer

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = type({
  'profile_custom_field_groups?': type(ApiV1ProfileCustomFieldGroupSerializerSchema).array(),
})

export type ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse =
  typeof ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema.infer

export const ApiV1EmployeesControllerShowResponseSchema = type({
  'employee?': ApiV1EmployeeSerializerSchema,
})

export type ApiV1EmployeesControllerShowResponse =
  typeof ApiV1EmployeesControllerShowResponseSchema.infer

export const ApiV1EmployeesControllerCreateResponseSchema = type({
  'employee?': ApiV1EmployeeSerializerSchema,
})

export type ApiV1EmployeesControllerCreateResponse =
  typeof ApiV1EmployeesControllerCreateResponseSchema.infer

export const ApiV1EmployeesControllerCreateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('作成対象事業所ID（必須）'),
  employee: ApiV1EmployeeCreateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerCreateBody =
  typeof ApiV1EmployeesControllerCreateBodySchema.infer

export const ApiV1EmployeesControllerUpdateResponseSchema = type({
  'employee?': ApiV1EmployeeSerializerSchema,
})

export type ApiV1EmployeesControllerUpdateResponse =
  typeof ApiV1EmployeesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  'year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。'),
  'month?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
  ),
  employee: ApiV1EmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerUpdateBody =
  typeof ApiV1EmployeesControllerUpdateBodySchema.infer

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = type({
  'employee_profile_rule?': ApiV1EmployeesProfileRuleSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerShowResponse =
  typeof ApiV1EmployeesProfileRulesControllerShowResponseSchema.infer

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = type({
  'employee_profile_rule?': ApiV1EmployeesProfileRuleSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerUpdateResponse =
  typeof ApiV1EmployeesProfileRulesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerUpdateBody =
  typeof ApiV1EmployeesProfileRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = type({
  'employee_health_insurance_rule?': ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerShowResponse =
  typeof ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema.infer

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = type({
  'employee_health_insurance_rule?': ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse =
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody =
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = type({
  'employee_welfare_pension_insurance_rule?':
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse =
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema.infer

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema = type({
  'employee_welfare_pension_insurance_rule?':
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse =
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody =
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = type({
  'employee_dependent_rules?': type(ApiV1EmployeesDependentRuleSerializerSchema).array(),
})

export type ApiV1EmployeesDependentRulesControllerIndexResponse =
  typeof ApiV1EmployeesDependentRulesControllerIndexResponseSchema.infer

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = type({
  'employee_dependent_rules?': type(ApiV1EmployeesDependentRuleSerializerSchema)
    .array()
    .describe('家族情報ルール'),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateResponse =
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema.infer

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_dependent_rules: type(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema)
    .array()
    .describe('家族情報ルール'),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateBody =
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema.infer

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = type({
  'employee_bank_account_rule?': ApiV1EmployeesBankAccountRuleSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerShowResponse =
  typeof ApiV1EmployeesBankAccountRulesControllerShowResponseSchema.infer

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = type({
  'employee_bank_account_rule?': ApiV1EmployeesBankAccountRuleSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateResponse =
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateBody =
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = type({
  'employee_basic_pay_rule?': ApiV1EmployeesBasicPayRuleSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerShowResponse =
  typeof ApiV1EmployeesBasicPayRulesControllerShowResponseSchema.infer

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = type({
  'employee_basic_pay_rule?': ApiV1EmployeesBasicPayRuleSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateResponse =
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('更新対象年（必須）'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe(
    '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
  ),
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateBody =
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  'break_records?': type(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .array()
    .describe('休憩時間のリスト'),
  'work_record_segments?': type(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .array()
    .describe('出退勤のリスト'),
  'clock_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    ),
  'clock_out_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    ),
  'day_pattern?': type("'normal_day' | 'prescribed_holiday' | 'legal_holiday'").describe(
    '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
  ),
  'early_leaving_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe('早退分の時間（分単位）'),
  'is_absence?': type('boolean').describe(
    '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
  ),
  'lateness_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe('遅刻分の時間（分単位）'),
  'normal_work_clock_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    ),
  'normal_work_clock_out_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    ),
  'normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
  ),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('勤怠メモ'),
  'paid_holidays?': type(
    type({
      type: type("'full' | 'half' | 'morning_off' | 'afternoon_off' | 'hourly'").describe(
        '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
      ),
      'mins?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      ).describe(
        '有給休暇を利用した時間（分単位） ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
      ),
    }),
  )
    .array()
    .describe('[deprecated] 年次有給休暇の内訳 ※ 削除予定のため holidays をご利用ください'),
  'holidays?': type(ApiV1EmployeesWorkRecordHolidayRequestSchema)
    .array()
    .describe(
      '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
    ),
  'special_holiday?': type('0 | 1').describe(
    '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
  ),
  'special_holiday_setting_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください'),
  'half_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
  ),
  'hourly_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
  ),
  'use_attendance_deduction?': type('boolean').describe(
    '欠勤・遅刻・早退を控除対象時間に算入するかどうか',
  ),
  'use_default_work_pattern?': type('boolean').describe(
    'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
  ),
})

export type ApiV1EmployeesWorkRecordsControllerUpdateBody =
  typeof ApiV1EmployeesWorkRecordsControllerUpdateBodySchema.infer

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = type({
  'company_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  'break_records?': type(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .array()
    .describe('休憩時間のリスト'),
  'work_record_segments?': type(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .array()
    .describe('出退勤のリスト'),
  'clock_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    ),
  'clock_out_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
    ),
  'day_pattern?': type("'normal_day' | 'prescribed_holiday' | 'legal_holiday'").describe(
    '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
  ),
  'early_leaving_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe('早退分の時間（分単位）'),
  'is_absence?': type('boolean').describe(
    '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
  ),
  'lateness_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe('遅刻分の時間（分単位）'),
  'normal_work_clock_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    ),
  'normal_work_clock_out_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe(
      '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    ),
  'normal_work_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
  ),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('勤怠メモ'),
  'paid_holiday?': type('0 | 1').describe(
    '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
  ),
  'half_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
  ),
  'hourly_paid_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
  ),
  'special_holiday?': type('0 | 1').describe(
    '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
  ),
  'special_holiday_setting_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください'),
  'half_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
  ),
  'hourly_special_holiday_mins?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1440',
  ).describe(
    '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
  ),
  'use_attendance_deduction?': type('boolean').describe(
    '欠勤・遅刻・早退を控除対象時間に算入するかどうか',
  ),
  'use_default_work_pattern?': type('boolean').describe(
    'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
  ),
})

export type LegacyApiV1EmployeesWorkRecordsControllerUpdateBody =
  typeof LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema.infer

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  'work_days?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('総勤務日数'),
  'work_days_on_weekdays?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('所定労働日の勤務日数'),
  'work_days_on_prescribed_holidays?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('所定休日の勤務日数'),
  'work_days_on_legal_holidays?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('法定休日の勤務日数'),
  'total_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '労働時間（分）',
  ),
  'total_normal_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '所定労働時間（分）',
  ),
  'total_excess_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
  ),
  'total_overtime_within_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('給与計算に用いられる法定内残業時間（分）'),
  'total_holiday_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '法定休日労働時間（分）',
  ),
  'total_latenight_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '深夜労働時間（分）',
  ),
  'total_actual_excess_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
  ),
  'total_actual_overtime_within_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('実労働時間ベースの法定内残業時間（分）'),
  'total_overtime_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
  ),
  'total_overtime_excess_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('時間外労働時間（分）'),
  'total_prescribed_holiday_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('所定休日労働時間（分）'),
  'num_absences?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('欠勤日数'),
  'num_absences_for_deduction?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(9999.999)
    .describe(
      '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
    ),
  'total_lateness_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '遅刻時間（分）',
  ),
  'total_lateness_mins_for_deduction?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
  ),
  'total_early_leaving_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '早退時間（分）',
  ),
  'total_early_leaving_mins_for_deduction?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
  ),
  'num_paid_holidays?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(31)
    .describe('有給取得日数'),
  'total_shortage_work_mins?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '不足時間（分）（フレックスタイム制でのみ使用）',
  ),
  'total_deemed_paid_excess_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
  ),
  'total_deemed_paid_overtime_within_statutory_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('みなし外の法定内残業時間（分）（裁量労働制でのみ使用）'),
  'total_deemed_paid_overtime_except_normal_work_mins?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('みなし外の時間外労働時間（分）（裁量労働制でのみ使用）'),
})

export type ApiV1EmployeesWorkRecordSummaryControllerUpdateBody =
  typeof ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema.infer

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = type(
  ApiV1EmployeesTimeClockSerializerSchema,
).array()

export type ApiV1EmployeesTimeClocksControllerIndexResponse =
  typeof ApiV1EmployeesTimeClocksControllerIndexResponseSchema.infer

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = type({
  'employee_time_clock?': ApiV1EmployeesTimeClockSerializerSchema,
})

export type ApiV1EmployeesTimeClocksControllerShowResponse =
  typeof ApiV1EmployeesTimeClocksControllerShowResponseSchema.infer

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = type({
  'available_types?': type("'clock_in' | 'break_begin' | 'break_end' | 'clock_out'")
    .array()
    .describe(
      '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
    ),
  'base_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('打刻基準日'),
})

export type ApiV1EmployeesTimeClocksControllerAvailableTypesResponse =
  typeof ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema.infer

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = type({
  'employee_time_clock?': ApiV1EmployeesTimeClockSerializerSchema,
})

export type ApiV1EmployeesTimeClocksControllerCreateResponse =
  typeof ApiV1EmployeesTimeClocksControllerCreateResponseSchema.infer

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('(required)'),
  type: type("'clock_in' | 'break_begin' | 'break_end' | 'clock_out'").describe(
    '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
  ),
  'base_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
    ),
  'datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)'),
})

export type ApiV1EmployeesTimeClocksControllerCreateBody =
  typeof ApiV1EmployeesTimeClocksControllerCreateBodySchema.infer

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = type({
  'employee_payroll_statements?': type(
    ApiV1SalariesEmployeePayrollStatementSerializerSchema,
  ).array(),
  'total_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('指定した年月に支払いのある給与明細の合計件数'),
})

export type ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse =
  typeof ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema.infer

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = type({
  'employee_payroll_statement?': ApiV1SalariesEmployeePayrollStatementSerializerSchema,
})

export type ApiV1SalariesEmployeePayrollStatementsControllerShowResponse =
  typeof ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema.infer

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = type({
  'employee_payroll_statement?': ApiV1BonusesEmployeePayrollStatementSerializerSchema,
})

export type ApiV1BonusesEmployeePayrollStatementsControllerShowResponse =
  typeof ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema.infer

export const ApiV1GroupCreateRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('作成対象事業所ID（必須）'),
  group: ApiV1GroupCreateRequestParamsSchema,
})

export type ApiV1GroupCreateRequest = typeof ApiV1GroupCreateRequestSchema.infer

export const ApiV1GroupResponseSchema = type({ group: ApiV1GroupResponseParamsSchema })

export type ApiV1GroupResponse = typeof ApiV1GroupResponseSchema.infer

export const ApiV1GroupUpdateRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('作成対象事業所ID（必須）'),
  group: ApiV1GroupUpdateRequestParamsSchema,
})

export type ApiV1GroupUpdateRequest = typeof ApiV1GroupUpdateRequestSchema.infer

export const ApiV1PositionResponseSchema = type({ position: ApiV1PositionResponseParamsSchema })

export type ApiV1PositionResponse = typeof ApiV1PositionResponseSchema.infer

export const ApiV1PositionRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('作成対象事業所ID（必須）'),
  position: ApiV1PositionRequestParamsSchema,
})

export type ApiV1PositionRequest = typeof ApiV1PositionRequestSchema.infer

export const ApiV1MonthlyAttendanceIndexResponseSchema = type({
  monthly_attendances: type(ApiV1MonthlyAttendanceIndexResponseParamsSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1MonthlyAttendanceIndexResponse =
  typeof ApiV1MonthlyAttendanceIndexResponseSchema.infer

export const ApiV1MonthlyAttendanceResponseSchema = type({
  monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema,
})

export type ApiV1MonthlyAttendanceResponse = typeof ApiV1MonthlyAttendanceResponseSchema.infer

export const ApiV1MonthlyAttendanceCreateRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  target_year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('対象年（必須）'),
  target_month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe('対象月（必須）'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type ApiV1MonthlyAttendanceCreateRequest =
  typeof ApiV1MonthlyAttendanceCreateRequestSchema.infer

export const ApiV1MonthlyAttendanceUpdateRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type ApiV1MonthlyAttendanceUpdateRequest =
  typeof ApiV1MonthlyAttendanceUpdateRequestSchema.infer

export const ApiV1WorkTimeIndexResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  clear_work_time: type('boolean').describe(
    '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
  ),
  'clock_in_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
    ),
  'clock_out_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe(
      '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
    ),
  'work_records?': type(
    type({
      clock_in_at: type('string')
        .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .describe('開始時刻'),
      clock_out_at: type('string')
        .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .describe('終了時刻'),
    }),
  )
    .array()
    .describe('勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。'),
  lateness_mins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '遅刻分の時間（分単位）',
  ),
  early_leaving_mins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '早退分の時間（分単位）',
  ),
  'break_records?': type(
    type({
      clock_in_at: type('string')
        .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .describe('開始時刻'),
      clock_out_at: type('string')
        .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .describe('終了時刻'),
    }),
  )
    .array()
    .describe('休憩時間のリスト'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type ApiV1WorkTimeIndexResponseParams = typeof ApiV1WorkTimeIndexResponseParamsSchema.infer

export const ApiV1WorkTimeResponseParamsSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請ID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  application_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請No'),
  applicant_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請者のユーザーID'),
  'approver_ids?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('承認者のユーザーID'),
  )
    .array()
    .describe(
      '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    ),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日'),
  clear_work_time: type('boolean').describe(
    '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
  ),
  'clock_in_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。'),
  'clock_out_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。'),
  'work_records?': type('unknown[]').describe(
    '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。',
  ),
  lateness_mins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '遅刻分の時間（分単位）',
  ),
  early_leaving_mins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '早退分の時間（分単位）',
  ),
  'break_records?': type('unknown[]').describe('休憩時間のリスト'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('申請日'),
  'comment?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('申請理由'),
  status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
    '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
  ),
  passed_auto_check: type('boolean').describe('自動チェック結果'),
  approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '申請経路ID',
  ),
  approval_flow_route_name: type('string').describe('申請経路名'),
  approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
  comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
    .array()
    .describe(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  'current_step_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
  current_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
  ),
  'proxy_applicant_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('代理申請者のユーザーID'),
})

export type ApiV1WorkTimeResponseParams = typeof ApiV1WorkTimeResponseParamsSchema.infer

export const ApiV1PaidHolidayIndexResponseSchema = type({
  paid_holidays: type(
    type(ApiV1PaidHolidayIndexResponseParamsSchema).or(
      LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    ),
  ).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1PaidHolidayIndexResponse = typeof ApiV1PaidHolidayIndexResponseSchema.infer

export const ApiV1PaidHolidayResponseSchema = type({
  paid_holiday: type(ApiV1PaidHolidayResponseParamsSchema).or(
    LegacyApiV1PaidHolidayResponseParamsSchema,
  ),
})

export type ApiV1PaidHolidayResponse = typeof ApiV1PaidHolidayResponseSchema.infer

export const ApiV1PaidHolidayRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日（必須）'),
  values: type(
    type({
      type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hourly'").describe(
        '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
      ),
      'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe(
          '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
        ),
      'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe(
          '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
        ),
    }),
  ).array(),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('申請理由'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type ApiV1PaidHolidayRequest = typeof ApiV1PaidHolidayRequestSchema.infer

export const LegacyApiV1PaidHolidayRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日（必須）'),
  holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
    '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
  ),
  'start_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}?$/)
    .describe(
      '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
    ),
  'end_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}?$/)
    .describe(
      '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
    ),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('申請理由'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type LegacyApiV1PaidHolidayRequest = typeof LegacyApiV1PaidHolidayRequestSchema.infer

export const ApiV1specialHolidayIndexResponseSchema = type({
  special_holidays: type(
    type({
      id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('申請ID'),
      company_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('事業所ID'),
      application_number: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('申請No'),
      applicant_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('申請者のユーザーID'),
      'approver_ids?': type(
        type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
        ).describe('承認者のユーザーID'),
      )
        .array()
        .describe(
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        ),
      target_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .describe('対象日'),
      special_holiday_setting_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('特別休暇設定ID'),
      special_holiday_name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('特別休暇名称'),
      holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
        '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
      ),
      'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定開始時間'),
      'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
        .or('null')
        .describe('取得予定終了時間'),
      issue_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .describe('申請日'),
      'comment?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('申請理由'),
      status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      ),
      revoke_status: type("'revoking' | 'revoked' | null").describe(
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      ),
      passed_auto_check: type('boolean').describe('自動チェック結果'),
      'proxy_applicant_id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
      ).describe('代理申請者のユーザーID'),
    }),
  ).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1specialHolidayIndexResponse = typeof ApiV1specialHolidayIndexResponseSchema.infer

export const ApiV1specialHolidayResponseSchema = type({
  special_holiday: type({
    id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('申請ID'),
    company_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('事業所ID'),
    application_number: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('申請No'),
    applicant_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('申請者のユーザーID'),
    'approver_ids?': type(
      type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
      ).describe('承認者のユーザーID'),
    )
      .array()
      .describe(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    target_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .describe('対象日'),
    special_holiday_setting_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('特別休暇設定ID'),
    special_holiday_name: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('特別休暇名称'),
    holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
      '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
    ),
    'start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
      .or('null')
      .describe('取得予定開始時間'),
    'end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
      .or('null')
      .describe('取得予定終了時間'),
    issue_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .describe('申請日'),
    'comment?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('申請理由'),
    status: type("'draft' | 'in_progress' | 'approved' | 'feedback'").describe(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    revoke_status: type("'revoking' | 'revoked' | null").describe(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    passed_auto_check: type('boolean').describe('自動チェック結果'),
    approval_flow_route_id: type('number.integer >= 1 & number.integer <= 2147483647').describe(
      '申請経路ID',
    ),
    approval_flow_route_name: type('string').describe('申請経路名'),
    approval_flow_logs: type(ApiV1ApprovalFlowLogsParamsSchema).array().describe('承認履歴'),
    comments: type(ApiV1ApprovalFlowCommentsParamsSchema)
      .array()
      .describe(
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
      ),
    'current_step_id?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
    current_round: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
    ).describe(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    'proxy_applicant_id?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
    ).describe('代理申請者のユーザーID'),
  }),
})

export type ApiV1specialHolidayResponse = typeof ApiV1specialHolidayResponseSchema.infer

export const ApiV1specialHolidayRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日（必須）'),
  special_holiday_setting_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('特別休暇設定ID（必須）'),
  holiday_type: type("'full' | 'half' | 'morning' | 'afternoon' | 'hour'").describe(
    '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
  ),
  'start_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}?$/)
    .describe('取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
  'end_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}?$/)
    .describe('取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('申請理由'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type ApiV1specialHolidayRequest = typeof ApiV1specialHolidayRequestSchema.infer

export const ApiV1OvertimeWorkIndexResponseSchema = type({
  overtime_works: type(ApiV1OvertimeWorkIndexResponseParamsSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1OvertimeWorkIndexResponse = typeof ApiV1OvertimeWorkIndexResponseSchema.infer

export const ApiV1OvertimeWorkResponseSchema = type({
  overtime_work: ApiV1OvertimeWorkResponseParamsSchema,
})

export type ApiV1OvertimeWorkResponse = typeof ApiV1OvertimeWorkResponseSchema.infer

export const ApiV1OvertimeWorkRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID（必須）'),
  target_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('対象日（必須）'),
  'start_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定開始時間'),
  'end_at?': type('string')
    .and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('取得予定終了時間'),
  'early_work_start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須'),
  'early_work_end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須'),
  'overtime_work_start_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須'),
  'overtime_work_end_at?': type(type('string').and(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))
    .or('null')
    .describe('実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須'),
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('申請理由'),
  approval_flow_route_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('申請経路ID（必須）'),
  'approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('承認者のユーザーID'),
})

export type ApiV1OvertimeWorkRequest = typeof ApiV1OvertimeWorkRequestSchema.infer

export const ApiV1ApprovalActionRequestSchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  approval_action: type("'approve' | 'cancel' | 'feedback' | 'force_feedback'").describe(
    '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
  ),
  target_round: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe(
    '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
  ),
  target_step_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。'),
  'next_approver_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
  ).describe('次のステップの承認者のユーザーID'),
})

export type ApiV1ApprovalActionRequest = typeof ApiV1ApprovalActionRequestSchema.infer

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = type({
  id: type('number.integer >= 1 & number.integer <= 2147483647').describe('申請経路ID'),
  'name?': type('string').describe('申請経路名'),
  'description?': type('string').describe('申請経路の説明'),
  'user_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '更新したユーザーのユーザーID',
  ),
  'definition_system?': type('boolean').describe('システム作成の申請経路かどうか'),
  'first_step_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '最初の承認ステップのID',
  ),
  'usages?': type("'AttendanceWorkflow' | 'PersonalDataWorkflow'")
    .array()
    .describe(
      '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    ),
})

export type ApiV1ApprovalFlowRouteIndexResponseParams =
  typeof ApiV1ApprovalFlowRouteIndexResponseParamsSchema.infer

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = type({
  approval_flow_routes: type(ApiV1ApprovalFlowRouteIndexResponseParamsSchema).array(),
})

export type ApiV1ApprovalFlowRoutesIndexResponse =
  typeof ApiV1ApprovalFlowRoutesIndexResponseSchema.infer

export const ApiV1FlowRouteStepSrializerSchema = type(
  type({
    id: type('number.integer >= 1 & number.integer <= 2147483647').describe('承認ステップID'),
    next_step_id: type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
      '次の承認ステップID',
    ),
    resource_type: type(
      "'predefined_user' | 'selected_user' | 'unspecified' | 'and_resource' | 'or_resource' | 'and_position' | 'or_position'",
    ).describe(
      '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
    ),
    'user_ids?': type(
      type('number.integer >= 1 & number.integer <= 2147483647').describe('承認者のユーザーID'),
    )
      .array()
      .describe('承認者のユーザーID (配列)'),
  }),
)
  .array()
  .describe('承認ステップ（配列）')

export type ApiV1FlowRouteStepSrializer = typeof ApiV1FlowRouteStepSrializerSchema.infer

export const ApiV1ApprovalFlowRouteResponseParamsSchema = type({
  id: type('number.integer >= 1 & number.integer <= 2147483647').describe('申請経路ID'),
  'name?': type('string').describe('申請経路名'),
  'description?': type('string').describe('申請経路の説明'),
  'user_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '更新したユーザーのユーザーID',
  ),
  'definition_system?': type('boolean').describe('システム作成の申請経路かどうか'),
  'first_step_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '最初の承認ステップのID',
  ),
  'usages?': type("'AttendanceWorkflow' | 'PersonalDataWorkflow'")
    .array()
    .describe(
      '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    ),
  'steps?': ApiV1FlowRouteStepSrializerSchema,
})

export type ApiV1ApprovalFlowRouteResponseParams =
  typeof ApiV1ApprovalFlowRouteResponseParamsSchema.infer

export const ApiV1ApprovalFlowRouteResponseSchema = type({
  approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema,
})

export type ApiV1ApprovalFlowRouteResponse = typeof ApiV1ApprovalFlowRouteResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentParamsSchema = type({
  'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '従業員ID',
  ),
  'num?': type('string').describe('従業員番号'),
  'employee_display_name?': type('string').describe('従業員名'),
  'is_not_adjust?': type('boolean').describe(
    '年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象',
  ),
  'status?': type("'initialized' | 'in_employee_progress' | 'submitted' | 'fixed'").describe(
    '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
  ),
})

export type ApiV1EmployeeYearendAdjustmentParams =
  typeof ApiV1EmployeeYearendAdjustmentParamsSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = type({
  'employees?': type(ApiV1EmployeeYearendAdjustmentParamsSchema).array(),
  'total_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1EmployeeYearendAdjustmentControllerIndexResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = type({
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  last_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  first_name_kana: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  zipcode1: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('住民票住所の郵便番号1'),
  zipcode2: type('string')
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('住民票住所の郵便番号2'),
  prefecture_code: type('number.integer >= -1 & number.integer <= 46').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  address: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所'),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所カナ'),
  'payer_type?': type("'kou' | 'otsu' | 'hei'").describe(
    '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
  ),
  'widow_type?': type("'na' | 'widow' | 'one_parent'").describe(
    '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
  ),
  'disability_type?': type("'na' | 'general' | 'heavy'").describe(
    '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
  ),
  'married?': type('boolean').describe('配偶者の有無 null不可'),
  'is_working_student?': type('boolean').describe('勤労学生かどうか null不可'),
  'is_foreigner?': type('boolean').describe('外国人かどうか null不可'),
  'other_company_revenue?': type(
    'number.integer >= -999999999 & number.integer <= 1999999999 | null',
  ).describe('その他の事業所の給与収入'),
  'all_other_income?': type(
    'number.integer >= -999999999 & number.integer <= 1999999999 | null',
  ).describe('給与以外の所得'),
  'householder?': type
    .enumerated(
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
    )
    .describe(
      '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    ),
  'householder_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('世帯主の名前'),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = type({
  'employee_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '従業員ID',
  ),
  'num?': type('string').describe(
    '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
  ),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  'last_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  'first_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('生年月日'),
  'entry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('入社日'),
  'retire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('退職日'),
  'employment_type?': type('string | null').describe(
    '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
  ),
  'title?': type('string | null').describe('肩書'),
  'zipcode1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe('住民票住所の郵便番号1'),
  'zipcode2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe('住民票住所の郵便番号2'),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46 | null').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
  ),
  'address?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('住民票住所の市区町村以降の住所'),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('住民票住所の市区町村以降の住所カナ'),
  'payer_type?': type("'kou' | 'otsu' | 'hei'").describe(
    '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
  ),
  'widow_type?': type("'na' | 'widow' | 'one_parent'").describe(
    '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
  ),
  'disability_type?': type("'na' | 'general' | 'heavy'").describe(
    '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
  ),
  'married?': type('boolean').describe('配偶者の有無'),
  'is_working_student?': type('boolean').describe('勤労学生かどうか'),
  'is_foreigner?': type('boolean').describe('外国人かどうか'),
  'other_company_revenue?': type(
    'number.integer >= 0 & number.integer <= 1999999999 | null',
  ).describe('その他の事業所の給与収入'),
  'all_other_income?': type(
    'number.integer >= -999999999 & number.integer <= 1999999999 | null',
  ).describe('給与以外の所得'),
  'householder?': type
    .enumerated(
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
    )
    .describe(
      '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    ),
  'householder_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('世帯主の名前'),
  'is_calc_income_tax?': type('boolean').describe('所得税の計算対象かどうか'),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeSerializer =
  typeof ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = type({
  'employees?': ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '家族情報ID',
  ),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  'last_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  'first_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  'relationship?': type
    .enumerated(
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
    )
    .describe(
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    ),
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能'),
  'social_insurance_and_tax_dependent?': type(
    "'social_insurance_and_tax' | 'tax_only' | 'social_insurance_only' | 'not_dependent'",
  ).describe(
    '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
  ),
  'income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
  ),
  'employment_revenue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
  ),
  'all_other_income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe(
    '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
  ),
  'disability_type?': type("'na' | 'general' | 'heavy'").describe(
    '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  ),
  'residence_type?': type("'live_in' | 'resident' | 'non_resident'").describe(
    '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  ),
  'zipcode1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
    ),
  'zipcode2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe(
      '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
    ),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
  ),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
    ),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
    ),
  'annual_remittance_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
  ),
  'non_resident_dependents_reason?': type(
    "'none' | 'over_16_to_under_30_or_over_70' | 'study_abroad' | 'handicapped' | 'over_38_man'",
  ).describe(
    '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
  ),
  'is_resident_tax_only_deduction?': type('boolean').describe(
    '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
  ),
  'retirement_income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('退職所得'),
})

export type ApiV1EmployeeYearendAdjustmentDependentSerializer =
  typeof ApiV1EmployeeYearendAdjustmentDependentSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = type({
  'id?': type('number.integer >= 1 & number.integer <= 2147483647').describe('保険料id'),
  'type?': type(
    "'life_care_pension_insurance' | 'earthquake_non_life_insurance' | 'social_insurance' | 'other_insurance'",
  ).describe(
    '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
  ),
  'category?': type
    .enumerated(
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
    )
    .describe(
      '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
    ),
  'new_or_old?': type("'new' | 'old' | 'none'").describe(
    '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
  ),
  'company_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'kind_of_purpose?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'period?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'policyholder_last_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'policyholder_first_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_last_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_first_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_relationship?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'payment_start_date?': type(type('string').and(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/))
    .or('null')
    .describe(
      '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'amount?': type('number.integer >= 0 & number.integer <= 99999999').describe('保険料額'),
  'certification_type?': type("'xml' | null").describe(
    '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
  ),
  'is_group_insurance?': type('boolean | null').describe('団体保険に該当するかどうか'),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceSerializer =
  typeof ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = type({
  'id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('住宅ローンID'),
  'residence_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('居住開始の年月日'),
  'remaining_balance_at_yearend?': type(
    'number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('住宅借入金等年末残高'),
  'category?': type("'general' | 'qualified' | 'extension' | 'earthquake'").describe(
    '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
  ),
  'specific_case_type?': type(
    "'not_qualified' | 'specified' | 'special_specified_or_special_exception' | 'exception_special_exception' | 'special_residential_house'",
  ).describe(
    '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
  ),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanSerializer =
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = type({
  'fixed_payroll?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定給与額'),
  'fixed_payroll_deduction?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定給与控除額'),
  'fixed_payroll_income_tax?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定給与所得税額'),
  'fixed_bonus?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定賞与額'),
  'fixed_bonus_deduction?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定賞与控除額'),
  'fixed_bonus_income_tax?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('確定賞与所得税額'),
  'unentered_payroll_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与額'),
  'unentered_payroll_deduction_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与控除額'),
  'unentered_payroll_income_tax_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与所得税額'),
  'unentered_bonus_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与額'),
  'unentered_bonus_deduction_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与控除額'),
  'unentered_bonus_income_tax_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与所得税額'),
})

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer =
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = type(
  type({
    'income?': type('number.integer >= -999999999 & number.integer <= 999999999').describe(
      '前職の支払金額',
    ),
    'deduction?': type('number.integer >= -999999999 & number.integer <= 999999999').describe(
      '前職の社会保険料等の金額',
    ),
    'withholding_tax_amount?': type(
      'number.integer >= -999999999 & number.integer <= 999999999',
    ).describe('前職の源泉徴収額'),
    'company_name?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('前職の社名'),
    'company_address?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('前職の事業所住所'),
    'retire_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能'),
  }),
).or('null')

export type ApiV1EmployeeYearendAdjustmentPreviousJobSerializer =
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = type({
  'employee?': ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema.describe('本人情報'),
  'dependents?': type(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema)
    .array()
    .describe('家族情報(年末調整対象外の場合は取得できません。)'),
  'insurances?': type(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema)
    .array()
    .describe('保険料情報(年末調整対象外の場合は取得できません。)'),
  'housing_loan_deduction?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('住宅借入金等特別控除(年末調整対象外の場合は取得できません。)'),
  'housing_loans?': type(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
    .array()
    .describe('住宅ローン(年末調整対象外の場合は取得できません。)'),
  'payroll_and_bonus?':
    ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema.describe('給与・賞与'),
  'previous_job?': type(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema)
    .or('null')
    .describe('前職情報'),
})

export type ApiV1EmployeeYearendAdjustmentControllerShowResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema = type({
  'unentered_payroll_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与額'),
  'unentered_payroll_deduction_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与控除額'),
  'unentered_payroll_income_tax_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力給与所得税額'),
  'unentered_bonus_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与額'),
  'unentered_bonus_deduction_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与控除額'),
  'unentered_bonus_income_tax_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('未入力賞与所得税額'),
})

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema = type({
  'payroll_and_bonus?': ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = type({
  'id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('家族情報ID（idがない場合は新規作成になる)'),
  'destroy?': type('boolean').describe('家族情報を削除するか true: 削除する, false: 削除しない'),
  last_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓 null不可'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名 null不可'),
  'last_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('姓カナ'),
  'first_name_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('名カナ'),
  relationship: type
    .enumerated(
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
    )
    .describe(
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    ),
  birth_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/)
    .describe('生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能'),
  social_insurance_and_tax_dependent: type(
    "'social_insurance_and_tax' | 'tax_only' | 'social_insurance_only' | 'not_dependent'",
  ).describe(
    '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
  ),
  'income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
  ),
  'employment_revenue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
  ),
  'all_other_income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -999999999 & number.integer <= 999999999',
  ).describe(
    '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
  ),
  disability_type: type("'na' | 'general' | 'heavy'").describe(
    '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  ),
  residence_type: type("'live_in' | 'resident' | 'non_resident'").describe(
    '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  ),
  'zipcode1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
    ),
  'zipcode2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
    ),
  )
    .or('null')
    .describe(
      '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
    ),
  'prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
  ),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
    ),
  'address_kana?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
    ),
  'annual_remittance_amount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe(
    '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
  ),
  'non_resident_dependents_reason?': type(
    "'none' | 'over_16_to_under_30_or_over_70' | 'study_abroad' | 'handicapped' | 'over_38_man'",
  ).describe(
    '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
  ),
  'is_resident_tax_only_deduction?': type('boolean').describe(
    '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
  ),
  'retirement_income?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('退職所得'),
})

export type ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  dependents: type(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema)
    .array()
    .describe('家族情報'),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = type({
  'dependents?': type(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema)
    .array()
    .describe('家族情報'),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = type({
  income: type('number.integer >= -999999999 & number.integer <= 999999999').describe(
    '前職の支払金額',
  ),
  deduction: type('number.integer >= -999999999 & number.integer <= 999999999').describe(
    '前職の社会保険料等の金額',
  ),
  withholding_tax_amount: type(
    'number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('前職の源泉徴収額'),
  company_name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('前職の社名'),
  company_address: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('前職の事業所住所'),
  retire_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能'),
})

export type ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema = type({
  'previous_job?': ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = type({
  type: type(
    "'life_care_pension_insurance' | 'earthquake_non_life_insurance' | 'social_insurance' | 'other_insurance'",
  ).describe(
    '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
  ),
  category: type
    .enumerated(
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
    )
    .describe(
      '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
    ),
  new_or_old: type("'new' | 'old' | 'none'").describe(
    '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
  ),
  'company_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'kind_of_purpose?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'period?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'policyholder_last_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'policyholder_first_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_last_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_first_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'recipient_relationship?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  'payment_start_date?': type(type('string').and(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/))
    .or('null')
    .describe(
      '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
    ),
  amount: type('number.integer >= 0 & number.integer <= 99999999').describe('保険料額'),
  'is_group_insurance?': type('boolean | null').describe('団体保険に該当するかどうか'),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = type({
  'insurances?': type(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema).array(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema.infer

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = type({
  residence_start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[2-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/)
    .describe('居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能'),
  remaining_balance_at_yearend: type(
    'number.integer >= -999999999 & number.integer <= 999999999',
  ).describe('住宅借入金等年末残高'),
  category: type("'general' | 'qualified' | 'extension' | 'earthquake'").describe(
    '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
  ),
  specific_case_type: type(
    "'not_qualified' | 'specified' | 'special_specified_or_special_exception' | 'exception_special_exception' | 'special_residential_house'",
  ).describe(
    '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
  ),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer =
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('更新対象事業所ID（必須）'),
  housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema.infer

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema = type({
  'housing_loan_deduction?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
  ).describe('住宅借入金等特別控除'),
  'housing_loans?': type(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
    .array()
    .describe('住宅ローン'),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse =
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema.infer

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = type({
  attendance_tag: type({
    id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('勤怠タグID'),
    company_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('事業所ID'),
    name: type('string').describe('勤怠タグ名称'),
    description: type('string').describe('勤怠タグ備考'),
    max_amount: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 999',
    ).describe('勤怠タグ回数上限'),
    published: type('boolean').describe('勤怠タグ公開ステータス'),
    is_employee_usable: type('boolean').describe('対象従業員が利用可能かどうか'),
  }),
  amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999',
  ).describe('勤怠タグ回数'),
})

export type ApiV1EmployeesAssignedAttendanceTagSerializer =
  typeof ApiV1EmployeesAssignedAttendanceTagSerializerSchema.infer

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  name: type('string').describe('勤怠タグ名称'),
  description: type('string').describe('勤怠タグ備考'),
  input_unit_mins: type('1 | 5 | 10 | 15 | 30 | 60').describe('勤怠タグ時間数入力単位（分）'),
  max_mins: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5999',
  ).describe('勤怠タグ時間数上限（分）'),
  published: type('boolean').describe('勤怠タグ公開ステータス'),
  is_employee_usable: type('boolean').describe('対象従業員が利用可能かどうか'),
})

export type ApiV1EmployeesAttendanceMinsTagSerializer =
  typeof ApiV1EmployeesAttendanceMinsTagSerializerSchema.infer

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = type({
  attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  mins: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5999',
  ).describe('勤怠タグ時間数（分）'),
})

export type ApiV1EmployeesAssignedAttendanceMinsTagSerializer =
  typeof ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema.infer

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = type({
  attendance_tag_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  mins: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5999',
  ).describe('勤怠タグ時間数（分）'),
})

export type ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer =
  typeof ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesAttendanceTagSerializerSchema = type({
  id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  name: type('string').describe('勤怠タグ名称'),
  description: type('string').describe('勤怠タグ備考'),
  max_amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 999',
  ).describe('勤怠タグ回数上限'),
  published: type('boolean').describe('勤怠タグ公開ステータス'),
  is_employee_usable: type('boolean').describe('対象従業員が利用可能かどうか'),
})

export type ApiV1EmployeesAttendanceTagSerializer =
  typeof ApiV1EmployeesAttendanceTagSerializerSchema.infer

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = type({
  'employee_attendance_tags?': type(ApiV1EmployeesAttendanceTagSerializerSchema).array(),
  'employee_attendance_mins_tags?': type(ApiV1EmployeesAttendanceMinsTagSerializerSchema).array(),
})

export type ApiV1EmployeesAttendanceTagsControllerIndexResponse =
  typeof ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema.infer

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = type({
  'employee_attendance_tags?': type(ApiV1EmployeesAssignedAttendanceTagSerializerSchema).array(),
  'employee_attendance_mins_tags?': type(
    ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema,
  ).array(),
})

export type ApiV1EmployeesAttendanceTagsControllerShowResponse =
  typeof ApiV1EmployeesAttendanceTagsControllerShowResponseSchema.infer

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = type({
  attendance_tag_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999',
  ).describe('勤怠タグ回数'),
})

export type ApiV1EmployeesAttendanceTagUpdateRequestSerializer =
  typeof ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  'employee_attendance_tags?': type(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema)
    .array()
    .describe('更新対象の勤怠タグのリスト'),
  'employee_attendance_mins_tags?': type(
    ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema,
  )
    .array()
    .describe('更新対象の勤怠時間数タグのリスト'),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateBody =
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema.infer

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = type({
  'employee_attendance_tags?': type(ApiV1EmployeesAssignedAttendanceTagSerializerSchema).array(),
  'employee_attendance_mins_tags?': type(
    ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema,
  ).array(),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateResponse =
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema.infer

export const ApiV1EmployeesAttendanceTagSummarySchema = type({
  attendance_tag: type({
    id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('勤怠タグID'),
    company_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('事業所ID'),
    name: type('string').describe('勤怠タグ名称'),
    description: type('string').describe('勤怠タグ備考'),
    max_amount: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 999',
    ).describe('勤怠タグ回数上限'),
    published: type('boolean').describe('勤怠タグ公開ステータス'),
    is_employee_usable: type('boolean').describe('対象従業員が利用可能かどうか'),
  }),
  amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99999',
  ).describe('勤怠タグ回数'),
})

export type ApiV1EmployeesAttendanceTagSummary =
  typeof ApiV1EmployeesAttendanceTagSummarySchema.infer

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = type({
  attendance_mins_tag: type({
    id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('勤怠タグID'),
    company_id: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
    ).describe('事業所ID'),
    name: type('string').describe('勤怠タグ名称'),
    description: type('string').describe('勤怠タグ備考'),
    input_unit_mins: type('1 | 5 | 10 | 15 | 30 | 60').describe('時間数入力単位（分）'),
    max_mins: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5999',
    ).describe('時間数上限（分）'),
    published: type('boolean').describe('勤怠タグ公開ステータス'),
    is_employee_usable: type('boolean').describe('対象従業員が利用可能かどうか'),
  }),
  mins: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 44640',
  ).describe('勤怠タグ時間数（分）'),
})

export type ApiV1EmployeesAttendanceMinsTagSummary =
  typeof ApiV1EmployeesAttendanceMinsTagSummarySchema.infer

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = type({
  'employee_attendance_tag_summaries?': type(ApiV1EmployeesAttendanceTagSummarySchema).array(),
  'employee_attendance_mins_tag_summaries?': type(
    ApiV1EmployeesAttendanceMinsTagSummarySchema,
  ).array(),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerShowResponse =
  typeof ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema.infer

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = type({
  attendance_tag_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99999',
  ).describe('勤怠タグ回数'),
})

export type ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer =
  typeof ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = type({
  attendance_tag_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('勤怠タグID'),
  mins: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 44640',
  ).describe('勤怠タグ時間数（分）'),
})

export type ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer =
  typeof ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  'employee_attendance_tag_summaries?': type(
    ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema,
  )
    .array()
    .describe('更新対象の勤怠タグサマリのリスト'),
  'employee_attendance_mins_tag_summaries?': type(
    ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
  )
    .array()
    .describe('更新対象の時間数タグサマリのリスト'),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody =
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema.infer

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = type({
  'employee_attendance_tag_summaries?': type(ApiV1EmployeesAttendanceTagSummarySchema).array(),
  'employee_attendance_mins_tag_summaries?': type(
    ApiV1EmployeesAttendanceMinsTagSummarySchema,
  ).array(),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse =
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema.infer

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = type({
  group_memberships: type(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('グループ所属ID'),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('開始日'),
      end_date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('終了日'),
      'boss_id?': type(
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
        .describe('上司ID'),
      main_duty: type("'unspecified' | 'sub_duty' | 'main_duty'").describe('主務'),
      group_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '部門ID',
      ),
      group_code: type('string').describe('部門コード'),
      group_name: type('string').describe('部門名称'),
      'position_id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('役職ID'),
      'position_code?': type('string | null').describe('役職コード'),
      'position_name?': type('string | null').describe('役職名称'),
    }),
  ).array(),
  total_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '合計件数',
  ),
})

export type ApiV1EmployeesGroupMembershipsIndexSerializer =
  typeof ApiV1EmployeesGroupMembershipsIndexSerializerSchema.infer

export const ApiV1AllowanceSerializerSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('その他手当ID'),
  company_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  name: type('string').describe('その他手当名'),
  'description?': type('string | null').describe('説明'),
  frequency: type("'salary_this_month' | 'salary_monthly' | 'bonus'").describe('支給タイミング'),
  calc_type: type(
    "'fixed' | 'variable' | 'custom' | 'attendance_day_tag' | 'attendance_time_tag'",
  ).describe('計算タイプ'),
  is_active: type('boolean').describe('表示状態'),
  'amount?': type('number.integer | null').describe('金額（変動手当の場合はnull）'),
  amount_source: type("'direct' | 'system_overtime_charge' | 'system_deduction_charge'").describe(
    '金額ソース',
  ),
  is_daily_prorated: type('boolean').describe(
    '日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）',
  ),
  'formula_element?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
    ),
  'formula_element_code?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe('計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）'),
  'round_type?': type("'round' | 'floor' | 'ceil' | null").describe(
    '端数処理（calc_typeがfixedの場合はnull）',
  ),
  'rate_multiplier?': type('number | null').describe(
    '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
  ),
  'company_profile_custom_field_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('カスタム項目ID（calc_typeがcustomの場合のみ）'),
  'attendance_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）'),
  is_affect_income_tax: type('boolean').describe('所得税の計算に含める'),
  is_affect_employment_insurance: type('boolean').describe('社会保険料の計算に含める'),
  is_affect_labor_insurance: type('boolean').describe('労働保険料の計算に含める'),
  is_affect_overtime_wage_base: type('boolean').describe(
    '割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  ),
  is_affect_attendance_deduction_base: type('boolean').describe(
    '勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）',
  ),
  is_affect_fixed_wage: type('boolean').describe(
    '固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  ),
})

export type ApiV1AllowanceSerializer = typeof ApiV1AllowanceSerializerSchema.infer

export const ApiV1AllowancesIndexResponseSchema = type({
  allowances: type(ApiV1AllowanceSerializerSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1AllowancesIndexResponse = typeof ApiV1AllowancesIndexResponseSchema.infer

export const ApiV1AllowanceResponseSchema = type({ allowance: ApiV1AllowanceSerializerSchema })

export type ApiV1AllowanceResponse = typeof ApiV1AllowanceResponseSchema.infer

export const ApiV1DeductionSerializerSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('控除ID'),
  company_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '事業所ID',
  ),
  name: type('string').describe('控除名'),
  'description?': type('string | null').describe('説明'),
  frequency: type("'salary_this_month' | 'salary_monthly' | 'bonus'").describe('控除タイミング'),
  calc_type: type("'fixed' | 'attendance_day_tag'").describe('計算タイプ'),
  is_active: type('boolean').describe('表示状態'),
  amount: type('number.integer | null').describe('金額'),
  is_affect_income_tax: type('boolean').describe('所得税の計算に含める'),
  'attendance_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('勤怠タグID（calc_typeがattendance_day_tagの場合のみ）'),
})

export type ApiV1DeductionSerializer = typeof ApiV1DeductionSerializerSchema.infer

export const ApiV1DeductionsIndexResponseSchema = type({
  deductions: type(ApiV1DeductionSerializerSchema).array(),
  total_count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('合計件数'),
})

export type ApiV1DeductionsIndexResponse = typeof ApiV1DeductionsIndexResponseSchema.infer

export const ApiV1DeductionResponseSchema = type({ deduction: ApiV1DeductionSerializerSchema })

export type ApiV1DeductionResponse = typeof ApiV1DeductionResponseSchema.infer

export const ApiV1DeductionCreateRequestSerializerSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
    .describe('控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('説明。最大255文字'),
  frequency: type("'salary_this_month' | 'salary_monthly' | 'bonus'").describe('控除タイミング'),
  calc_type: type("'fixed'").describe('計算タイプ'),
  amount: type('number.integer >= -99999999 & number.integer <= 99999999').describe(
    '金額。-100,000,000 より大きく 100,000,000 未満',
  ),
  is_affect_income_tax: type('boolean').describe('所得税の計算に含める'),
})

export type ApiV1DeductionCreateRequestSerializer =
  typeof ApiV1DeductionCreateRequestSerializerSchema.infer

export const ApiV1DeductionsControllerCreateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  deduction: ApiV1DeductionCreateRequestSerializerSchema,
})

export type ApiV1DeductionsControllerCreateBody =
  typeof ApiV1DeductionsControllerCreateBodySchema.infer

export const ApiV1AllowanceCreateRequestSerializerSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
    .describe(
      'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('説明。最大255文字'),
  frequency: type("'salary_this_month' | 'salary_monthly'").describe(
    '支給タイミング（bonus は指定不可）',
  ),
  calc_type: type("'fixed'").describe('計算タイプ（fixed のみ対応）'),
  amount_source: type("'direct'").describe('金額ソース（direct のみ対応）'),
  amount: type('number.integer >= -99999999 & number.integer <= 99999999').describe(
    '金額。-100,000,000 より大きく 100,000,000 未満',
  ),
  'is_daily_prorated?': type('boolean').describe('日割り計算対象フラグ（デフォルト false）'),
  'is_affect_income_tax?': type('boolean').describe('所得税の計算に含める（デフォルト true）'),
  'is_affect_employment_insurance?': type('boolean').describe(
    '社会保険料の計算に含める（デフォルト true）',
  ),
  'is_affect_labor_insurance?': type('boolean').describe(
    '労働保険料の計算に含める（デフォルト true）',
  ),
  'is_affect_overtime_wage_base?': type('boolean').describe(
    '割増賃金の計算に含める（デフォルト true）',
  ),
  'is_affect_attendance_deduction_base?': type('boolean').describe(
    '勤怠控除の基礎に含める（デフォルト true）',
  ),
  'is_affect_fixed_wage?': type('boolean').describe('固定的賃金の計算に含める（デフォルト true）'),
})

export type ApiV1AllowanceCreateRequestSerializer =
  typeof ApiV1AllowanceCreateRequestSerializerSchema.infer

export const ApiV1AllowancesControllerCreateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  allowance: ApiV1AllowanceCreateRequestSerializerSchema,
})

export type ApiV1AllowancesControllerCreateBody =
  typeof ApiV1AllowancesControllerCreateBodySchema.infer

export const ApiV1EmployeesAllowanceRuleSerializerSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('従業員手当ID'),
  employee_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('従業員ID'),
  allowance_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('手当ID'),
  allowance_name: type('string').describe('手当名'),
  'amount?': type('number.integer | null').describe(
    '手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）',
  ),
  frequency: type("'salary_this_month' | 'salary_monthly' | 'bonus'").describe('支給タイミング'),
  calc_type: type(
    "'fixed' | 'variable' | 'custom' | 'attendance_day_tag' | 'attendance_time_tag'",
  ).describe('計算タイプ'),
})

export type ApiV1EmployeesAllowanceRuleSerializer =
  typeof ApiV1EmployeesAllowanceRuleSerializerSchema.infer

export const ApiV1EmployeesDeductionRuleSerializerSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('従業員控除ID'),
  employee_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('従業員ID'),
  deduction_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('控除ID'),
  deduction_name: type('string').describe('控除名'),
  'amount?': type('number.integer').describe('控除の金額'),
  frequency: type("'salary_this_month' | 'salary_monthly' | 'bonus'").describe('控除タイミング'),
  calc_type: type("'fixed' | 'attendance_day_tag'").describe('計算タイプ'),
})

export type ApiV1EmployeesDeductionRuleSerializer =
  typeof ApiV1EmployeesDeductionRuleSerializerSchema.infer

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = type({
  deduction_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('控除ID'),
  amount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -99999999 & number.integer <= 99999999',
  ).describe('金額（数値のみ）'),
})

export type ApiV1EmployeesDeductionRuleUpdateRequestSerializer =
  typeof ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema.infer

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = type({
  company_id: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
  ).describe('事業所ID'),
  year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
  ).describe('対象年'),
  month: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
  ).describe('対象月'),
  employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesDeductionRulesControllerUpdateBody =
  typeof ApiV1EmployeesDeductionRulesControllerUpdateBodySchema.infer

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = type({
  'employee_deduction_rule?': ApiV1EmployeesDeductionRuleSerializerSchema,
})

export type ApiV1EmployeesDeductionRulesControllerUpdateResponse =
  typeof ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema.infer

export const ErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(type({ 'type?': 'string', 'messages?': 'string[]' })).array(),
})

export type Error = typeof ErrorSchema.infer

export const UnauthorizedErrorSchema = type({ 'message?': 'string', 'messages?': 'string' })

export type UnauthorizedError = typeof UnauthorizedErrorSchema.infer

export const ForbiddenErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(type({ 'type?': 'string', 'messages?': 'string[]' })).array(),
})

export type ForbiddenError = typeof ForbiddenErrorSchema.infer

export const AccessDeniedErrorSchema = type({
  'error?': 'string',
  'message?': 'string',
  'code?': 'string',
})

export type AccessDeniedError = typeof AccessDeniedErrorSchema.infer

export const NotfoundErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(type({ 'type?': 'string', 'messages?': 'string[]' })).array(),
})

export type NotfoundError = typeof NotfoundErrorSchema.infer

export const InternalServerErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(type({ 'type?': 'string', 'messages?': 'string[]' })).array(),
})

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const BearerSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }

export const getApiV1UsersMeHandler = defineHandler({
  response: { '~standard': ApiV1UsersMeSerializerSchema['~standard'] },
})

export const getApiV1CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'with_no_payroll_calculation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(ApiV1CompaniesEmployeeSerializerSchema).array()['~standard'] },
})

export const getApiV1EmployeesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'with_no_payroll_calculation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesIndexSerializerSchema['~standard'] },
})

export const postApiV1EmployeesHandler = defineHandler({
  json: { '~standard': ApiV1EmployeesControllerCreateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesControllerCreateResponseSchema['~standard'] },
})

export const getApiV1EmployeesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesControllerShowResponseSchema['~standard'] },
})

export const putApiV1EmployeesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesControllerUpdateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesControllerUpdateResponseSchema['~standard'] },
})

export const deleteApiV1EmployeesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesProfileRulesControllerShowResponseSchema['~standard'] },
})

export const putApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesProfileRulesControllerUpdateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesProfileRulesControllerUpdateResponseSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema['~standard'] },
  response: {
    '~standard': ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdDependentRulesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesDependentRulesControllerIndexResponseSchema['~standard'] },
})

export const putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema['~standard'] },
  response: {
    '~standard': ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesBankAccountRulesControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema['~standard'] },
  response: {
    '~standard': ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesBasicPayRulesControllerShowResponseSchema['~standard'] },
})

export const putApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      employee_allowance_rules: type(ApiV1EmployeesAllowanceRuleSerializerSchema).array(),
    })['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('事業所ID'),
      year: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2000 & number.integer <= 2100',
      ).describe('対象年'),
      month: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
      ).describe('対象月'),
      employee_allowance_rule: type({
        allowance_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('手当ID'),
        amount: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -99999999 & number.integer <= 99999999',
        ).describe('金額（数値のみ）'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'employee_allowance_rule?': ApiV1EmployeesAllowanceRuleSerializerSchema })[
      '~standard'
    ],
  },
})

export const deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      employee_deduction_rules: type(ApiV1EmployeesDeductionRuleSerializerSchema).array(),
    })['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesDeductionRulesControllerUpdateBodySchema['~standard'] },
  response: {
    '~standard': ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema['~standard'],
  },
})

export const deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type(ApiV1EmployeesWorkRecordSerializerSchema).or(
      LegacyApiV1EmployeesWorkRecordSerializerSchema,
    )['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  json: {
    '~standard': type(ApiV1EmployeesWorkRecordsControllerUpdateBodySchema).or(
      LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    )['~standard'],
  },
  response: { '~standard': ApiV1EmployeesWorkRecordSerializerSchema['~standard'] },
})

export const deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ),
    })['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'work_records?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesWorkRecordSummarySerializerSchema['~standard'] },
})

export const putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesWorkRecordSummarySerializerSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesTimeClocksControllerIndexResponseSchema['~standard'] },
})

export const postApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesTimeClocksControllerCreateBodySchema['~standard'] },
  response: { '~standard': ApiV1EmployeesTimeClocksControllerCreateResponseSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdTimeClocksIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesTimeClocksControllerShowResponseSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdSpecialHolidaysHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'employee_special_holidays?': type(
        type({
          'id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ).describe('特別休暇付与ID'),
          'company_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ).describe('事業所ID'),
          'employee_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ).describe('従業員ID'),
          'special_holiday_setting_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ).describe('特別休暇設定ID'),
          'name?': type('string').describe('特別休暇名称'),
          'type_name?': type('string').describe('特別休暇・休業休職種別名'),
          'paid_type?': type("'paid' | 'unpaid'").describe(
            '有給・無給区分（paid: 有給、unpaid: 無休）',
          ),
          'attendance_rate_calc_type?': type(
            "'in_workdays' | 'not_in_workdays' | 'not_in_total_workdays'",
          ).describe(
            '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
          ),
          'usage_day?': type("'full' | 'half' | 'hour'").describe(
            '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
          ),
          'valid_date_from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('有効期間開始日(YYYY-MM-DD)(例:2023-01-01)'),
          'valid_date_to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('有効期間終了日(YYYY-MM-DD)(例:2023-01-31)'),
          'days?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ).describe('付与日数'),
          'used?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(999999999.9999)
            .describe('使用数'),
          'num_days_and_hours_used?': type({
            'days?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('日数'),
            'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              '時間数',
            ),
          }).describe('使用日数・時間数'),
          'left?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(999999999.9999)
            .describe('残数'),
          'num_days_and_hours_left?': type({
            'days?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('日数'),
            'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              '時間数',
            ),
          }).describe('残日数・時間数'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema['~standard'],
  },
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesAttendanceTagsControllerShowResponseSchema['~standard'] },
})

export const putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    })['~standard'],
  },
  json: { '~standard': ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema['~standard'] },
  response: {
    '~standard': ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema['~standard'],
  },
})

export const getApiV1SalariesEmployeePayrollStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema['~standard'],
  },
})

export const getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('number.integer >= 1 & number.integer <= 2147483647').describe('事業所ID'),
      year: type('number.integer >= 2000 & number.integer <= 2100').describe('更新対象の年'),
      month: type('number.integer >= 1 & number.integer <= 12').describe('更新対象の月'),
      remark: type({
        body: type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('備考本文（500 文字以内）'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      employee_payroll_statement_remark: type({
        id: type('number.integer').describe('給与明細備考ID'),
        employee_payroll_statement_id: type('number.integer').describe('給与明細ID'),
        body: type('string').describe('備考本文'),
      }),
    })['~standard'],
  },
})

export const getApiV1BonusesEmployeePayrollStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema['~standard'],
  },
})

export const getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 12'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema['~standard'],
  },
})

export const getApiV1EmployeeGroupMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      base_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'with_no_payroll_calculation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'employee_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeeGroupMembershipsIndexSerializerSchema['~standard'] },
})

export const getApiV1EmployeesEmployeeIdGroupMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'base_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1EmployeesGroupMembershipsIndexSerializerSchema['~standard'] },
})

export const getApiV1GroupsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1GroupsIndexResponseSchema['~standard'] },
})

export const postApiV1GroupsHandler = defineHandler({
  json: { '~standard': ApiV1GroupCreateRequestSchema['~standard'] },
  response: { '~standard': ApiV1GroupResponseSchema['~standard'] },
})

export const putApiV1GroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1GroupUpdateRequestSchema['~standard'] },
  response: { '~standard': ApiV1GroupResponseSchema['~standard'] },
})

export const deleteApiV1GroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1AllowancesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'frequency?': "'salary' | 'salary_monthly' | 'salary_this_month' | 'bonus'",
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1AllowancesIndexResponseSchema['~standard'] },
})

export const postApiV1AllowancesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1AllowancesControllerCreateBodySchema['~standard'] },
  response: { '~standard': ApiV1AllowanceResponseSchema['~standard'] },
})

export const getApiV1AllowancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1AllowanceResponseSchema['~standard'] },
})

export const getApiV1DeductionsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'frequency?': "'salary' | 'salary_monthly' | 'salary_this_month' | 'bonus'",
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1DeductionsIndexResponseSchema['~standard'] },
})

export const postApiV1DeductionsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1DeductionsControllerCreateBodySchema['~standard'] },
  response: { '~standard': ApiV1DeductionResponseSchema['~standard'] },
})

export const getApiV1DeductionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1DeductionResponseSchema['~standard'] },
})

export const getApiV1PositionsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1PositionIndexResponseSchema['~standard'] },
})

export const postApiV1PositionsHandler = defineHandler({
  json: { '~standard': ApiV1PositionRequestSchema['~standard'] },
  response: { '~standard': ApiV1PositionResponseSchema['~standard'] },
})

export const putApiV1PositionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1PositionRequestSchema['~standard'] },
  response: { '~standard': ApiV1PositionResponseSchema['~standard'] },
})

export const deleteApiV1PositionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
      'application_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'approver_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'applicant_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'passed_auto_check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1MonthlyAttendanceIndexResponseSchema['~standard'] },
})

export const postApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  json: { '~standard': ApiV1MonthlyAttendanceCreateRequestSchema['~standard'] },
  response: { '~standard': ApiV1MonthlyAttendanceResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1MonthlyAttendanceResponseSchema['~standard'] },
})

export const putApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1MonthlyAttendanceUpdateRequestSchema['~standard'] },
  response: { '~standard': ApiV1MonthlyAttendanceResponseSchema['~standard'] },
})

export const deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1ApprovalActionRequestSchema['~standard'] },
  response: { '~standard': ApiV1MonthlyAttendanceResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
      'application_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'approver_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'applicant_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'passed_auto_check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      work_times: type(ApiV1WorkTimeIndexResponseParamsSchema).array(),
      total_count: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      ).describe('合計件数'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  json: {
    '~standard': type({
      company_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('事業所ID（必須）'),
      target_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .describe('対象日（必須）'),
      'clear_work_time?': type('boolean').describe(
        'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
      ),
      'work_records?': type('unknown[]').describe('勤務時間のリスト'),
      'lateness_mins?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('遅刻分の時間（分単位）'),
      'early_leaving_mins?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('早退分の時間（分単位）'),
      'break_records?': type('unknown[]').describe('休憩時間のリスト'),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('申請理由'),
      approval_flow_route_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('申請経路ID（必須）'),
      'approver_id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('承認者のユーザーID'),
    })['~standard'],
  },
  response: { '~standard': type({ work_time: ApiV1WorkTimeResponseParamsSchema })['~standard'] },
})

export const getApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const putApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard':
      Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema[
        '~standard'
      ],
  },
  response: {
    '~standard':
      Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const deleteApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsWorkTimesIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1ApprovalActionRequestSchema['~standard'] },
  response: {
    '~standard':
      Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
      'application_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'approver_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'applicant_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'passed_auto_check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1PaidHolidayIndexResponseSchema['~standard'] },
})

export const postApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  json: {
    '~standard': type(ApiV1PaidHolidayRequestSchema).or(LegacyApiV1PaidHolidayRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': ApiV1PaidHolidayResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1PaidHolidayResponseSchema['~standard'] },
})

export const putApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type(ApiV1PaidHolidayRequestSchema).or(LegacyApiV1PaidHolidayRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': ApiV1PaidHolidayResponseSchema['~standard'] },
})

export const deleteApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1ApprovalActionRequestSchema['~standard'] },
  response: { '~standard': ApiV1PaidHolidayResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
      'application_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'approver_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'applicant_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'passed_auto_check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1specialHolidayIndexResponseSchema['~standard'] },
})

export const postApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  json: { '~standard': ApiV1specialHolidayRequestSchema['~standard'] },
  response: { '~standard': ApiV1specialHolidayResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1specialHolidayResponseSchema['~standard'] },
})

export const putApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1specialHolidayRequestSchema['~standard'] },
  response: { '~standard': ApiV1specialHolidayResponseSchema['~standard'] },
})

export const deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1ApprovalActionRequestSchema['~standard'] },
  response: { '~standard': ApiV1specialHolidayResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
      'application_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'approver_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'applicant_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'start_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_target_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'passed_auto_check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1OvertimeWorkIndexResponseSchema['~standard'] },
})

export const postApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  json: { '~standard': ApiV1OvertimeWorkRequestSchema['~standard'] },
  response: { '~standard': ApiV1OvertimeWorkResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1OvertimeWorkResponseSchema['~standard'] },
})

export const putApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1OvertimeWorkRequestSchema['~standard'] },
  response: { '~standard': ApiV1OvertimeWorkResponseSchema['~standard'] },
})

export const deleteApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApiV1ApprovalActionRequestSchema['~standard'] },
  response: { '~standard': ApiV1OvertimeWorkResponseSchema['~standard'] },
})

export const getApiV1ApprovalRequestsOvertimeWorksSettingHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      date: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('所定出勤時刻'),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('所定退勤時刻'),
      should_reflect_in_work_record: type('boolean').describe('勤務カレンダーに反映するかどうか'),
      'early_work_mins_unit?': type('number.integer[]').describe('早出に指定できる分の単位'),
      'overtime_work_mins_unit?': type('number.integer[]').describe('残業に指定できる分の単位'),
    })['~standard'],
  },
})

export const getApiV1ApprovalFlowRoutesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'included_user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'usage?': "'AttendanceWorkflow' | 'PersonalDataWorkflow'",
    })['~standard'],
  },
  response: { '~standard': ApiV1ApprovalFlowRoutesIndexResponseSchema['~standard'] },
})

export const getApiV1ApprovalFlowRoutesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiV1ApprovalFlowRouteResponseSchema['~standard'] },
})

export const getApiV1YearendAdjustmentsYearEmployeesHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema['~standard'],
  },
})

export const getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema['~standard'],
  },
})

export const deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema['~standard'],
  },
  response: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema['~standard'],
  },
})

export const deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      ).describe('更新対象事業所ID（必須）'),
      housing_loan_deduction: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
      ).describe('住宅借入金等特別控除（必須）'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'housing_loan_deduction?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
      ).describe('住宅借入金等特別控除'),
      'housing_loans?': type(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
        .array()
        .describe('住宅ローン'),
    })['~standard'],
  },
})

export const postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema['~standard'],
  },
})

export const putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema['~standard'],
  },
  response: {
    '~standard':
      ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema['~standard'],
  },
})

export const deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000 & number.integer <= 2100'),
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
})
