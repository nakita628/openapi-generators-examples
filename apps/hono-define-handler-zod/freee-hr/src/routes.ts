import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiV1EmployeeUpdateRequestSerializerSchema = z.object({
  num: z
    .string()
    .max(255)
    .meta({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      examples: ['A-001'],
    })
    .exactOptional(),
  display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
      examples: ['山田 太郎'],
    })
    .exactOptional(),
  base_pension_num: z
    .string()
    .max(10)
    .meta({
      description: '基礎年金番号 数値文字列10桁固定長 例: 1111111111',
      examples: ['1111111111'],
    })
    .exactOptional(),
  employment_insurance_reference_number: z
    .string()
    .max(11)
    .meta({
      description:
        '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
      examples: ['11111111111'],
    })
    .exactOptional(),
  birth_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '生年月日 null不可', examples: ['2000-01-01'] }),
  entry_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '入社日 null不可', examples: ['2021-04-01'] }),
  retire_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
      examples: ['2022-03-31'],
    })
    .exactOptional(),
  company_reference_date_rule_name: z
    .string()
    .max(15)
    .meta({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
      examples: ['当月締め翌月払い'],
    })
    .exactOptional(),
})

export type ApiV1EmployeeUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = z.object({
  name: z.string().meta({ description: '項目名' }).exactOptional(),
  time: z.string().meta({ description: '時間' }).exactOptional(),
  amount: z.string().meta({ description: '控除額' }).exactOptional(),
})

export type ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer = z.infer<
  typeof ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema = z.object({
  name: z.string().meta({ description: '項目名' }).exactOptional(),
  amount: z.string().meta({ description: '金額' }).exactOptional(),
})

export type ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer = z.infer<
  typeof ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = z.object({
  name: z
    .string()
    .meta({ description: '項目名', examples: ['時間外労働'] })
    .exactOptional(),
  time: z
    .string()
    .nullable()
    .meta({ description: '時間(単位: 分)。固定残業代の場合、nullになります。', examples: ['60.0'] })
    .exactOptional(),
  amount: z
    .string()
    .meta({ description: '手当金額', examples: ['1000.0'] })
    .exactOptional(),
  code: z
    .string()
    .nullable()
    .meta({
      description: 'コード（事業所毎に設定可能な小文字英数最大10桁のコード）',
      examples: ['12345abcde'],
    })
    .exactOptional(),
})

export type ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer = z.infer<
  typeof ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema
>

export const ApiV1EmployeeCreateRequestSerializerSchema = z.object({
  num: z
    .string()
    .max(255)
    .meta({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      examples: ['A-001'],
    })
    .exactOptional(),
  working_hours_system_name: z
    .string()
    .max(30)
    .meta({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      examples: ['固定'],
    })
    .exactOptional(),
  company_reference_date_rule_name: z
    .string()
    .max(15)
    .meta({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      examples: ['15日締め（当月25日払い）'],
    })
    .exactOptional(),
  last_name: z
    .string()
    .max(255)
    .meta({
      description:
        '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
      examples: ['山田'],
    }),
  first_name: z
    .string()
    .max(255)
    .meta({
      description:
        '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
      examples: ['太郎'],
    }),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ（必須）', examples: ['ヤマダ'] }),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ（必須）', examples: ['タロウ'] }),
  birth_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '生年月日（必須）', examples: ['2000-01-01'] }),
  entry_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '入社日（必須）', examples: ['2021-04-01'] }),
  pay_calc_type: z
    .enum(['monthly', 'daily', 'hourly'])
    .meta({
      description:
        '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      examples: ['monthly'],
    })
    .exactOptional(),
  pay_amount: z
    .int32()
    .min(0)
    .max(99999999)
    .meta({
      description:
        '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      examples: [220000],
    })
    .exactOptional(),
  gender: z
    .enum(['unselected', 'male', 'female'])
    .meta({
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      examples: ['male'],
    })
    .exactOptional(),
  married: z.boolean().meta({ description: '配偶者の有無（デフォルト: false）' }).exactOptional(),
  no_payroll_calculation: z
    .boolean()
    .default(false)
    .meta({
      description: '給与計算対象外の従業員情報を作成する場合はtrueを指定します',
      examples: [true],
    })
    .exactOptional(),
})

export type ApiV1EmployeeCreateRequestSerializer = z.infer<
  typeof ApiV1EmployeeCreateRequestSerializerSchema
>

export const ApiV1GroupMembershipSerializerSchema = z.object({
  start_date: z.iso
    .date()
    .meta({ description: '開始日', examples: ['2000-01-01'] })
    .exactOptional(),
  end_date: z.iso
    .date()
    .meta({ description: '終了日', examples: ['2020-01-01'] })
    .exactOptional(),
  boss_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '上司ID', examples: [1] })
    .exactOptional(),
  main_duty: z
    .enum(['unspecified', 'sub_duty', 'main_duty'])
    .meta({ description: '主務', examples: ['main_duty'] })
    .exactOptional(),
  group_id: z
    .int32()
    .meta({ description: '部門ID', examples: [10] })
    .exactOptional(),
  group_code: z
    .string()
    .meta({ description: '部門コード', examples: ['group2'] })
    .exactOptional(),
  group_name: z
    .string()
    .meta({ description: '部門名称', examples: ['営業部'] })
    .exactOptional(),
  level: z
    .int32()
    .meta({ description: '部門階層レベル', examples: [2] })
    .exactOptional(),
  position_id: z
    .int32()
    .nullable()
    .meta({ description: '役職ID', examples: [1] })
    .exactOptional(),
  position_code: z
    .string()
    .nullable()
    .meta({ description: '役職コード', examples: ['position1'] })
    .exactOptional(),
  position_name: z
    .string()
    .nullable()
    .meta({ description: '役職名称', examples: ['部長'] })
    .exactOptional(),
  parent_group_id: z
    .int32()
    .nullable()
    .meta({ description: '親部門ID', examples: [1] })
    .exactOptional(),
  parent_group_code: z
    .string()
    .nullable()
    .meta({ description: '親部門コード', examples: ['group1'] })
    .exactOptional(),
  parent_group_name: z
    .string()
    .nullable()
    .meta({ description: '親部門名称', examples: ['営業統括'] })
    .exactOptional(),
})

export type ApiV1GroupMembershipSerializer = z.infer<typeof ApiV1GroupMembershipSerializerSchema>

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = z.object({
  id: z.int32().meta({ description: '給与明細ID' }).exactOptional(),
  company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
  employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  employee_name: z.string().meta({ description: '従業員の姓名' }).exactOptional(),
  employee_display_name: z.string().meta({ description: '従業員の表示名' }).exactOptional(),
  employee_num: z.string().meta({ description: '従業員番号' }).exactOptional(),
  pay_date: z.iso.date().meta({ description: '支払日' }).exactOptional(),
  start_date: z.iso.date().meta({ description: '給与計算開始日（固定給）' }).exactOptional(),
  closing_date: z.iso.date().meta({ description: '給与計算締日（固定給）' }).exactOptional(),
  variable_pay_start_date: z.iso
    .date()
    .meta({
      description: '給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間',
    })
    .exactOptional(),
  variable_pay_closing_date: z.iso
    .date()
    .meta({ description: '給与計算締日（変動給）' })
    .exactOptional(),
  fixed: z.boolean().meta({ description: '給与明細が確定されているかどうか' }).exactOptional(),
  calc_status: z
    .string()
    .meta({
      description:
        '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
    })
    .exactOptional(),
  calculated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '計算状況ステータスの更新日' })
    .exactOptional(),
  pay_calc_type: z
    .enum(['monthly', 'daily', 'hourly', ''])
    .meta({
      description: '給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中',
      examples: ['monthly'],
    })
    .exactOptional(),
  board_member_remuneration_amount: z
    .string()
    .nullable()
    .meta({ description: '役員報酬' })
    .exactOptional(),
  basic_pay_amount: z.string().nullable().meta({ description: '基本給' }).exactOptional(),
  work_days: z.string().nullable().meta({ description: '労働日数' }).exactOptional(),
  normal_work_time: z
    .string()
    .nullable()
    .meta({ description: '労働時間のうち、所定労働時間に該当するもの' })
    .exactOptional(),
  normal_work_days: z.string().nullable().meta({ description: '所定労働出勤日数' }).exactOptional(),
  work_mins_by_paid_holiday: z
    .string()
    .nullable()
    .meta({ description: '有給休暇時間数' })
    .exactOptional(),
  num_paid_holidays: z.string().nullable().meta({ description: '有給日数' }).exactOptional(),
  is_board_member: z.boolean().meta({ description: '役員かどうか' }).exactOptional(),
  total_attendance_deduction_amount: z
    .string()
    .nullable()
    .meta({ description: '勤怠控除額合計' })
    .exactOptional(),
  total_allowance_amount: z
    .string()
    .nullable()
    .meta({ description: '支給手当額合計' })
    .exactOptional(),
  total_deduction_amount: z.string().nullable().meta({ description: '控除額合計' }).exactOptional(),
  total_deduction_employer_share: z
    .string()
    .nullable()
    .meta({ description: '法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）' })
    .exactOptional(),
  net_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '差引支給額(手取り額)' })
    .exactOptional(),
  gross_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '総支給額(額面)' })
    .exactOptional(),
  total_worked_days_count: z
    .string()
    .nullable()
    .meta({ description: '平日と休日の合計労働日数（日給用）' })
    .exactOptional(),
  total_taxable_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '課税対象支給額' })
    .exactOptional(),
  total_expense_amount: z.string().nullable().meta({ description: '総経費精算額' }).exactOptional(),
  total_transfer_amount: z.string().nullable().meta({ description: '総振込額' }).exactOptional(),
  total_annual_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '課税支給累計額' })
    .exactOptional(),
  payments: z
    .array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .meta({ description: '支給項目（基本給、残業代、通勤手当等）' })
    .exactOptional(),
  deductions: z
    .array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .meta({ description: '控除項目（健康保険、厚生年金、雇用保険等）' })
    .exactOptional(),
  deductions_employer_share: z
    .array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .meta({ description: '法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）' })
    .exactOptional(),
  attendances: z
    .array(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema)
    .meta({ description: '勤怠控除項目（遅刻早退控除、欠勤控除等）' })
    .exactOptional(),
  overtime_pays: z
    .array(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema)
    .nullable()
    .meta({ description: '時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)' })
    .exactOptional(),
  remark: z.string().nullable().meta({ description: '備考' }).exactOptional(),
})

export type ApiV1SalariesEmployeePayrollStatementSerializer = z.infer<
  typeof ApiV1SalariesEmployeePayrollStatementSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = z.object({
  id: z.int32().meta({ description: '給与明細備考ID' }).exactOptional(),
  employee_payroll_statement_id: z.int32().meta({ description: '給与明細ID' }).exactOptional(),
  body: z.string().meta({ description: '備考本文' }).exactOptional(),
})

export type ApiV1SalariesEmployeePayrollStatementRemarkSerializer = z.infer<
  typeof ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema
>

export const ApiV1HolidaysAndHoursSerializerSchema = z.object({
  days: z.float32().meta({ description: '日数 0.5は半休を表す' }).exactOptional(),
  hours: z.int32().meta({ description: '時間数' }).exactOptional(),
})

export type ApiV1HolidaysAndHoursSerializer = z.infer<typeof ApiV1HolidaysAndHoursSerializerSchema>

export const ApiV1EmployeesProfileRuleSerializerSchema = z
  .object({
    id: z.int32().exactOptional(),
    company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
    employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
    last_name: z.string().meta({ description: '姓' }).exactOptional(),
    first_name: z.string().meta({ description: '名' }).exactOptional(),
    last_name_kana: z.string().meta({ description: '姓カナ' }).exactOptional(),
    first_name_kana: z.string().meta({ description: '名カナ' }).exactOptional(),
    zipcode1: z
      .string()
      .nullable()
      .meta({ description: '住民票住所の郵便番号1', examples: ['000'] })
      .exactOptional(),
    zipcode2: z
      .string()
      .nullable()
      .meta({ description: '住民票住所の郵便番号2', examples: ['0000'] })
      .exactOptional(),
    prefecture_code: z
      .int()
      .min(-1)
      .max(46)
      .nullable()
      .meta({
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        examples: [4],
      })
      .exactOptional(),
    address: z
      .string()
      .nullable()
      .meta({ description: '住民票住所の市区町村以降の住所' })
      .exactOptional(),
    address_kana: z
      .string()
      .meta({ description: '住民票住所の市区町村以降の住所カナ' })
      .exactOptional(),
    phone1: z
      .string()
      .nullable()
      .meta({ description: '電話番号1（先頭番号、例:03-1111-222x の03部分）', examples: ['000'] })
      .exactOptional(),
    phone2: z
      .string()
      .nullable()
      .meta({
        description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
        examples: ['0000'],
      })
      .exactOptional(),
    phone3: z
      .string()
      .nullable()
      .meta({
        description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
        examples: ['0000'],
      })
      .exactOptional(),
    residential_zipcode1: z
      .string()
      .nullable()
      .meta({ description: '現住所の郵便番号１', examples: ['000'] })
      .exactOptional(),
    residential_zipcode2: z
      .string()
      .nullable()
      .meta({ description: '現住所の郵便番号２', examples: ['0000'] })
      .exactOptional(),
    residential_prefecture_code: z
      .int()
      .min(-1)
      .max(46)
      .nullable()
      .meta({
        description:
          '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        examples: [4],
      })
      .exactOptional(),
    residential_address: z
      .string()
      .nullable()
      .meta({ description: '現住所の住所' })
      .exactOptional(),
    residential_address_kana: z
      .string()
      .nullable()
      .meta({ description: '現住所の住所カナ' })
      .exactOptional(),
    employment_type: z
      .string()
      .nullable()
      .meta({
        description:
          '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      })
      .exactOptional(),
    title: z.string().nullable().meta({ description: '肩書' }).exactOptional(),
    gender: z
      .enum(['unselected', 'male', 'female'])
      .meta({
        description: '性別　unselected: 未選択, male: 男性, female: 女性',
        examples: ['male'],
      })
      .exactOptional(),
    married: z.boolean().meta({ description: '配偶者の有無' }).exactOptional(),
    is_working_student: z.boolean().meta({ description: '勤労学生かどうか' }).exactOptional(),
    widow_type: z
      .string()
      .meta({
        description:
          '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
      })
      .exactOptional(),
    disability_type: z
      .string()
      .meta({ description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者' })
      .exactOptional(),
    email: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'メールアドレス', examples: ['test@example.com'] })
      .exactOptional(),
    householder_name: z
      .string()
      .max(255)
      .meta({
        description: '世帯主の名前 世帯主の続柄がmyselfの場合は空白',
        examples: ['山田 吾郎'],
      })
      .exactOptional(),
    householder: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
        examples: ['father'],
      })
      .exactOptional(),
  })
  .nullable()

export type ApiV1EmployeesProfileRuleSerializer = z.infer<
  typeof ApiV1EmployeesProfileRuleSerializerSchema
>

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = z
  .object({
    id: z.int32().meta({ description: '健康保険ルールID' }).exactOptional(),
    company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
    employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
    entried: z.boolean().meta({ description: '健康保険に加入しているかどうか' }).exactOptional(),
    health_insurance_salary_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '給与計算時の健康保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
    health_insurance_bonus_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '賞与計算時の健康保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
    health_insurance_qualification_required: z
      .boolean()
      .meta({ description: '健康保険の資格確認書の発行が必要かどうか' })
      .exactOptional(),
    manual_health_insurance_amount_of_employee_salary: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
        examples: [8888],
      })
      .exactOptional(),
    manual_health_insurance_amount_of_employee_bonus: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
        examples: [7777],
      })
      .exactOptional(),
    manual_health_insurance_amount_of_company_salary: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
        examples: [6666.0001],
      })
      .exactOptional(),
    manual_health_insurance_amount_of_company_bonus: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
        examples: [5555.0001],
      })
      .exactOptional(),
    care_insurance_salary_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '給与計算時の介護保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
    care_insurance_bonus_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '賞与計算時の介護保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
    manual_care_insurance_amount_of_employee_salary: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
        examples: [4444],
      })
      .exactOptional(),
    manual_care_insurance_amount_of_employee_bonus: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
        examples: [3333],
      })
      .exactOptional(),
    manual_care_insurance_amount_of_company_salary: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
        examples: [2222.0001],
      })
      .exactOptional(),
    manual_care_insurance_amount_of_company_bonus: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
        examples: [1111.0001],
      })
      .exactOptional(),
    child_support_fund_salary_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '給与計算時の子ども・子育て支援金の計算方法', examples: ['manual'] })
      .exactOptional(),
    child_support_fund_bonus_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '賞与計算時の子ども・子育て支援金の計算方法', examples: ['manual'] })
      .exactOptional(),
    manual_child_support_fund_amount_of_employee_salary: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        examples: [4000],
      })
      .exactOptional(),
    manual_child_support_fund_amount_of_employee_bonus: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        examples: [3000],
      })
      .exactOptional(),
    manual_child_support_fund_amount_of_company_salary: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        examples: [2000.0001],
      })
      .exactOptional(),
    manual_child_support_fund_amount_of_company_bonus: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        examples: [1000.0001],
      })
      .exactOptional(),
    reference_num: z
      .string()
      .nullable()
      .meta({ description: '健康保険の被保険者整理番号' })
      .exactOptional(),
    standard_monthly_remuneration: z.int32().meta({ description: '標準報酬月額' }).exactOptional(),
  })
  .nullable()

export type ApiV1EmployeesHealthInsuranceRuleSerializer = z.infer<
  typeof ApiV1EmployeesHealthInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = z
  .object({
    id: z.int32().exactOptional(),
    child_allowance_contribution_bonus_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '賞与計算時の子ども・子育て拠出金の計算方法', examples: ['manual'] })
      .exactOptional(),
    child_allowance_contribution_salary_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '給与計算時の子ども・子育て拠出金の計算方法', examples: ['manual'] })
      .exactOptional(),
    company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
    employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
    entried: z
      .boolean()
      .meta({ description: '厚生年金保険に加入しているかどうか' })
      .exactOptional(),
    manual_child_allowance_contribution_amount_bonus: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({ description: '賞与計算時の子ども・子育て拠出金の直接指定金額', examples: [111.0001] })
      .exactOptional(),
    manual_child_allowance_contribution_amount_salary: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({ description: '給与計算時の子ども・子育て拠出金の直接指定金額', examples: [222.0001] })
      .exactOptional(),
    manual_welfare_pension_insurance_amount_of_company_bonus: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        examples: [333.0001],
      })
      .exactOptional(),
    manual_welfare_pension_insurance_amount_of_company_salary: z
      .float32()
      .min(-999999999.9999)
      .max(999999999.9999)
      .nullable()
      .meta({
        description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        examples: [444.0001],
      })
      .exactOptional(),
    manual_welfare_pension_insurance_amount_of_employee_bonus: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        examples: [555],
      })
      .exactOptional(),
    manual_welfare_pension_insurance_amount_of_employee_salary: z
      .int32()
      .min(-999999999)
      .max(999999999)
      .nullable()
      .meta({
        description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        examples: [666],
      })
      .exactOptional(),
    reference_num: z
      .string()
      .nullable()
      .meta({ description: '厚生年金保険の被保険者整理番号' })
      .exactOptional(),
    standard_monthly_remuneration: z.int32().meta({ description: '標準報酬月額' }).exactOptional(),
    welfare_pension_insurance_bonus_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '賞与計算時の厚生年金保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
    welfare_pension_insurance_salary_calc_type: z
      .enum(['auto', 'manual'])
      .meta({ description: '給与計算時の厚生年金保険料の計算方法', examples: ['manual'] })
      .exactOptional(),
  })
  .nullable()

export type ApiV1EmployeesWelfarePensionInsuranceRuleSerializer = z.infer<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesDependentRuleSerializerSchema = z.object({
  id: z.int32().meta({ description: '家族情報ルールID' }).exactOptional(),
  company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
  employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  last_name: z.string().meta({ description: '姓' }).exactOptional(),
  first_name: z.string().meta({ description: '名' }).exactOptional(),
  last_name_kana: z.string().nullable().meta({ description: '姓カナ' }).exactOptional(),
  first_name_kana: z.string().nullable().meta({ description: '名カナ' }).exactOptional(),
  gender: z
    .enum(['unselected', 'male', 'female'])
    .meta({ description: '性別　unselected: 未選択, male: 男性, female: 女性' })
    .exactOptional(),
  relationship: z
    .string()
    .meta({
      description:
        '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    })
    .exactOptional(),
  birth_date: z.iso.date().meta({ description: '生年月日' }).exactOptional(),
  residence_type: z
    .string()
    .meta({
      description: '同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    })
    .exactOptional(),
  zipcode1: z.string().nullable().meta({ description: '住民票住所の郵便番号1' }).exactOptional(),
  zipcode2: z.string().nullable().meta({ description: '住民票住所の郵便番号2' }).exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .nullable()
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [4],
    })
    .exactOptional(),
  address: z
    .string()
    .nullable()
    .meta({ description: '住民票住所の市区町村以降の住所' })
    .exactOptional(),
  address_kana: z
    .string()
    .nullable()
    .meta({ description: '住民票住所の市区町村以降の住所カナ' })
    .exactOptional(),
  base_pension_num: z.string().nullable().meta({ description: '基礎年金番号' }).exactOptional(),
  income: z.int32().meta({ description: '年間所得' }).exactOptional(),
  annual_revenue: z.int32().meta({ description: '年間収入' }).exactOptional(),
  disability_type: z
    .string()
    .meta({
      description: '障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    })
    .exactOptional(),
  occupation: z.string().nullable().meta({ description: '職業' }).exactOptional(),
  annual_remittance_amount: z.int32().meta({ description: '一年間の送金額' }).exactOptional(),
  employment_insurance_receive_status: z
    .enum([
      'unselected',
      'receiving_employment_insurance',
      'not_receiving_employment_insurance',
      'pending_employment_insurance',
    ])
    .nullable()
    .meta({
      description:
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
    })
    .exactOptional(),
  employment_insurance_receives_from: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
    })
    .exactOptional(),
  health_insurance_qualification_required: z
    .boolean()
    .meta({ description: '健康保険の資格確認書の発行が必要かどうか' })
    .exactOptional(),
  phone_type: z
    .enum(['unselected', 'home', 'office', 'mobile', 'other'])
    .nullable()
    .meta({
      description:
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
    })
    .exactOptional(),
  phone1: z
    .string()
    .nullable()
    .meta({ description: '電話番号1（先頭番号、例:03-1111-222x の03部分）', examples: ['000'] })
    .exactOptional(),
  phone2: z
    .string()
    .nullable()
    .meta({ description: '電話番号2（中間番号、例:03-1111-222x の1111部分）', examples: ['0000'] })
    .exactOptional(),
  phone3: z
    .string()
    .nullable()
    .meta({ description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）', examples: ['0000'] })
    .exactOptional(),
  social_insurance_and_tax_dependent: z
    .string()
    .meta({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
    })
    .exactOptional(),
  social_insurance_dependent_acquisition_date: z.iso
    .date()
    .nullable()
    .meta({ description: '社会保険の扶養加入日' })
    .exactOptional(),
  social_insurance_dependent_acquisition_reason: z
    .enum([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ])
    .meta({
      description:
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    })
    .exactOptional(),
  social_insurance_other_dependent_acquisition_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '社会保険のその他の扶養加入理由' })
    .exactOptional(),
  social_insurance_dependent_disqualification_date: z.iso
    .date()
    .nullable()
    .meta({ description: '社会保険の扶養喪失日' })
    .exactOptional(),
  social_insurance_dependent_disqualification_reason: z
    .enum([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ])
    .meta({
      description:
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    })
    .exactOptional(),
  social_insurance_other_dependent_disqualification_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '社会保険のその他の扶養喪失理由' })
    .exactOptional(),
  tax_dependent_acquisition_date: z.iso
    .date()
    .nullable()
    .meta({ description: '税扶養の加入日' })
    .exactOptional(),
  tax_dependent_acquisition_reason: z
    .enum([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ])
    .meta({
      description:
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    })
    .exactOptional(),
  tax_other_dependent_acquisition_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '税扶養のその他の加入理由' })
    .exactOptional(),
  tax_dependent_disqualification_date: z.iso
    .date()
    .nullable()
    .meta({ description: '税扶養の喪失日' })
    .exactOptional(),
  tax_dependent_disqualification_reason: z
    .enum([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ])
    .meta({
      description:
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    })
    .exactOptional(),
  tax_other_dependent_disqualification_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '税扶養のその他の喪失理由' })
    .exactOptional(),
  non_resident_dependents_reason: z
    .enum(['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'])
    .meta({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
    })
    .exactOptional(),
})

export type ApiV1EmployeesDependentRuleSerializer = z.infer<
  typeof ApiV1EmployeesDependentRuleSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleSerializerSchema = z
  .object({
    id: z.int32().meta({ description: '銀行口座ルールID' }).exactOptional(),
    company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
    employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
    bank_name: z.string().nullable().meta({ description: '金融機関名' }).exactOptional(),
    bank_name_kana: z.string().nullable().meta({ description: '金融機関名カナ' }).exactOptional(),
    bank_code: z.string().nullable().meta({ description: '金融機関コード' }).exactOptional(),
    branch_name: z.string().nullable().meta({ description: '支店名' }).exactOptional(),
    branch_name_kana: z.string().nullable().meta({ description: '支店名カナ' }).exactOptional(),
    branch_code: z.string().nullable().meta({ description: '支店コード' }).exactOptional(),
    account_number: z.string().nullable().meta({ description: '口座番号' }).exactOptional(),
    account_name: z.string().nullable().meta({ description: '口座名義カナ' }).exactOptional(),
    account_type: z
      .string()
      .nullable()
      .meta({ description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金' })
      .exactOptional(),
  })
  .nullable()

export type ApiV1EmployeesBankAccountRuleSerializer = z.infer<
  typeof ApiV1EmployeesBankAccountRuleSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleSerializerSchema = z
  .object({
    id: z.int32().min(1).max(2147483647).meta({ description: '従業員の基本給ID' }).exactOptional(),
    company_id: z.int32().min(1).max(2147483647).meta({ description: '事業所ID' }).exactOptional(),
    employee_id: z.int32().min(1).max(2147483647).meta({ description: '従業員ID' }).exactOptional(),
    pay_calc_type: z
      .enum(['monthly', 'daily', 'hourly'])
      .meta({ description: '給与方式 monthly: 月給, daily: 日給, hourly: 時給' })
      .exactOptional(),
    pay_amount: z.int32().min(0).max(99999999).meta({ description: '基本給' }).exactOptional(),
  })
  .nullable()

export type ApiV1EmployeesBasicPayRuleSerializer = z.infer<
  typeof ApiV1EmployeesBasicPayRuleSerializerSchema
>

export const ApiV1EmployeeSerializerSchema = z.object({
  id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
  num: z.string().meta({ description: '従業員番号' }).exactOptional(),
  display_name: z.string().meta({ description: '従業員名（表示名）' }).exactOptional(),
  base_pension_num: z.string().nullable().meta({ description: '基礎年金番号' }).exactOptional(),
  employment_insurance_reference_number: z
    .string()
    .meta({ description: '被保険者番号（雇用保険）' })
    .exactOptional(),
  birth_date: z.iso.date().meta({ description: '生年月日' }).exactOptional(),
  entry_date: z.iso.date().meta({ description: '入社日' }).exactOptional(),
  retire_date: z.iso.date().nullable().meta({ description: '退職日' }).exactOptional(),
  user_id: z
    .int32()
    .nullable()
    .meta({ description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)' })
    .exactOptional(),
  profile_rule: ApiV1EmployeesProfileRuleSerializerSchema.exactOptional(),
  health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema.exactOptional(),
  welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema.exactOptional(),
  dependent_rules: z
    .array(ApiV1EmployeesDependentRuleSerializerSchema)
    .meta({ description: '家族情報' })
    .exactOptional(),
  bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema.exactOptional(),
  basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema.exactOptional(),
  payroll_calculation: z
    .boolean()
    .meta({ description: '給与計算対象従業員の場合trueを返します', examples: [true] })
    .exactOptional(),
  company_reference_date_rule_name: z
    .string()
    .nullable()
    .meta({
      description: '締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)',
      examples: ['当月締め翌月払い'],
    })
    .exactOptional(),
})

export type ApiV1EmployeeSerializer = z.infer<typeof ApiV1EmployeeSerializerSchema>

export const ApiV1EmployeesIndexSerializerSchema = z.object({
  employees: z.array(ApiV1EmployeeSerializerSchema).exactOptional(),
  total_count: z.int32().meta({ description: '合計件数' }).exactOptional(),
})

export type ApiV1EmployeesIndexSerializer = z.infer<typeof ApiV1EmployeesIndexSerializerSchema>

export const ApiV1GroupResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '部門ID', examples: [3] }),
  code: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '部門コード', examples: ['group2'] })
    .exactOptional(),
  name: z
    .string()
    .max(255)
    .meta({ description: '部門名称', examples: ['営業部門'] }),
  level: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '部門階層レベル（数字が大きいほど階層が深いです。）', examples: [2] }),
  parent_group_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '親部門ID', examples: [2] })
    .exactOptional(),
  parent_group_code: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '親部門コード', examples: ['group1'] })
    .exactOptional(),
  parent_group_name: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '親部門名称', examples: ['営業統括'] })
    .exactOptional(),
})

export type ApiV1GroupResponseParams = z.infer<typeof ApiV1GroupResponseParamsSchema>

export const ApiV1GroupsIndexResponseSchema = z.object({
  groups: z.array(ApiV1GroupResponseParamsSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1GroupsIndexResponse = z.infer<typeof ApiV1GroupsIndexResponseSchema>

export const ApiV1GroupCreateRequestParamsSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description: '部門コード（入力しない場合、空文字が入力されます。）',
      examples: ['group2'],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: '部門名称（必須）', examples: ['営業部門'] }),
  parent_group_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）',
      examples: [2],
    })
    .exactOptional(),
})

export type ApiV1GroupCreateRequestParams = z.infer<typeof ApiV1GroupCreateRequestParamsSchema>

export const ApiV1GroupUpdateRequestParamsSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description: '部門コード（入力しない場合、空文字が入力されます。）',
      examples: ['group2'],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: '部門名称', examples: ['営業部門'] }),
})

export type ApiV1GroupUpdateRequestParams = z.infer<typeof ApiV1GroupUpdateRequestParamsSchema>

export const ApiV1PositionResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '役職ID', examples: [1] }),
  code: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '役職コード', examples: ['position1'] })
    .exactOptional(),
  name: z
    .string()
    .max(255)
    .meta({ description: '役職名称', examples: ['部長'] }),
})

export type ApiV1PositionResponseParams = z.infer<typeof ApiV1PositionResponseParamsSchema>

export const ApiV1PositionIndexResponseSchema = z.object({
  positions: z.array(ApiV1PositionResponseParamsSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1PositionIndexResponse = z.infer<typeof ApiV1PositionIndexResponseSchema>

export const ApiV1PositionRequestParamsSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description: '役職コード（入力しない場合、空文字が入力されます。）',
      examples: ['position1'],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: '役職名称（必須）', examples: ['部長'] }),
})

export type ApiV1PositionRequestParams = z.infer<typeof ApiV1PositionRequestParamsSchema>

export const ApiV1EmployeeGroupMembershipSerializerSchema = z.object({
  id: z
    .int32()
    .meta({ description: '従業員ID', examples: [1] })
    .exactOptional(),
  num: z
    .string()
    .meta({ description: '従業員番号', examples: ['A-001'] })
    .exactOptional(),
  display_name: z
    .string()
    .meta({ description: '従業員名（表示名）', examples: ['山田 太郎'] })
    .exactOptional(),
  entry_date: z.iso
    .date()
    .meta({ description: '入社日', examples: ['2021-04-01'] })
    .exactOptional(),
  retire_date: z.iso
    .date()
    .nullable()
    .meta({ description: '退職日', examples: ['2022-03-31'] })
    .exactOptional(),
  user_id: z
    .int32()
    .nullable()
    .meta({ description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)', examples: [1] })
    .exactOptional(),
  login_email: z
    .string()
    .nullable()
    .meta({
      description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
      examples: ['example@example.com'],
    })
    .exactOptional(),
  birth_date: z.iso
    .date()
    .meta({ description: '生年月日', examples: ['2000-01-01'] })
    .exactOptional(),
  gender: z
    .enum(['unselected', 'male', 'female'])
    .meta({ description: '性別　unselected: 未選択, male: 男性, female: 女性', examples: ['male'] })
    .exactOptional(),
  payroll_calculation: z
    .boolean()
    .meta({ description: '給与計算対象従業員の場合trueを返します', examples: [true] })
    .exactOptional(),
  group_memberships: z.array(ApiV1GroupMembershipSerializerSchema).exactOptional(),
})

export type ApiV1EmployeeGroupMembershipSerializer = z.infer<
  typeof ApiV1EmployeeGroupMembershipSerializerSchema
>

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日', examples: ['2022-02-01'] }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
})

export type ApiV1MonthlyAttendanceIndexResponseParams = z.infer<
  typeof ApiV1MonthlyAttendanceIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowLogsParamsSchema = z.object({
  user_id: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '申請操作をしたユーザーのユーザーID', examples: [1] })
    .exactOptional(),
  action: z
    .enum(['apply', 'approve', 'cancel', 'feedback'])
    .meta({
      description: '申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）',
      examples: ['approve'],
    })
    .exactOptional(),
  update_at: z.iso
    .datetime({ offset: true })
    .meta({ description: '申請操作をした日付時間', examples: ['2022-06-08T09:46:46.000+09:00'] })
    .exactOptional(),
})

export type ApiV1ApprovalFlowLogsParams = z.infer<typeof ApiV1ApprovalFlowLogsParamsSchema>

export const ApiV1ApprovalFlowCommentsParamsSchema = z.object({
  comment: z.string().meta({ description: 'コメント本文', examples: ['確認しました。'] }),
  user_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description:
        'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
      examples: [1],
    }),
  posted_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'コメントを書いた日付時間', examples: ['2022-06-08T09:46:46.000+09:00'] }),
})

export type ApiV1ApprovalFlowCommentsParams = z.infer<typeof ApiV1ApprovalFlowCommentsParamsSchema>

export const ApiV1MonthlyAttendanceResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日', examples: ['2022-02-01'] }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  approval_flow_route_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  approval_flow_route_name: z.string().meta({ description: '申請経路名', examples: ['申請経路'] }),
  approval_flow_logs: z.array(ApiV1ApprovalFlowLogsParamsSchema).meta({ description: '承認履歴' }),
  comments: z
    .array(ApiV1ApprovalFlowCommentsParamsSchema)
    .meta({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
  current_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      examples: [1],
    })
    .exactOptional(),
  current_round: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
})

export type ApiV1MonthlyAttendanceResponseParams = z.infer<
  typeof ApiV1MonthlyAttendanceResponseParamsSchema
>

export const ApiV1PaidHolidayIndexResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  values: z.array(
    z.object({
      type: z
        .enum(['full', 'half', 'morning', 'afternoon', 'hourly'])
        .meta({
          description:
            '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
          examples: ['half'],
        }),
      start_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定開始時間', examples: ['12:00'] })
        .exactOptional(),
      end_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定終了時間', examples: ['23:59'] })
        .exactOptional(),
    }),
  ),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1PaidHolidayIndexResponseParams = z.infer<
  typeof ApiV1PaidHolidayIndexResponseParamsSchema
>

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  holiday_type: z
    .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
    .meta({
      description:
        '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
      examples: ['half'],
    }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      examples: ['12:00'],
    })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      examples: ['23:59'],
    })
    .exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type LegacyApiV1PaidHolidayIndexResponseParams = z.infer<
  typeof LegacyApiV1PaidHolidayIndexResponseParamsSchema
>

export const ApiV1PaidHolidayResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  values: z.array(
    z.object({
      type: z
        .enum(['full', 'half', 'morning', 'afternoon', 'hourly'])
        .meta({
          description:
            '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
          examples: ['half'],
        }),
      start_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定開始時間', examples: ['12:00'] })
        .exactOptional(),
      end_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定終了時間', examples: ['23:59'] })
        .exactOptional(),
    }),
  ),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  approval_flow_route_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  approval_flow_route_name: z.string().meta({ description: '申請経路名', examples: ['申請経路'] }),
  approval_flow_logs: z.array(ApiV1ApprovalFlowLogsParamsSchema).meta({ description: '承認履歴' }),
  comments: z
    .array(ApiV1ApprovalFlowCommentsParamsSchema)
    .meta({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
  current_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      examples: [1],
    })
    .exactOptional(),
  current_round: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1PaidHolidayResponseParams = z.infer<typeof ApiV1PaidHolidayResponseParamsSchema>

export const LegacyApiV1PaidHolidayResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  holiday_type: z
    .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
    .meta({
      description:
        '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
      examples: ['half'],
    }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      examples: ['12:00'],
    })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      examples: ['23:59'],
    })
    .exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  approval_flow_route_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  approval_flow_route_name: z.string().meta({ description: '申請経路名', examples: ['申請経路'] }),
  approval_flow_logs: z.array(ApiV1ApprovalFlowLogsParamsSchema).meta({ description: '承認履歴' }),
  comments: z
    .array(ApiV1ApprovalFlowCommentsParamsSchema)
    .meta({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
  current_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      examples: [1],
    })
    .exactOptional(),
  current_round: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type LegacyApiV1PaidHolidayResponseParams = z.infer<
  typeof LegacyApiV1PaidHolidayResponseParamsSchema
>

export const ApiV1OvertimeWorkIndexResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定開始時間（必須）', examples: ['12:00'] })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定終了時間（必須）', examples: ['23:59'] })
    .exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
})

export type ApiV1OvertimeWorkIndexResponseParams = z.infer<
  typeof ApiV1OvertimeWorkIndexResponseParamsSchema
>

export const ApiV1OvertimeWorkResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定開始時間（必須）', examples: ['12:00'] })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定終了時間（必須）', examples: ['23:59'] })
    .exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  revoke_status: z
    .enum(['revoking', 'revoked'])
    .nullable()
    .meta({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      examples: [null],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  approval_flow_route_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  approval_flow_route_name: z.string().meta({ description: '申請経路名', examples: ['申請経路'] }),
  approval_flow_logs: z.array(ApiV1ApprovalFlowLogsParamsSchema).meta({ description: '承認履歴' }),
  comments: z
    .array(ApiV1ApprovalFlowCommentsParamsSchema)
    .meta({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
  current_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      examples: [1],
    })
    .exactOptional(),
  current_round: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
})

export type ApiV1OvertimeWorkResponseParams = z.infer<typeof ApiV1OvertimeWorkResponseParamsSchema>

export const ApiV1UsersCompanySerializerSchema = z.object({
  id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
  name: z.string().meta({ description: '事業所名' }).exactOptional(),
  role: z
    .string()
    .meta({
      description:
        '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
    })
    .exactOptional(),
  external_cid: z.string().meta({ description: '事業所番号(半角英数字10桁)' }).exactOptional(),
  employee_id: z
    .int32()
    .nullable()
    .meta({
      description:
        '事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。',
    })
    .exactOptional(),
  display_name: z
    .string()
    .nullable()
    .meta({ description: '事業所に所属する従業員の表示名' })
    .exactOptional(),
})

export type ApiV1UsersCompanySerializer = z.infer<typeof ApiV1UsersCompanySerializerSchema>

export const ApiV1UsersMeSerializerSchema = z.object({
  id: z.int32().meta({ description: 'ユーザーID' }).exactOptional(),
  companies: z
    .array(ApiV1UsersCompanySerializerSchema)
    .meta({ description: 'ユーザーが属する事業所の一覧' })
    .exactOptional(),
})

export type ApiV1UsersMeSerializer = z.infer<typeof ApiV1UsersMeSerializerSchema>

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = z.object({
  employee_group_memberships: z.array(ApiV1EmployeeGroupMembershipSerializerSchema).exactOptional(),
  total_count: z
    .int32()
    .meta({ description: '合計件数', examples: [1] })
    .exactOptional(),
})

export type ApiV1EmployeeGroupMembershipsIndexSerializer = z.infer<
  typeof ApiV1EmployeeGroupMembershipsIndexSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = z.object({
  id: z.int32().meta({ description: '賞与明細ID' }).exactOptional(),
  company_id: z.int32().meta({ description: '事業所ID' }).exactOptional(),
  employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  employee_name: z.string().meta({ description: '従業員の姓名' }).exactOptional(),
  employee_display_name: z.string().meta({ description: '従業員の表示名' }).exactOptional(),
  employee_num: z.string().meta({ description: '従業員番号' }).exactOptional(),
  closing_date: z.iso.date().meta({ description: '確定日' }).exactOptional(),
  pay_date: z.iso.date().meta({ description: '支払日' }).exactOptional(),
  fixed: z.boolean().meta({ description: '賞与明細が確定されているかどうか' }).exactOptional(),
  calc_status: z
    .string()
    .meta({
      description: '計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー',
    })
    .exactOptional(),
  calculated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '計算状況ステータスの更新日' })
    .exactOptional(),
  bonus_amount: z.string().nullable().meta({ description: '賞与額' }).exactOptional(),
  total_allowance_amount: z.string().nullable().meta({ description: '手当額合計' }).exactOptional(),
  total_deduction_amount: z.string().nullable().meta({ description: '控除額合計' }).exactOptional(),
  net_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '差引支給額(手取り額)' })
    .exactOptional(),
  gross_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '総支給額(額面)' })
    .exactOptional(),
  total_taxable_payment_amount: z
    .string()
    .nullable()
    .meta({ description: '課税対象支給額' })
    .exactOptional(),
  allowances: z
    .array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .meta({ description: '手当' })
    .exactOptional(),
  deductions: z
    .array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema)
    .meta({ description: '控除項目（所得税、社会保険料等）' })
    .exactOptional(),
  remark: z.string().meta({ description: '備考' }).exactOptional(),
})

export type ApiV1BonusesEmployeePayrollStatementSerializer = z.infer<
  typeof ApiV1BonusesEmployeePayrollStatementSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = z.object({
  employee_payroll_statements: z
    .array(ApiV1BonusesEmployeePayrollStatementSerializerSchema)
    .exactOptional(),
  total_count: z.int32().meta({ description: '合計件数' }).exactOptional(),
})

export type ApiV1BonusesEmployeePayrollStatementsIndexSerializer = z.infer<
  typeof ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema
>

export const ApiV1CompaniesEmployeeSerializerSchema = z.object({
  id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  num: z.string().meta({ description: '従業員番号' }).exactOptional(),
  display_name: z.string().meta({ description: '従業員名（表示名）' }).exactOptional(),
  entry_date: z.iso.date().meta({ description: '入社日' }).exactOptional(),
  retire_date: z.iso.date().nullable().meta({ description: '退職日' }).exactOptional(),
  user_id: z
    .int32()
    .nullable()
    .meta({ description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)' })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)' })
    .exactOptional(),
  payroll_calculation: z
    .boolean()
    .meta({ description: '給与計算対象従業員の場合trueを返します', examples: [true] })
    .exactOptional(),
  closing_day: z
    .int()
    .nullable()
    .meta({ description: '締め日(給与計算対象外従業員の場合、nullを返します)', examples: [31] })
    .exactOptional(),
  pay_day: z
    .int()
    .nullable()
    .meta({ description: '支払日(給与計算対象外従業員の場合、nullを返します)', examples: [15] })
    .exactOptional(),
  month_of_pay_day: z
    .string()
    .nullable()
    .meta({
      description: '翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)',
      examples: ['next_month'],
    })
    .exactOptional(),
})

export type ApiV1CompaniesEmployeeSerializer = z.infer<
  typeof ApiV1CompaniesEmployeeSerializerSchema
>

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = z.object({
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] }),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['太郎'] }),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] }),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['タロウ'] }),
  zipcode1: z
    .string()
    .max(3)
    .meta({ description: '住民票住所の郵便番号1', examples: ['000'] })
    .exactOptional(),
  zipcode2: z
    .string()
    .max(4)
    .meta({ description: '住民票住所の郵便番号2', examples: ['0000'] })
    .exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [4],
    })
    .exactOptional(),
  address: z
    .string()
    .max(255)
    .meta({ description: '住民票住所の市区町村以降の住所' })
    .exactOptional(),
  address_kana: z
    .string()
    .max(255)
    .meta({ description: '住民票住所の市区町村以降の住所カナ' })
    .exactOptional(),
  phone1: z
    .string()
    .max(5)
    .meta({ description: '電話番号1（先頭番号、例:03-1111-222x の03部分）', examples: ['000'] })
    .exactOptional(),
  phone2: z
    .string()
    .max(4)
    .meta({ description: '電話番号2（中間番号、例:03-1111-222x の1111部分）', examples: ['0000'] })
    .exactOptional(),
  phone3: z
    .string()
    .max(4)
    .meta({ description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）', examples: ['0000'] })
    .exactOptional(),
  residential_zipcode1: z
    .string()
    .max(3)
    .meta({ description: '現住所の郵便番号１', examples: ['000'] })
    .exactOptional(),
  residential_zipcode2: z
    .string()
    .max(4)
    .meta({ description: '現住所の郵便番号２', examples: ['0000'] })
    .exactOptional(),
  residential_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [4],
    })
    .exactOptional(),
  residential_address: z.string().max(255).meta({ description: '現住所の住所' }).exactOptional(),
  residential_address_kana: z
    .string()
    .max(255)
    .meta({ description: '現住所の住所カナ' })
    .exactOptional(),
  employment_type: z
    .enum(['board-member', 'regular', 'fixed-term', 'part-time', 'temporary', ''])
    .meta({
      description:
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
    })
    .exactOptional(),
  title: z.string().max(255).meta({ description: '肩書' }).exactOptional(),
  gender: z
    .enum(['unselected', 'male', 'female'])
    .meta({
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      examples: ['male'],
    })
    .exactOptional(),
  married: z.boolean().meta({ description: 'null不可 配偶者の有無' }).exactOptional(),
  is_working_student: z
    .boolean()
    .meta({ description: 'null不可 勤労学生かどうか' })
    .exactOptional(),
  widow_type: z
    .enum(['na', 'widower', 'widow', 'special_widow', 'one_parent'])
    .meta({
      description:
        '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
    })
    .exactOptional(),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({ description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者' })
    .exactOptional(),
  email: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'メールアドレス', examples: ['test@example.com'] })
    .exactOptional(),
  householder_name: z
    .string()
    .max(255)
    .meta({
      description:
        '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
      examples: ['山田 吾郎'],
    })
    .exactOptional(),
  householder: z
    .enum([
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
    ])
    .meta({
      description:
        '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
      examples: ['father'],
    })
    .exactOptional(),
})

export type ApiV1EmployeesProfileRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = z.object({
  name: z.string().meta({ description: '時給名' }).exactOptional(),
  total_normal_time_mins: z.int32().meta({ description: '所定内労働時間（分）' }).exactOptional(),
})

export type ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer = z.infer<
  typeof ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = z.object({
  clock_in_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '開始時刻', examples: ['2018-07-31 08:00:00'] }),
  clock_out_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '終了時刻', examples: ['2018-07-31 08:00:00'] }),
})

export type ApiV1EmployeesWorkRecordTimeRangeSerializer = z.infer<
  typeof ApiV1EmployeesWorkRecordTimeRangeSerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = z.object({
  clock_in_at: z.iso.datetime({ offset: true }).meta({ description: '開始時刻' }).exactOptional(),
  clock_out_at: z.iso.datetime({ offset: true }).meta({ description: '終了時刻' }).exactOptional(),
})

export type ApiV1EmployeesWorkRecordTimeRangeResponseSerializer = z.infer<
  typeof ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = z
  .enum(['full', 'half', 'morning_off', 'afternoon_off', 'hourly'])
  .meta({
    description:
      '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
  })

export type ApiV1EmployeesWorkRecordHolidayType = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = z.object({
  holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTypeFields = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
>

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = z
  .int32()
  .min(1)
  .max(1440)
  .meta({ description: '休暇により計上する時間（分単位）' })

export type ApiV1EmployeesWorkRecordHolidayMins = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayMinsSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = z.strictObject({
  start_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得開始時刻', examples: ['2018-07-31 08:00:00'] }),
  end_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得終了時刻', examples: ['2018-07-31 09:00:00'] }),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = z
  .array(ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema)
  .min(1)
  .meta({ description: '時間休の取得時間帯' })

export type ApiV1EmployeesWorkRecordHolidayTimeRangesRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = z.object({
  mins: ApiV1EmployeesWorkRecordHolidayMinsSchema.exactOptional(),
  time_ranges: ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema.exactOptional(),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRequestFields = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = z.intersection(
  z.intersection(
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  ),
  z.object({
    holiday_category: z.literal('annual_paid_holiday').meta({ description: '休暇カテゴリ' }),
  }),
)

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = z
  .int32()
  .min(1)
  .max(2147483647)
  .meta({ description: '特別休暇設定ID' })

export type ApiV1EmployeesWorkRecordSpecialHolidaySettingId = z.infer<
  typeof ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = z.intersection(
  z.intersection(
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  ),
  z.object({
    holiday_category: z.literal('special_holiday').meta({ description: '休暇カテゴリ' }),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
)

export type ApiV1EmployeesWorkRecordSpecialHolidayRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = z
  .enum(['full', 'half', 'morning_off', 'afternoon_off'])
  .meta({
    description: '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）',
  })

export type ApiV1EmployeesWorkRecordCompensatoryHolidayType = z.infer<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = z.iso
  .date()
  .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
  .meta({ description: '代休の元となる休日出勤日', examples: ['2018-07-31'] })

export type ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate = z.infer<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = z.object({
  holiday_category: z.literal('compensatory_holiday').meta({ description: '休暇カテゴリ' }),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = z
  .xor([
    z.intersection(
      ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
      z.object({ holiday_category: z.literal('annual_paid_holiday') }),
    ),
    z.intersection(
      ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
      z.object({ holiday_category: z.literal('special_holiday') }),
    ),
    z.intersection(
      ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
      z.object({ holiday_category: z.literal('compensatory_holiday') }),
    ),
  ])
  .meta({
    description:
      '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
  })

export type ApiV1EmployeesWorkRecordHolidayRequest = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = z.strictObject({
  start_at: z.iso.datetime({ offset: true }).meta({ description: '取得開始時刻' }),
  end_at: z.iso.datetime({ offset: true }).meta({ description: '取得終了時刻' }),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = z
  .array(ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema)
  .meta({ description: '時間休の取得時間帯' })

export type ApiV1EmployeesWorkRecordHolidayTimeRangesResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = z.object({
  mins: ApiV1EmployeesWorkRecordHolidayMinsSchema.exactOptional(),
  time_ranges: ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema.exactOptional(),
})

export type ApiV1EmployeesWorkRecordHolidayTimeResponseFields = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = z.intersection(
  z.intersection(
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  ),
  z.object({
    holiday_category: z.literal('annual_paid_holiday').meta({ description: '休暇カテゴリ' }),
  }),
)

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = z.intersection(
  z.intersection(
    ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  ),
  z.object({
    holiday_category: z.literal('special_holiday').meta({ description: '休暇カテゴリ' }),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
)

export type ApiV1EmployeesWorkRecordSpecialHolidayResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = z.object({
  holiday_category: z.literal('compensatory_holiday').meta({ description: '休暇カテゴリ' }),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = z
  .xor([
    z.intersection(
      ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
      z.object({ holiday_category: z.literal('annual_paid_holiday') }),
    ),
    z.intersection(
      ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
      z.object({ holiday_category: z.literal('special_holiday') }),
    ),
    z.intersection(
      ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
      z.object({ holiday_category: z.literal('compensatory_holiday') }),
    ),
  ])
  .meta({
    description:
      '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
  })

export type ApiV1EmployeesWorkRecordHolidayResponse = z.infer<
  typeof ApiV1EmployeesWorkRecordHolidayResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = z.object({
  entried: z
    .boolean()
    .meta({ description: '健康保険に加入しているかどうか null不可' })
    .exactOptional(),
  health_insurance_salary_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '給与計算時の健康保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  health_insurance_bonus_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '賞与計算時の健康保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  manual_health_insurance_amount_of_employee_salary: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({ description: '給与計算時の健康保険料の直接指定金額（従業員負担分）', examples: [8888] })
    .exactOptional(),
  manual_health_insurance_amount_of_employee_bonus: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({ description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）', examples: [7777] })
    .exactOptional(),
  manual_health_insurance_amount_of_company_salary: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
      examples: [6666.0001],
    })
    .exactOptional(),
  manual_health_insurance_amount_of_company_bonus: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
      examples: [5555.0001],
    })
    .exactOptional(),
  care_insurance_salary_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '給与計算時の介護保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  care_insurance_bonus_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '賞与計算時の介護保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  manual_care_insurance_amount_of_employee_salary: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({ description: '給与計算時の介護保険料の直接指定金額（従業員負担分）', examples: [4444] })
    .exactOptional(),
  manual_care_insurance_amount_of_employee_bonus: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({ description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）', examples: [3333] })
    .exactOptional(),
  manual_care_insurance_amount_of_company_salary: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
      examples: [2222.0001],
    })
    .exactOptional(),
  manual_care_insurance_amount_of_company_bonus: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
      examples: [1111.0001],
    })
    .exactOptional(),
  child_support_fund_salary_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '給与計算時の子ども・子育て支援金の計算方法', examples: ['manual'] })
    .exactOptional(),
  child_support_fund_bonus_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '賞与計算時の子ども・子育て支援金の計算方法', examples: ['manual'] })
    .exactOptional(),
  manual_child_support_fund_amount_of_employee_salary: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({
      description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      examples: [4000],
    })
    .exactOptional(),
  manual_child_support_fund_amount_of_employee_bonus: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({
      description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      examples: [3000],
    })
    .exactOptional(),
  manual_child_support_fund_amount_of_company_salary: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      examples: [2000.0001],
    })
    .exactOptional(),
  manual_child_support_fund_amount_of_company_bonus: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      examples: [1000.0001],
    })
    .exactOptional(),
  reference_num: z
    .string()
    .max(255)
    .meta({ description: '健康保険の被保険者整理番号', examples: ['0000000000'] })
    .exactOptional(),
  standard_monthly_remuneration: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '標準報酬月額 null不可', examples: [58000] }),
  health_insurance_qualification_required: z
    .boolean()
    .meta({ description: '健康保険の資格確認書の発行が必要かどうか' })
    .exactOptional(),
})

export type ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '家族情報ルールID（idがない場合は新規作成になる)', examples: [1] })
    .exactOptional(),
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] }),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['花子'] }),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] })
    .exactOptional(),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['ハナコ'] })
    .exactOptional(),
  gender: z
    .enum(['unselected', 'male', 'female'])
    .meta({
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      examples: ['male'],
    }),
  relationship: z
    .enum([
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
    ])
    .meta({
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    }),
  birth_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .max(10)
    .meta({ description: '生年月日 null不可', examples: ['1999-01-01'] }),
  residence_type: z
    .enum(['live_in', 'resident', 'non_resident'])
    .meta({
      description:
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    }),
  zipcode1: z
    .string()
    .max(3)
    .meta({ description: '住民票住所の郵便番号1', examples: ['000'] })
    .exactOptional(),
  zipcode2: z
    .string()
    .max(4)
    .meta({ description: '住民票住所の郵便番号2', examples: ['0000'] })
    .exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [4],
    })
    .exactOptional(),
  address: z
    .string()
    .max(255)
    .meta({ description: '住民票住所の市区町村以降の住所' })
    .exactOptional(),
  address_kana: z
    .string()
    .max(255)
    .meta({ description: '住民票住所の市区町村以降の住所カナ' })
    .exactOptional(),
  base_pension_num: z
    .string()
    .max(10)
    .meta({ description: '基礎年金番号', examples: ['1234567890'] })
    .exactOptional(),
  income: z.int32().min(0).max(999999999).meta({ description: '年間所得 null不可' }),
  annual_revenue: z.int32().min(0).max(999999999).meta({ description: '年間収入 null不可' }),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({
      description:
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    }),
  occupation: z.string().max(255).meta({ description: '職業' }).exactOptional(),
  annual_remittance_amount: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({ description: '一年間の送金額' })
    .exactOptional(),
  employment_insurance_receive_status: z
    .enum([
      'unselected',
      'receiving_employment_insurance',
      'not_receiving_employment_insurance',
      'pending_employment_insurance',
    ])
    .nullable()
    .meta({
      description:
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
      examples: ['receiving_employment_insurance'],
    })
    .exactOptional(),
  employment_insurance_receives_from: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      examples: ['2021-04-01'],
    })
    .exactOptional(),
  health_insurance_qualification_required: z
    .boolean()
    .meta({ description: '健康保険の資格確認書の発行が必要かどうか' })
    .exactOptional(),
  phone_type: z
    .enum(['unselected', 'home', 'office', 'mobile', 'other'])
    .nullable()
    .meta({
      description:
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
    })
    .exactOptional(),
  phone1: z
    .string()
    .max(4)
    .nullable()
    .meta({ description: '電話番号1（先頭番号、例:03-1111-222x の03部分）', examples: ['000'] })
    .exactOptional(),
  phone2: z
    .string()
    .max(4)
    .nullable()
    .meta({ description: '電話番号2（中間番号、例:03-1111-222x の1111部分）', examples: ['0000'] })
    .exactOptional(),
  phone3: z
    .string()
    .max(4)
    .nullable()
    .meta({ description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）', examples: ['0000'] })
    .exactOptional(),
  destroy: z
    .boolean()
    .meta({ description: '家族情報を削除するか', examples: [false] })
    .exactOptional(),
  social_insurance_and_tax_dependent: z
    .enum(['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'])
    .meta({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    }),
  social_insurance_dependent_acquisition_date: z.iso
    .date()
    .nullable()
    .meta({ description: '社会保険の扶養加入日' })
    .exactOptional(),
  social_insurance_dependent_acquisition_reason: z
    .enum([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ])
    .meta({
      description:
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    })
    .exactOptional(),
  social_insurance_other_dependent_acquisition_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '社会保険のその他の扶養加入理由' })
    .exactOptional(),
  social_insurance_dependent_disqualification_date: z.iso
    .date()
    .nullable()
    .meta({ description: '社会保険の扶養喪失日' })
    .exactOptional(),
  social_insurance_dependent_disqualification_reason: z
    .enum([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ])
    .meta({
      description:
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    })
    .exactOptional(),
  social_insurance_other_dependent_disqualification_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '社会保険のその他の扶養喪失理由' })
    .exactOptional(),
  tax_dependent_acquisition_date: z.iso
    .date()
    .nullable()
    .meta({ description: '税扶養の加入日' })
    .exactOptional(),
  tax_dependent_acquisition_reason: z
    .enum([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ])
    .meta({
      description:
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    })
    .exactOptional(),
  tax_other_dependent_acquisition_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '税扶養のその他の加入理由' })
    .exactOptional(),
  tax_dependent_disqualification_date: z.iso
    .date()
    .nullable()
    .meta({ description: '税扶養の喪失日' })
    .exactOptional(),
  tax_dependent_disqualification_reason: z
    .enum([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ])
    .meta({
      description:
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    })
    .exactOptional(),
  tax_other_dependent_disqualification_reason: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '税扶養のその他の喪失理由' })
    .exactOptional(),
  non_resident_dependents_reason: z
    .enum(['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'])
    .meta({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
    })
    .exactOptional(),
})

export type ApiV1EmployeesDependentRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesTimeClockSerializerSchema = z.object({
  id: z.int32().min(1).max(2147483647).meta({ description: '打刻ID' }).exactOptional(),
  date: z.iso.date().meta({ description: '打刻日' }).exactOptional(),
  type: z
    .enum(['clock_in', 'break_begin', 'break_end', 'clock_out'])
    .meta({
      description:
        '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
    })
    .exactOptional(),
  datetime: z.iso.datetime({ offset: true }).meta({ description: '打刻時刻' }).exactOptional(),
  original_datetime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'オリジナルの打刻時間' })
    .exactOptional(),
  note: z.string().max(255).meta({ description: '打刻メモ' }).exactOptional(),
})

export type ApiV1EmployeesTimeClockSerializer = z.infer<
  typeof ApiV1EmployeesTimeClockSerializerSchema
>

export const ApiV1EmployeesWorkRecordSerializerSchema = z.object({
  break_records: z
    .array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .meta({ description: '休憩時間のリスト' })
    .exactOptional(),
  work_record_segments: z
    .array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .meta({ description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。' })
    .exactOptional(),
  clock_in_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    })
    .exactOptional(),
  clock_out_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    })
    .exactOptional(),
  date: z.iso.datetime({ offset: true }).meta({ description: '対象日付' }).exactOptional(),
  day_pattern: z
    .enum(['normal_day', 'prescribed_holiday', 'legal_holiday'])
    .meta({
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
    })
    .exactOptional(),
  schedule_pattern: z
    .enum([
      '',
      'substitute_holiday_work',
      'substitute_holiday',
      'compensatory_holiday_work',
      'compensatory_holiday',
      'special_holiday',
    ])
    .meta({
      description:
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
    })
    .exactOptional(),
  early_leaving_mins: z.int32().meta({ description: '早退分の時間（分単位）' }).exactOptional(),
  half_paid_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  half_special_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_paid_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_special_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  is_absence: z
    .boolean()
    .meta({ description: '欠勤かどうか', examples: [false] })
    .exactOptional(),
  is_editable: z.boolean().meta({ description: '勤怠データが編集可能かどうか' }).exactOptional(),
  lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }).exactOptional(),
  normal_work_clock_in_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '所定労働開始時刻' })
    .exactOptional(),
  normal_work_clock_out_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '所定労働終了時刻' })
    .exactOptional(),
  normal_work_mins: z.int32().meta({ description: '所定労働時間' }).exactOptional(),
  note: z.string().max(255).meta({ description: '勤怠メモ' }).exactOptional(),
  paid_holiday: z
    .float32()
    .meta({
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  paid_holidays: z
    .array(
      z.object({
        type: z
          .enum(['full', 'half', 'morning_off', 'afternoon_off', 'hourly'])
          .meta({
            description:
              '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
            examples: ['half'],
          }),
        mins: z.int32().meta({ description: '年次有給休暇の休暇時間（分単位）', examples: [240] }),
        days: z
          .float32()
          .meta({
            description: '年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）',
            examples: [0.5],
          }),
      }),
    )
    .meta({
      description: '[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  holidays: z
    .array(ApiV1EmployeesWorkRecordHolidayResponseSchema)
    .meta({
      description:
        '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
    })
    .exactOptional(),
  special_holiday: z
    .float32()
    .meta({
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  special_holiday_setting_id: z
    .int32()
    .nullable()
    .meta({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  use_attendance_deduction: z
    .boolean()
    .meta({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' })
    .exactOptional(),
  use_default_work_pattern: z
    .boolean()
    .meta({ description: 'デフォルトの勤務時間設定を使っているかどうか' })
    .exactOptional(),
  use_half_compensatory_holiday: z
    .boolean()
    .meta({
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_work_mins: z
    .int32()
    .meta({
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    })
    .exactOptional(),
  total_prescribed_holiday_work_mins: z
    .int32()
    .meta({ description: '所定休日労働時間（分）' })
    .exactOptional(),
  total_holiday_work_mins: z
    .int32()
    .meta({ description: '法定休日労働時間（分）' })
    .exactOptional(),
  total_latenight_work_mins: z.int32().meta({ description: '深夜労働時間（分）' }).exactOptional(),
  not_auto_calc_work_time: z
    .boolean()
    .meta({
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
      examples: [false],
    })
    .exactOptional(),
  total_excess_statutory_work_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_latenight_excess_statutory_work_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_within_statutory_work_mins: z
    .int32()
    .meta({ description: '法定内残業時間（分）' })
    .exactOptional(),
  total_latenight_overtime_within_statutory_work_mins: z
    .int32()
    .meta({ description: '深夜の法定内残業時間（分）' })
    .exactOptional(),
  total_overtime_except_normal_work_mins: z
    .int32()
    .meta({ description: '所定外法定外労働時間（分）' })
    .exactOptional(),
  total_latenight_overtime_except_normal_work_mins: z
    .int32()
    .meta({ description: '深夜の所定外法定外労働時間（分）' })
    .exactOptional(),
})

export type ApiV1EmployeesWorkRecordSerializer = z.infer<
  typeof ApiV1EmployeesWorkRecordSerializerSchema
>

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = z.object({
  break_records: z
    .array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .meta({ description: '休憩時間のリスト' })
    .exactOptional(),
  work_record_segments: z
    .array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema)
    .meta({ description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。' })
    .exactOptional(),
  clock_in_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    })
    .exactOptional(),
  clock_out_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    })
    .exactOptional(),
  date: z.iso.datetime({ offset: true }).meta({ description: '対象日付' }).exactOptional(),
  day_pattern: z
    .enum(['normal_day', 'prescribed_holiday', 'legal_holiday'])
    .meta({
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
    })
    .exactOptional(),
  schedule_pattern: z
    .enum([
      '',
      'substitute_holiday_work',
      'substitute_holiday',
      'compensatory_holiday_work',
      'compensatory_holiday',
      'special_holiday',
    ])
    .meta({
      description:
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
    })
    .exactOptional(),
  early_leaving_mins: z.int32().meta({ description: '早退分の時間（分単位）' }).exactOptional(),
  half_paid_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  half_special_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_paid_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_special_holiday_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  is_absence: z
    .boolean()
    .meta({ description: '欠勤かどうか', examples: [false] })
    .exactOptional(),
  is_editable: z.boolean().meta({ description: '勤怠データが編集可能かどうか' }).exactOptional(),
  lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }).exactOptional(),
  normal_work_clock_in_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '所定労働開始時刻' })
    .exactOptional(),
  normal_work_clock_out_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '所定労働終了時刻' })
    .exactOptional(),
  normal_work_mins: z.int32().meta({ description: '所定労働時間' }).exactOptional(),
  note: z.string().max(255).meta({ description: '勤怠メモ' }).exactOptional(),
  paid_holiday: z
    .float32()
    .meta({
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  special_holiday: z
    .float32()
    .meta({
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  special_holiday_setting_id: z
    .int32()
    .nullable()
    .meta({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  use_attendance_deduction: z
    .boolean()
    .meta({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' })
    .exactOptional(),
  use_default_work_pattern: z
    .boolean()
    .meta({ description: 'デフォルトの勤務時間設定を使っているかどうか' })
    .exactOptional(),
  use_half_compensatory_holiday: z
    .boolean()
    .meta({
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_work_mins: z
    .int32()
    .meta({
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    })
    .exactOptional(),
  total_prescribed_holiday_work_mins: z
    .int32()
    .meta({ description: '所定休日労働時間（分）' })
    .exactOptional(),
  total_holiday_work_mins: z
    .int32()
    .meta({ description: '法定休日労働時間（分）' })
    .exactOptional(),
  total_latenight_work_mins: z.int32().meta({ description: '深夜労働時間（分）' }).exactOptional(),
  not_auto_calc_work_time: z
    .boolean()
    .meta({
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
      examples: [false],
    })
    .exactOptional(),
  total_excess_statutory_work_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_latenight_excess_statutory_work_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_within_statutory_work_mins: z
    .int32()
    .meta({ description: '法定内残業時間（分）' })
    .exactOptional(),
  total_latenight_overtime_within_statutory_work_mins: z
    .int32()
    .meta({ description: '深夜の法定内残業時間（分）' })
    .exactOptional(),
  total_overtime_except_normal_work_mins: z
    .int32()
    .meta({ description: '所定外法定外労働時間（分）' })
    .exactOptional(),
  total_latenight_overtime_except_normal_work_mins: z
    .int32()
    .meta({ description: '深夜の所定外法定外労働時間（分）' })
    .exactOptional(),
})

export type LegacyApiV1EmployeesWorkRecordSerializer = z.infer<
  typeof LegacyApiV1EmployeesWorkRecordSerializerSchema
>

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = z.object({
  year: z.int32().meta({ description: '給与支払い年' }).exactOptional(),
  month: z.int32().min(1).max(12).meta({ description: '給与支払い月' }).exactOptional(),
  start_date: z.iso.date().meta({ description: '集計開始日' }).exactOptional(),
  end_date: z.iso.date().meta({ description: '集計終了日' }).exactOptional(),
  work_days: z.float32().meta({ description: '労働日数' }).exactOptional(),
  total_work_mins: z.int32().meta({ description: '総勤務時間（分）' }).exactOptional(),
  total_normal_work_mins: z.int32().meta({ description: '所定内労働時間（分）' }).exactOptional(),
  total_excess_statutory_work_mins: z
    .int32()
    .meta({
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_within_statutory_work_mins: z
    .int32()
    .meta({ description: '給与計算に用いられる法定内残業時間（分）' })
    .exactOptional(),
  total_overtime_except_normal_work_mins: z
    .int32()
    .meta({ description: '所定外法定外労働時間' })
    .exactOptional(),
  total_overtime_within_normal_work_mins: z
    .int32()
    .meta({ description: '所定内法定外労働時間（裁量労働制の場合はみなしベース）' })
    .exactOptional(),
  total_prescribed_holiday_work_mins: z
    .int32()
    .meta({ description: '所定休日労働時間（分）' })
    .exactOptional(),
  total_holiday_work_mins: z
    .int32()
    .meta({ description: '法定休日労働時間（分）' })
    .exactOptional(),
  total_latenight_work_mins: z
    .int32()
    .meta({ description: '深夜労働allow(company)時間（分）' })
    .exactOptional(),
  num_absences: z.float32().meta({ description: '欠勤日数' }).exactOptional(),
  num_paid_holidays: z.float32().meta({ description: '有給取得日数' }).exactOptional(),
  num_paid_holidays_and_hours: ApiV1HolidaysAndHoursSerializerSchema.exactOptional(),
  num_paid_holidays_left: z.float32().meta({ description: '有給残日数' }).exactOptional(),
  num_paid_holidays_and_hours_left: ApiV1HolidaysAndHoursSerializerSchema.exactOptional(),
  num_substitute_holidays_used: z
    .float32()
    .meta({ description: '振替休日の使用日数' })
    .exactOptional(),
  num_compensatory_holidays_used: z
    .float32()
    .meta({ description: '代休の使用日数' })
    .exactOptional(),
  num_special_holidays_used: z
    .float32()
    .meta({ description: '特別休暇の使用日数' })
    .exactOptional(),
  num_special_holidays_and_hours_used: ApiV1HolidaysAndHoursSerializerSchema.exactOptional(),
  total_lateness_and_early_leaving_mins: z
    .int32()
    .meta({ description: '遅刻早退時間（分）' })
    .exactOptional(),
  multi_hourly_wages: z
    .array(ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema)
    .meta({ description: '複数時給の労働時間の内訳（複数時給を設定している従業員のみ）' })
    .exactOptional(),
  work_records: z
    .array(
      z.union([
        ApiV1EmployeesWorkRecordSerializerSchema,
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ]),
    )
    .meta({ description: '日々の勤怠情報' })
    .exactOptional(),
  total_shortage_work_mins: z
    .int32()
    .nullable()
    .meta({ description: '不足時間（分）' })
    .exactOptional(),
  total_deemed_paid_excess_statutory_work_mins: z
    .int32()
    .nullable()
    .meta({
      description:
        '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  total_deemed_paid_overtime_within_statutory_work_mins: z
    .int32()
    .nullable()
    .meta({ description: 'みなし外の法定内残業時間（分）' })
    .exactOptional(),
  total_deemed_paid_overtime_except_normal_work_mins: z
    .int32()
    .nullable()
    .meta({ description: 'みなし外の時間外労働時間（分）' })
    .exactOptional(),
})

export type ApiV1EmployeesWorkRecordSummarySerializer = z.infer<
  typeof ApiV1EmployeesWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = z.object({
  entried: z
    .boolean()
    .meta({ description: '厚生年金保険に加入しているかどうか null不可' })
    .exactOptional(),
  welfare_pension_insurance_salary_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '給与計算時の厚生年金保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  welfare_pension_insurance_bonus_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '賞与計算時の厚生年金保険料の計算方法', examples: ['manual'] })
    .exactOptional(),
  manual_welfare_pension_insurance_amount_of_employee_salary: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({
      description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
      examples: [1111],
    })
    .exactOptional(),
  manual_welfare_pension_insurance_amount_of_employee_bonus: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .nullable()
    .meta({
      description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
      examples: [2222],
    })
    .exactOptional(),
  manual_welfare_pension_insurance_amount_of_company_salary: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
      examples: [3333.0001],
    })
    .exactOptional(),
  manual_welfare_pension_insurance_amount_of_company_bonus: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({
      description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
      examples: [4444.0001],
    })
    .exactOptional(),
  child_allowance_contribution_salary_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '給与計算時の子ども・子育て拠出金の計算方法', examples: ['manual'] })
    .exactOptional(),
  child_allowance_contribution_bonus_calc_type: z
    .enum(['auto', 'manual'])
    .meta({ description: '賞与計算時の子ども・子育て拠出金の計算方法', examples: ['manual'] })
    .exactOptional(),
  manual_child_allowance_contribution_amount_salary: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({ description: '給与計算時の子ども・子育て拠出金の直接指定金額', examples: [5555.0001] })
    .exactOptional(),
  manual_child_allowance_contribution_amount_bonus: z
    .float32()
    .min(-999999999.9999)
    .max(999999999.9999)
    .nullable()
    .meta({ description: '賞与計算時の子ども・子育て拠出金の直接指定金額', examples: [6666.0001] })
    .exactOptional(),
  reference_num: z
    .string()
    .max(255)
    .meta({ description: '厚生年金保険の被保険者整理番号', examples: ['0000000000'] })
    .exactOptional(),
  standard_monthly_remuneration: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '標準報酬月額 null不可', examples: [88000] }),
})

export type ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = z.object({
  bank_name: z.string().max(255).meta({ description: '金融機関名' }).exactOptional(),
  bank_name_kana: z
    .string()
    .max(255)
    .meta({ description: '金融機関名カナ 英字カナのみ' })
    .exactOptional(),
  bank_code: z
    .string()
    .max(4)
    .meta({ description: '金融機関コード 数値文字列4桁', examples: ['0000'] })
    .exactOptional(),
  branch_name: z.string().max(255).meta({ description: '支店名' }).exactOptional(),
  branch_name_kana: z
    .string()
    .max(255)
    .meta({ description: '支店名カナ　英字カナのみ' })
    .exactOptional(),
  branch_code: z
    .string()
    .max(3)
    .meta({ description: '支店コード 数値文字列3桁', examples: ['000'] })
    .exactOptional(),
  account_number: z
    .string()
    .max(7)
    .meta({ description: '口座番号 数値文字列7桁', examples: ['0000000'] })
    .exactOptional(),
  account_name: z
    .string()
    .max(50)
    .meta({ description: '口座名義カナ　英字カナのみ' })
    .exactOptional(),
  account_type: z
    .enum(['ordinary', 'current', 'saving'])
    .meta({ description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金' })
    .exactOptional(),
})

export type ApiV1EmployeesBankAccountRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = z.object({
  pay_calc_type: z
    .enum(['monthly', 'daily', 'hourly'])
    .meta({
      description: '給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給',
      examples: ['monthly'],
    }),
  pay_amount: z
    .int32()
    .min(0)
    .max(99999999)
    .meta({ description: '基本給 null不可', examples: [220000] }),
})

export type ApiV1EmployeesBasicPayRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = z.object({
  id: z
    .int32()
    .meta({ description: 'カスタム項目ID', examples: [1] })
    .exactOptional(),
  field_type: z
    .enum(['file', 'text', 'number', 'date', 'selector', 'time'])
    .meta({
      description:
        '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
      examples: ['file'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: '項目名', examples: ['証明書ファイル'] })
    .exactOptional(),
  value: z
    .string()
    .nullable()
    .meta({ description: '値（項目タイプがfileの場合、nullを返します）', examples: ['null'] })
    .exactOptional(),
  file_name: z
    .string()
    .nullable()
    .meta({
      description: 'ファイル名（項目タイプがfile以外の場合、nullを返します）',
      examples: ['証明書ファイル.jpeg'],
    })
    .exactOptional(),
})

export type ApiV1EmployeeProfileCustomFieldSerializer = z.infer<
  typeof ApiV1EmployeeProfileCustomFieldSerializerSchema
>

export const ApiV1ProfileCustomFieldGroupSerializerSchema = z.object({
  id: z
    .int32()
    .meta({ description: 'グループID', examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'グループ名', examples: ['資格取得結果'] })
    .exactOptional(),
  profile_custom_field_rules: z
    .array(ApiV1EmployeeProfileCustomFieldSerializerSchema)
    .meta({ description: 'カスタム項目' })
    .exactOptional(),
})

export type ApiV1ProfileCustomFieldGroupSerializer = z.infer<
  typeof ApiV1ProfileCustomFieldGroupSerializerSchema
>

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = z.object({
  profile_custom_field_groups: z
    .array(ApiV1ProfileCustomFieldGroupSerializerSchema)
    .exactOptional(),
})

export type ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse = z.infer<
  typeof ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesControllerShowResponseSchema = z.object({
  employee: ApiV1EmployeeSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesControllerShowResponseSchema
>

export const ApiV1EmployeesControllerCreateResponseSchema = z.object({
  employee: ApiV1EmployeeSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesControllerCreateResponse = z.infer<
  typeof ApiV1EmployeesControllerCreateResponseSchema
>

export const ApiV1EmployeesControllerCreateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '作成対象事業所ID（必須）' }),
  employee: ApiV1EmployeeCreateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerCreateBody = z.infer<
  typeof ApiV1EmployeesControllerCreateBodySchema
>

export const ApiV1EmployeesControllerUpdateResponseSchema = z.object({
  employee: ApiV1EmployeeSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesControllerUpdateResponseSchema
>

export const ApiV1EmployeesControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({
      description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
      examples: [2021],
    })
    .exactOptional(),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
      examples: [1],
    })
    .exactOptional(),
  employee: ApiV1EmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesControllerUpdateBodySchema
>

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = z.object({
  employee_profile_rule: ApiV1EmployeesProfileRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesProfileRulesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesProfileRulesControllerShowResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = z.object({
  employee_profile_rule: ApiV1EmployeesProfileRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesProfileRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesProfileRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '更新対象事業所ID（必須）' }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesProfileRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = z.object({
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesHealthInsuranceRulesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = z.object({
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = z.object({
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema = z.object({
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '更新対象事業所ID（必須）' }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = z.object({
  employee_dependent_rules: z.array(ApiV1EmployeesDependentRuleSerializerSchema).exactOptional(),
})

export type ApiV1EmployeesDependentRulesControllerIndexResponse = z.infer<
  typeof ApiV1EmployeesDependentRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = z.object({
  employee_dependent_rules: z
    .array(ApiV1EmployeesDependentRuleSerializerSchema)
    .meta({ description: '家族情報ルール' })
    .exactOptional(),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateResponse = z.infer<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '更新対象事業所ID（必須）' }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_dependent_rules: z
    .array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema)
    .meta({ description: '家族情報ルール' }),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateBody = z.infer<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema
>

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = z.object({
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesBankAccountRulesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesBankAccountRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = z.object({
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '更新対象事業所ID（必須）' }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = z.object({
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesBasicPayRulesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesBasicPayRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = z.object({
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '更新対象年（必須）', examples: [2021] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({
      description:
        '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
      examples: [1],
    }),
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '事業所ID（必須）' }),
  break_records: z
    .array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .meta({ description: '休憩時間のリスト' })
    .exactOptional(),
  work_record_segments: z
    .array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .meta({ description: '出退勤のリスト' })
    .exactOptional(),
  clock_in_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  clock_out_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  day_pattern: z
    .enum(['normal_day', 'prescribed_holiday', 'legal_holiday'])
    .meta({
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
    })
    .exactOptional(),
  early_leaving_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({ description: '早退分の時間（分単位）' })
    .exactOptional(),
  is_absence: z
    .boolean()
    .meta({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    })
    .exactOptional(),
  lateness_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({ description: '遅刻分の時間（分単位）' })
    .exactOptional(),
  normal_work_clock_in_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  normal_work_clock_out_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  normal_work_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    })
    .exactOptional(),
  note: z.string().max(255).meta({ description: '勤怠メモ' }).exactOptional(),
  paid_holidays: z
    .array(
      z.object({
        type: z
          .enum(['full', 'half', 'morning_off', 'afternoon_off', 'hourly'])
          .meta({
            description:
              '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
            examples: ['half'],
          }),
        mins: z
          .int32()
          .min(0)
          .meta({
            description:
              '有給休暇を利用した時間（分単位） ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description: '[deprecated] 年次有給休暇の内訳 ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  holidays: z
    .array(ApiV1EmployeesWorkRecordHolidayRequestSchema)
    .meta({
      description:
        '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
    })
    .exactOptional(),
  special_holiday: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      examples: ['1.0'],
      deprecated: true,
    })
    .exactOptional(),
  special_holiday_setting_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  half_special_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_special_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  use_attendance_deduction: z
    .boolean()
    .meta({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' })
    .exactOptional(),
  use_default_work_pattern: z
    .boolean()
    .meta({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    })
    .exactOptional(),
})

export type ApiV1EmployeesWorkRecordsControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）' })
    .exactOptional(),
  break_records: z
    .array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .meta({ description: '休憩時間のリスト' })
    .exactOptional(),
  work_record_segments: z
    .array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema)
    .meta({ description: '出退勤のリスト' })
    .exactOptional(),
  clock_in_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  clock_out_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  day_pattern: z
    .enum(['normal_day', 'prescribed_holiday', 'legal_holiday'])
    .meta({
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
    })
    .exactOptional(),
  early_leaving_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({ description: '早退分の時間（分単位）' })
    .exactOptional(),
  is_absence: z
    .boolean()
    .meta({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    })
    .exactOptional(),
  lateness_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({ description: '遅刻分の時間（分単位）' })
    .exactOptional(),
  normal_work_clock_in_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  normal_work_clock_out_at: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
  normal_work_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    })
    .exactOptional(),
  note: z.string().max(255).meta({ description: '勤怠メモ' }).exactOptional(),
  paid_holiday: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      examples: ['1.0'],
      deprecated: true,
    })
    .exactOptional(),
  half_paid_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_paid_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  special_holiday: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      examples: ['1.0'],
      deprecated: true,
    })
    .exactOptional(),
  special_holiday_setting_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  half_special_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  hourly_special_holiday_mins: z
    .int32()
    .min(0)
    .max(1440)
    .meta({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      deprecated: true,
    })
    .exactOptional(),
  use_attendance_deduction: z
    .boolean()
    .meta({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' })
    .exactOptional(),
  use_default_work_pattern: z
    .boolean()
    .meta({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    })
    .exactOptional(),
})

export type LegacyApiV1EmployeesWorkRecordsControllerUpdateBody = z.infer<
  typeof LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  work_days: z.float32().min(0).max(31).meta({ description: '総勤務日数' }).exactOptional(),
  work_days_on_weekdays: z
    .float32()
    .min(0)
    .max(31)
    .meta({ description: '所定労働日の勤務日数' })
    .exactOptional(),
  work_days_on_prescribed_holidays: z
    .float32()
    .min(0)
    .max(31)
    .meta({ description: '所定休日の勤務日数' })
    .exactOptional(),
  work_days_on_legal_holidays: z
    .float32()
    .min(0)
    .max(31)
    .meta({ description: '法定休日の勤務日数' })
    .exactOptional(),
  total_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '労働時間（分）' })
    .exactOptional(),
  total_normal_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '所定労働時間（分）' })
    .exactOptional(),
  total_excess_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_within_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '給与計算に用いられる法定内残業時間（分）' })
    .exactOptional(),
  total_holiday_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '法定休日労働時間（分）' })
    .exactOptional(),
  total_latenight_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '深夜労働時間（分）' })
    .exactOptional(),
  total_actual_excess_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    })
    .exactOptional(),
  total_actual_overtime_within_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '実労働時間ベースの法定内残業時間（分）' })
    .exactOptional(),
  total_overtime_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    })
    .exactOptional(),
  total_overtime_excess_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '時間外労働時間（分）' })
    .exactOptional(),
  total_prescribed_holiday_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '所定休日労働時間（分）' })
    .exactOptional(),
  num_absences: z.float32().min(0).max(31).meta({ description: '欠勤日数' }).exactOptional(),
  num_absences_for_deduction: z
    .float32()
    .min(0)
    .max(9999.999)
    .meta({
      description:
        '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
    })
    .exactOptional(),
  total_lateness_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '遅刻時間（分）' })
    .exactOptional(),
  total_lateness_mins_for_deduction: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    })
    .exactOptional(),
  total_early_leaving_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '早退時間（分）' })
    .exactOptional(),
  total_early_leaving_mins_for_deduction: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    })
    .exactOptional(),
  num_paid_holidays: z
    .float32()
    .min(0)
    .max(31)
    .meta({ description: '有給取得日数' })
    .exactOptional(),
  total_shortage_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '不足時間（分）（フレックスタイム制でのみ使用）' })
    .exactOptional(),
  total_deemed_paid_excess_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      deprecated: true,
    })
    .exactOptional(),
  total_deemed_paid_overtime_within_statutory_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）' })
    .exactOptional(),
  total_deemed_paid_overtime_except_normal_work_mins: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）' })
    .exactOptional(),
})

export type ApiV1EmployeesWorkRecordSummaryControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema
>

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = z.array(
  ApiV1EmployeesTimeClockSerializerSchema,
)

export type ApiV1EmployeesTimeClocksControllerIndexResponse = z.infer<
  typeof ApiV1EmployeesTimeClocksControllerIndexResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = z.object({
  employee_time_clock: ApiV1EmployeesTimeClockSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesTimeClocksControllerShowResponse = z.infer<
  typeof ApiV1EmployeesTimeClocksControllerShowResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = z.object({
  available_types: z
    .array(
      z
        .enum(['clock_in', 'break_begin', 'break_end', 'clock_out'])
        .meta({ examples: ['clock_in'] }),
    )
    .meta({
      description:
        '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
    })
    .exactOptional(),
  base_date: z.iso
    .date()
    .meta({ description: '打刻基準日', examples: ['2018-07-31'] })
    .exactOptional(),
})

export type ApiV1EmployeesTimeClocksControllerAvailableTypesResponse = z.infer<
  typeof ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = z.object({
  employee_time_clock: ApiV1EmployeesTimeClockSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesTimeClocksControllerCreateResponse = z.infer<
  typeof ApiV1EmployeesTimeClocksControllerCreateResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '(required)' }),
  type: z
    .enum(['clock_in', 'break_begin', 'break_end', 'clock_out'])
    .meta({
      description:
        '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
    }),
  base_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
      examples: ['2018-07-31'],
    })
    .exactOptional(),
  datetime: z.iso
    .datetime({ offset: true })
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({
      description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
      examples: ['2018-07-31 08:00:00'],
    })
    .exactOptional(),
})

export type ApiV1EmployeesTimeClocksControllerCreateBody = z.infer<
  typeof ApiV1EmployeesTimeClocksControllerCreateBodySchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = z.object({
  employee_payroll_statements: z
    .array(ApiV1SalariesEmployeePayrollStatementSerializerSchema)
    .exactOptional(),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '指定した年月に支払いのある給与明細の合計件数', examples: [1] })
    .exactOptional(),
})

export type ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse = z.infer<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = z.object({
  employee_payroll_statement: ApiV1SalariesEmployeePayrollStatementSerializerSchema.exactOptional(),
})

export type ApiV1SalariesEmployeePayrollStatementsControllerShowResponse = z.infer<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = z.object({
  employee_payroll_statement: ApiV1BonusesEmployeePayrollStatementSerializerSchema.exactOptional(),
})

export type ApiV1BonusesEmployeePayrollStatementsControllerShowResponse = z.infer<
  typeof ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1GroupCreateRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '作成対象事業所ID（必須）', examples: [1] }),
  group: ApiV1GroupCreateRequestParamsSchema,
})

export type ApiV1GroupCreateRequest = z.infer<typeof ApiV1GroupCreateRequestSchema>

export const ApiV1GroupResponseSchema = z.object({ group: ApiV1GroupResponseParamsSchema })

export type ApiV1GroupResponse = z.infer<typeof ApiV1GroupResponseSchema>

export const ApiV1GroupUpdateRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '作成対象事業所ID（必須）', examples: [1] }),
  group: ApiV1GroupUpdateRequestParamsSchema,
})

export type ApiV1GroupUpdateRequest = z.infer<typeof ApiV1GroupUpdateRequestSchema>

export const ApiV1PositionResponseSchema = z.object({ position: ApiV1PositionResponseParamsSchema })

export type ApiV1PositionResponse = z.infer<typeof ApiV1PositionResponseSchema>

export const ApiV1PositionRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '作成対象事業所ID（必須）', examples: [1] }),
  position: ApiV1PositionRequestParamsSchema,
})

export type ApiV1PositionRequest = z.infer<typeof ApiV1PositionRequestSchema>

export const ApiV1MonthlyAttendanceIndexResponseSchema = z.object({
  monthly_attendances: z.array(ApiV1MonthlyAttendanceIndexResponseParamsSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1MonthlyAttendanceIndexResponse = z.infer<
  typeof ApiV1MonthlyAttendanceIndexResponseSchema
>

export const ApiV1MonthlyAttendanceResponseSchema = z.object({
  monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema,
})

export type ApiV1MonthlyAttendanceResponse = z.infer<typeof ApiV1MonthlyAttendanceResponseSchema>

export const ApiV1MonthlyAttendanceCreateRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  target_year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '対象年（必須）', examples: [2022] }),
  target_month: z
    .int32()
    .min(1)
    .max(12)
    .meta({ description: '対象月（必須）', examples: [1] }),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1MonthlyAttendanceCreateRequest = z.infer<
  typeof ApiV1MonthlyAttendanceCreateRequestSchema
>

export const ApiV1MonthlyAttendanceUpdateRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1MonthlyAttendanceUpdateRequest = z.infer<
  typeof ApiV1MonthlyAttendanceUpdateRequestSchema
>

export const ApiV1WorkTimeIndexResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  clear_work_time: z
    .boolean()
    .meta({
      description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
    }),
  clock_in_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      examples: ['12:00'],
    })
    .exactOptional(),
  clock_out_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      examples: ['23:59'],
    })
    .exactOptional(),
  work_records: z
    .array(
      z.object({
        clock_in_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '開始時刻', examples: ['12:00'] }),
        clock_out_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '終了時刻', examples: ['23:59'] }),
      }),
    )
    .meta({ description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。' })
    .exactOptional(),
  lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }),
  early_leaving_mins: z.int32().meta({ description: '早退分の時間（分単位）' }),
  break_records: z
    .array(
      z.object({
        clock_in_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '開始時刻', examples: ['12:00'] }),
        clock_out_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '終了時刻', examples: ['23:59'] }),
      }),
    )
    .meta({ description: '休憩時間のリスト' })
    .exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1WorkTimeIndexResponseParams = z.infer<
  typeof ApiV1WorkTimeIndexResponseParamsSchema
>

export const ApiV1WorkTimeResponseParamsSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請ID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  application_number: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請No', examples: [1] }),
  applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請者のユーザーID', examples: [1] }),
  approver_ids: z
    .array(
      z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '承認者のユーザーID', examples: [1] }),
    )
    .meta({
      description:
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    })
    .exactOptional(),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日' }),
  clear_work_time: z
    .boolean()
    .meta({
      description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
      examples: [false],
    }),
  clock_in_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      examples: ['12:00'],
    })
    .exactOptional(),
  clock_out_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      examples: ['23:59'],
    })
    .exactOptional(),
  work_records: z
    .array(z.unknown())
    .meta({ description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。' })
    .exactOptional(),
  lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }),
  early_leaving_mins: z.int32().meta({ description: '早退分の時間（分単位）' }),
  break_records: z.array(z.unknown()).meta({ description: '休憩時間のリスト' }).exactOptional(),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '申請日' }),
  comment: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  status: z
    .enum(['draft', 'in_progress', 'approved', 'feedback'])
    .meta({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      examples: ['in_progress'],
    }),
  passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
  approval_flow_route_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  approval_flow_route_name: z.string().meta({ description: '申請経路名', examples: ['申請経路'] }),
  approval_flow_logs: z.array(ApiV1ApprovalFlowLogsParamsSchema).meta({ description: '承認履歴' }),
  comments: z
    .array(ApiV1ApprovalFlowCommentsParamsSchema)
    .meta({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
  current_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      examples: [1],
    })
    .exactOptional(),
  current_round: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      examples: [1],
    }),
  proxy_applicant_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '代理申請者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1WorkTimeResponseParams = z.infer<typeof ApiV1WorkTimeResponseParamsSchema>

export const ApiV1PaidHolidayIndexResponseSchema = z.object({
  paid_holidays: z.array(
    z.union([
      ApiV1PaidHolidayIndexResponseParamsSchema,
      LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    ]),
  ),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1PaidHolidayIndexResponse = z.infer<typeof ApiV1PaidHolidayIndexResponseSchema>

export const ApiV1PaidHolidayResponseSchema = z.object({
  paid_holiday: z.union([
    ApiV1PaidHolidayResponseParamsSchema,
    LegacyApiV1PaidHolidayResponseParamsSchema,
  ]),
})

export type ApiV1PaidHolidayResponse = z.infer<typeof ApiV1PaidHolidayResponseSchema>

export const ApiV1PaidHolidayRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日（必須）', examples: ['2018-07-31'] }),
  values: z.array(
    z.object({
      type: z
        .enum(['full', 'half', 'morning', 'afternoon', 'hourly'])
        .meta({
          description:
            '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
          examples: ['half'],
        }),
      start_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({
          description:
            '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          examples: ['12:00'],
        })
        .exactOptional(),
      end_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({
          description:
            '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          examples: ['23:59'],
        })
        .exactOptional(),
    }),
  ),
  comment: z
    .string()
    .max(255)
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1PaidHolidayRequest = z.infer<typeof ApiV1PaidHolidayRequestSchema>

export const LegacyApiV1PaidHolidayRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日（必須）', examples: ['2018-07-31'] }),
  holiday_type: z
    .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
    .meta({
      description:
        '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
      examples: ['half'],
    }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}?$/)
    .meta({
      description:
        '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
      examples: ['12:00'],
    })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}?$/)
    .meta({
      description:
        '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
      examples: ['23:59'],
    })
    .exactOptional(),
  comment: z
    .string()
    .max(255)
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type LegacyApiV1PaidHolidayRequest = z.infer<typeof LegacyApiV1PaidHolidayRequestSchema>

export const ApiV1specialHolidayIndexResponseSchema = z.object({
  special_holidays: z.array(
    z.object({
      id: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '申請ID', examples: [1] }),
      company_id: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '事業所ID', examples: [1] }),
      application_number: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '申請No', examples: [1] }),
      applicant_id: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '申請者のユーザーID', examples: [1] }),
      approver_ids: z
        .array(
          z
            .int32()
            .min(1)
            .max(2147483647)
            .nullable()
            .meta({ description: '承認者のユーザーID', examples: [1] }),
        )
        .meta({
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        })
        .exactOptional(),
      target_date: z.iso
        .date()
        .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .meta({ description: '対象日' }),
      special_holiday_setting_id: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '特別休暇設定ID', examples: [1] }),
      special_holiday_name: z
        .string()
        .max(255)
        .meta({ description: '特別休暇名称', examples: ['特別休暇名称'] }),
      holiday_type: z
        .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
        .meta({
          description:
            '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
          examples: ['half'],
        }),
      start_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定開始時間', examples: ['12:00'] })
        .exactOptional(),
      end_at: z
        .string()
        .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
        .nullable()
        .meta({ description: '取得予定終了時間', examples: ['23:59'] })
        .exactOptional(),
      issue_date: z.iso
        .date()
        .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .meta({ description: '申請日' }),
      comment: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: '申請理由', examples: ['申請理由'] })
        .exactOptional(),
      status: z
        .enum(['draft', 'in_progress', 'approved', 'feedback'])
        .meta({
          description:
            '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
          examples: ['in_progress'],
        }),
      revoke_status: z
        .enum(['revoking', 'revoked'])
        .nullable()
        .meta({
          description:
            '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
          examples: [null],
        }),
      passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
      proxy_applicant_id: z
        .int32()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '代理申請者のユーザーID', examples: [1] })
        .exactOptional(),
    }),
  ),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1specialHolidayIndexResponse = z.infer<
  typeof ApiV1specialHolidayIndexResponseSchema
>

export const ApiV1specialHolidayResponseSchema = z.object({
  special_holiday: z.object({
    id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '申請ID', examples: [1] }),
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    application_number: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '申請No', examples: [1] }),
    applicant_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '申請者のユーザーID', examples: [1] }),
    approver_ids: z
      .array(
        z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '承認者のユーザーID', examples: [1] }),
      )
      .meta({
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      })
      .exactOptional(),
    target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .meta({ description: '対象日' }),
    special_holiday_setting_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '特別休暇設定ID', examples: [1] }),
    special_holiday_name: z
      .string()
      .max(255)
      .meta({ description: '特別休暇名称', examples: ['特別休暇名称'] }),
    holiday_type: z
      .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
      .meta({
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
        examples: ['half'],
      }),
    start_at: z
      .string()
      .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
      .nullable()
      .meta({ description: '取得予定開始時間', examples: ['12:00'] })
      .exactOptional(),
    end_at: z
      .string()
      .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
      .nullable()
      .meta({ description: '取得予定終了時間', examples: ['23:59'] })
      .exactOptional(),
    issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .meta({ description: '申請日' }),
    comment: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: '申請理由', examples: ['申請理由'] })
      .exactOptional(),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        examples: ['in_progress'],
      }),
    revoke_status: z
      .enum(['revoking', 'revoked'])
      .nullable()
      .meta({
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        examples: [null],
      }),
    passed_auto_check: z.boolean().meta({ description: '自動チェック結果', examples: [true] }),
    approval_flow_route_id: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: '申請経路ID', examples: [1] }),
    approval_flow_route_name: z
      .string()
      .meta({ description: '申請経路名', examples: ['申請経路'] }),
    approval_flow_logs: z
      .array(ApiV1ApprovalFlowLogsParamsSchema)
      .meta({ description: '承認履歴' }),
    comments: z
      .array(ApiV1ApprovalFlowCommentsParamsSchema)
      .meta({
        description:
          '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
      }),
    current_step_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .nullable()
      .meta({
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
        examples: [1],
      })
      .exactOptional(),
    current_round: z
      .int32()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
        examples: [1],
      }),
    proxy_applicant_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .nullable()
      .meta({ description: '代理申請者のユーザーID', examples: [1] })
      .exactOptional(),
  }),
})

export type ApiV1specialHolidayResponse = z.infer<typeof ApiV1specialHolidayResponseSchema>

export const ApiV1specialHolidayRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日（必須）', examples: ['2018-07-31'] }),
  special_holiday_setting_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '特別休暇設定ID（必須）', examples: [1] }),
  holiday_type: z
    .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
    .meta({
      description:
        '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
      examples: ['half'],
    }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}?$/)
    .meta({
      description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
      examples: ['12:00'],
    })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}?$/)
    .meta({
      description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
      examples: ['23:59'],
    })
    .exactOptional(),
  comment: z
    .string()
    .max(255)
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1specialHolidayRequest = z.infer<typeof ApiV1specialHolidayRequestSchema>

export const ApiV1OvertimeWorkIndexResponseSchema = z.object({
  overtime_works: z.array(ApiV1OvertimeWorkIndexResponseParamsSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1OvertimeWorkIndexResponse = z.infer<typeof ApiV1OvertimeWorkIndexResponseSchema>

export const ApiV1OvertimeWorkResponseSchema = z.object({
  overtime_work: ApiV1OvertimeWorkResponseParamsSchema,
})

export type ApiV1OvertimeWorkResponse = z.infer<typeof ApiV1OvertimeWorkResponseSchema>

export const ApiV1OvertimeWorkRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID（必須）', examples: [1] }),
  target_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '対象日（必須）' }),
  start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定開始時間', examples: ['12:00'] })
    .exactOptional(),
  end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '取得予定終了時間', examples: ['23:59'] })
    .exactOptional(),
  early_work_start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description: '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
      examples: ['12:00'],
    })
    .exactOptional(),
  early_work_end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description: '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
      examples: ['23:59'],
    })
    .exactOptional(),
  overtime_work_start_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description: '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
      examples: ['12:00'],
    })
    .exactOptional(),
  overtime_work_end_at: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({
      description: '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
      examples: ['23:59'],
    })
    .exactOptional(),
  comment: z
    .string()
    .max(255)
    .meta({ description: '申請理由', examples: ['申請理由'] })
    .exactOptional(),
  approval_flow_route_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID（必須）', examples: [1] }),
  approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1OvertimeWorkRequest = z.infer<typeof ApiV1OvertimeWorkRequestSchema>

export const ApiV1ApprovalActionRequestSchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  approval_action: z
    .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
    .meta({
      description:
        '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
      examples: ['approve'],
    }),
  target_round: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description:
        '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
      examples: [1],
    }),
  target_step_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({
      description: '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
      examples: [1],
    }),
  next_approver_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
    .exactOptional(),
})

export type ApiV1ApprovalActionRequest = z.infer<typeof ApiV1ApprovalActionRequestSchema>

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = z.object({
  id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  name: z
    .string()
    .meta({ description: '申請経路名', examples: ['申請経路'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: '申請経路の説明', examples: ['申請経路の説明'] })
    .exactOptional(),
  user_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '更新したユーザーのユーザーID', examples: [1] })
    .exactOptional(),
  definition_system: z
    .boolean()
    .meta({ description: 'システム作成の申請経路かどうか', examples: [true] })
    .exactOptional(),
  first_step_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '最初の承認ステップのID', examples: [1] })
    .exactOptional(),
  usages: z
    .array(
      z
        .enum(['AttendanceWorkflow', 'PersonalDataWorkflow'])
        .meta({ examples: ['AttendanceWorkflow'] }),
    )
    .meta({
      description:
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    })
    .exactOptional(),
})

export type ApiV1ApprovalFlowRouteIndexResponseParams = z.infer<
  typeof ApiV1ApprovalFlowRouteIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = z.object({
  approval_flow_routes: z.array(ApiV1ApprovalFlowRouteIndexResponseParamsSchema),
})

export type ApiV1ApprovalFlowRoutesIndexResponse = z.infer<
  typeof ApiV1ApprovalFlowRoutesIndexResponseSchema
>

export const ApiV1FlowRouteStepSrializerSchema = z
  .array(
    z.object({
      id: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: '承認ステップID', examples: [1] }),
      next_step_id: z
        .int()
        .min(1)
        .max(2147483647)
        .nullable()
        .meta({ description: '次の承認ステップID', examples: [2] }),
      resource_type: z
        .enum([
          'predefined_user',
          'selected_user',
          'unspecified',
          'and_resource',
          'or_resource',
          'and_position',
          'or_position',
        ])
        .meta({
          description:
            '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
          examples: ['predefined_user'],
        }),
      user_ids: z
        .array(
          z
            .int()
            .min(1)
            .max(2147483647)
            .meta({ description: '承認者のユーザーID', examples: [3] }),
        )
        .meta({ description: '承認者のユーザーID (配列)' })
        .exactOptional(),
    }),
  )
  .meta({ description: '承認ステップ（配列）' })

export type ApiV1FlowRouteStepSrializer = z.infer<typeof ApiV1FlowRouteStepSrializerSchema>

export const ApiV1ApprovalFlowRouteResponseParamsSchema = z.object({
  id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '申請経路ID', examples: [1] }),
  name: z
    .string()
    .meta({ description: '申請経路名', examples: ['申請経路'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: '申請経路の説明', examples: ['申請経路の説明'] })
    .exactOptional(),
  user_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '更新したユーザーのユーザーID', examples: [1] })
    .exactOptional(),
  definition_system: z
    .boolean()
    .meta({ description: 'システム作成の申請経路かどうか', examples: [true] })
    .exactOptional(),
  first_step_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '最初の承認ステップのID', examples: [1] })
    .exactOptional(),
  usages: z
    .array(
      z
        .enum(['AttendanceWorkflow', 'PersonalDataWorkflow'])
        .meta({ examples: ['AttendanceWorkflow'] }),
    )
    .meta({
      description:
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    })
    .exactOptional(),
  steps: ApiV1FlowRouteStepSrializerSchema.exactOptional(),
})

export type ApiV1ApprovalFlowRouteResponseParams = z.infer<
  typeof ApiV1ApprovalFlowRouteResponseParamsSchema
>

export const ApiV1ApprovalFlowRouteResponseSchema = z.object({
  approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema,
})

export type ApiV1ApprovalFlowRouteResponse = z.infer<typeof ApiV1ApprovalFlowRouteResponseSchema>

export const ApiV1EmployeeYearendAdjustmentParamsSchema = z.object({
  employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  num: z.string().meta({ description: '従業員番号' }).exactOptional(),
  employee_display_name: z.string().meta({ description: '従業員名' }).exactOptional(),
  is_not_adjust: z
    .boolean()
    .meta({ description: '年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象' })
    .exactOptional(),
  status: z
    .enum(['initialized', 'in_employee_progress', 'submitted', 'fixed'])
    .meta({
      description:
        '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
    })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentParams = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentParamsSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = z.object({
  employees: z.array(ApiV1EmployeeYearendAdjustmentParamsSchema).exactOptional(),
  total_count: z.int32().min(0).max(2147483647).meta({ description: '合計件数' }).exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerIndexResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = z.object({
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] }),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['太郎'] }),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] }),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['タロウ'] }),
  zipcode1: z
    .string()
    .max(3)
    .meta({ description: '住民票住所の郵便番号1', examples: ['141'] }),
  zipcode2: z
    .string()
    .max(4)
    .meta({ description: '住民票住所の郵便番号2', examples: ['0031'] }),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [12],
    }),
  address: z
    .string()
    .max(255)
    .meta({ description: '住民票住所の市区町村以降の住所', examples: ['品川区大崎1-2-2'] }),
  address_kana: z
    .string()
    .max(255)
    .meta({
      description: '住民票住所の市区町村以降の住所カナ',
      examples: ['シナガワクオオサキ1-2-2'],
    })
    .exactOptional(),
  payer_type: z
    .enum(['kou', 'otsu', 'hei'])
    .meta({ description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙' })
    .exactOptional(),
  widow_type: z
    .enum(['na', 'widow', 'one_parent'])
    .meta({
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
    })
    .exactOptional(),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({ description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者' })
    .exactOptional(),
  married: z.boolean().meta({ description: '配偶者の有無 null不可' }).exactOptional(),
  is_working_student: z
    .boolean()
    .meta({ description: '勤労学生かどうか null不可' })
    .exactOptional(),
  is_foreigner: z.boolean().meta({ description: '外国人かどうか null不可' }).exactOptional(),
  other_company_revenue: z
    .int()
    .min(-999999999)
    .max(1999999999)
    .nullable()
    .meta({ description: 'その他の事業所の給与収入', examples: [1000000] })
    .exactOptional(),
  all_other_income: z
    .int()
    .min(-999999999)
    .max(1999999999)
    .nullable()
    .meta({ description: '給与以外の所得', examples: [1000000] })
    .exactOptional(),
  householder: z
    .enum([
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
    ])
    .meta({
      description:
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    })
    .exactOptional(),
  householder_name: z
    .string()
    .max(255)
    .meta({ description: '世帯主の名前', examples: ['山田 太郎'] })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = z.object({
  employee_id: z.int32().meta({ description: '従業員ID' }).exactOptional(),
  num: z
    .string()
    .meta({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      examples: ['A-001'],
    })
    .exactOptional(),
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] })
    .exactOptional(),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['太郎'] })
    .exactOptional(),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] })
    .exactOptional(),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['タロウ'] })
    .exactOptional(),
  birth_date: z.iso.date().meta({ description: '生年月日' }).exactOptional(),
  entry_date: z.iso.date().meta({ description: '入社日' }).exactOptional(),
  retire_date: z.iso.date().nullable().meta({ description: '退職日' }).exactOptional(),
  employment_type: z
    .string()
    .nullable()
    .meta({
      description:
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
    })
    .exactOptional(),
  title: z.string().nullable().meta({ description: '肩書' }).exactOptional(),
  zipcode1: z
    .string()
    .max(3)
    .nullable()
    .meta({ description: '住民票住所の郵便番号1', examples: ['141'] })
    .exactOptional(),
  zipcode2: z
    .string()
    .max(4)
    .nullable()
    .meta({ description: '住民票住所の郵便番号2', examples: ['0031'] })
    .exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .nullable()
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      examples: [12],
    })
    .exactOptional(),
  address: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '住民票住所の市区町村以降の住所', examples: ['品川区大崎1-2-2'] })
    .exactOptional(),
  address_kana: z
    .string()
    .max(255)
    .meta({
      description: '住民票住所の市区町村以降の住所カナ',
      examples: ['シナガワクオオサキ1-2-2'],
    })
    .exactOptional(),
  payer_type: z
    .enum(['kou', 'otsu', 'hei'])
    .meta({ description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙' })
    .exactOptional(),
  widow_type: z
    .enum(['na', 'widow', 'one_parent'])
    .meta({
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
    })
    .exactOptional(),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({ description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者' })
    .exactOptional(),
  married: z.boolean().meta({ description: '配偶者の有無' }).exactOptional(),
  is_working_student: z.boolean().meta({ description: '勤労学生かどうか' }).exactOptional(),
  is_foreigner: z.boolean().meta({ description: '外国人かどうか' }).exactOptional(),
  other_company_revenue: z
    .int()
    .min(0)
    .max(1999999999)
    .nullable()
    .meta({ description: 'その他の事業所の給与収入', examples: [1000000] })
    .exactOptional(),
  all_other_income: z
    .int()
    .min(-999999999)
    .max(1999999999)
    .nullable()
    .meta({ description: '給与以外の所得', examples: [1000000] })
    .exactOptional(),
  householder: z
    .enum([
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
    ])
    .meta({
      description:
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    })
    .exactOptional(),
  householder_name: z
    .string()
    .max(255)
    .meta({ description: '世帯主の名前', examples: ['山田 太郎'] })
    .exactOptional(),
  is_calc_income_tax: z.boolean().meta({ description: '所得税の計算対象かどうか' }).exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = z.object({
  employees: ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema.exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = z.object({
  id: z
    .int32()
    .meta({ description: '家族情報ID', examples: [1] })
    .exactOptional(),
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] })
    .exactOptional(),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['花子'] })
    .exactOptional(),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] })
    .exactOptional(),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['ハナコ'] })
    .exactOptional(),
  relationship: z
    .enum([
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
    ])
    .meta({
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    })
    .exactOptional(),
  birth_date: z.iso
    .date()
    .meta({
      description: '生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能',
      examples: ['1999-01-01'],
    })
    .exactOptional(),
  social_insurance_and_tax_dependent: z
    .enum(['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'])
    .meta({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    })
    .exactOptional(),
  income: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
    })
    .exactOptional(),
  employment_revenue: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    })
    .exactOptional(),
  all_other_income: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    })
    .exactOptional(),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({
      description:
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    })
    .exactOptional(),
  residence_type: z
    .enum(['live_in', 'resident', 'non_resident'])
    .meta({
      description:
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    })
    .exactOptional(),
  zipcode1: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      examples: ['141'],
    })
    .exactOptional(),
  zipcode2: z
    .string()
    .max(4)
    .nullable()
    .meta({
      description:
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      examples: ['0031'],
    })
    .exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      examples: [12],
    })
    .exactOptional(),
  address: z
    .string()
    .max(255)
    .meta({
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      examples: ['品川区大崎1-2-2'],
    })
    .exactOptional(),
  address_kana: z
    .string()
    .max(255)
    .meta({
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      examples: ['シナガワクオオサキ1-2-2'],
    })
    .exactOptional(),
  annual_remittance_amount: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    })
    .exactOptional(),
  non_resident_dependents_reason: z
    .enum(['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'])
    .meta({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    })
    .exactOptional(),
  is_resident_tax_only_deduction: z
    .boolean()
    .meta({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
    })
    .exactOptional(),
  retirement_income: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({ description: '退職所得' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentDependentSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentDependentSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = z.object({
  id: z.int().min(1).max(2147483647).meta({ description: '保険料id' }).exactOptional(),
  type: z
    .enum([
      'life_care_pension_insurance',
      'earthquake_non_life_insurance',
      'social_insurance',
      'other_insurance',
    ])
    .meta({
      description:
        '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
    })
    .exactOptional(),
  category: z
    .enum([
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
    ])
    .meta({
      description:
        '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
      examples: ['life'],
    })
    .exactOptional(),
  new_or_old: z
    .enum(['new', 'old', 'none'])
    .meta({
      description:
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['freee生命保険株式会社'],
    })
    .exactOptional(),
  kind_of_purpose: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['利差配当付終身'],
    })
    .exactOptional(),
  period: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['終身'],
    })
    .exactOptional(),
  policyholder_last_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['契約'],
    })
    .exactOptional(),
  policyholder_first_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['太郎'],
    })
    .exactOptional(),
  recipient_last_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['受取'],
    })
    .exactOptional(),
  recipient_first_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['太郎'],
    })
    .exactOptional(),
  recipient_relationship: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['child'],
    })
    .exactOptional(),
  payment_start_date: z
    .string()
    .regex(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['2000-04-01'],
    })
    .exactOptional(),
  amount: z
    .int()
    .min(0)
    .max(99999999)
    .meta({ description: '保険料額', examples: [1000000] })
    .exactOptional(),
  certification_type: z
    .literal('xml')
    .nullable()
    .meta({
      description:
        '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
    })
    .exactOptional(),
  is_group_insurance: z
    .boolean()
    .nullable()
    .meta({ description: '団体保険に該当するかどうか' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '住宅ローンID', examples: [1] })
    .exactOptional(),
  residence_start_date: z.iso
    .date()
    .meta({ description: '居住開始の年月日', examples: ['2022-03-31'] })
    .exactOptional(),
  remaining_balance_at_yearend: z
    .int()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '住宅借入金等年末残高', examples: [5000000] })
    .exactOptional(),
  category: z
    .enum(['general', 'qualified', 'extension', 'earthquake'])
    .meta({
      description:
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
    })
    .exactOptional(),
  specific_case_type: z
    .enum([
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ])
    .meta({
      description:
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
    })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = z.object({
  fixed_payroll: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定給与額', examples: [10000000] })
    .exactOptional(),
  fixed_payroll_deduction: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定給与控除額', examples: [1000000] })
    .exactOptional(),
  fixed_payroll_income_tax: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定給与所得税額', examples: [1000000] })
    .exactOptional(),
  fixed_bonus: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定賞与額', examples: [10000000] })
    .exactOptional(),
  fixed_bonus_deduction: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定賞与控除額', examples: [1000000] })
    .exactOptional(),
  fixed_bonus_income_tax: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '確定賞与所得税額', examples: [1000000] })
    .exactOptional(),
  unentered_payroll_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与額', examples: [500000] })
    .exactOptional(),
  unentered_payroll_deduction_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与控除額', examples: [500000] })
    .exactOptional(),
  unentered_payroll_income_tax_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与所得税額', examples: [500000] })
    .exactOptional(),
  unentered_bonus_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与額', examples: [500000] })
    .exactOptional(),
  unentered_bonus_deduction_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与控除額', examples: [500000] })
    .exactOptional(),
  unentered_bonus_income_tax_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与所得税額', examples: [500000] })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = z
  .object({
    income: z
      .int()
      .min(-999999999)
      .max(999999999)
      .meta({ description: '前職の支払金額', examples: [5000000] })
      .exactOptional(),
    deduction: z
      .int()
      .min(-999999999)
      .max(999999999)
      .meta({ description: '前職の社会保険料等の金額', examples: [1200000] })
      .exactOptional(),
    withholding_tax_amount: z
      .int()
      .min(-999999999)
      .max(999999999)
      .meta({ description: '前職の源泉徴収額', examples: [100000] })
      .exactOptional(),
    company_name: z
      .string()
      .max(255)
      .meta({ description: '前職の社名', examples: ['株式会社 前職'] })
      .exactOptional(),
    company_address: z
      .string()
      .max(255)
      .meta({ description: '前職の事業所住所', examples: ['品川区大崎1-2-2'] })
      .exactOptional(),
    retire_date: z.iso
      .date()
      .nullable()
      .meta({
        description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
        examples: ['2022-03-31'],
      })
      .exactOptional(),
  })
  .nullable()

export type ApiV1EmployeeYearendAdjustmentPreviousJobSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = z.object({
  employee: ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema.meta({
    description: '本人情報',
  }).exactOptional(),
  dependents: z
    .array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema)
    .meta({ description: '家族情報(年末調整対象外の場合は取得できません。)' })
    .exactOptional(),
  insurances: z
    .array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema)
    .meta({ description: '保険料情報(年末調整対象外の場合は取得できません。)' })
    .exactOptional(),
  housing_loan_deduction: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description: '住宅借入金等特別控除(年末調整対象外の場合は取得できません。)',
      examples: [500000],
    })
    .exactOptional(),
  housing_loans: z
    .array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
    .meta({ description: '住宅ローン(年末調整対象外の場合は取得できません。)' })
    .exactOptional(),
  payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema.meta({
    description: '給与・賞与',
  }).exactOptional(),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema.nullable()
    .meta({ description: '前職情報' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerShowResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema = z.object({
  unentered_payroll_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与額', examples: [1000000] })
    .exactOptional(),
  unentered_payroll_deduction_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与控除額', examples: [1000000] })
    .exactOptional(),
  unentered_payroll_income_tax_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力給与所得税額', examples: [1000000] })
    .exactOptional(),
  unentered_bonus_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与額', examples: [1000000] })
    .exactOptional(),
  unentered_bonus_deduction_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与控除額', examples: [1000000] })
    .exactOptional(),
  unentered_bonus_income_tax_amount: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '未入力賞与所得税額', examples: [1000000] })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema = z.object(
  {
    payroll_and_bonus:
      ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema.exactOptional(),
  },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '家族情報ID（idがない場合は新規作成になる)', examples: [1] })
    .exactOptional(),
  destroy: z
    .boolean()
    .meta({
      description: '家族情報を削除するか true: 削除する, false: 削除しない',
      examples: [false],
    })
    .exactOptional(),
  last_name: z
    .string()
    .max(255)
    .meta({ description: '姓 null不可', examples: ['山田'] }),
  first_name: z
    .string()
    .max(255)
    .meta({ description: '名 null不可', examples: ['花子'] }),
  last_name_kana: z
    .string()
    .max(255)
    .meta({ description: '姓カナ', examples: ['ヤマダ'] })
    .exactOptional(),
  first_name_kana: z
    .string()
    .max(255)
    .meta({ description: '名カナ', examples: ['ハナコ'] })
    .exactOptional(),
  relationship: z
    .enum([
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
    ])
    .meta({
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    }),
  birth_date: z.iso
    .date()
    .regex(/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description: '生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能',
      examples: ['1999-01-01'],
    }),
  social_insurance_and_tax_dependent: z
    .enum(['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent'])
    .meta({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    }),
  income: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
    })
    .exactOptional(),
  employment_revenue: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    })
    .exactOptional(),
  all_other_income: z
    .int32()
    .min(-999999999)
    .max(999999999)
    .meta({
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    })
    .exactOptional(),
  disability_type: z
    .enum(['na', 'general', 'heavy'])
    .meta({
      description:
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    }),
  residence_type: z
    .enum(['live_in', 'resident', 'non_resident'])
    .meta({
      description:
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    }),
  zipcode1: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      examples: ['141'],
    })
    .exactOptional(),
  zipcode2: z
    .string()
    .max(4)
    .nullable()
    .meta({
      description:
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      examples: ['0031'],
    })
    .exactOptional(),
  prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      examples: [12],
    })
    .exactOptional(),
  address: z
    .string()
    .max(255)
    .meta({
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      examples: ['品川区大崎1-2-2'],
    })
    .exactOptional(),
  address_kana: z
    .string()
    .max(255)
    .meta({
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      examples: ['シナガワクオオサキ1-2-2'],
    })
    .exactOptional(),
  annual_remittance_amount: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    })
    .exactOptional(),
  non_resident_dependents_reason: z
    .enum(['none', 'over_16_to_under_30_or_over_70', 'study_abroad', 'handicapped', 'over_38_man'])
    .meta({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    })
    .exactOptional(),
  is_resident_tax_only_deduction: z
    .boolean()
    .meta({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
    })
    .exactOptional(),
  retirement_income: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({ description: '退職所得' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  dependents: z
    .array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema)
    .meta({ description: '家族情報' }),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = z.object({
  dependents: z
    .array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema)
    .meta({ description: '家族情報' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = z.object({
  income: z
    .int()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '前職の支払金額', examples: [5000000] }),
  deduction: z
    .int()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '前職の社会保険料等の金額', examples: [1200000] }),
  withholding_tax_amount: z
    .int()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '前職の源泉徴収額', examples: [100000] }),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '前職の社名', examples: ['株式会社 前職'] }),
  company_address: z
    .string()
    .max(255)
    .meta({ description: '前職の事業所住所', examples: ['品川区大崎1-2-2'] }),
  retire_date: z.iso
    .date()
    .meta({
      description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
      examples: ['2022-03-31'],
    }),
})

export type ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema = z.object({
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema.exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = z.object({
  type: z
    .enum([
      'life_care_pension_insurance',
      'earthquake_non_life_insurance',
      'social_insurance',
      'other_insurance',
    ])
    .meta({
      description:
        '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
    }),
  category: z
    .enum([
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
    ])
    .meta({
      description:
        '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
      examples: ['life'],
    }),
  new_or_old: z
    .enum(['new', 'old', 'none'])
    .meta({
      description:
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    }),
  company_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['freee生命保険株式会社'],
    })
    .exactOptional(),
  kind_of_purpose: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['利差配当付終身'],
    })
    .exactOptional(),
  period: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['終身'],
    })
    .exactOptional(),
  policyholder_last_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['契約'],
    })
    .exactOptional(),
  policyholder_first_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['太郎'],
    })
    .exactOptional(),
  recipient_last_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['受取'],
    })
    .exactOptional(),
  recipient_first_name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['太郎'],
    })
    .exactOptional(),
  recipient_relationship: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['child'],
    })
    .exactOptional(),
  payment_start_date: z
    .string()
    .regex(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/)
    .nullable()
    .meta({
      description:
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      examples: ['2000-04-01'],
    })
    .exactOptional(),
  amount: z
    .int()
    .min(0)
    .max(99999999)
    .meta({ description: '保険料額', examples: [1000000] }),
  is_group_insurance: z
    .boolean()
    .nullable()
    .meta({ description: '団体保険に該当するかどうか' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = z.object({
  insurances: z.array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema).exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = z.object({
  residence_start_date: z.iso
    .date()
    .regex(/^[2-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description: '居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能',
      examples: ['2022-03-31'],
    }),
  remaining_balance_at_yearend: z
    .int()
    .min(-999999999)
    .max(999999999)
    .meta({ description: '住宅借入金等年末残高', examples: [5000000] }),
  category: z
    .enum(['general', 'qualified', 'extension', 'earthquake'])
    .meta({
      description:
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
    }),
  specific_case_type: z
    .enum([
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ])
    .meta({
      description:
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
    }),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
  housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema = z.object({
  housing_loan_deduction: z
    .int32()
    .min(0)
    .max(999999999)
    .meta({ description: '住宅借入金等特別控除', examples: [500000] })
    .exactOptional(),
  housing_loans: z
    .array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
    .meta({ description: '住宅ローン' })
    .exactOptional(),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse = z.infer<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema
>

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = z.object({
  attendance_tag: z.object({
    id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '勤怠タグID', examples: [1] }),
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    name: z.string().meta({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
    description: z.string().meta({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
    max_amount: z
      .int32()
      .min(1)
      .max(999)
      .meta({ description: '勤怠タグ回数上限', examples: [1] }),
    published: z.boolean().meta({ description: '勤怠タグ公開ステータス', examples: [true] }),
    is_employee_usable: z
      .boolean()
      .meta({ description: '対象従業員が利用可能かどうか', examples: [true] }),
  }),
  amount: z
    .int32()
    .min(0)
    .max(999)
    .meta({ description: '勤怠タグ回数', examples: [1] }),
})

export type ApiV1EmployeesAssignedAttendanceTagSerializer = z.infer<
  typeof ApiV1EmployeesAssignedAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  name: z.string().meta({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
  description: z.string().meta({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
  input_unit_mins: z
    .union([z.literal(1), z.literal(5), z.literal(10), z.literal(15), z.literal(30), z.literal(60)])
    .meta({ description: '勤怠タグ時間数入力単位（分）', examples: [15] }),
  max_mins: z
    .int32()
    .min(1)
    .max(5999)
    .meta({ description: '勤怠タグ時間数上限（分）', examples: [480] }),
  published: z.boolean().meta({ description: '勤怠タグ公開ステータス', examples: [true] }),
  is_employee_usable: z
    .boolean()
    .meta({ description: '対象従業員が利用可能かどうか', examples: [true] }),
})

export type ApiV1EmployeesAttendanceMinsTagSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = z.object({
  attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  mins: z
    .int32()
    .min(1)
    .max(5999)
    .meta({ description: '勤怠タグ時間数（分）', examples: [60] }),
})

export type ApiV1EmployeesAssignedAttendanceMinsTagSerializer = z.infer<
  typeof ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = z.object({
  attendance_tag_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  mins: z
    .int32()
    .min(1)
    .max(5999)
    .meta({ description: '勤怠タグ時間数（分）', examples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSerializerSchema = z.object({
  id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  name: z.string().meta({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
  description: z.string().meta({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
  max_amount: z
    .int32()
    .min(1)
    .max(999)
    .meta({ description: '勤怠タグ回数上限', examples: [1] }),
  published: z.boolean().meta({ description: '勤怠タグ公開ステータス', examples: [true] }),
  is_employee_usable: z
    .boolean()
    .meta({ description: '対象従業員が利用可能かどうか', examples: [true] }),
})

export type ApiV1EmployeesAttendanceTagSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = z.object({
  employee_attendance_tags: z.array(ApiV1EmployeesAttendanceTagSerializerSchema).exactOptional(),
  employee_attendance_mins_tags: z
    .array(ApiV1EmployeesAttendanceMinsTagSerializerSchema)
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagsControllerIndexResponse = z.infer<
  typeof ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema
>

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = z.object({
  employee_attendance_tags: z
    .array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema)
    .exactOptional(),
  employee_attendance_mins_tags: z
    .array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema)
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagsControllerShowResponse = z.infer<
  typeof ApiV1EmployeesAttendanceTagsControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = z.object({
  attendance_tag_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  amount: z
    .int32()
    .min(0)
    .max(999)
    .meta({ description: '勤怠タグ回数', examples: [1] }),
})

export type ApiV1EmployeesAttendanceTagUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  employee_attendance_tags: z
    .array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema)
    .meta({ description: '更新対象の勤怠タグのリスト' })
    .exactOptional(),
  employee_attendance_mins_tags: z
    .array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema)
    .meta({ description: '更新対象の勤怠時間数タグのリスト' })
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = z.object({
  employee_attendance_tags: z
    .array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema)
    .exactOptional(),
  employee_attendance_mins_tags: z
    .array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema)
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummarySchema = z.object({
  attendance_tag: z.object({
    id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '勤怠タグID', examples: [1] }),
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    name: z.string().meta({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
    description: z.string().meta({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
    max_amount: z
      .int32()
      .min(1)
      .max(999)
      .meta({ description: '勤怠タグ回数上限', examples: [1] }),
    published: z.boolean().meta({ description: '勤怠タグ公開ステータス', examples: [true] }),
    is_employee_usable: z
      .boolean()
      .meta({ description: '対象従業員が利用可能かどうか', examples: [true] }),
  }),
  amount: z
    .int32()
    .min(0)
    .max(99999)
    .meta({ description: '勤怠タグ回数', examples: [1] }),
})

export type ApiV1EmployeesAttendanceTagSummary = z.infer<
  typeof ApiV1EmployeesAttendanceTagSummarySchema
>

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = z.object({
  attendance_mins_tag: z.object({
    id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '勤怠タグID', examples: [1] }),
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    name: z.string().meta({ description: '勤怠タグ名称', examples: ['勤怠タグの名称'] }),
    description: z.string().meta({ description: '勤怠タグ備考', examples: ['勤怠タグの備考'] }),
    input_unit_mins: z
      .union([
        z.literal(1),
        z.literal(5),
        z.literal(10),
        z.literal(15),
        z.literal(30),
        z.literal(60),
      ])
      .meta({ description: '時間数入力単位（分）', examples: [15] }),
    max_mins: z
      .int32()
      .min(1)
      .max(5999)
      .meta({ description: '時間数上限（分）', examples: [180] }),
    published: z.boolean().meta({ description: '勤怠タグ公開ステータス', examples: [true] }),
    is_employee_usable: z
      .boolean()
      .meta({ description: '対象従業員が利用可能かどうか', examples: [true] }),
  }),
  mins: z
    .int32()
    .min(0)
    .max(44640)
    .meta({ description: '勤怠タグ時間数（分）', examples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagSummary = z.infer<
  typeof ApiV1EmployeesAttendanceMinsTagSummarySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = z.object({
  employee_attendance_tag_summaries: z
    .array(ApiV1EmployeesAttendanceTagSummarySchema)
    .exactOptional(),
  employee_attendance_mins_tag_summaries: z
    .array(ApiV1EmployeesAttendanceMinsTagSummarySchema)
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerShowResponse = z.infer<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = z.object({
  attendance_tag_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  amount: z
    .int32()
    .min(0)
    .max(99999)
    .meta({ description: '勤怠タグ回数', examples: [1] }),
})

export type ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = z.object({
  attendance_tag_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '勤怠タグID', examples: [1] }),
  mins: z
    .int32()
    .min(0)
    .max(44640)
    .meta({ description: '勤怠タグ時間数（分）', examples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  employee_attendance_tag_summaries: z
    .array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema)
    .meta({ description: '更新対象の勤怠タグサマリのリスト' })
    .exactOptional(),
  employee_attendance_mins_tag_summaries: z
    .array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema)
    .meta({ description: '更新対象の時間数タグサマリのリスト' })
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = z.object({
  employee_attendance_tag_summaries: z
    .array(ApiV1EmployeesAttendanceTagSummarySchema)
    .exactOptional(),
  employee_attendance_mins_tag_summaries: z
    .array(ApiV1EmployeesAttendanceMinsTagSummarySchema)
    .exactOptional(),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema
>

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = z.object({
  group_memberships: z.array(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'グループ所属ID', examples: [1] }),
      start_date: z.iso.date().meta({ description: '開始日', examples: ['2000-01-01'] }),
      end_date: z.iso
        .date()
        .nullable()
        .meta({ description: '終了日', examples: ['2020-01-01'] }),
      boss_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: '上司ID', examples: [1] })
        .exactOptional(),
      main_duty: z
        .enum(['unspecified', 'sub_duty', 'main_duty'])
        .meta({ description: '主務', examples: ['main_duty'] }),
      group_id: z.int32().meta({ description: '部門ID', examples: [10] }),
      group_code: z.string().meta({ description: '部門コード', examples: ['group2'] }),
      group_name: z.string().meta({ description: '部門名称', examples: ['営業部'] }),
      position_id: z
        .int32()
        .nullable()
        .meta({ description: '役職ID', examples: [1] })
        .exactOptional(),
      position_code: z
        .string()
        .nullable()
        .meta({ description: '役職コード', examples: ['position1'] })
        .exactOptional(),
      position_name: z
        .string()
        .nullable()
        .meta({ description: '役職名称', examples: ['部長'] })
        .exactOptional(),
    }),
  ),
  total_count: z.int32().meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1EmployeesGroupMembershipsIndexSerializer = z.infer<
  typeof ApiV1EmployeesGroupMembershipsIndexSerializerSchema
>

export const ApiV1AllowanceSerializerSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'その他手当ID' }),
  company_id: z.int32().meta({ description: '事業所ID' }),
  name: z.string().meta({ description: 'その他手当名' }),
  description: z.string().nullable().meta({ description: '説明' }).exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly', 'bonus'])
    .meta({ description: '支給タイミング' }),
  calc_type: z
    .enum(['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag'])
    .meta({ description: '計算タイプ' }),
  is_active: z.boolean().meta({ description: '表示状態' }),
  amount: z.int().nullable().meta({ description: '金額（変動手当の場合はnull）' }).exactOptional(),
  amount_source: z
    .enum(['direct', 'system_overtime_charge', 'system_deduction_charge'])
    .meta({ description: '金額ソース' }),
  is_daily_prorated: z
    .boolean()
    .meta({ description: '日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）' }),
  formula_element: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
      deprecated: true,
    })
    .exactOptional(),
  formula_element_code: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description: '計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）',
    })
    .exactOptional(),
  round_type: z
    .enum(['round', 'floor', 'ceil'])
    .nullable()
    .meta({ description: '端数処理（calc_typeがfixedの場合はnull）' })
    .exactOptional(),
  rate_multiplier: z
    .number()
    .nullable()
    .meta({
      description:
        '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
    })
    .exactOptional(),
  company_profile_custom_field_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'カスタム項目ID（calc_typeがcustomの場合のみ）' })
    .exactOptional(),
  attendance_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description: '勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）',
    })
    .exactOptional(),
  is_affect_income_tax: z.boolean().meta({ description: '所得税の計算に含める' }),
  is_affect_employment_insurance: z.boolean().meta({ description: '社会保険料の計算に含める' }),
  is_affect_labor_insurance: z.boolean().meta({ description: '労働保険料の計算に含める' }),
  is_affect_overtime_wage_base: z
    .boolean()
    .meta({ description: '割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）' }),
  is_affect_attendance_deduction_base: z
    .boolean()
    .meta({ description: '勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）' }),
  is_affect_fixed_wage: z
    .boolean()
    .meta({ description: '固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）' }),
})

export type ApiV1AllowanceSerializer = z.infer<typeof ApiV1AllowanceSerializerSchema>

export const ApiV1AllowancesIndexResponseSchema = z.object({
  allowances: z.array(ApiV1AllowanceSerializerSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1AllowancesIndexResponse = z.infer<typeof ApiV1AllowancesIndexResponseSchema>

export const ApiV1AllowanceResponseSchema = z.object({ allowance: ApiV1AllowanceSerializerSchema })

export type ApiV1AllowanceResponse = z.infer<typeof ApiV1AllowanceResponseSchema>

export const ApiV1DeductionSerializerSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '控除ID' }),
  company_id: z.int32().meta({ description: '事業所ID' }),
  name: z.string().meta({ description: '控除名' }),
  description: z.string().nullable().meta({ description: '説明' }).exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly', 'bonus'])
    .meta({ description: '控除タイミング' }),
  calc_type: z.enum(['fixed', 'attendance_day_tag']).meta({ description: '計算タイプ' }),
  is_active: z.boolean().meta({ description: '表示状態' }),
  amount: z.int().nullable().meta({ description: '金額' }),
  is_affect_income_tax: z.boolean().meta({ description: '所得税の計算に含める' }),
  attendance_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: '勤怠タグID（calc_typeがattendance_day_tagの場合のみ）' })
    .exactOptional(),
})

export type ApiV1DeductionSerializer = z.infer<typeof ApiV1DeductionSerializerSchema>

export const ApiV1DeductionsIndexResponseSchema = z.object({
  deductions: z.array(ApiV1DeductionSerializerSchema),
  total_count: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: '合計件数', examples: [1] }),
})

export type ApiV1DeductionsIndexResponse = z.infer<typeof ApiV1DeductionsIndexResponseSchema>

export const ApiV1DeductionResponseSchema = z.object({ deduction: ApiV1DeductionSerializerSchema })

export type ApiV1DeductionResponse = z.infer<typeof ApiV1DeductionResponseSchema>

export const ApiV1DeductionCreateRequestSerializerSchema = z.object({
  name: z
    .string()
    .max(240)
    .meta({
      description: '控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可',
    }),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '説明。最大255文字' })
    .exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly', 'bonus'])
    .meta({ description: '控除タイミング' }),
  calc_type: z.literal('fixed').meta({ description: '計算タイプ' }),
  amount: z
    .int()
    .min(-99999999)
    .max(99999999)
    .meta({ description: '金額。-100,000,000 より大きく 100,000,000 未満' }),
  is_affect_income_tax: z.boolean().meta({ description: '所得税の計算に含める' }),
})

export type ApiV1DeductionCreateRequestSerializer = z.infer<
  typeof ApiV1DeductionCreateRequestSerializerSchema
>

export const ApiV1DeductionsControllerCreateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '事業所ID' }),
  deduction: ApiV1DeductionCreateRequestSerializerSchema,
})

export type ApiV1DeductionsControllerCreateBody = z.infer<
  typeof ApiV1DeductionsControllerCreateBodySchema
>

export const ApiV1AllowanceCreateRequestSerializerSchema = z.object({
  name: z
    .string()
    .max(240)
    .meta({
      description:
        'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
    }),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '説明。最大255文字' })
    .exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly'])
    .meta({ description: '支給タイミング（bonus は指定不可）' }),
  calc_type: z.literal('fixed').meta({ description: '計算タイプ（fixed のみ対応）' }),
  amount_source: z.literal('direct').meta({ description: '金額ソース（direct のみ対応）' }),
  amount: z
    .int()
    .min(-99999999)
    .max(99999999)
    .meta({ description: '金額。-100,000,000 より大きく 100,000,000 未満' }),
  is_daily_prorated: z
    .boolean()
    .meta({ description: '日割り計算対象フラグ（デフォルト false）' })
    .exactOptional(),
  is_affect_income_tax: z
    .boolean()
    .meta({ description: '所得税の計算に含める（デフォルト true）' })
    .exactOptional(),
  is_affect_employment_insurance: z
    .boolean()
    .meta({ description: '社会保険料の計算に含める（デフォルト true）' })
    .exactOptional(),
  is_affect_labor_insurance: z
    .boolean()
    .meta({ description: '労働保険料の計算に含める（デフォルト true）' })
    .exactOptional(),
  is_affect_overtime_wage_base: z
    .boolean()
    .meta({ description: '割増賃金の計算に含める（デフォルト true）' })
    .exactOptional(),
  is_affect_attendance_deduction_base: z
    .boolean()
    .meta({ description: '勤怠控除の基礎に含める（デフォルト true）' })
    .exactOptional(),
  is_affect_fixed_wage: z
    .boolean()
    .meta({ description: '固定的賃金の計算に含める（デフォルト true）' })
    .exactOptional(),
})

export type ApiV1AllowanceCreateRequestSerializer = z.infer<
  typeof ApiV1AllowanceCreateRequestSerializerSchema
>

export const ApiV1AllowancesControllerCreateBodySchema = z.object({
  company_id: z.int32().min(1).max(2147483647).meta({ description: '事業所ID' }),
  allowance: ApiV1AllowanceCreateRequestSerializerSchema,
})

export type ApiV1AllowancesControllerCreateBody = z.infer<
  typeof ApiV1AllowancesControllerCreateBodySchema
>

export const ApiV1EmployeesAllowanceRuleSerializerSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '従業員手当ID' }),
  employee_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '従業員ID' }),
  allowance_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '手当ID' }),
  allowance_name: z.string().meta({ description: '手当名' }),
  amount: z
    .int()
    .nullable()
    .meta({ description: '手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）' })
    .exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly', 'bonus'])
    .meta({ description: '支給タイミング' }),
  calc_type: z
    .enum(['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag'])
    .meta({ description: '計算タイプ' }),
})

export type ApiV1EmployeesAllowanceRuleSerializer = z.infer<
  typeof ApiV1EmployeesAllowanceRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleSerializerSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '従業員控除ID' }),
  employee_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '従業員ID' }),
  deduction_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '控除ID' }),
  deduction_name: z.string().meta({ description: '控除名' }),
  amount: z.int().meta({ description: '控除の金額' }).exactOptional(),
  frequency: z
    .enum(['salary_this_month', 'salary_monthly', 'bonus'])
    .meta({ description: '控除タイミング' }),
  calc_type: z.enum(['fixed', 'attendance_day_tag']).meta({ description: '計算タイプ' }),
})

export type ApiV1EmployeesDeductionRuleSerializer = z.infer<
  typeof ApiV1EmployeesDeductionRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = z.object({
  deduction_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '控除ID', examples: [1] }),
  amount: z
    .int32()
    .min(-99999999)
    .max(99999999)
    .meta({ description: '金額（数値のみ）', examples: [30000] }),
})

export type ApiV1EmployeesDeductionRuleUpdateRequestSerializer = z.infer<
  typeof ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = z.object({
  company_id: z
    .int32()
    .min(1)
    .max(2147483647)
    .meta({ description: '事業所ID', examples: [1] }),
  year: z
    .int32()
    .min(2000)
    .max(2100)
    .meta({ description: '対象年', examples: [2024] }),
  month: z
    .int32()
    .min(1)
    .max(12)
    .meta({ description: '対象月', examples: [6] }),
  employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesDeductionRulesControllerUpdateBody = z.infer<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = z.object({
  employee_deduction_rule: ApiV1EmployeesDeductionRuleSerializerSchema.exactOptional(),
})

export type ApiV1EmployeesDeductionRulesControllerUpdateResponse = z.infer<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema
>

export const ErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ examples: [400] })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        messages: z
          .array(z.string().meta({ examples: ['リクエストの形式が不正です。'] }))
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const UnauthorizedErrorSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['ログインをしてください。'] })
    .exactOptional(),
  messages: z.string().exactOptional(),
})

export type UnauthorizedError = z.infer<typeof UnauthorizedErrorSchema>

export const ForbiddenErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ examples: [403] })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        messages: z
          .array(z.string().meta({ examples: ['アクセス権限がありません。'] }))
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ForbiddenError = z.infer<typeof ForbiddenErrorSchema>

export const AccessDeniedErrorSchema = z.object({
  error: z
    .string()
    .meta({ examples: ['access_denied'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['アクセスする権限がありません'] })
    .exactOptional(),
  code: z
    .string()
    .meta({ examples: ['expired_access_token'] })
    .exactOptional(),
})

export type AccessDeniedError = z.infer<typeof AccessDeniedErrorSchema>

export const NotfoundErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ examples: [404] })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        type: z
          .string()
          .meta({ examples: ['not_found'] })
          .exactOptional(),
        messages: z
          .array(z.string().meta({ examples: ['存在しないか既に削除されたレコードです。'] }))
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type NotfoundError = z.infer<typeof NotfoundErrorSchema>

export const InternalServerErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ examples: [500] })
    .exactOptional(),
  errors: z
    .array(
      z.object({
        type: z
          .string()
          .meta({ examples: ['internal_server_error'] })
          .exactOptional(),
        messages: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'エラーが発生しました。再試行しても解消しない場合は、サポートセンターまでご連絡ください。',
                ],
              }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const BearerSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }

export const getApiV1UsersMeHandler = defineHandler({ response: ApiV1UsersMeSerializerSchema })

export const getApiV1CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    with_no_payroll_calculation: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(ApiV1CompaniesEmployeeSerializerSchema),
})

export const getApiV1EmployeesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    with_no_payroll_calculation: z.stringbool().default(false).exactOptional(),
  }),
  response: ApiV1EmployeesIndexSerializerSchema,
})

export const postApiV1EmployeesHandler = defineHandler({
  json: ApiV1EmployeesControllerCreateBodySchema,
  response: ApiV1EmployeesControllerCreateResponseSchema,
})

export const getApiV1EmployeesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1EmployeesControllerShowResponseSchema,
})

export const putApiV1EmployeesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesControllerUpdateBodySchema,
  response: ApiV1EmployeesControllerUpdateResponseSchema,
})

export const deleteApiV1EmployeesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1EmployeesProfileRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesProfileRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  response: ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  json: ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdDependentRulesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
})

export const putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema,
  response: ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  response: ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  json: ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: z.object({
    employee_allowance_rules: z.array(ApiV1EmployeesAllowanceRuleSerializerSchema),
  }),
})

export const putApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    year: z
      .int32()
      .min(2000)
      .max(2100)
      .meta({ description: '対象年', examples: [2024] }),
    month: z
      .int32()
      .min(1)
      .max(12)
      .meta({ description: '対象月', examples: [6] }),
    employee_allowance_rule: z.object({
      allowance_id: z
        .int32()
        .min(1)
        .max(2147483647)
        .meta({ description: '手当ID', examples: [1] }),
      amount: z
        .int32()
        .min(-99999999)
        .max(99999999)
        .meta({ description: '金額（数値のみ）', examples: [30000] }),
    }),
  }),
  response: z.object({
    employee_allowance_rule: ApiV1EmployeesAllowanceRuleSerializerSchema.exactOptional(),
  }),
})

export const deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: z.object({
    employee_deduction_rules: z.array(ApiV1EmployeesDeductionRuleSerializerSchema),
  }),
})

export const putApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  json: ApiV1EmployeesDeductionRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
})

export const deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  response: ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
})

export const getApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: z.union([
    ApiV1EmployeesWorkRecordSerializerSchema,
    LegacyApiV1EmployeesWorkRecordSerializerSchema,
  ]),
})

export const putApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  }),
  json: z.union([
    ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ]),
  response: ApiV1EmployeesWorkRecordSerializerSchema,
})

export const deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2147483647),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    work_records: z.stringbool().exactOptional(),
  }),
  response: ApiV1EmployeesWorkRecordSummarySerializerSchema,
})

export const putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  json: ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema,
  response: ApiV1EmployeesWorkRecordSummarySerializerSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    from_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    to_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
})

export const postApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeesTimeClocksControllerCreateBodySchema,
  response: ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1EmployeesTimeClocksControllerShowResponseSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
  }),
  response: ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
})

export const getApiV1EmployeesEmployeeIdSpecialHolidaysHandler = defineHandler({
  param: z.object({
    employee_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    start_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
  }),
  response: z.object({
    employee_special_holidays: z
      .array(
        z.object({
          id: z
            .int32()
            .min(1)
            .max(2147483647)
            .meta({ description: '特別休暇付与ID', examples: [1] })
            .exactOptional(),
          company_id: z
            .int32()
            .min(1)
            .max(2147483647)
            .meta({ description: '事業所ID', examples: [1] })
            .exactOptional(),
          employee_id: z
            .int32()
            .min(1)
            .max(2147483647)
            .meta({ description: '従業員ID', examples: [1] })
            .exactOptional(),
          special_holiday_setting_id: z
            .int32()
            .min(1)
            .max(2147483647)
            .meta({ description: '特別休暇設定ID', examples: [1] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: '特別休暇名称', examples: ['育休'] })
            .exactOptional(),
          type_name: z
            .string()
            .meta({ description: '特別休暇・休業休職種別名', examples: ['育児休業日'] })
            .exactOptional(),
          paid_type: z
            .enum(['paid', 'unpaid'])
            .meta({ description: '有給・無給区分（paid: 有給、unpaid: 無休）', examples: ['paid'] })
            .exactOptional(),
          attendance_rate_calc_type: z
            .enum(['in_workdays', 'not_in_workdays', 'not_in_total_workdays'])
            .meta({
              description:
                '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
              examples: ['in_workdays'],
            })
            .exactOptional(),
          usage_day: z
            .enum(['full', 'half', 'hour'])
            .meta({
              description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
              examples: ['half'],
            })
            .exactOptional(),
          valid_date_from: z.iso
            .date()
            .meta({ description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)' })
            .exactOptional(),
          valid_date_to: z.iso
            .date()
            .meta({ description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)' })
            .exactOptional(),
          days: z
            .int32()
            .min(0)
            .max(2147483647)
            .meta({ description: '付与日数', examples: [2] })
            .exactOptional(),
          used: z
            .float32()
            .min(0)
            .max(999999999.9999)
            .meta({ description: '使用数', examples: [0.5] })
            .exactOptional(),
          num_days_and_hours_used: z
            .object({
              days: z
                .float32()
                .meta({ description: '日数', examples: [0.5] })
                .exactOptional(),
              hours: z
                .int32()
                .meta({ description: '時間数', examples: [0] })
                .exactOptional(),
            })
            .meta({ description: '使用日数・時間数' })
            .exactOptional(),
          left: z
            .float32()
            .min(0)
            .max(999999999.9999)
            .meta({ description: '残数', examples: [1.5] })
            .exactOptional(),
          num_days_and_hours_left: z
            .object({
              days: z
                .float32()
                .meta({ description: '日数', examples: [1.5] })
                .exactOptional(),
              hours: z
                .int32()
                .meta({ description: '時間数', examples: [0] })
                .exactOptional(),
            })
            .meta({ description: '残日数・時間数' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2000).max(2100),
      )
      .meta({ examples: [2021] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(12),
      )
      .meta({ examples: [1] }),
  }),
  json: ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema,
  response: ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  }),
  json: ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema,
  response: ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
})

export const getApiV1SalariesEmployeePayrollStatementsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
})

export const getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
})

export const putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID', examples: [1] }),
    year: z
      .int()
      .min(2000)
      .max(2100)
      .meta({ description: '更新対象の年', examples: [2024] }),
    month: z
      .int()
      .min(1)
      .max(12)
      .meta({ description: '更新対象の月', examples: [10] }),
    remark: z.object({
      body: z
        .string()
        .max(500)
        .meta({ description: '備考本文（500 文字以内）', examples: ['備考の本文'] }),
    }),
  }),
  response: z.object({
    employee_payroll_statement_remark: z.object({
      id: z.int().meta({ description: '給与明細備考ID' }),
      employee_payroll_statement_id: z.int().meta({ description: '給与明細ID' }),
      body: z.string().meta({ description: '備考本文' }),
    }),
  }),
})

export const getApiV1BonusesEmployeePayrollStatementsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
})

export const getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(12),
    ),
  }),
  response: ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
})

export const getApiV1EmployeeGroupMembershipsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    base_date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    with_no_payroll_calculation: z.stringbool().default(false).exactOptional(),
    employee_ids: z.string().max(8192).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
})

export const getApiV1EmployeesEmployeeIdGroupMembershipsHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    base_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
})

export const getApiV1GroupsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1GroupsIndexResponseSchema,
})

export const postApiV1GroupsHandler = defineHandler({
  json: ApiV1GroupCreateRequestSchema,
  response: ApiV1GroupResponseSchema,
})

export const putApiV1GroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1GroupUpdateRequestSchema,
  response: ApiV1GroupResponseSchema,
})

export const deleteApiV1GroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const getApiV1AllowancesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    frequency: z.enum(['salary', 'salary_monthly', 'salary_this_month', 'bonus']).exactOptional(),
    is_active: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ApiV1AllowancesIndexResponseSchema,
})

export const postApiV1AllowancesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1AllowancesControllerCreateBodySchema,
  response: ApiV1AllowanceResponseSchema,
})

export const getApiV1AllowancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1AllowanceResponseSchema,
})

export const getApiV1DeductionsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    frequency: z.enum(['salary', 'salary_monthly', 'salary_this_month', 'bonus']).exactOptional(),
    is_active: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ApiV1DeductionsIndexResponseSchema,
})

export const postApiV1DeductionsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1DeductionsControllerCreateBodySchema,
  response: ApiV1DeductionResponseSchema,
})

export const getApiV1DeductionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1DeductionResponseSchema,
})

export const getApiV1PositionsHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1PositionIndexResponseSchema,
})

export const postApiV1PositionsHandler = defineHandler({
  json: ApiV1PositionRequestSchema,
  response: ApiV1PositionResponseSchema,
})

export const putApiV1PositionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1PositionRequestSchema,
  response: ApiV1PositionResponseSchema,
})

export const deleteApiV1PositionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const getApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({ examples: ['in_progress'] })
      .exactOptional(),
    application_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    approver_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    applicant_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    passed_auto_check: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1MonthlyAttendanceIndexResponseSchema,
})

export const postApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  json: ApiV1MonthlyAttendanceCreateRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const getApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const putApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1MonthlyAttendanceUpdateRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const getApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({ examples: ['in_progress'] })
      .exactOptional(),
    application_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    approver_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    applicant_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    passed_auto_check: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    work_times: z.array(ApiV1WorkTimeIndexResponseParamsSchema),
    total_count: z
      .int32()
      .min(0)
      .max(2147483647)
      .meta({ description: '合計件数', examples: [1] }),
  }),
})

export const postApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  json: z.object({
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '事業所ID（必須）', examples: [1] }),
    target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .meta({ description: '対象日（必須）' }),
    clear_work_time: z
      .boolean()
      .default(false)
      .meta({
        description:
          'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
      })
      .exactOptional(),
    work_records: z.array(z.unknown()).meta({ description: '勤務時間のリスト' }).exactOptional(),
    lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }).exactOptional(),
    early_leaving_mins: z.int32().meta({ description: '早退分の時間（分単位）' }).exactOptional(),
    break_records: z.array(z.unknown()).meta({ description: '休憩時間のリスト' }).exactOptional(),
    comment: z
      .string()
      .max(255)
      .meta({ description: '申請理由', examples: ['申請理由'] })
      .exactOptional(),
    approval_flow_route_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '申請経路ID（必須）', examples: [1] }),
    approver_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '承認者のユーザーID', examples: [1] })
      .exactOptional(),
  }),
  response: z.object({ work_time: ApiV1WorkTimeResponseParamsSchema }),
})

export const getApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const putApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const deleteApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsWorkTimesIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const getApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({ examples: ['in_progress'] })
      .exactOptional(),
    application_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    approver_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    applicant_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    passed_auto_check: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1PaidHolidayIndexResponseSchema,
})

export const postApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  json: z.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  response: ApiV1PaidHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1PaidHolidayResponseSchema,
})

export const putApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  response: ApiV1PaidHolidayResponseSchema,
})

export const deleteApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1PaidHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({ examples: ['in_progress'] })
      .exactOptional(),
    application_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    approver_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    applicant_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    passed_auto_check: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1specialHolidayIndexResponseSchema,
})

export const postApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  json: ApiV1specialHolidayRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1specialHolidayResponseSchema,
})

export const putApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1specialHolidayRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    status: z
      .enum(['draft', 'in_progress', 'approved', 'feedback'])
      .meta({ examples: ['in_progress'] })
      .exactOptional(),
    application_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_issue_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    approver_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    applicant_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    start_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_target_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    passed_auto_check: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: ApiV1OvertimeWorkIndexResponseSchema,
})

export const postApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  json: ApiV1OvertimeWorkRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1OvertimeWorkResponseSchema,
})

export const putApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1OvertimeWorkRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const deleteApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksSettingHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    date: z.string(),
  }),
  response: z.object({
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '所定出勤時刻', examples: ['12:00'] })
      .exactOptional(),
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '所定退勤時刻', examples: ['23:59'] })
      .exactOptional(),
    should_reflect_in_work_record: z
      .boolean()
      .meta({ description: '勤務カレンダーに反映するかどうか', examples: [true] }),
    early_work_mins_unit: z
      .array(z.int().meta({ examples: [[0, 15, 30, 45]] }))
      .meta({ description: '早出に指定できる分の単位' })
      .exactOptional(),
    overtime_work_mins_unit: z
      .array(z.int().meta({ examples: [[0, 30]] }))
      .meta({ description: '残業に指定できる分の単位' })
      .exactOptional(),
  }),
})

export const getApiV1ApprovalFlowRoutesHandler = defineHandler({
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    included_user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2147483647),
      )
      .exactOptional(),
    usage: z.enum(['AttendanceWorkflow', 'PersonalDataWorkflow']).exactOptional(),
  }),
  response: ApiV1ApprovalFlowRoutesIndexResponseSchema,
})

export const getApiV1ApprovalFlowRoutesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1ApprovalFlowRouteResponseSchema,
})

export const getApiV1YearendAdjustmentsYearEmployeesHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
})

export const getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
})

export const putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
})

export const putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
})

export const putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
})

export const putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
})

export const putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})

export const putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .int32()
      .min(1)
      .max(2147483647)
      .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
    housing_loan_deduction: z
      .int32()
      .min(0)
      .max(999999999)
      .meta({ description: '住宅借入金等特別控除（必須）', examples: [1] }),
  }),
  response: z.object({
    housing_loan_deduction: z
      .int32()
      .min(0)
      .max(999999999)
      .meta({ description: '住宅借入金等特別控除', examples: [1] })
      .exactOptional(),
    housing_loans: z
      .array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
      .meta({ description: '住宅ローン' })
      .exactOptional(),
  }),
})

export const postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
})

export const putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(2000).max(2100),
    ),
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({
    company_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
})
