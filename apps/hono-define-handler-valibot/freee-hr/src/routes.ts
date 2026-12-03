import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiV1EmployeeUpdateRequestSerializerSchema = v.object({
  num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      ),
      v.metadata({ examples: ['A-001'] }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
      ),
      v.metadata({ examples: ['山田 太郎'] }),
    ),
  ),
  base_pension_num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description('基礎年金番号 数値文字列10桁固定長 例: 1111111111'),
      v.metadata({ examples: ['1111111111'] }),
    ),
  ),
  employment_insurance_reference_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(11)),
      v.description(
        '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
      ),
      v.metadata({ examples: ['11111111111'] }),
    ),
  ),
  birth_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('生年月日 null不可'),
    v.metadata({ examples: ['2000-01-01'] }),
  ),
  entry_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('入社日 null不可'),
    v.metadata({ examples: ['2021-04-01'] }),
  ),
  retire_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
      ),
      v.metadata({ examples: ['2022-03-31'] }),
    ),
  ),
  company_reference_date_rule_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description(
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
      ),
      v.metadata({ examples: ['当月締め翌月払い'] }),
    ),
  ),
})

export type ApiV1EmployeeUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('項目名')),
    time: v.pipe(v.string(), v.description('時間')),
    amount: v.pipe(v.string(), v.description('控除額')),
  }),
)

export type ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer = v.InferOutput<
  typeof ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('項目名')),
    amount: v.pipe(v.string(), v.description('金額')),
  }),
)

export type ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer = v.InferOutput<
  typeof ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('項目名'), v.metadata({ examples: ['時間外労働'] })),
    time: v.pipe(
      v.nullable(v.string()),
      v.description('時間(単位: 分)。固定残業代の場合、nullになります。'),
      v.metadata({ examples: ['60.0'] }),
    ),
    amount: v.pipe(v.string(), v.description('手当金額'), v.metadata({ examples: ['1000.0'] })),
    code: v.pipe(
      v.nullable(v.string()),
      v.description('コード（事業所毎に設定可能な小文字英数最大10桁のコード）'),
      v.metadata({ examples: ['12345abcde'] }),
    ),
  }),
)

export type ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer = v.InferOutput<
  typeof ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema
>

export const ApiV1EmployeeCreateRequestSerializerSchema = v.object({
  num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      ),
      v.metadata({ examples: ['A-001'] }),
    ),
  ),
  working_hours_system_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description(
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      ),
      v.metadata({ examples: ['固定'] }),
    ),
  ),
  company_reference_date_rule_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description(
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      ),
      v.metadata({ examples: ['15日締め（当月25日払い）'] }),
    ),
  ),
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    ),
    v.metadata({ examples: ['山田'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    ),
    v.metadata({ examples: ['太郎'] }),
  ),
  last_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓カナ（必須）'),
    v.metadata({ examples: ['ヤマダ'] }),
  ),
  first_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名カナ（必須）'),
    v.metadata({ examples: ['タロウ'] }),
  ),
  birth_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('生年月日（必須）'),
    v.metadata({ examples: ['2000-01-01'] }),
  ),
  entry_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('入社日（必須）'),
    v.metadata({ examples: ['2021-04-01'] }),
  ),
  pay_calc_type: v.optional(
    v.pipe(
      v.picklist(['monthly', 'daily', 'hourly']),
      v.description(
        '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      ),
      v.metadata({ examples: ['monthly'] }),
    ),
  ),
  pay_amount: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(99999999),
      ),
      v.description(
        '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      ),
      v.metadata({ examples: [220000] }),
    ),
  ),
  gender: v.optional(
    v.pipe(
      v.picklist(['unselected', 'male', 'female']),
      v.description(
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      ),
      v.metadata({ examples: ['male'] }),
    ),
  ),
  married: v.optional(v.pipe(v.boolean(), v.description('配偶者の有無（デフォルト: false）'))),
  no_payroll_calculation: v.pipe(
    v.optional(v.boolean(), false),
    v.description('給与計算対象外の従業員情報を作成する場合はtrueを指定します'),
    v.metadata({ examples: [true] }),
  ),
})

export type ApiV1EmployeeCreateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeCreateRequestSerializerSchema
>

export const ApiV1GroupMembershipSerializerSchema = v.partial(
  v.object({
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('開始日'),
      v.metadata({ examples: ['2000-01-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('終了日'),
      v.metadata({ examples: ['2020-01-01'] }),
    ),
    boss_id: v.pipe(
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
      v.description('上司ID'),
      v.metadata({ examples: [1] }),
    ),
    main_duty: v.pipe(
      v.picklist(['unspecified', 'sub_duty', 'main_duty']),
      v.description('主務'),
      v.metadata({ examples: ['main_duty'] }),
    ),
    group_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('部門ID'),
      v.metadata({ examples: [10] }),
    ),
    group_code: v.pipe(
      v.string(),
      v.description('部門コード'),
      v.metadata({ examples: ['group2'] }),
    ),
    group_name: v.pipe(v.string(), v.description('部門名称'), v.metadata({ examples: ['営業部'] })),
    level: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('部門階層レベル'),
      v.metadata({ examples: [2] }),
    ),
    position_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('役職ID'),
      v.metadata({ examples: [1] }),
    ),
    position_code: v.pipe(
      v.nullable(v.string()),
      v.description('役職コード'),
      v.metadata({ examples: ['position1'] }),
    ),
    position_name: v.pipe(
      v.nullable(v.string()),
      v.description('役職名称'),
      v.metadata({ examples: ['部長'] }),
    ),
    parent_group_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('親部門ID'),
      v.metadata({ examples: [1] }),
    ),
    parent_group_code: v.pipe(
      v.nullable(v.string()),
      v.description('親部門コード'),
      v.metadata({ examples: ['group1'] }),
    ),
    parent_group_name: v.pipe(
      v.nullable(v.string()),
      v.description('親部門名称'),
      v.metadata({ examples: ['営業統括'] }),
    ),
  }),
)

export type ApiV1GroupMembershipSerializer = v.InferOutput<
  typeof ApiV1GroupMembershipSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('給与明細ID'),
    ),
    company_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('事業所ID'),
    ),
    employee_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    employee_name: v.pipe(v.string(), v.description('従業員の姓名')),
    employee_display_name: v.pipe(v.string(), v.description('従業員の表示名')),
    employee_num: v.pipe(v.string(), v.description('従業員番号')),
    pay_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('支払日'),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('給与計算開始日（固定給）'),
    ),
    closing_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('給与計算締日（固定給）'),
    ),
    variable_pay_start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間'),
    ),
    variable_pay_closing_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('給与計算締日（変動給）'),
    ),
    fixed: v.pipe(v.boolean(), v.description('給与明細が確定されているかどうか')),
    calc_status: v.pipe(
      v.string(),
      v.description(
        '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
      ),
    ),
    calculated_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('計算状況ステータスの更新日'),
    ),
    pay_calc_type: v.pipe(
      v.picklist(['monthly', 'daily', 'hourly', '']),
      v.description('給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中'),
      v.metadata({ examples: ['monthly'] }),
    ),
    board_member_remuneration_amount: v.pipe(v.nullable(v.string()), v.description('役員報酬')),
    basic_pay_amount: v.pipe(v.nullable(v.string()), v.description('基本給')),
    work_days: v.pipe(v.nullable(v.string()), v.description('労働日数')),
    normal_work_time: v.pipe(
      v.nullable(v.string()),
      v.description('労働時間のうち、所定労働時間に該当するもの'),
    ),
    normal_work_days: v.pipe(v.nullable(v.string()), v.description('所定労働出勤日数')),
    work_mins_by_paid_holiday: v.pipe(v.nullable(v.string()), v.description('有給休暇時間数')),
    num_paid_holidays: v.pipe(v.nullable(v.string()), v.description('有給日数')),
    is_board_member: v.pipe(v.boolean(), v.description('役員かどうか')),
    total_attendance_deduction_amount: v.pipe(
      v.nullable(v.string()),
      v.description('勤怠控除額合計'),
    ),
    total_allowance_amount: v.pipe(v.nullable(v.string()), v.description('支給手当額合計')),
    total_deduction_amount: v.pipe(v.nullable(v.string()), v.description('控除額合計')),
    total_deduction_employer_share: v.pipe(
      v.nullable(v.string()),
      v.description('法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）'),
    ),
    net_payment_amount: v.pipe(v.nullable(v.string()), v.description('差引支給額(手取り額)')),
    gross_payment_amount: v.pipe(v.nullable(v.string()), v.description('総支給額(額面)')),
    total_worked_days_count: v.pipe(
      v.nullable(v.string()),
      v.description('平日と休日の合計労働日数（日給用）'),
    ),
    total_taxable_payment_amount: v.pipe(v.nullable(v.string()), v.description('課税対象支給額')),
    total_expense_amount: v.pipe(v.nullable(v.string()), v.description('総経費精算額')),
    total_transfer_amount: v.pipe(v.nullable(v.string()), v.description('総振込額')),
    total_annual_payment_amount: v.pipe(v.nullable(v.string()), v.description('課税支給累計額')),
    payments: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema),
      v.description('支給項目（基本給、残業代、通勤手当等）'),
    ),
    deductions: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema),
      v.description('控除項目（健康保険、厚生年金、雇用保険等）'),
    ),
    deductions_employer_share: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema),
      v.description('法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）'),
    ),
    attendances: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema),
      v.description('勤怠控除項目（遅刻早退控除、欠勤控除等）'),
    ),
    overtime_pays: v.pipe(
      v.nullable(v.array(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema)),
      v.description('時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)'),
    ),
    remark: v.pipe(v.nullable(v.string()), v.description('備考')),
  }),
)

export type ApiV1SalariesEmployeePayrollStatementSerializer = v.InferOutput<
  typeof ApiV1SalariesEmployeePayrollStatementSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('給与明細備考ID'),
    ),
    employee_payroll_statement_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('給与明細ID'),
    ),
    body: v.pipe(v.string(), v.description('備考本文')),
  }),
)

export type ApiV1SalariesEmployeePayrollStatementRemarkSerializer = v.InferOutput<
  typeof ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema
>

export const ApiV1HolidaysAndHoursSerializerSchema = v.partial(
  v.object({
    days: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('日数 0.5は半休を表す'),
    ),
    hours: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('時間数'),
    ),
  }),
)

export type ApiV1HolidaysAndHoursSerializer = v.InferOutput<
  typeof ApiV1HolidaysAndHoursSerializerSchema
>

export const ApiV1EmployeesProfileRuleSerializerSchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      company_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('事業所ID'),
      ),
      employee_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('従業員ID'),
      ),
      last_name: v.pipe(v.string(), v.description('姓')),
      first_name: v.pipe(v.string(), v.description('名')),
      last_name_kana: v.pipe(v.string(), v.description('姓カナ')),
      first_name_kana: v.pipe(v.string(), v.description('名カナ')),
      zipcode1: v.pipe(
        v.nullable(v.string()),
        v.description('住民票住所の郵便番号1'),
        v.metadata({ examples: ['000'] }),
      ),
      zipcode2: v.pipe(
        v.nullable(v.string()),
        v.description('住民票住所の郵便番号2'),
        v.metadata({ examples: ['0000'] }),
      ),
      prefecture_code: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46))),
        v.description(
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        ),
        v.metadata({ examples: [4] }),
      ),
      address: v.pipe(v.nullable(v.string()), v.description('住民票住所の市区町村以降の住所')),
      address_kana: v.pipe(v.string(), v.description('住民票住所の市区町村以降の住所カナ')),
      phone1: v.pipe(
        v.nullable(v.string()),
        v.description('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
        v.metadata({ examples: ['000'] }),
      ),
      phone2: v.pipe(
        v.nullable(v.string()),
        v.description('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
        v.metadata({ examples: ['0000'] }),
      ),
      phone3: v.pipe(
        v.nullable(v.string()),
        v.description('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
        v.metadata({ examples: ['0000'] }),
      ),
      residential_zipcode1: v.pipe(
        v.nullable(v.string()),
        v.description('現住所の郵便番号１'),
        v.metadata({ examples: ['000'] }),
      ),
      residential_zipcode2: v.pipe(
        v.nullable(v.string()),
        v.description('現住所の郵便番号２'),
        v.metadata({ examples: ['0000'] }),
      ),
      residential_prefecture_code: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46))),
        v.description(
          '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        ),
        v.metadata({ examples: [4] }),
      ),
      residential_address: v.pipe(v.nullable(v.string()), v.description('現住所の住所')),
      residential_address_kana: v.pipe(v.nullable(v.string()), v.description('現住所の住所カナ')),
      employment_type: v.pipe(
        v.nullable(v.string()),
        v.description(
          '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
        ),
      ),
      title: v.pipe(v.nullable(v.string()), v.description('肩書')),
      gender: v.pipe(
        v.picklist(['unselected', 'male', 'female']),
        v.description('性別　unselected: 未選択, male: 男性, female: 女性'),
        v.metadata({ examples: ['male'] }),
      ),
      married: v.pipe(v.boolean(), v.description('配偶者の有無')),
      is_working_student: v.pipe(v.boolean(), v.description('勤労学生かどうか')),
      widow_type: v.pipe(
        v.string(),
        v.description(
          '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
        ),
      ),
      disability_type: v.pipe(
        v.string(),
        v.description('障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者'),
      ),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('メールアドレス'),
        v.metadata({ examples: ['test@example.com'] }),
      ),
      householder_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('世帯主の名前 世帯主の続柄がmyselfの場合は空白'),
        v.metadata({ examples: ['山田 吾郎'] }),
      ),
      householder: v.pipe(
        v.nullable(
          v.picklist([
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
          ]),
        ),
        v.description(
          '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
        ),
        v.metadata({ examples: ['father'] }),
      ),
    }),
  ),
)

export type ApiV1EmployeesProfileRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesProfileRuleSerializerSchema
>

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('健康保険ルールID'),
      ),
      company_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('事業所ID'),
      ),
      employee_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('従業員ID'),
      ),
      entried: v.pipe(v.boolean(), v.description('健康保険に加入しているかどうか')),
      health_insurance_salary_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('給与計算時の健康保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      health_insurance_bonus_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('賞与計算時の健康保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      health_insurance_qualification_required: v.pipe(
        v.boolean(),
        v.description('健康保険の資格確認書の発行が必要かどうか'),
      ),
      manual_health_insurance_amount_of_employee_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('給与計算時の健康保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [8888] }),
      ),
      manual_health_insurance_amount_of_employee_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('賞与計算時の健康保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [7777] }),
      ),
      manual_health_insurance_amount_of_company_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('給与計算時の健康保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [6666.0001] }),
      ),
      manual_health_insurance_amount_of_company_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('賞与計算時の健康保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [5555.0001] }),
      ),
      care_insurance_salary_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('給与計算時の介護保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      care_insurance_bonus_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('賞与計算時の介護保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      manual_care_insurance_amount_of_employee_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('給与計算時の介護保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [4444] }),
      ),
      manual_care_insurance_amount_of_employee_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('賞与計算時の介護保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [3333] }),
      ),
      manual_care_insurance_amount_of_company_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('給与計算時の介護保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [2222.0001] }),
      ),
      manual_care_insurance_amount_of_company_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('賞与計算時の介護保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [1111.0001] }),
      ),
      child_support_fund_salary_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('給与計算時の子ども・子育て支援金の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      child_support_fund_bonus_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('賞与計算時の子ども・子育て支援金の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      manual_child_support_fund_amount_of_employee_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [4000] }),
      ),
      manual_child_support_fund_amount_of_employee_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [3000] }),
      ),
      manual_child_support_fund_amount_of_company_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
        v.metadata({ examples: [2000.0001] }),
      ),
      manual_child_support_fund_amount_of_company_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
        v.metadata({ examples: [1000.0001] }),
      ),
      reference_num: v.pipe(v.nullable(v.string()), v.description('健康保険の被保険者整理番号')),
      standard_monthly_remuneration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('標準報酬月額'),
      ),
    }),
  ),
)

export type ApiV1EmployeesHealthInsuranceRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesHealthInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      child_allowance_contribution_bonus_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('賞与計算時の子ども・子育て拠出金の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      child_allowance_contribution_salary_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('給与計算時の子ども・子育て拠出金の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      company_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('事業所ID'),
      ),
      employee_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('従業員ID'),
      ),
      entried: v.pipe(v.boolean(), v.description('厚生年金保険に加入しているかどうか')),
      manual_child_allowance_contribution_amount_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('賞与計算時の子ども・子育て拠出金の直接指定金額'),
        v.metadata({ examples: [111.0001] }),
      ),
      manual_child_allowance_contribution_amount_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('給与計算時の子ども・子育て拠出金の直接指定金額'),
        v.metadata({ examples: [222.0001] }),
      ),
      manual_welfare_pension_insurance_amount_of_company_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('賞与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [333.0001] }),
      ),
      manual_welfare_pension_insurance_amount_of_company_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-999999999.9999),
            v.maxValue(999999999.9999),
          ),
        ),
        v.description('給与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
        v.metadata({ examples: [444.0001] }),
      ),
      manual_welfare_pension_insurance_amount_of_employee_bonus: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [555] }),
      ),
      manual_welfare_pension_insurance_amount_of_employee_salary: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-999999999),
            v.maxValue(999999999),
          ),
        ),
        v.description('給与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
        v.metadata({ examples: [666] }),
      ),
      reference_num: v.pipe(
        v.nullable(v.string()),
        v.description('厚生年金保険の被保険者整理番号'),
      ),
      standard_monthly_remuneration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('標準報酬月額'),
      ),
      welfare_pension_insurance_bonus_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('賞与計算時の厚生年金保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
      welfare_pension_insurance_salary_calc_type: v.pipe(
        v.picklist(['auto', 'manual']),
        v.description('給与計算時の厚生年金保険料の計算方法'),
        v.metadata({ examples: ['manual'] }),
      ),
    }),
  ),
)

export type ApiV1EmployeesWelfarePensionInsuranceRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesDependentRuleSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('家族情報ルールID'),
    ),
    company_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('事業所ID'),
    ),
    employee_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    last_name: v.pipe(v.string(), v.description('姓')),
    first_name: v.pipe(v.string(), v.description('名')),
    last_name_kana: v.pipe(v.nullable(v.string()), v.description('姓カナ')),
    first_name_kana: v.pipe(v.nullable(v.string()), v.description('名カナ')),
    gender: v.pipe(
      v.picklist(['unselected', 'male', 'female']),
      v.description('性別　unselected: 未選択, male: 男性, female: 女性'),
    ),
    relationship: v.pipe(
      v.string(),
      v.description(
        '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      ),
    ),
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('生年月日'),
    ),
    residence_type: v.pipe(
      v.string(),
      v.description('同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)'),
    ),
    zipcode1: v.pipe(v.nullable(v.string()), v.description('住民票住所の郵便番号1')),
    zipcode2: v.pipe(v.nullable(v.string()), v.description('住民票住所の郵便番号2')),
    prefecture_code: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46))),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      ),
      v.metadata({ examples: [4] }),
    ),
    address: v.pipe(v.nullable(v.string()), v.description('住民票住所の市区町村以降の住所')),
    address_kana: v.pipe(
      v.nullable(v.string()),
      v.description('住民票住所の市区町村以降の住所カナ'),
    ),
    base_pension_num: v.pipe(v.nullable(v.string()), v.description('基礎年金番号')),
    income: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('年間所得'),
    ),
    annual_revenue: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('年間収入'),
    ),
    disability_type: v.pipe(
      v.string(),
      v.description('障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者'),
    ),
    occupation: v.pipe(v.nullable(v.string()), v.description('職業')),
    annual_remittance_amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('一年間の送金額'),
    ),
    employment_insurance_receive_status: v.pipe(
      v.nullable(
        v.picklist([
          'unselected',
          'receiving_employment_insurance',
          'not_receiving_employment_insurance',
          'pending_employment_insurance',
        ]),
      ),
      v.description(
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
      ),
    ),
    employment_insurance_receives_from: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      ),
    ),
    health_insurance_qualification_required: v.pipe(
      v.boolean(),
      v.description('健康保険の資格確認書の発行が必要かどうか'),
    ),
    phone_type: v.pipe(
      v.nullable(v.picklist(['unselected', 'home', 'office', 'mobile', 'other'])),
      v.description(
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
      ),
    ),
    phone1: v.pipe(
      v.nullable(v.string()),
      v.description('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
      v.metadata({ examples: ['000'] }),
    ),
    phone2: v.pipe(
      v.nullable(v.string()),
      v.description('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
    phone3: v.pipe(
      v.nullable(v.string()),
      v.description('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
    social_insurance_and_tax_dependent: v.pipe(
      v.string(),
      v.description(
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
      ),
    ),
    social_insurance_dependent_acquisition_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('社会保険の扶養加入日'),
    ),
    social_insurance_dependent_acquisition_reason: v.pipe(
      v.picklist([
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ]),
      v.description(
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
      ),
    ),
    social_insurance_other_dependent_acquisition_reason: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('社会保険のその他の扶養加入理由'),
    ),
    social_insurance_dependent_disqualification_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('社会保険の扶養喪失日'),
    ),
    social_insurance_dependent_disqualification_reason: v.pipe(
      v.picklist([
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ]),
      v.description(
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
      ),
    ),
    social_insurance_other_dependent_disqualification_reason: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('社会保険のその他の扶養喪失理由'),
    ),
    tax_dependent_acquisition_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('税扶養の加入日'),
    ),
    tax_dependent_acquisition_reason: v.pipe(
      v.picklist([
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ]),
      v.description(
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
      ),
    ),
    tax_other_dependent_acquisition_reason: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('税扶養のその他の加入理由'),
    ),
    tax_dependent_disqualification_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('税扶養の喪失日'),
    ),
    tax_dependent_disqualification_reason: v.pipe(
      v.picklist([
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ]),
      v.description(
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
      ),
    ),
    tax_other_dependent_disqualification_reason: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('税扶養のその他の喪失理由'),
    ),
    non_resident_dependents_reason: v.pipe(
      v.picklist([
        'none',
        'over_16_to_under_30_or_over_70',
        'study_abroad',
        'handicapped',
        'over_38_man',
      ]),
      v.description(
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
      ),
    ),
  }),
)

export type ApiV1EmployeesDependentRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesDependentRuleSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleSerializerSchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('銀行口座ルールID'),
      ),
      company_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('事業所ID'),
      ),
      employee_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('従業員ID'),
      ),
      bank_name: v.pipe(v.nullable(v.string()), v.description('金融機関名')),
      bank_name_kana: v.pipe(v.nullable(v.string()), v.description('金融機関名カナ')),
      bank_code: v.pipe(v.nullable(v.string()), v.description('金融機関コード')),
      branch_name: v.pipe(v.nullable(v.string()), v.description('支店名')),
      branch_name_kana: v.pipe(v.nullable(v.string()), v.description('支店名カナ')),
      branch_code: v.pipe(v.nullable(v.string()), v.description('支店コード')),
      account_number: v.pipe(v.nullable(v.string()), v.description('口座番号')),
      account_name: v.pipe(v.nullable(v.string()), v.description('口座名義カナ')),
      account_type: v.pipe(
        v.nullable(v.string()),
        v.description('預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金'),
      ),
    }),
  ),
)

export type ApiV1EmployeesBankAccountRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesBankAccountRuleSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleSerializerSchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('従業員の基本給ID'),
      ),
      company_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('事業所ID'),
      ),
      employee_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('従業員ID'),
      ),
      pay_calc_type: v.pipe(
        v.picklist(['monthly', 'daily', 'hourly']),
        v.description('給与方式 monthly: 月給, daily: 日給, hourly: 時給'),
      ),
      pay_amount: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(99999999),
        ),
        v.description('基本給'),
      ),
    }),
  ),
)

export type ApiV1EmployeesBasicPayRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesBasicPayRuleSerializerSchema
>

export const ApiV1EmployeeSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    company_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('事業所ID'),
    ),
    num: v.pipe(v.string(), v.description('従業員番号')),
    display_name: v.pipe(v.string(), v.description('従業員名（表示名）')),
    base_pension_num: v.pipe(v.nullable(v.string()), v.description('基礎年金番号')),
    employment_insurance_reference_number: v.pipe(
      v.string(),
      v.description('被保険者番号（雇用保険）'),
    ),
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('生年月日'),
    ),
    entry_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('入社日'),
    ),
    retire_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('退職日'),
    ),
    user_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('ユーザーID(従業員詳細未設定の場合、nullになります。)'),
    ),
    profile_rule: ApiV1EmployeesProfileRuleSerializerSchema,
    health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
    welfare_pension_insurance_rule: ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    dependent_rules: v.pipe(
      v.array(ApiV1EmployeesDependentRuleSerializerSchema),
      v.description('家族情報'),
    ),
    bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema,
    basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema,
    payroll_calculation: v.pipe(
      v.boolean(),
      v.description('給与計算対象従業員の場合trueを返します'),
      v.metadata({ examples: [true] }),
    ),
    company_reference_date_rule_name: v.pipe(
      v.nullable(v.string()),
      v.description('締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)'),
      v.metadata({ examples: ['当月締め翌月払い'] }),
    ),
  }),
)

export type ApiV1EmployeeSerializer = v.InferOutput<typeof ApiV1EmployeeSerializerSchema>

export const ApiV1EmployeesIndexSerializerSchema = v.partial(
  v.object({
    employees: v.array(ApiV1EmployeeSerializerSchema),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('合計件数'),
    ),
  }),
)

export type ApiV1EmployeesIndexSerializer = v.InferOutput<
  typeof ApiV1EmployeesIndexSerializerSchema
>

export const ApiV1GroupResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('部門ID'),
    v.metadata({ examples: [3] }),
  ),
  code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('部門コード'),
      v.metadata({ examples: ['group2'] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('部門名称'),
    v.metadata({ examples: ['営業部門'] }),
  ),
  level: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('部門階層レベル（数字が大きいほど階層が深いです。）'),
    v.metadata({ examples: [2] }),
  ),
  parent_group_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('親部門ID'),
      v.metadata({ examples: [2] }),
    ),
  ),
  parent_group_code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('親部門コード'),
      v.metadata({ examples: ['group1'] }),
    ),
  ),
  parent_group_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('親部門名称'),
      v.metadata({ examples: ['営業統括'] }),
    ),
  ),
})

export type ApiV1GroupResponseParams = v.InferOutput<typeof ApiV1GroupResponseParamsSchema>

export const ApiV1GroupsIndexResponseSchema = v.object({
  groups: v.array(ApiV1GroupResponseParamsSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1GroupsIndexResponse = v.InferOutput<typeof ApiV1GroupsIndexResponseSchema>

export const ApiV1GroupCreateRequestParamsSchema = v.object({
  code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description('部門コード（入力しない場合、空文字が入力されます。）'),
      v.metadata({ examples: ['group2'] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('部門名称（必須）'),
    v.metadata({ examples: ['営業部門'] }),
  ),
  parent_group_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）'),
      v.metadata({ examples: [2] }),
    ),
  ),
})

export type ApiV1GroupCreateRequestParams = v.InferOutput<
  typeof ApiV1GroupCreateRequestParamsSchema
>

export const ApiV1GroupUpdateRequestParamsSchema = v.object({
  code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description('部門コード（入力しない場合、空文字が入力されます。）'),
      v.metadata({ examples: ['group2'] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('部門名称'),
    v.metadata({ examples: ['営業部門'] }),
  ),
})

export type ApiV1GroupUpdateRequestParams = v.InferOutput<
  typeof ApiV1GroupUpdateRequestParamsSchema
>

export const ApiV1PositionResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('役職ID'),
    v.metadata({ examples: [1] }),
  ),
  code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('役職コード'),
      v.metadata({ examples: ['position1'] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('役職名称'),
    v.metadata({ examples: ['部長'] }),
  ),
})

export type ApiV1PositionResponseParams = v.InferOutput<typeof ApiV1PositionResponseParamsSchema>

export const ApiV1PositionIndexResponseSchema = v.object({
  positions: v.array(ApiV1PositionResponseParamsSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1PositionIndexResponse = v.InferOutput<typeof ApiV1PositionIndexResponseSchema>

export const ApiV1PositionRequestParamsSchema = v.object({
  code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description('役職コード（入力しない場合、空文字が入力されます。）'),
      v.metadata({ examples: ['position1'] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('役職名称（必須）'),
    v.metadata({ examples: ['部長'] }),
  ),
})

export type ApiV1PositionRequestParams = v.InferOutput<typeof ApiV1PositionRequestParamsSchema>

export const ApiV1EmployeeGroupMembershipSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
      v.metadata({ examples: [1] }),
    ),
    num: v.pipe(v.string(), v.description('従業員番号'), v.metadata({ examples: ['A-001'] })),
    display_name: v.pipe(
      v.string(),
      v.description('従業員名（表示名）'),
      v.metadata({ examples: ['山田 太郎'] }),
    ),
    entry_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('入社日'),
      v.metadata({ examples: ['2021-04-01'] }),
    ),
    retire_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('退職日'),
      v.metadata({ examples: ['2022-03-31'] }),
    ),
    user_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('ユーザーID(従業員詳細未設定の場合、nullになります。)'),
      v.metadata({ examples: [1] }),
    ),
    login_email: v.pipe(
      v.nullable(v.string()),
      v.description('ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)'),
      v.metadata({ examples: ['example@example.com'] }),
    ),
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('生年月日'),
      v.metadata({ examples: ['2000-01-01'] }),
    ),
    gender: v.pipe(
      v.picklist(['unselected', 'male', 'female']),
      v.description('性別　unselected: 未選択, male: 男性, female: 女性'),
      v.metadata({ examples: ['male'] }),
    ),
    payroll_calculation: v.pipe(
      v.boolean(),
      v.description('給与計算対象従業員の場合trueを返します'),
      v.metadata({ examples: [true] }),
    ),
    group_memberships: v.array(ApiV1GroupMembershipSerializerSchema),
  }),
)

export type ApiV1EmployeeGroupMembershipSerializer = v.InferOutput<
  typeof ApiV1EmployeeGroupMembershipSerializerSchema
>

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
    v.metadata({ examples: ['2022-02-01'] }),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
})

export type ApiV1MonthlyAttendanceIndexResponseParams = v.InferOutput<
  typeof ApiV1MonthlyAttendanceIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowLogsParamsSchema = v.partial(
  v.object({
    user_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('申請操作をしたユーザーのユーザーID'),
      v.metadata({ examples: [1] }),
    ),
    action: v.pipe(
      v.picklist(['apply', 'approve', 'cancel', 'feedback']),
      v.description('申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）'),
      v.metadata({ examples: ['approve'] }),
    ),
    update_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('申請操作をした日付時間'),
      v.metadata({ examples: ['2022-06-08T09:46:46.000+09:00'] }),
    ),
  }),
)

export type ApiV1ApprovalFlowLogsParams = v.InferOutput<typeof ApiV1ApprovalFlowLogsParamsSchema>

export const ApiV1ApprovalFlowCommentsParamsSchema = v.object({
  comment: v.pipe(
    v.string(),
    v.description('コメント本文'),
    v.metadata({ examples: ['確認しました。'] }),
  ),
  user_id: v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    v.description(
      'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
    ),
    v.metadata({ examples: [1] }),
  ),
  posted_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('コメントを書いた日付時間'),
    v.metadata({ examples: ['2022-06-08T09:46:46.000+09:00'] }),
  ),
})

export type ApiV1ApprovalFlowCommentsParams = v.InferOutput<
  typeof ApiV1ApprovalFlowCommentsParamsSchema
>

export const ApiV1MonthlyAttendanceResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
    v.metadata({ examples: ['2022-02-01'] }),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_name: v.pipe(
    v.string(),
    v.description('申請経路名'),
    v.metadata({ examples: ['申請経路'] }),
  ),
  approval_flow_logs: v.pipe(v.array(ApiV1ApprovalFlowLogsParamsSchema), v.description('承認履歴')),
  comments: v.pipe(
    v.array(ApiV1ApprovalFlowCommentsParamsSchema),
    v.description(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  ),
  current_step_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
      v.metadata({ examples: [1] }),
    ),
  ),
  current_round: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1MonthlyAttendanceResponseParams = v.InferOutput<
  typeof ApiV1MonthlyAttendanceResponseParamsSchema
>

export const ApiV1PaidHolidayIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  values: v.array(
    v.object({
      type: v.pipe(
        v.picklist(['full', 'half', 'morning', 'afternoon', 'hourly']),
        v.description(
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        ),
        v.metadata({ examples: ['half'] }),
      ),
      start_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定開始時間'),
          v.metadata({ examples: ['12:00'] }),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定終了時間'),
          v.metadata({ examples: ['23:59'] }),
        ),
      ),
    }),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1PaidHolidayIndexResponseParams = v.InferOutput<
  typeof ApiV1PaidHolidayIndexResponseParamsSchema
>

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  holiday_type: v.pipe(
    v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
    v.description(
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    ),
    v.metadata({ examples: ['half'] }),
  ),
  start_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      ),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      ),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type LegacyApiV1PaidHolidayIndexResponseParams = v.InferOutput<
  typeof LegacyApiV1PaidHolidayIndexResponseParamsSchema
>

export const ApiV1PaidHolidayResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  values: v.array(
    v.object({
      type: v.pipe(
        v.picklist(['full', 'half', 'morning', 'afternoon', 'hourly']),
        v.description(
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        ),
        v.metadata({ examples: ['half'] }),
      ),
      start_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定開始時間'),
          v.metadata({ examples: ['12:00'] }),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定終了時間'),
          v.metadata({ examples: ['23:59'] }),
        ),
      ),
    }),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_name: v.pipe(
    v.string(),
    v.description('申請経路名'),
    v.metadata({ examples: ['申請経路'] }),
  ),
  approval_flow_logs: v.pipe(v.array(ApiV1ApprovalFlowLogsParamsSchema), v.description('承認履歴')),
  comments: v.pipe(
    v.array(ApiV1ApprovalFlowCommentsParamsSchema),
    v.description(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  ),
  current_step_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
      v.metadata({ examples: [1] }),
    ),
  ),
  current_round: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1PaidHolidayResponseParams = v.InferOutput<
  typeof ApiV1PaidHolidayResponseParamsSchema
>

export const LegacyApiV1PaidHolidayResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  holiday_type: v.pipe(
    v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
    v.description(
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    ),
    v.metadata({ examples: ['half'] }),
  ),
  start_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      ),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      ),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_name: v.pipe(
    v.string(),
    v.description('申請経路名'),
    v.metadata({ examples: ['申請経路'] }),
  ),
  approval_flow_logs: v.pipe(v.array(ApiV1ApprovalFlowLogsParamsSchema), v.description('承認履歴')),
  comments: v.pipe(
    v.array(ApiV1ApprovalFlowCommentsParamsSchema),
    v.description(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  ),
  current_step_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
      v.metadata({ examples: [1] }),
    ),
  ),
  current_round: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type LegacyApiV1PaidHolidayResponseParams = v.InferOutput<
  typeof LegacyApiV1PaidHolidayResponseParamsSchema
>

export const ApiV1OvertimeWorkIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  start_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定開始時間（必須）'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定終了時間（必須）'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
})

export type ApiV1OvertimeWorkIndexResponseParams = v.InferOutput<
  typeof ApiV1OvertimeWorkIndexResponseParamsSchema
>

export const ApiV1OvertimeWorkResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  start_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定開始時間（必須）'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定終了時間（必須）'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  revoke_status: v.pipe(
    v.nullable(v.picklist(['revoking', 'revoked'])),
    v.description(
      '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    ),
    v.metadata({ examples: [null] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_name: v.pipe(
    v.string(),
    v.description('申請経路名'),
    v.metadata({ examples: ['申請経路'] }),
  ),
  approval_flow_logs: v.pipe(v.array(ApiV1ApprovalFlowLogsParamsSchema), v.description('承認履歴')),
  comments: v.pipe(
    v.array(ApiV1ApprovalFlowCommentsParamsSchema),
    v.description(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  ),
  current_step_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
      v.metadata({ examples: [1] }),
    ),
  ),
  current_round: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1OvertimeWorkResponseParams = v.InferOutput<
  typeof ApiV1OvertimeWorkResponseParamsSchema
>

export const ApiV1UsersCompanySerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('事業所ID'),
    ),
    name: v.pipe(v.string(), v.description('事業所名')),
    role: v.pipe(
      v.string(),
      v.description(
        '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
      ),
    ),
    external_cid: v.pipe(v.string(), v.description('事業所番号(半角英数字10桁)')),
    employee_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。',
      ),
    ),
    display_name: v.pipe(v.nullable(v.string()), v.description('事業所に所属する従業員の表示名')),
  }),
)

export type ApiV1UsersCompanySerializer = v.InferOutput<typeof ApiV1UsersCompanySerializerSchema>

export const ApiV1UsersMeSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ユーザーID'),
    ),
    companies: v.pipe(
      v.array(ApiV1UsersCompanySerializerSchema),
      v.description('ユーザーが属する事業所の一覧'),
    ),
  }),
)

export type ApiV1UsersMeSerializer = v.InferOutput<typeof ApiV1UsersMeSerializerSchema>

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = v.partial(
  v.object({
    employee_group_memberships: v.array(ApiV1EmployeeGroupMembershipSerializerSchema),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('合計件数'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type ApiV1EmployeeGroupMembershipsIndexSerializer = v.InferOutput<
  typeof ApiV1EmployeeGroupMembershipsIndexSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('賞与明細ID'),
    ),
    company_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('事業所ID'),
    ),
    employee_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    employee_name: v.pipe(v.string(), v.description('従業員の姓名')),
    employee_display_name: v.pipe(v.string(), v.description('従業員の表示名')),
    employee_num: v.pipe(v.string(), v.description('従業員番号')),
    closing_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('確定日'),
    ),
    pay_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('支払日'),
    ),
    fixed: v.pipe(v.boolean(), v.description('賞与明細が確定されているかどうか')),
    calc_status: v.pipe(
      v.string(),
      v.description('計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー'),
    ),
    calculated_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('計算状況ステータスの更新日'),
    ),
    bonus_amount: v.pipe(v.nullable(v.string()), v.description('賞与額')),
    total_allowance_amount: v.pipe(v.nullable(v.string()), v.description('手当額合計')),
    total_deduction_amount: v.pipe(v.nullable(v.string()), v.description('控除額合計')),
    net_payment_amount: v.pipe(v.nullable(v.string()), v.description('差引支給額(手取り額)')),
    gross_payment_amount: v.pipe(v.nullable(v.string()), v.description('総支給額(額面)')),
    total_taxable_payment_amount: v.pipe(v.nullable(v.string()), v.description('課税対象支給額')),
    allowances: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema),
      v.description('手当'),
    ),
    deductions: v.pipe(
      v.array(ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema),
      v.description('控除項目（所得税、社会保険料等）'),
    ),
    remark: v.pipe(v.string(), v.description('備考')),
  }),
)

export type ApiV1BonusesEmployeePayrollStatementSerializer = v.InferOutput<
  typeof ApiV1BonusesEmployeePayrollStatementSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = v.partial(
  v.object({
    employee_payroll_statements: v.array(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('合計件数'),
    ),
  }),
)

export type ApiV1BonusesEmployeePayrollStatementsIndexSerializer = v.InferOutput<
  typeof ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema
>

export const ApiV1CompaniesEmployeeSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    num: v.pipe(v.string(), v.description('従業員番号')),
    display_name: v.pipe(v.string(), v.description('従業員名（表示名）')),
    entry_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('入社日'),
    ),
    retire_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('退職日'),
    ),
    user_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('ユーザーID(従業員詳細未設定の場合、nullになります。)'),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description('ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)'),
    ),
    payroll_calculation: v.pipe(
      v.boolean(),
      v.description('給与計算対象従業員の場合trueを返します'),
      v.metadata({ examples: [true] }),
    ),
    closing_day: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('締め日(給与計算対象外従業員の場合、nullを返します)'),
      v.metadata({ examples: [31] }),
    ),
    pay_day: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('支払日(給与計算対象外従業員の場合、nullを返します)'),
      v.metadata({ examples: [15] }),
    ),
    month_of_pay_day: v.pipe(
      v.nullable(v.string()),
      v.description('翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)'),
      v.metadata({ examples: ['next_month'] }),
    ),
  }),
)

export type ApiV1CompaniesEmployeeSerializer = v.InferOutput<
  typeof ApiV1CompaniesEmployeeSerializerSchema
>

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = v.object({
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓 null不可'),
    v.metadata({ examples: ['山田'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名 null不可'),
    v.metadata({ examples: ['太郎'] }),
  ),
  last_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓カナ'),
    v.metadata({ examples: ['ヤマダ'] }),
  ),
  first_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名カナ'),
    v.metadata({ examples: ['タロウ'] }),
  ),
  zipcode1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('住民票住所の郵便番号1'),
      v.metadata({ examples: ['000'] }),
    ),
  ),
  zipcode2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('住民票住所の郵便番号2'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      ),
      v.metadata({ examples: [4] }),
    ),
  ),
  address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所'),
    ),
  ),
  address_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所カナ'),
    ),
  ),
  phone1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5)),
      v.description('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
      v.metadata({ examples: ['000'] }),
    ),
  ),
  phone2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  phone3: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  residential_zipcode1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('現住所の郵便番号１'),
      v.metadata({ examples: ['000'] }),
    ),
  ),
  residential_zipcode2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('現住所の郵便番号２'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  residential_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      ),
      v.metadata({ examples: [4] }),
    ),
  ),
  residential_address: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('現住所の住所')),
  ),
  residential_address_kana: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('現住所の住所カナ')),
  ),
  employment_type: v.optional(
    v.pipe(
      v.picklist(['board-member', 'regular', 'fixed-term', 'part-time', 'temporary', '']),
      v.description(
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      ),
    ),
  ),
  title: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('肩書'))),
  gender: v.optional(
    v.pipe(
      v.picklist(['unselected', 'male', 'female']),
      v.description(
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      ),
      v.metadata({ examples: ['male'] }),
    ),
  ),
  married: v.optional(v.pipe(v.boolean(), v.description('null不可 配偶者の有無'))),
  is_working_student: v.optional(v.pipe(v.boolean(), v.description('null不可 勤労学生かどうか'))),
  widow_type: v.optional(
    v.pipe(
      v.picklist(['na', 'widower', 'widow', 'special_widow', 'one_parent']),
      v.description(
        '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
      ),
    ),
  ),
  disability_type: v.optional(
    v.pipe(
      v.picklist(['na', 'general', 'heavy']),
      v.description('障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者'),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('メールアドレス'),
      v.metadata({ examples: ['test@example.com'] }),
    ),
  ),
  householder_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
      ),
      v.metadata({ examples: ['山田 吾郎'] }),
    ),
  ),
  householder: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
      ),
      v.metadata({ examples: ['father'] }),
    ),
  ),
})

export type ApiV1EmployeesProfileRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('時給名')),
    total_normal_time_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定内労働時間（分）'),
    ),
  }),
)

export type ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer = v.InferOutput<
  typeof ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = v.object({
  clock_in_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ),
    v.description('開始時刻'),
    v.metadata({ examples: ['2018-07-31 08:00:00'] }),
  ),
  clock_out_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ),
    v.description('終了時刻'),
    v.metadata({ examples: ['2018-07-31 08:00:00'] }),
  ),
})

export type ApiV1EmployeesWorkRecordTimeRangeSerializer = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordTimeRangeSerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = v.partial(
  v.object({
    clock_in_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('開始時刻'),
    ),
    clock_out_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('終了時刻'),
    ),
  }),
)

export type ApiV1EmployeesWorkRecordTimeRangeResponseSerializer = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = v.pipe(
  v.picklist(['full', 'half', 'morning_off', 'afternoon_off', 'hourly']),
  v.description(
    '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
  ),
)

export type ApiV1EmployeesWorkRecordHolidayType = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = v.object({
  holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTypeFields = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
>

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(1440),
  ),
  v.description('休暇により計上する時間（分単位）'),
)

export type ApiV1EmployeesWorkRecordHolidayMins = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayMinsSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = v.strictObject({
  start_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ),
    v.description('取得開始時刻'),
    v.metadata({ examples: ['2018-07-31 08:00:00'] }),
  ),
  end_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ),
    v.description('取得終了時刻'),
    v.metadata({ examples: ['2018-07-31 09:00:00'] }),
  ),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = v.pipe(
  v.pipe(v.array(ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema), v.minLength(1)),
  v.description('時間休の取得時間帯'),
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangesRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = v.partial(
  v.object({
    mins: ApiV1EmployeesWorkRecordHolidayMinsSchema,
    time_ranges: ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema,
  }),
)

export type ApiV1EmployeesWorkRecordHolidayTimeRequestFields = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = v.intersect([
  ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  v.object({
    holiday_category: v.pipe(v.literal('annual_paid_holiday'), v.description('休暇カテゴリ')),
  }),
])

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(2147483647),
  ),
  v.description('特別休暇設定ID'),
)

export type ApiV1EmployeesWorkRecordSpecialHolidaySettingId = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = v.intersect([
  ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  v.object({
    holiday_category: v.pipe(v.literal('special_holiday'), v.description('休暇カテゴリ')),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
])

export type ApiV1EmployeesWorkRecordSpecialHolidayRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = v.pipe(
  v.picklist(['full', 'half', 'morning_off', 'afternoon_off']),
  v.description('取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）'),
)

export type ApiV1EmployeesWorkRecordCompensatoryHolidayType = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ),
  v.description('代休の元となる休日出勤日'),
  v.metadata({ examples: ['2018-07-31'] }),
)

export type ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = v.object({
  holiday_category: v.pipe(v.literal('compensatory_holiday'), v.description('休暇カテゴリ')),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = v.pipe(
  v.union([
    v.intersect([
      ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
      v.object({ holiday_category: v.literal('annual_paid_holiday') }),
    ]),
    v.intersect([
      ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
      v.object({ holiday_category: v.literal('special_holiday') }),
    ]),
    v.intersect([
      ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
      v.object({ holiday_category: v.literal('compensatory_holiday') }),
    ]),
  ]),
  v.description(
    '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
  ),
)

export type ApiV1EmployeesWorkRecordHolidayRequest = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = v.strictObject({
  start_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('取得開始時刻'),
  ),
  end_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('取得終了時刻'),
  ),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRangeResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = v.pipe(
  v.array(ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema),
  v.description('時間休の取得時間帯'),
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangesResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = v.partial(
  v.object({
    mins: ApiV1EmployeesWorkRecordHolidayMinsSchema,
    time_ranges: ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema,
  }),
)

export type ApiV1EmployeesWorkRecordHolidayTimeResponseFields = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = v.intersect([
  ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  v.object({
    holiday_category: v.pipe(v.literal('annual_paid_holiday'), v.description('休暇カテゴリ')),
  }),
])

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = v.intersect([
  ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  v.object({
    holiday_category: v.pipe(v.literal('special_holiday'), v.description('休暇カテゴリ')),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  }),
])

export type ApiV1EmployeesWorkRecordSpecialHolidayResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = v.object({
  holiday_category: v.pipe(v.literal('compensatory_holiday'), v.description('休暇カテゴリ')),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = v.pipe(
  v.union([
    v.intersect([
      ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
      v.object({ holiday_category: v.literal('annual_paid_holiday') }),
    ]),
    v.intersect([
      ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
      v.object({ holiday_category: v.literal('special_holiday') }),
    ]),
    v.intersect([
      ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
      v.object({ holiday_category: v.literal('compensatory_holiday') }),
    ]),
  ]),
  v.description(
    '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
  ),
)

export type ApiV1EmployeesWorkRecordHolidayResponse = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordHolidayResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = v.object({
  entried: v.optional(
    v.pipe(v.boolean(), v.description('健康保険に加入しているかどうか null不可')),
  ),
  health_insurance_salary_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('給与計算時の健康保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  health_insurance_bonus_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('賞与計算時の健康保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  manual_health_insurance_amount_of_employee_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('給与計算時の健康保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [8888] }),
    ),
  ),
  manual_health_insurance_amount_of_employee_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('賞与計算時の健康保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [7777] }),
    ),
  ),
  manual_health_insurance_amount_of_company_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('給与計算時の健康保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [6666.0001] }),
    ),
  ),
  manual_health_insurance_amount_of_company_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('賞与計算時の健康保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [5555.0001] }),
    ),
  ),
  care_insurance_salary_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('給与計算時の介護保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  care_insurance_bonus_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('賞与計算時の介護保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  manual_care_insurance_amount_of_employee_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('給与計算時の介護保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [4444] }),
    ),
  ),
  manual_care_insurance_amount_of_employee_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('賞与計算時の介護保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [3333] }),
    ),
  ),
  manual_care_insurance_amount_of_company_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('給与計算時の介護保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [2222.0001] }),
    ),
  ),
  manual_care_insurance_amount_of_company_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('賞与計算時の介護保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [1111.0001] }),
    ),
  ),
  child_support_fund_salary_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('給与計算時の子ども・子育て支援金の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  child_support_fund_bonus_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('賞与計算時の子ども・子育て支援金の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  manual_child_support_fund_amount_of_employee_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [4000] }),
    ),
  ),
  manual_child_support_fund_amount_of_employee_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [3000] }),
    ),
  ),
  manual_child_support_fund_amount_of_company_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
      v.metadata({ examples: [2000.0001] }),
    ),
  ),
  manual_child_support_fund_amount_of_company_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）'),
      v.metadata({ examples: [1000.0001] }),
    ),
  ),
  reference_num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('健康保険の被保険者整理番号'),
      v.metadata({ examples: ['0000000000'] }),
    ),
  ),
  standard_monthly_remuneration: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('標準報酬月額 null不可'),
    v.metadata({ examples: [58000] }),
  ),
  health_insurance_qualification_required: v.optional(
    v.pipe(v.boolean(), v.description('健康保険の資格確認書の発行が必要かどうか')),
  ),
})

export type ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('家族情報ルールID（idがない場合は新規作成になる)'),
      v.metadata({ examples: [1] }),
    ),
  ),
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓 null不可'),
    v.metadata({ examples: ['山田'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名 null不可'),
    v.metadata({ examples: ['花子'] }),
  ),
  last_name_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓カナ'),
      v.metadata({ examples: ['ヤマダ'] }),
    ),
  ),
  first_name_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名カナ'),
      v.metadata({ examples: ['ハナコ'] }),
    ),
  ),
  gender: v.pipe(
    v.picklist(['unselected', 'male', 'female']),
    v.description(
      '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
    ),
    v.metadata({ examples: ['male'] }),
  ),
  relationship: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    ),
  ),
  birth_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      v.maxCodePoints(10),
    ),
    v.description('生年月日 null不可'),
    v.metadata({ examples: ['1999-01-01'] }),
  ),
  residence_type: v.pipe(
    v.picklist(['live_in', 'resident', 'non_resident']),
    v.description(
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    ),
  ),
  zipcode1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('住民票住所の郵便番号1'),
      v.metadata({ examples: ['000'] }),
    ),
  ),
  zipcode2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('住民票住所の郵便番号2'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      ),
      v.metadata({ examples: [4] }),
    ),
  ),
  address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所'),
    ),
  ),
  address_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所カナ'),
    ),
  ),
  base_pension_num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description('基礎年金番号'),
      v.metadata({ examples: ['1234567890'] }),
    ),
  ),
  income: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(999999999),
    ),
    v.description('年間所得 null不可'),
  ),
  annual_revenue: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(999999999),
    ),
    v.description('年間収入 null不可'),
  ),
  disability_type: v.pipe(
    v.picklist(['na', 'general', 'heavy']),
    v.description(
      '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    ),
  ),
  occupation: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('職業'))),
  annual_remittance_amount: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('一年間の送金額'),
    ),
  ),
  employment_insurance_receive_status: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
          'unselected',
          'receiving_employment_insurance',
          'not_receiving_employment_insurance',
          'pending_employment_insurance',
        ]),
      ),
      v.description(
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
      ),
      v.metadata({ examples: ['receiving_employment_insurance'] }),
    ),
  ),
  employment_insurance_receives_from: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      ),
      v.metadata({ examples: ['2021-04-01'] }),
    ),
  ),
  health_insurance_qualification_required: v.optional(
    v.pipe(v.boolean(), v.description('健康保険の資格確認書の発行が必要かどうか')),
  ),
  phone_type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['unselected', 'home', 'office', 'mobile', 'other'])),
      v.description(
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
      ),
    ),
  ),
  phone1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description('電話番号1（先頭番号、例:03-1111-222x の03部分）'),
      v.metadata({ examples: ['000'] }),
    ),
  ),
  phone2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description('電話番号2（中間番号、例:03-1111-222x の1111部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  phone3: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description('電話番号3（末尾番号、例:03-1111-222x の222x部分）'),
      v.metadata({ examples: ['0000'] }),
    ),
  ),
  destroy: v.optional(
    v.pipe(v.boolean(), v.description('家族情報を削除するか'), v.metadata({ examples: [false] })),
  ),
  social_insurance_and_tax_dependent: v.pipe(
    v.picklist(['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent']),
    v.description(
      '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    ),
  ),
  social_insurance_dependent_acquisition_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('社会保険の扶養加入日'),
    ),
  ),
  social_insurance_dependent_acquisition_reason: v.optional(
    v.pipe(
      v.picklist([
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ]),
      v.description(
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
      ),
    ),
  ),
  social_insurance_other_dependent_acquisition_reason: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('社会保険のその他の扶養加入理由'),
    ),
  ),
  social_insurance_dependent_disqualification_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('社会保険の扶養喪失日'),
    ),
  ),
  social_insurance_dependent_disqualification_reason: v.optional(
    v.pipe(
      v.picklist([
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ]),
      v.description(
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
      ),
    ),
  ),
  social_insurance_other_dependent_disqualification_reason: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('社会保険のその他の扶養喪失理由'),
    ),
  ),
  tax_dependent_acquisition_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('税扶養の加入日'),
    ),
  ),
  tax_dependent_acquisition_reason: v.optional(
    v.pipe(
      v.picklist([
        '',
        'start_working',
        'marriage',
        'turnover',
        'decrease_in_income',
        'other',
        'birth',
        'live_in',
      ]),
      v.description(
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
      ),
    ),
  ),
  tax_other_dependent_acquisition_reason: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('税扶養のその他の加入理由'),
    ),
  ),
  tax_dependent_disqualification_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('税扶養の喪失日'),
    ),
  ),
  tax_dependent_disqualification_reason: v.optional(
    v.pipe(
      v.picklist([
        '',
        'death',
        'divorce',
        'start_working_or_increase_in_income',
        'reach_75_years_old',
        'disability',
        'other',
        'start_working',
        'increase_in_income',
      ]),
      v.description(
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
      ),
    ),
  ),
  tax_other_dependent_disqualification_reason: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('税扶養のその他の喪失理由'),
    ),
  ),
  non_resident_dependents_reason: v.optional(
    v.pipe(
      v.picklist([
        'none',
        'over_16_to_under_30_or_over_70',
        'study_abroad',
        'handicapped',
        'over_38_man',
      ]),
      v.description(
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
      ),
    ),
  ),
})

export type ApiV1EmployeesDependentRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesTimeClockSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('打刻ID'),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('打刻日'),
    ),
    type: v.pipe(
      v.picklist(['clock_in', 'break_begin', 'break_end', 'clock_out']),
      v.description(
        '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
      ),
    ),
    datetime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('打刻時刻'),
    ),
    original_datetime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('オリジナルの打刻時間'),
    ),
    note: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('打刻メモ')),
  }),
)

export type ApiV1EmployeesTimeClockSerializer = v.InferOutput<
  typeof ApiV1EmployeesTimeClockSerializerSchema
>

export const ApiV1EmployeesWorkRecordSerializerSchema = v.partial(
  v.object({
    break_records: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema),
      v.description('休憩時間のリスト'),
    ),
    work_record_segments: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema),
      v.description('出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。'),
    ),
    clock_in_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
      ),
    ),
    clock_out_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('対象日付'),
    ),
    day_pattern: v.pipe(
      v.picklist(['normal_day', 'prescribed_holiday', 'legal_holiday']),
      v.description(
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
      ),
    ),
    schedule_pattern: v.pipe(
      v.picklist([
        '',
        'substitute_holiday_work',
        'substitute_holiday',
        'compensatory_holiday_work',
        'compensatory_holiday',
        'special_holiday',
      ]),
      v.description(
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
      ),
    ),
    early_leaving_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('早退分の時間（分単位）'),
    ),
    half_paid_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    half_special_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_paid_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_special_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    is_absence: v.pipe(
      v.boolean(),
      v.description('欠勤かどうか'),
      v.metadata({ examples: [false] }),
    ),
    is_editable: v.pipe(v.boolean(), v.description('勤怠データが編集可能かどうか')),
    lateness_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('遅刻分の時間（分単位）'),
    ),
    normal_work_clock_in_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('所定労働開始時刻'),
    ),
    normal_work_clock_out_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('所定労働終了時刻'),
    ),
    normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定労働時間'),
    ),
    note: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('勤怠メモ')),
    paid_holiday: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    paid_holidays: v.pipe(
      v.array(
        v.object({
          type: v.pipe(
            v.picklist(['full', 'half', 'morning_off', 'afternoon_off', 'hourly']),
            v.description(
              '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
            ),
            v.metadata({ examples: ['half'] }),
          ),
          mins: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('年次有給休暇の休暇時間（分単位）'),
            v.metadata({ examples: [240] }),
          ),
          days: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）'),
            v.metadata({ examples: [0.5] }),
          ),
        }),
      ),
      v.description('[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください'),
      v.metadata({ deprecated: true }),
    ),
    holidays: v.pipe(
      v.array(ApiV1EmployeesWorkRecordHolidayResponseSchema),
      v.description(
        '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
      ),
    ),
    special_holiday: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    special_holiday_setting_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください'),
      v.metadata({ deprecated: true }),
    ),
    use_attendance_deduction: v.pipe(
      v.boolean(),
      v.description('欠勤・遅刻・早退を控除対象時間に算入するかどうか'),
    ),
    use_default_work_pattern: v.pipe(
      v.boolean(),
      v.description('デフォルトの勤務時間設定を使っているかどうか'),
    ),
    use_half_compensatory_holiday: v.pipe(
      v.boolean(),
      v.description(
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    total_overtime_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
      ),
    ),
    total_prescribed_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定休日労働時間（分）'),
    ),
    total_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('法定休日労働時間（分）'),
    ),
    total_latenight_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜労働時間（分）'),
    ),
    not_auto_calc_work_time: v.pipe(
      v.boolean(),
      v.description('勤怠登録時に勤務時間の長さを自動で計算しないかどうか'),
      v.metadata({ examples: [false] }),
    ),
    total_excess_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_latenight_excess_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_overtime_within_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('法定内残業時間（分）'),
    ),
    total_latenight_overtime_within_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜の法定内残業時間（分）'),
    ),
    total_overtime_except_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定外法定外労働時間（分）'),
    ),
    total_latenight_overtime_except_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜の所定外法定外労働時間（分）'),
    ),
  }),
)

export type ApiV1EmployeesWorkRecordSerializer = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSerializerSchema
>

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = v.partial(
  v.object({
    break_records: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema),
      v.description('休憩時間のリスト'),
    ),
    work_record_segments: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema),
      v.description('出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。'),
    ),
    clock_in_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
      ),
    ),
    clock_out_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('対象日付'),
    ),
    day_pattern: v.pipe(
      v.picklist(['normal_day', 'prescribed_holiday', 'legal_holiday']),
      v.description(
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
      ),
    ),
    schedule_pattern: v.pipe(
      v.picklist([
        '',
        'substitute_holiday_work',
        'substitute_holiday',
        'compensatory_holiday_work',
        'compensatory_holiday',
        'special_holiday',
      ]),
      v.description(
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
      ),
    ),
    early_leaving_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('早退分の時間（分単位）'),
    ),
    half_paid_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    half_special_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_paid_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_special_holiday_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    is_absence: v.pipe(
      v.boolean(),
      v.description('欠勤かどうか'),
      v.metadata({ examples: [false] }),
    ),
    is_editable: v.pipe(v.boolean(), v.description('勤怠データが編集可能かどうか')),
    lateness_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('遅刻分の時間（分単位）'),
    ),
    normal_work_clock_in_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('所定労働開始時刻'),
    ),
    normal_work_clock_out_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('所定労働終了時刻'),
    ),
    normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定労働時間'),
    ),
    note: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('勤怠メモ')),
    paid_holiday: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    special_holiday: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    special_holiday_setting_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください'),
      v.metadata({ deprecated: true }),
    ),
    use_attendance_deduction: v.pipe(
      v.boolean(),
      v.description('欠勤・遅刻・早退を控除対象時間に算入するかどうか'),
    ),
    use_default_work_pattern: v.pipe(
      v.boolean(),
      v.description('デフォルトの勤務時間設定を使っているかどうか'),
    ),
    use_half_compensatory_holiday: v.pipe(
      v.boolean(),
      v.description(
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      ),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    total_overtime_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
      ),
    ),
    total_prescribed_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定休日労働時間（分）'),
    ),
    total_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('法定休日労働時間（分）'),
    ),
    total_latenight_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜労働時間（分）'),
    ),
    not_auto_calc_work_time: v.pipe(
      v.boolean(),
      v.description('勤怠登録時に勤務時間の長さを自動で計算しないかどうか'),
      v.metadata({ examples: [false] }),
    ),
    total_excess_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_latenight_excess_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_overtime_within_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('法定内残業時間（分）'),
    ),
    total_latenight_overtime_within_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜の法定内残業時間（分）'),
    ),
    total_overtime_except_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定外法定外労働時間（分）'),
    ),
    total_latenight_overtime_except_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜の所定外法定外労働時間（分）'),
    ),
  }),
)

export type LegacyApiV1EmployeesWorkRecordSerializer = v.InferOutput<
  typeof LegacyApiV1EmployeesWorkRecordSerializerSchema
>

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = v.partial(
  v.object({
    year: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('給与支払い年'),
    ),
    month: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.description('給与支払い月'),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('集計開始日'),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('集計終了日'),
    ),
    work_days: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('労働日数'),
    ),
    total_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('総勤務時間（分）'),
    ),
    total_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定内労働時間（分）'),
    ),
    total_excess_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_overtime_within_statutory_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('給与計算に用いられる法定内残業時間（分）'),
    ),
    total_overtime_except_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定外法定外労働時間'),
    ),
    total_overtime_within_normal_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定内法定外労働時間（裁量労働制の場合はみなしベース）'),
    ),
    total_prescribed_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('所定休日労働時間（分）'),
    ),
    total_holiday_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('法定休日労働時間（分）'),
    ),
    total_latenight_work_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('深夜労働allow(company)時間（分）'),
    ),
    num_absences: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('欠勤日数'),
    ),
    num_paid_holidays: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('有給取得日数'),
    ),
    num_paid_holidays_and_hours: ApiV1HolidaysAndHoursSerializerSchema,
    num_paid_holidays_left: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('有給残日数'),
    ),
    num_paid_holidays_and_hours_left: ApiV1HolidaysAndHoursSerializerSchema,
    num_substitute_holidays_used: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('振替休日の使用日数'),
    ),
    num_compensatory_holidays_used: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('代休の使用日数'),
    ),
    num_special_holidays_used: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('特別休暇の使用日数'),
    ),
    num_special_holidays_and_hours_used: ApiV1HolidaysAndHoursSerializerSchema,
    total_lateness_and_early_leaving_mins: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('遅刻早退時間（分）'),
    ),
    multi_hourly_wages: v.pipe(
      v.array(ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema),
      v.description('複数時給の労働時間の内訳（複数時給を設定している従業員のみ）'),
    ),
    work_records: v.pipe(
      v.array(
        v.union([
          ApiV1EmployeesWorkRecordSerializerSchema,
          LegacyApiV1EmployeesWorkRecordSerializerSchema,
        ]),
      ),
      v.description('日々の勤怠情報'),
    ),
    total_shortage_work_mins: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('不足時間（分）'),
    ),
    total_deemed_paid_excess_statutory_work_mins: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
    total_deemed_paid_overtime_within_statutory_work_mins: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('みなし外の法定内残業時間（分）'),
    ),
    total_deemed_paid_overtime_except_normal_work_mins: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('みなし外の時間外労働時間（分）'),
    ),
  }),
)

export type ApiV1EmployeesWorkRecordSummarySerializer = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = v.object({
  entried: v.optional(
    v.pipe(v.boolean(), v.description('厚生年金保険に加入しているかどうか null不可')),
  ),
  welfare_pension_insurance_salary_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('給与計算時の厚生年金保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  welfare_pension_insurance_bonus_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('賞与計算時の厚生年金保険料の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  manual_welfare_pension_insurance_amount_of_employee_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('給与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [1111] }),
    ),
  ),
  manual_welfare_pension_insurance_amount_of_employee_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-999999999),
          v.maxValue(999999999),
        ),
      ),
      v.description('賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）'),
      v.metadata({ examples: [2222] }),
    ),
  ),
  manual_welfare_pension_insurance_amount_of_company_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('給与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [3333.0001] }),
    ),
  ),
  manual_welfare_pension_insurance_amount_of_company_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('賞与計算時の厚生年金保険料の直接指定金額（会社負担分）'),
      v.metadata({ examples: [4444.0001] }),
    ),
  ),
  child_allowance_contribution_salary_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('給与計算時の子ども・子育て拠出金の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  child_allowance_contribution_bonus_calc_type: v.optional(
    v.pipe(
      v.picklist(['auto', 'manual']),
      v.description('賞与計算時の子ども・子育て拠出金の計算方法'),
      v.metadata({ examples: ['manual'] }),
    ),
  ),
  manual_child_allowance_contribution_amount_salary: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('給与計算時の子ども・子育て拠出金の直接指定金額'),
      v.metadata({ examples: [5555.0001] }),
    ),
  ),
  manual_child_allowance_contribution_amount_bonus: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-999999999.9999),
          v.maxValue(999999999.9999),
        ),
      ),
      v.description('賞与計算時の子ども・子育て拠出金の直接指定金額'),
      v.metadata({ examples: [6666.0001] }),
    ),
  ),
  reference_num: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('厚生年金保険の被保険者整理番号'),
      v.metadata({ examples: ['0000000000'] }),
    ),
  ),
  standard_monthly_remuneration: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('標準報酬月額 null不可'),
    v.metadata({ examples: [88000] }),
  ),
})

export type ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = v.partial(
  v.object({
    bank_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('金融機関名')),
    bank_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('金融機関名カナ 英字カナのみ'),
    ),
    bank_code: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(4)),
      v.description('金融機関コード 数値文字列4桁'),
      v.metadata({ examples: ['0000'] }),
    ),
    branch_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('支店名')),
    branch_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('支店名カナ　英字カナのみ'),
    ),
    branch_code: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('支店コード 数値文字列3桁'),
      v.metadata({ examples: ['000'] }),
    ),
    account_number: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(7)),
      v.description('口座番号 数値文字列7桁'),
      v.metadata({ examples: ['0000000'] }),
    ),
    account_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('口座名義カナ　英字カナのみ'),
    ),
    account_type: v.pipe(
      v.picklist(['ordinary', 'current', 'saving']),
      v.description('預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金'),
    ),
  }),
)

export type ApiV1EmployeesBankAccountRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = v.object({
  pay_calc_type: v.pipe(
    v.picklist(['monthly', 'daily', 'hourly']),
    v.description('給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給'),
    v.metadata({ examples: ['monthly'] }),
  ),
  pay_amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(99999999),
    ),
    v.description('基本給 null不可'),
    v.metadata({ examples: [220000] }),
  ),
})

export type ApiV1EmployeesBasicPayRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('カスタム項目ID'),
      v.metadata({ examples: [1] }),
    ),
    field_type: v.pipe(
      v.picklist(['file', 'text', 'number', 'date', 'selector', 'time']),
      v.description(
        '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
      ),
      v.metadata({ examples: ['file'] }),
    ),
    name: v.pipe(v.string(), v.description('項目名'), v.metadata({ examples: ['証明書ファイル'] })),
    value: v.pipe(
      v.nullable(v.string()),
      v.description('値（項目タイプがfileの場合、nullを返します）'),
      v.metadata({ examples: ['null'] }),
    ),
    file_name: v.pipe(
      v.nullable(v.string()),
      v.description('ファイル名（項目タイプがfile以外の場合、nullを返します）'),
      v.metadata({ examples: ['証明書ファイル.jpeg'] }),
    ),
  }),
)

export type ApiV1EmployeeProfileCustomFieldSerializer = v.InferOutput<
  typeof ApiV1EmployeeProfileCustomFieldSerializerSchema
>

export const ApiV1ProfileCustomFieldGroupSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('グループID'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('グループ名'),
      v.metadata({ examples: ['資格取得結果'] }),
    ),
    profile_custom_field_rules: v.pipe(
      v.array(ApiV1EmployeeProfileCustomFieldSerializerSchema),
      v.description('カスタム項目'),
    ),
  }),
)

export type ApiV1ProfileCustomFieldGroupSerializer = v.InferOutput<
  typeof ApiV1ProfileCustomFieldGroupSerializerSchema
>

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = v.partial(
  v.object({ profile_custom_field_groups: v.array(ApiV1ProfileCustomFieldGroupSerializerSchema) }),
)

export type ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse = v.InferOutput<
  typeof ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesControllerShowResponseSchema = v.partial(
  v.object({ employee: ApiV1EmployeeSerializerSchema }),
)

export type ApiV1EmployeesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesControllerShowResponseSchema
>

export const ApiV1EmployeesControllerCreateResponseSchema = v.partial(
  v.object({ employee: ApiV1EmployeeSerializerSchema }),
)

export type ApiV1EmployeesControllerCreateResponse = v.InferOutput<
  typeof ApiV1EmployeesControllerCreateResponseSchema
>

export const ApiV1EmployeesControllerCreateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('作成対象事業所ID（必須）'),
  ),
  employee: ApiV1EmployeeCreateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerCreateBody = v.InferOutput<
  typeof ApiV1EmployeesControllerCreateBodySchema
>

export const ApiV1EmployeesControllerUpdateResponseSchema = v.partial(
  v.object({ employee: ApiV1EmployeeSerializerSchema }),
)

export type ApiV1EmployeesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesControllerUpdateResponseSchema
>

export const ApiV1EmployeesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  year: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.description('更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。'),
      v.metadata({ examples: [2021] }),
    ),
  ),
  month: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.description(
        '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  employee: ApiV1EmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesControllerUpdateBodySchema
>

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = v.partial(
  v.object({ employee_profile_rule: ApiV1EmployeesProfileRuleSerializerSchema }),
)

export type ApiV1EmployeesProfileRulesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesProfileRulesControllerShowResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = v.partial(
  v.object({ employee_profile_rule: ApiV1EmployeesProfileRuleSerializerSchema }),
)

export type ApiV1EmployeesProfileRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesProfileRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesProfileRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = v.partial(
  v.object({ employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema }),
)

export type ApiV1EmployeesHealthInsuranceRulesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = v.partial(
  v.object({ employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleSerializerSchema }),
)

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = v.partial(
  v.object({
    employee_welfare_pension_insurance_rule:
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  }),
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema = v.partial(
  v.object({
    employee_welfare_pension_insurance_rule:
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  }),
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = v.partial(
  v.object({ employee_dependent_rules: v.array(ApiV1EmployeesDependentRuleSerializerSchema) }),
)

export type ApiV1EmployeesDependentRulesControllerIndexResponse = v.InferOutput<
  typeof ApiV1EmployeesDependentRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = v.partial(
  v.object({
    employee_dependent_rules: v.pipe(
      v.array(ApiV1EmployeesDependentRuleSerializerSchema),
      v.description('家族情報ルール'),
    ),
  }),
)

export type ApiV1EmployeesDependentRulesControllerBulkUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_dependent_rules: v.pipe(
    v.array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema),
    v.description('家族情報ルール'),
  ),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema
>

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = v.partial(
  v.object({ employee_bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema }),
)

export type ApiV1EmployeesBankAccountRulesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesBankAccountRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = v.partial(
  v.object({ employee_bank_account_rule: ApiV1EmployeesBankAccountRuleSerializerSchema }),
)

export type ApiV1EmployeesBankAccountRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = v.partial(
  v.object({ employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema }),
)

export type ApiV1EmployeesBasicPayRulesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesBasicPayRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = v.partial(
  v.object({ employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleSerializerSchema }),
)

export type ApiV1EmployeesBasicPayRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('更新対象年（必須）'),
    v.metadata({ examples: [2021] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description(
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    ),
    v.metadata({ examples: [1] }),
  ),
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
  ),
  break_records: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema),
      v.description('休憩時間のリスト'),
    ),
  ),
  work_record_segments: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema),
      v.description('出退勤のリスト'),
    ),
  ),
  clock_in_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
  ),
  clock_out_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
  ),
  day_pattern: v.optional(
    v.pipe(
      v.picklist(['normal_day', 'prescribed_holiday', 'legal_holiday']),
      v.description(
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
      ),
    ),
  ),
  early_leaving_mins: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description('早退分の時間（分単位）'),
    ),
  ),
  is_absence: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
      ),
    ),
  ),
  lateness_mins: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description('遅刻分の時間（分単位）'),
    ),
  ),
  normal_work_clock_in_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
  ),
  normal_work_clock_out_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
  ),
  normal_work_mins: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
    ),
  ),
  note: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('勤怠メモ'))),
  paid_holidays: v.optional(
    v.pipe(
      v.array(
        v.object({
          type: v.pipe(
            v.picklist(['full', 'half', 'morning_off', 'afternoon_off', 'hourly']),
            v.description(
              '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
            ),
            v.metadata({ examples: ['half'] }),
          ),
          mins: v.optional(
            v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              v.description(
                '有給休暇を利用した時間（分単位） ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
              ),
            ),
          ),
        }),
      ),
      v.description('[deprecated] 年次有給休暇の内訳 ※ 削除予定のため holidays をご利用ください'),
      v.metadata({ deprecated: true }),
    ),
  ),
  holidays: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesWorkRecordHolidayRequestSchema),
      v.description(
        '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
      ),
    ),
  ),
  special_holiday: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ examples: ['1.0'], deprecated: true }),
    ),
  ),
  special_holiday_setting_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください'),
      v.metadata({ deprecated: true }),
    ),
  ),
  half_special_holiday_mins: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  hourly_special_holiday_mins: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  use_attendance_deduction: v.optional(
    v.pipe(v.boolean(), v.description('欠勤・遅刻・早退を控除対象時間に算入するかどうか')),
  ),
  use_default_work_pattern: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
      ),
    ),
  ),
})

export type ApiV1EmployeesWorkRecordsControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = v.partial(
  v.object({
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID（必須）'),
    ),
    break_records: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema),
      v.description('休憩時間のリスト'),
    ),
    work_record_segments: v.pipe(
      v.array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema),
      v.description('出退勤のリスト'),
    ),
    clock_in_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
    clock_out_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
    day_pattern: v.pipe(
      v.picklist(['normal_day', 'prescribed_holiday', 'legal_holiday']),
      v.description(
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
      ),
    ),
    early_leaving_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description('早退分の時間（分単位）'),
    ),
    is_absence: v.pipe(
      v.boolean(),
      v.description(
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
      ),
    ),
    lateness_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description('遅刻分の時間（分単位）'),
    ),
    normal_work_clock_in_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
    normal_work_clock_out_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description(
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
    normal_work_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      ),
    ),
    note: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('勤怠メモ')),
    paid_holiday: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ examples: ['1.0'], deprecated: true }),
    ),
    half_paid_holiday_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_paid_holiday_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
    special_holiday: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ examples: ['1.0'], deprecated: true }),
    ),
    special_holiday_setting_id: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください'),
      v.metadata({ deprecated: true }),
    ),
    half_special_holiday_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
    hourly_special_holiday_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(1440),
      ),
      v.description(
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      ),
      v.metadata({ deprecated: true }),
    ),
    use_attendance_deduction: v.pipe(
      v.boolean(),
      v.description('欠勤・遅刻・早退を控除対象時間に算入するかどうか'),
    ),
    use_default_work_pattern: v.pipe(
      v.boolean(),
      v.description(
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
      ),
    ),
  }),
)

export type LegacyApiV1EmployeesWorkRecordsControllerUpdateBody = v.InferOutput<
  typeof LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  work_days: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('総勤務日数'),
    ),
  ),
  work_days_on_weekdays: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('所定労働日の勤務日数'),
    ),
  ),
  work_days_on_prescribed_holidays: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('所定休日の勤務日数'),
    ),
  ),
  work_days_on_legal_holidays: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('法定休日の勤務日数'),
    ),
  ),
  total_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('労働時間（分）'),
    ),
  ),
  total_normal_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('所定労働時間（分）'),
    ),
  ),
  total_excess_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  total_overtime_within_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('給与計算に用いられる法定内残業時間（分）'),
    ),
  ),
  total_holiday_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('法定休日労働時間（分）'),
    ),
  ),
  total_latenight_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('深夜労働時間（分）'),
    ),
  ),
  total_actual_excess_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  total_actual_overtime_within_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('実労働時間ベースの法定内残業時間（分）'),
    ),
  ),
  total_overtime_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  total_overtime_excess_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('時間外労働時間（分）'),
    ),
  ),
  total_prescribed_holiday_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('所定休日労働時間（分）'),
    ),
  ),
  num_absences: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('欠勤日数'),
    ),
  ),
  num_absences_for_deduction: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(9999.999),
      ),
      v.description(
        '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
      ),
    ),
  ),
  total_lateness_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('遅刻時間（分）'),
    ),
  ),
  total_lateness_mins_for_deduction: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
      ),
    ),
  ),
  total_early_leaving_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('早退時間（分）'),
    ),
  ),
  total_early_leaving_mins_for_deduction: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
      ),
    ),
  ),
  num_paid_holidays: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(31),
      ),
      v.description('有給取得日数'),
    ),
  ),
  total_shortage_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('不足時間（分）（フレックスタイム制でのみ使用）'),
    ),
  ),
  total_deemed_paid_excess_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  total_deemed_paid_overtime_within_statutory_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('みなし外の法定内残業時間（分）（裁量労働制でのみ使用）'),
    ),
  ),
  total_deemed_paid_overtime_except_normal_work_mins: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('みなし外の時間外労働時間（分）（裁量労働制でのみ使用）'),
    ),
  ),
})

export type ApiV1EmployeesWorkRecordSummaryControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema
>

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = v.array(
  ApiV1EmployeesTimeClockSerializerSchema,
)

export type ApiV1EmployeesTimeClocksControllerIndexResponse = v.InferOutput<
  typeof ApiV1EmployeesTimeClocksControllerIndexResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = v.partial(
  v.object({ employee_time_clock: ApiV1EmployeesTimeClockSerializerSchema }),
)

export type ApiV1EmployeesTimeClocksControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesTimeClocksControllerShowResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = v.partial(
  v.object({
    available_types: v.pipe(
      v.array(
        v.pipe(
          v.picklist(['clock_in', 'break_begin', 'break_end', 'clock_out']),
          v.metadata({ examples: ['clock_in'] }),
        ),
      ),
      v.description(
        '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
      ),
    ),
    base_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('打刻基準日'),
      v.metadata({ examples: ['2018-07-31'] }),
    ),
  }),
)

export type ApiV1EmployeesTimeClocksControllerAvailableTypesResponse = v.InferOutput<
  typeof ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = v.partial(
  v.object({ employee_time_clock: ApiV1EmployeesTimeClockSerializerSchema }),
)

export type ApiV1EmployeesTimeClocksControllerCreateResponse = v.InferOutput<
  typeof ApiV1EmployeesTimeClocksControllerCreateResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('(required)'),
  ),
  type: v.pipe(
    v.picklist(['clock_in', 'break_begin', 'break_end', 'clock_out']),
    v.description(
      '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
    ),
  ),
  base_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
      ),
      v.metadata({ examples: ['2018-07-31'] }),
    ),
  ),
  datetime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
      v.description('打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)'),
      v.metadata({ examples: ['2018-07-31 08:00:00'] }),
    ),
  ),
})

export type ApiV1EmployeesTimeClocksControllerCreateBody = v.InferOutput<
  typeof ApiV1EmployeesTimeClocksControllerCreateBodySchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = v.partial(
  v.object({
    employee_payroll_statements: v.array(ApiV1SalariesEmployeePayrollStatementSerializerSchema),
    total_count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('指定した年月に支払いのある給与明細の合計件数'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse = v.InferOutput<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = v.partial(
  v.object({ employee_payroll_statement: ApiV1SalariesEmployeePayrollStatementSerializerSchema }),
)

export type ApiV1SalariesEmployeePayrollStatementsControllerShowResponse = v.InferOutput<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = v.partial(
  v.object({ employee_payroll_statement: ApiV1BonusesEmployeePayrollStatementSerializerSchema }),
)

export type ApiV1BonusesEmployeePayrollStatementsControllerShowResponse = v.InferOutput<
  typeof ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1GroupCreateRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('作成対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  group: ApiV1GroupCreateRequestParamsSchema,
})

export type ApiV1GroupCreateRequest = v.InferOutput<typeof ApiV1GroupCreateRequestSchema>

export const ApiV1GroupResponseSchema = v.object({ group: ApiV1GroupResponseParamsSchema })

export type ApiV1GroupResponse = v.InferOutput<typeof ApiV1GroupResponseSchema>

export const ApiV1GroupUpdateRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('作成対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  group: ApiV1GroupUpdateRequestParamsSchema,
})

export type ApiV1GroupUpdateRequest = v.InferOutput<typeof ApiV1GroupUpdateRequestSchema>

export const ApiV1PositionResponseSchema = v.object({ position: ApiV1PositionResponseParamsSchema })

export type ApiV1PositionResponse = v.InferOutput<typeof ApiV1PositionResponseSchema>

export const ApiV1PositionRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('作成対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  position: ApiV1PositionRequestParamsSchema,
})

export type ApiV1PositionRequest = v.InferOutput<typeof ApiV1PositionRequestSchema>

export const ApiV1MonthlyAttendanceIndexResponseSchema = v.object({
  monthly_attendances: v.array(ApiV1MonthlyAttendanceIndexResponseParamsSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1MonthlyAttendanceIndexResponse = v.InferOutput<
  typeof ApiV1MonthlyAttendanceIndexResponseSchema
>

export const ApiV1MonthlyAttendanceResponseSchema = v.object({
  monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema,
})

export type ApiV1MonthlyAttendanceResponse = v.InferOutput<
  typeof ApiV1MonthlyAttendanceResponseSchema
>

export const ApiV1MonthlyAttendanceCreateRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  target_year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('対象年（必須）'),
    v.metadata({ examples: [2022] }),
  ),
  target_month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description('対象月（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1MonthlyAttendanceCreateRequest = v.InferOutput<
  typeof ApiV1MonthlyAttendanceCreateRequestSchema
>

export const ApiV1MonthlyAttendanceUpdateRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1MonthlyAttendanceUpdateRequest = v.InferOutput<
  typeof ApiV1MonthlyAttendanceUpdateRequestSchema
>

export const ApiV1WorkTimeIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  clear_work_time: v.pipe(
    v.boolean(),
    v.description('勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）'),
  ),
  clock_in_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      ),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  clock_out_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      ),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  work_records: v.optional(
    v.pipe(
      v.array(
        v.object({
          clock_in_at: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('開始時刻'),
            v.metadata({ examples: ['12:00'] }),
          ),
          clock_out_at: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('終了時刻'),
            v.metadata({ examples: ['23:59'] }),
          ),
        }),
      ),
      v.description('勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。'),
    ),
  ),
  lateness_mins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('遅刻分の時間（分単位）'),
  ),
  early_leaving_mins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('早退分の時間（分単位）'),
  ),
  break_records: v.optional(
    v.pipe(
      v.array(
        v.object({
          clock_in_at: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('開始時刻'),
            v.metadata({ examples: ['12:00'] }),
          ),
          clock_out_at: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('終了時刻'),
            v.metadata({ examples: ['23:59'] }),
          ),
        }),
      ),
      v.description('休憩時間のリスト'),
    ),
  ),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1WorkTimeIndexResponseParams = v.InferOutput<
  typeof ApiV1WorkTimeIndexResponseParamsSchema
>

export const ApiV1WorkTimeResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請ID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  application_number: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請No'),
    v.metadata({ examples: [1] }),
  ),
  applicant_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請者のユーザーID'),
    v.metadata({ examples: [1] }),
  ),
  approver_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('承認者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      v.description(
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      ),
    ),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日'),
  ),
  clear_work_time: v.pipe(
    v.boolean(),
    v.description('勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）'),
    v.metadata({ examples: [false] }),
  ),
  clock_in_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      ),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  clock_out_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description(
        '勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      ),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  work_records: v.optional(
    v.pipe(
      v.array(v.unknown()),
      v.description('勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。'),
    ),
  ),
  lateness_mins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('遅刻分の時間（分単位）'),
  ),
  early_leaving_mins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('早退分の時間（分単位）'),
  ),
  break_records: v.optional(v.pipe(v.array(v.unknown()), v.description('休憩時間のリスト'))),
  issue_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('申請日'),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
    v.description(
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    ),
    v.metadata({ examples: ['in_progress'] }),
  ),
  passed_auto_check: v.pipe(
    v.boolean(),
    v.description('自動チェック結果'),
    v.metadata({ examples: [true] }),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_flow_route_name: v.pipe(
    v.string(),
    v.description('申請経路名'),
    v.metadata({ examples: ['申請経路'] }),
  ),
  approval_flow_logs: v.pipe(v.array(ApiV1ApprovalFlowLogsParamsSchema), v.description('承認履歴')),
  comments: v.pipe(
    v.array(ApiV1ApprovalFlowCommentsParamsSchema),
    v.description(
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    ),
  ),
  current_step_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
      v.metadata({ examples: [1] }),
    ),
  ),
  current_round: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description(
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    ),
    v.metadata({ examples: [1] }),
  ),
  proxy_applicant_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('代理申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1WorkTimeResponseParams = v.InferOutput<typeof ApiV1WorkTimeResponseParamsSchema>

export const ApiV1PaidHolidayIndexResponseSchema = v.object({
  paid_holidays: v.array(
    v.union([
      ApiV1PaidHolidayIndexResponseParamsSchema,
      LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    ]),
  ),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1PaidHolidayIndexResponse = v.InferOutput<
  typeof ApiV1PaidHolidayIndexResponseSchema
>

export const ApiV1PaidHolidayResponseSchema = v.object({
  paid_holiday: v.union([
    ApiV1PaidHolidayResponseParamsSchema,
    LegacyApiV1PaidHolidayResponseParamsSchema,
  ]),
})

export type ApiV1PaidHolidayResponse = v.InferOutput<typeof ApiV1PaidHolidayResponseSchema>

export const ApiV1PaidHolidayRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日（必須）'),
    v.metadata({ examples: ['2018-07-31'] }),
  ),
  values: v.array(
    v.object({
      type: v.pipe(
        v.picklist(['full', 'half', 'morning', 'afternoon', 'hourly']),
        v.description(
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        ),
        v.metadata({ examples: ['half'] }),
      ),
      start_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description(
            '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          ),
          v.metadata({ examples: ['12:00'] }),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description(
            '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          ),
          v.metadata({ examples: ['23:59'] }),
        ),
      ),
    }),
  ),
  comment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1PaidHolidayRequest = v.InferOutput<typeof ApiV1PaidHolidayRequestSchema>

export const LegacyApiV1PaidHolidayRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日（必須）'),
    v.metadata({ examples: ['2018-07-31'] }),
  ),
  holiday_type: v.pipe(
    v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
    v.description(
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
    ),
    v.metadata({ examples: ['half'] }),
  ),
  start_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
      v.description(
        '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
      ),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
      v.description(
        '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
      ),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  comment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type LegacyApiV1PaidHolidayRequest = v.InferOutput<
  typeof LegacyApiV1PaidHolidayRequestSchema
>

export const ApiV1specialHolidayIndexResponseSchema = v.object({
  special_holidays: v.array(
    v.object({
      id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('申請ID'),
        v.metadata({ examples: [1] }),
      ),
      company_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('事業所ID'),
        v.metadata({ examples: [1] }),
      ),
      application_number: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('申請No'),
        v.metadata({ examples: [1] }),
      ),
      applicant_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('申請者のユーザーID'),
        v.metadata({ examples: [1] }),
      ),
      approver_ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                  v.minValue(1),
                  v.maxValue(2147483647),
                ),
              ),
              v.description('承認者のユーザーID'),
              v.metadata({ examples: [1] }),
            ),
          ),
          v.description(
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
          ),
        ),
      ),
      target_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        v.description('対象日'),
      ),
      special_holiday_setting_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('特別休暇設定ID'),
        v.metadata({ examples: [1] }),
      ),
      special_holiday_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('特別休暇名称'),
        v.metadata({ examples: ['特別休暇名称'] }),
      ),
      holiday_type: v.pipe(
        v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
        v.description(
          '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
        ),
        v.metadata({ examples: ['half'] }),
      ),
      start_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定開始時間'),
          v.metadata({ examples: ['12:00'] }),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
          v.description('取得予定終了時間'),
          v.metadata({ examples: ['23:59'] }),
        ),
      ),
      issue_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        v.description('申請日'),
      ),
      comment: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('申請理由'),
          v.metadata({ examples: ['申請理由'] }),
        ),
      ),
      status: v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.description(
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        ),
        v.metadata({ examples: ['in_progress'] }),
      ),
      revoke_status: v.pipe(
        v.nullable(v.picklist(['revoking', 'revoked'])),
        v.description(
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        ),
        v.metadata({ examples: [null] }),
      ),
      passed_auto_check: v.pipe(
        v.boolean(),
        v.description('自動チェック結果'),
        v.metadata({ examples: [true] }),
      ),
      proxy_applicant_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description('代理申請者のユーザーID'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  ),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1specialHolidayIndexResponse = v.InferOutput<
  typeof ApiV1specialHolidayIndexResponseSchema
>

export const ApiV1specialHolidayResponseSchema = v.object({
  special_holiday: v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('申請ID'),
      v.metadata({ examples: [1] }),
    ),
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    application_number: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('申請No'),
      v.metadata({ examples: [1] }),
    ),
    applicant_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('申請者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
    approver_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
        v.description(
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        ),
      ),
    ),
    target_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('対象日'),
    ),
    special_holiday_setting_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('特別休暇設定ID'),
      v.metadata({ examples: [1] }),
    ),
    special_holiday_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('特別休暇名称'),
      v.metadata({ examples: ['特別休暇名称'] }),
    ),
    holiday_type: v.pipe(
      v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
      v.description(
        '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
      ),
      v.metadata({ examples: ['half'] }),
    ),
    start_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
        v.description('取得予定開始時間'),
        v.metadata({ examples: ['12:00'] }),
      ),
    ),
    end_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
        v.description('取得予定終了時間'),
        v.metadata({ examples: ['23:59'] }),
      ),
    ),
    issue_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('申請日'),
    ),
    comment: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('申請理由'),
        v.metadata({ examples: ['申請理由'] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
      v.description(
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      ),
      v.metadata({ examples: ['in_progress'] }),
    ),
    revoke_status: v.pipe(
      v.nullable(v.picklist(['revoking', 'revoked'])),
      v.description(
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      ),
      v.metadata({ examples: [null] }),
    ),
    passed_auto_check: v.pipe(
      v.boolean(),
      v.description('自動チェック結果'),
      v.metadata({ examples: [true] }),
    ),
    approval_flow_route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('申請経路ID'),
      v.metadata({ examples: [1] }),
    ),
    approval_flow_route_name: v.pipe(
      v.string(),
      v.description('申請経路名'),
      v.metadata({ examples: ['申請経路'] }),
    ),
    approval_flow_logs: v.pipe(
      v.array(ApiV1ApprovalFlowLogsParamsSchema),
      v.description('承認履歴'),
    ),
    comments: v.pipe(
      v.array(ApiV1ApprovalFlowCommentsParamsSchema),
      v.description(
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
      ),
    ),
    current_step_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
        ),
        v.description('現在承認ステップID<br>\n申請を差戻した場合、nullになります。'),
        v.metadata({ examples: [1] }),
      ),
    ),
    current_round: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description(
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      ),
      v.metadata({ examples: [1] }),
    ),
    proxy_applicant_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
        ),
        v.description('代理申請者のユーザーID'),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
})

export type ApiV1specialHolidayResponse = v.InferOutput<typeof ApiV1specialHolidayResponseSchema>

export const ApiV1specialHolidayRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日（必須）'),
    v.metadata({ examples: ['2018-07-31'] }),
  ),
  special_holiday_setting_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('特別休暇設定ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  holiday_type: v.pipe(
    v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
    v.description(
      '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
    ),
    v.metadata({ examples: ['half'] }),
  ),
  start_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
      v.description('取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
      v.description('取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  comment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1specialHolidayRequest = v.InferOutput<typeof ApiV1specialHolidayRequestSchema>

export const ApiV1OvertimeWorkIndexResponseSchema = v.object({
  overtime_works: v.array(ApiV1OvertimeWorkIndexResponseParamsSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1OvertimeWorkIndexResponse = v.InferOutput<
  typeof ApiV1OvertimeWorkIndexResponseSchema
>

export const ApiV1OvertimeWorkResponseSchema = v.object({
  overtime_work: ApiV1OvertimeWorkResponseParamsSchema,
})

export type ApiV1OvertimeWorkResponse = v.InferOutput<typeof ApiV1OvertimeWorkResponseSchema>

export const ApiV1OvertimeWorkRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  target_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('対象日（必須）'),
  ),
  start_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定開始時間'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  end_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      v.description('取得予定終了時間'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  early_work_start_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description('実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  early_work_end_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description('実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  overtime_work_start_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description('実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  overtime_work_end_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
      v.description('実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須'),
      v.metadata({ examples: ['23:59'] }),
    ),
  ),
  comment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('申請理由'),
      v.metadata({ examples: ['申請理由'] }),
    ),
  ),
  approval_flow_route_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('申請経路ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  approver_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1OvertimeWorkRequest = v.InferOutput<typeof ApiV1OvertimeWorkRequestSchema>

export const ApiV1ApprovalActionRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  approval_action: v.pipe(
    v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
    v.description(
      '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
    ),
    v.metadata({ examples: ['approve'] }),
  ),
  target_round: v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    v.description(
      '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
    ),
    v.metadata({ examples: [1] }),
  ),
  target_step_id: v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    v.description('対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。'),
    v.metadata({ examples: [1] }),
  ),
  next_approver_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      v.description('次のステップの承認者のユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
})

export type ApiV1ApprovalActionRequest = v.InferOutput<typeof ApiV1ApprovalActionRequestSchema>

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('申請経路名'), v.metadata({ examples: ['申請経路'] })),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('申請経路の説明'),
      v.metadata({ examples: ['申請経路の説明'] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('更新したユーザーのユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  definition_system: v.optional(
    v.pipe(
      v.boolean(),
      v.description('システム作成の申請経路かどうか'),
      v.metadata({ examples: [true] }),
    ),
  ),
  first_step_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('最初の承認ステップのID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  usages: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.picklist(['AttendanceWorkflow', 'PersonalDataWorkflow']),
          v.metadata({ examples: ['AttendanceWorkflow'] }),
        ),
      ),
      v.description(
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
      ),
    ),
  ),
})

export type ApiV1ApprovalFlowRouteIndexResponseParams = v.InferOutput<
  typeof ApiV1ApprovalFlowRouteIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = v.object({
  approval_flow_routes: v.array(ApiV1ApprovalFlowRouteIndexResponseParamsSchema),
})

export type ApiV1ApprovalFlowRoutesIndexResponse = v.InferOutput<
  typeof ApiV1ApprovalFlowRoutesIndexResponseSchema
>

export const ApiV1FlowRouteStepSrializerSchema = v.pipe(
  v.array(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        v.description('承認ステップID'),
        v.metadata({ examples: [1] }),
      ),
      next_step_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
        v.description('次の承認ステップID'),
        v.metadata({ examples: [2] }),
      ),
      resource_type: v.pipe(
        v.picklist([
          'predefined_user',
          'selected_user',
          'unspecified',
          'and_resource',
          'or_resource',
          'and_position',
          'or_position',
        ]),
        v.description(
          '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
        ),
        v.metadata({ examples: ['predefined_user'] }),
      ),
      user_ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
              v.description('承認者のユーザーID'),
              v.metadata({ examples: [3] }),
            ),
          ),
          v.description('承認者のユーザーID (配列)'),
        ),
      ),
    }),
  ),
  v.description('承認ステップ（配列）'),
)

export type ApiV1FlowRouteStepSrializer = v.InferOutput<typeof ApiV1FlowRouteStepSrializerSchema>

export const ApiV1ApprovalFlowRouteResponseParamsSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('申請経路ID'),
    v.metadata({ examples: [1] }),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('申請経路名'), v.metadata({ examples: ['申請経路'] })),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('申請経路の説明'),
      v.metadata({ examples: ['申請経路の説明'] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('更新したユーザーのユーザーID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  definition_system: v.optional(
    v.pipe(
      v.boolean(),
      v.description('システム作成の申請経路かどうか'),
      v.metadata({ examples: [true] }),
    ),
  ),
  first_step_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('最初の承認ステップのID'),
      v.metadata({ examples: [1] }),
    ),
  ),
  usages: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.picklist(['AttendanceWorkflow', 'PersonalDataWorkflow']),
          v.metadata({ examples: ['AttendanceWorkflow'] }),
        ),
      ),
      v.description(
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
      ),
    ),
  ),
  steps: v.optional(ApiV1FlowRouteStepSrializerSchema),
})

export type ApiV1ApprovalFlowRouteResponseParams = v.InferOutput<
  typeof ApiV1ApprovalFlowRouteResponseParamsSchema
>

export const ApiV1ApprovalFlowRouteResponseSchema = v.object({
  approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema,
})

export type ApiV1ApprovalFlowRouteResponse = v.InferOutput<
  typeof ApiV1ApprovalFlowRouteResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentParamsSchema = v.partial(
  v.object({
    employee_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    num: v.pipe(v.string(), v.description('従業員番号')),
    employee_display_name: v.pipe(v.string(), v.description('従業員名')),
    is_not_adjust: v.pipe(
      v.boolean(),
      v.description('年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象'),
    ),
    status: v.pipe(
      v.picklist(['initialized', 'in_employee_progress', 'submitted', 'fixed']),
      v.description(
        '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
      ),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentParams = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentParamsSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = v.partial(
  v.object({
    employees: v.array(ApiV1EmployeeYearendAdjustmentParamsSchema),
    total_count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('合計件数'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentControllerIndexResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = v.object({
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓 null不可'),
    v.metadata({ examples: ['山田'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名 null不可'),
    v.metadata({ examples: ['太郎'] }),
  ),
  last_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓カナ'),
    v.metadata({ examples: ['ヤマダ'] }),
  ),
  first_name_kana: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名カナ'),
    v.metadata({ examples: ['タロウ'] }),
  ),
  zipcode1: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(3)),
    v.description('住民票住所の郵便番号1'),
    v.metadata({ examples: ['141'] }),
  ),
  zipcode2: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4)),
    v.description('住民票住所の郵便番号2'),
    v.metadata({ examples: ['0031'] }),
  ),
  prefecture_code: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
    v.description(
      '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    ),
    v.metadata({ examples: [12] }),
  ),
  address: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('住民票住所の市区町村以降の住所'),
    v.metadata({ examples: ['品川区大崎1-2-2'] }),
  ),
  address_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所カナ'),
      v.metadata({ examples: ['シナガワクオオサキ1-2-2'] }),
    ),
  ),
  payer_type: v.optional(
    v.pipe(
      v.picklist(['kou', 'otsu', 'hei']),
      v.description('所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙'),
    ),
  ),
  widow_type: v.optional(
    v.pipe(
      v.picklist(['na', 'widow', 'one_parent']),
      v.description('寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親'),
    ),
  ),
  disability_type: v.optional(
    v.pipe(
      v.picklist(['na', 'general', 'heavy']),
      v.description('障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者'),
    ),
  ),
  married: v.optional(v.pipe(v.boolean(), v.description('配偶者の有無 null不可'))),
  is_working_student: v.optional(v.pipe(v.boolean(), v.description('勤労学生かどうか null不可'))),
  is_foreigner: v.optional(v.pipe(v.boolean(), v.description('外国人かどうか null不可'))),
  other_company_revenue: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(1999999999))),
      v.description('その他の事業所の給与収入'),
      v.metadata({ examples: [1000000] }),
    ),
  ),
  all_other_income: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(1999999999))),
      v.description('給与以外の所得'),
      v.metadata({ examples: [1000000] }),
    ),
  ),
  householder: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
      ),
    ),
  ),
  householder_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('世帯主の名前'),
      v.metadata({ examples: ['山田 太郎'] }),
    ),
  ),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = v.partial(
  v.object({
    employee_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('従業員ID'),
    ),
    num: v.pipe(
      v.string(),
      v.description(
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      ),
      v.metadata({ examples: ['A-001'] }),
    ),
    last_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓 null不可'),
      v.metadata({ examples: ['山田'] }),
    ),
    first_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名 null不可'),
      v.metadata({ examples: ['太郎'] }),
    ),
    last_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓カナ'),
      v.metadata({ examples: ['ヤマダ'] }),
    ),
    first_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名カナ'),
      v.metadata({ examples: ['タロウ'] }),
    ),
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('生年月日'),
    ),
    entry_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('入社日'),
    ),
    retire_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('退職日'),
    ),
    employment_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      ),
    ),
    title: v.pipe(v.nullable(v.string()), v.description('肩書')),
    zipcode1: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description('住民票住所の郵便番号1'),
      v.metadata({ examples: ['141'] }),
    ),
    zipcode2: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description('住民票住所の郵便番号2'),
      v.metadata({ examples: ['0031'] }),
    ),
    prefecture_code: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46))),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      ),
      v.metadata({ examples: [12] }),
    ),
    address: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('住民票住所の市区町村以降の住所'),
      v.metadata({ examples: ['品川区大崎1-2-2'] }),
    ),
    address_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('住民票住所の市区町村以降の住所カナ'),
      v.metadata({ examples: ['シナガワクオオサキ1-2-2'] }),
    ),
    payer_type: v.pipe(
      v.picklist(['kou', 'otsu', 'hei']),
      v.description('所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙'),
    ),
    widow_type: v.pipe(
      v.picklist(['na', 'widow', 'one_parent']),
      v.description('寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親'),
    ),
    disability_type: v.pipe(
      v.picklist(['na', 'general', 'heavy']),
      v.description('障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者'),
    ),
    married: v.pipe(v.boolean(), v.description('配偶者の有無')),
    is_working_student: v.pipe(v.boolean(), v.description('勤労学生かどうか')),
    is_foreigner: v.pipe(v.boolean(), v.description('外国人かどうか')),
    other_company_revenue: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1999999999))),
      v.description('その他の事業所の給与収入'),
      v.metadata({ examples: [1000000] }),
    ),
    all_other_income: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(1999999999))),
      v.description('給与以外の所得'),
      v.metadata({ examples: [1000000] }),
    ),
    householder: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
      ),
    ),
    householder_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('世帯主の名前'),
      v.metadata({ examples: ['山田 太郎'] }),
    ),
    is_calc_income_tax: v.pipe(v.boolean(), v.description('所得税の計算対象かどうか')),
  }),
)

export type ApiV1EmployeeYearendAdjustmentEmployeeSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = v.partial(
  v.object({ employees: ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema }),
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('家族情報ID'),
      v.metadata({ examples: [1] }),
    ),
    last_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓 null不可'),
      v.metadata({ examples: ['山田'] }),
    ),
    first_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名 null不可'),
      v.metadata({ examples: ['花子'] }),
    ),
    last_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓カナ'),
      v.metadata({ examples: ['ヤマダ'] }),
    ),
    first_name_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名カナ'),
      v.metadata({ examples: ['ハナコ'] }),
    ),
    relationship: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
      ),
    ),
    birth_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能'),
      v.metadata({ examples: ['1999-01-01'] }),
    ),
    social_insurance_and_tax_dependent: v.pipe(
      v.picklist([
        'social_insurance_and_tax',
        'tax_only',
        'social_insurance_only',
        'not_dependent',
      ]),
      v.description(
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
      ),
    ),
    income: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
      ),
    ),
    employment_revenue: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      ),
    ),
    all_other_income: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description(
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      ),
    ),
    disability_type: v.pipe(
      v.picklist(['na', 'general', 'heavy']),
      v.description(
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
      ),
    ),
    residence_type: v.pipe(
      v.picklist(['live_in', 'resident', 'non_resident']),
      v.description(
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
      ),
    ),
    zipcode1: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      ),
      v.metadata({ examples: ['141'] }),
    ),
    zipcode2: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description(
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      ),
      v.metadata({ examples: ['0031'] }),
    ),
    prefecture_code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      ),
      v.metadata({ examples: [12] }),
    ),
    address: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      ),
      v.metadata({ examples: ['品川区大崎1-2-2'] }),
    ),
    address_kana: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      ),
      v.metadata({ examples: ['シナガワクオオサキ1-2-2'] }),
    ),
    annual_remittance_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      ),
    ),
    non_resident_dependents_reason: v.pipe(
      v.picklist([
        'none',
        'over_16_to_under_30_or_over_70',
        'study_abroad',
        'handicapped',
        'over_38_man',
      ]),
      v.description(
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      ),
    ),
    is_resident_tax_only_deduction: v.pipe(
      v.boolean(),
      v.description(
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
      ),
    ),
    retirement_income: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('退職所得'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentDependentSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentDependentSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('保険料id'),
    ),
    type: v.pipe(
      v.picklist([
        'life_care_pension_insurance',
        'earthquake_non_life_insurance',
        'social_insurance',
        'other_insurance',
      ]),
      v.description(
        '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
      ),
    ),
    category: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
      ),
      v.metadata({ examples: ['life'] }),
    ),
    new_or_old: v.pipe(
      v.picklist(['new', 'old', 'none']),
      v.description(
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
      ),
    ),
    company_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['freee生命保険株式会社'] }),
    ),
    kind_of_purpose: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['利差配当付終身'] }),
    ),
    period: v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description(
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['終身'] }),
    ),
    policyholder_last_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['契約'] }),
    ),
    policyholder_first_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['太郎'] }),
    ),
    recipient_last_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['受取'] }),
    ),
    recipient_first_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['太郎'] }),
    ),
    recipient_relationship: v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description(
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['child'] }),
    ),
    payment_start_date: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/))),
      v.description(
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['2000-04-01'] }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(99999999)),
      v.description('保険料額'),
      v.metadata({ examples: [1000000] }),
    ),
    certification_type: v.pipe(
      v.nullable(v.literal('xml')),
      v.description(
        '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
      ),
    ),
    is_group_insurance: v.pipe(
      v.nullable(v.boolean()),
      v.description('団体保険に該当するかどうか'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentInsuranceSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('住宅ローンID'),
      v.metadata({ examples: [1] }),
    ),
    residence_start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('居住開始の年月日'),
      v.metadata({ examples: ['2022-03-31'] }),
    ),
    remaining_balance_at_yearend: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
      v.description('住宅借入金等年末残高'),
      v.metadata({ examples: [5000000] }),
    ),
    category: v.pipe(
      v.picklist(['general', 'qualified', 'extension', 'earthquake']),
      v.description(
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
      ),
    ),
    specific_case_type: v.pipe(
      v.picklist([
        'not_qualified',
        'specified',
        'special_specified_or_special_exception',
        'exception_special_exception',
        'special_residential_house',
      ]),
      v.description(
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
      ),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentHousingLoanSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = v.partial(
  v.object({
    fixed_payroll: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定給与額'),
      v.metadata({ examples: [10000000] }),
    ),
    fixed_payroll_deduction: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定給与控除額'),
      v.metadata({ examples: [1000000] }),
    ),
    fixed_payroll_income_tax: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定給与所得税額'),
      v.metadata({ examples: [1000000] }),
    ),
    fixed_bonus: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定賞与額'),
      v.metadata({ examples: [10000000] }),
    ),
    fixed_bonus_deduction: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定賞与控除額'),
      v.metadata({ examples: [1000000] }),
    ),
    fixed_bonus_income_tax: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('確定賞与所得税額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_payroll_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与額'),
      v.metadata({ examples: [500000] }),
    ),
    unentered_payroll_deduction_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与控除額'),
      v.metadata({ examples: [500000] }),
    ),
    unentered_payroll_income_tax_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与所得税額'),
      v.metadata({ examples: [500000] }),
    ),
    unentered_bonus_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与額'),
      v.metadata({ examples: [500000] }),
    ),
    unentered_bonus_deduction_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与控除額'),
      v.metadata({ examples: [500000] }),
    ),
    unentered_bonus_income_tax_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与所得税額'),
      v.metadata({ examples: [500000] }),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = v.nullable(
  v.partial(
    v.object({
      income: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
        v.description('前職の支払金額'),
        v.metadata({ examples: [5000000] }),
      ),
      deduction: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
        v.description('前職の社会保険料等の金額'),
        v.metadata({ examples: [1200000] }),
      ),
      withholding_tax_amount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
        v.description('前職の源泉徴収額'),
        v.metadata({ examples: [100000] }),
      ),
      company_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('前職の社名'),
        v.metadata({ examples: ['株式会社 前職'] }),
      ),
      company_address: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('前職の事業所住所'),
        v.metadata({ examples: ['品川区大崎1-2-2'] }),
      ),
      retire_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能'),
        v.metadata({ examples: ['2022-03-31'] }),
      ),
    }),
  ),
)

export type ApiV1EmployeeYearendAdjustmentPreviousJobSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = v.partial(
  v.object({
    employee: v.pipe(
      ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema,
      v.description('本人情報'),
    ),
    dependents: v.pipe(
      v.array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema),
      v.description('家族情報(年末調整対象外の場合は取得できません。)'),
    ),
    insurances: v.pipe(
      v.array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema),
      v.description('保険料情報(年末調整対象外の場合は取得できません。)'),
    ),
    housing_loan_deduction: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('住宅借入金等特別控除(年末調整対象外の場合は取得できません。)'),
      v.metadata({ examples: [500000] }),
    ),
    housing_loans: v.pipe(
      v.array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema),
      v.description('住宅ローン(年末調整対象外の場合は取得できません。)'),
    ),
    payroll_and_bonus: v.pipe(
      ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
      v.description('給与・賞与'),
    ),
    previous_job: v.pipe(
      v.nullable(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema),
      v.description('前職情報'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema = v.partial(
  v.object({
    unentered_payroll_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_payroll_deduction_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与控除額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_payroll_income_tax_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力給与所得税額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_bonus_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_bonus_deduction_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与控除額'),
      v.metadata({ examples: [1000000] }),
    ),
    unentered_bonus_income_tax_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description('未入力賞与所得税額'),
      v.metadata({ examples: [1000000] }),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema =
  v.partial(
    v.object({ payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema }),
  )

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('家族情報ID（idがない場合は新規作成になる)'),
      v.metadata({ examples: [1] }),
    ),
  ),
  destroy: v.optional(
    v.pipe(
      v.boolean(),
      v.description('家族情報を削除するか true: 削除する, false: 削除しない'),
      v.metadata({ examples: [false] }),
    ),
  ),
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('姓 null不可'),
    v.metadata({ examples: ['山田'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('名 null不可'),
    v.metadata({ examples: ['花子'] }),
  ),
  last_name_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('姓カナ'),
      v.metadata({ examples: ['ヤマダ'] }),
    ),
  ),
  first_name_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('名カナ'),
      v.metadata({ examples: ['ハナコ'] }),
    ),
  ),
  relationship: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    ),
  ),
  birth_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能'),
    v.metadata({ examples: ['1999-01-01'] }),
  ),
  social_insurance_and_tax_dependent: v.pipe(
    v.picklist(['social_insurance_and_tax', 'tax_only', 'social_insurance_only', 'not_dependent']),
    v.description(
      '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    ),
  ),
  income: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
      ),
    ),
  ),
  employment_revenue: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      ),
    ),
  ),
  all_other_income: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-999999999),
        v.maxValue(999999999),
      ),
      v.description(
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
      ),
    ),
  ),
  disability_type: v.pipe(
    v.picklist(['na', 'general', 'heavy']),
    v.description(
      '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    ),
  ),
  residence_type: v.pipe(
    v.picklist(['live_in', 'resident', 'non_resident']),
    v.description(
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    ),
  ),
  zipcode1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      ),
      v.metadata({ examples: ['141'] }),
    ),
  ),
  zipcode2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
      v.description(
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      ),
      v.metadata({ examples: ['0031'] }),
    ),
  ),
  prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      ),
      v.metadata({ examples: [12] }),
    ),
  ),
  address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      ),
      v.metadata({ examples: ['品川区大崎1-2-2'] }),
    ),
  ),
  address_kana: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      ),
      v.metadata({ examples: ['シナガワクオオサキ1-2-2'] }),
    ),
  ),
  annual_remittance_amount: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description(
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      ),
    ),
  ),
  non_resident_dependents_reason: v.optional(
    v.pipe(
      v.picklist([
        'none',
        'over_16_to_under_30_or_over_70',
        'study_abroad',
        'handicapped',
        'over_38_man',
      ]),
      v.description(
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
      ),
    ),
  ),
  is_resident_tax_only_deduction: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
      ),
    ),
  ),
  retirement_income: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('退職所得'),
    ),
  ),
})

export type ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  dependents: v.pipe(
    v.array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema),
    v.description('家族情報'),
  ),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = v.partial(
  v.object({
    dependents: v.pipe(
      v.array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema),
      v.description('家族情報'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = v.object({
  income: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
    v.description('前職の支払金額'),
    v.metadata({ examples: [5000000] }),
  ),
  deduction: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
    v.description('前職の社会保険料等の金額'),
    v.metadata({ examples: [1200000] }),
  ),
  withholding_tax_amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
    v.description('前職の源泉徴収額'),
    v.metadata({ examples: [100000] }),
  ),
  company_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('前職の社名'),
    v.metadata({ examples: ['株式会社 前職'] }),
  ),
  company_address: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('前職の事業所住所'),
    v.metadata({ examples: ['品川区大崎1-2-2'] }),
  ),
  retire_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能'),
    v.metadata({ examples: ['2022-03-31'] }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema = v.partial(
  v.object({ previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema }),
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = v.object({
  type: v.pipe(
    v.picklist([
      'life_care_pension_insurance',
      'earthquake_non_life_insurance',
      'social_insurance',
      'other_insurance',
    ]),
    v.description(
      '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
    ),
  ),
  category: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
    ),
    v.metadata({ examples: ['life'] }),
  ),
  new_or_old: v.pipe(
    v.picklist(['new', 'old', 'none']),
    v.description(
      '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['freee生命保険株式会社'] }),
    ),
  ),
  kind_of_purpose: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['利差配当付終身'] }),
    ),
  ),
  period: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description(
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['終身'] }),
    ),
  ),
  policyholder_last_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['契約'] }),
    ),
  ),
  policyholder_first_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['太郎'] }),
    ),
  ),
  recipient_last_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['受取'] }),
    ),
  ),
  recipient_first_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['太郎'] }),
    ),
  ),
  recipient_relationship: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description(
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['child'] }),
    ),
  ),
  payment_start_date: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/))),
      v.description(
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      ),
      v.metadata({ examples: ['2000-04-01'] }),
    ),
  ),
  amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(99999999)),
    v.description('保険料額'),
    v.metadata({ examples: [1000000] }),
  ),
  is_group_insurance: v.optional(
    v.pipe(v.nullable(v.boolean()), v.description('団体保険に該当するかどうか')),
  ),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = v.partial(
  v.object({ insurances: v.array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema) }),
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = v.object({
  residence_start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[2-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能'),
    v.metadata({ examples: ['2022-03-31'] }),
  ),
  remaining_balance_at_yearend: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-999999999), v.maxValue(999999999)),
    v.description('住宅借入金等年末残高'),
    v.metadata({ examples: [5000000] }),
  ),
  category: v.pipe(
    v.picklist(['general', 'qualified', 'extension', 'earthquake']),
    v.description(
      '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
    ),
  ),
  specific_case_type: v.pipe(
    v.picklist([
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ]),
    v.description(
      '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
    ),
  ),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('更新対象事業所ID（必須）'),
    v.metadata({ examples: [1] }),
  ),
  housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema = v.partial(
  v.object({
    housing_loan_deduction: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('住宅借入金等特別控除'),
      v.metadata({ examples: [500000] }),
    ),
    housing_loans: v.pipe(
      v.array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema),
      v.description('住宅ローン'),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse = v.InferOutput<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema
>

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = v.object({
  attendance_tag: v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('勤怠タグID'),
      v.metadata({ examples: [1] }),
    ),
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('勤怠タグ名称'),
      v.metadata({ examples: ['勤怠タグの名称'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('勤怠タグ備考'),
      v.metadata({ examples: ['勤怠タグの備考'] }),
    ),
    max_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(999),
      ),
      v.description('勤怠タグ回数上限'),
      v.metadata({ examples: [1] }),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('勤怠タグ公開ステータス'),
      v.metadata({ examples: [true] }),
    ),
    is_employee_usable: v.pipe(
      v.boolean(),
      v.description('対象従業員が利用可能かどうか'),
      v.metadata({ examples: [true] }),
    ),
  }),
  amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(999),
    ),
    v.description('勤怠タグ回数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1EmployeesAssignedAttendanceTagSerializer = v.InferOutput<
  typeof ApiV1EmployeesAssignedAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('勤怠タグ名称'),
    v.metadata({ examples: ['勤怠タグの名称'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('勤怠タグ備考'),
    v.metadata({ examples: ['勤怠タグの備考'] }),
  ),
  input_unit_mins: v.pipe(
    v.union([
      v.literal(1),
      v.literal(5),
      v.literal(10),
      v.literal(15),
      v.literal(30),
      v.literal(60),
    ]),
    v.description('勤怠タグ時間数入力単位（分）'),
    v.metadata({ examples: [15] }),
  ),
  max_mins: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5999),
    ),
    v.description('勤怠タグ時間数上限（分）'),
    v.metadata({ examples: [480] }),
  ),
  published: v.pipe(
    v.boolean(),
    v.description('勤怠タグ公開ステータス'),
    v.metadata({ examples: [true] }),
  ),
  is_employee_usable: v.pipe(
    v.boolean(),
    v.description('対象従業員が利用可能かどうか'),
    v.metadata({ examples: [true] }),
  ),
})

export type ApiV1EmployeesAttendanceMinsTagSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = v.object({
  attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  mins: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5999),
    ),
    v.description('勤怠タグ時間数（分）'),
    v.metadata({ examples: [60] }),
  ),
})

export type ApiV1EmployeesAssignedAttendanceMinsTagSerializer = v.InferOutput<
  typeof ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = v.object({
  attendance_tag_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  mins: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5999),
    ),
    v.description('勤怠タグ時間数（分）'),
    v.metadata({ examples: [60] }),
  ),
})

export type ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSerializerSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('勤怠タグ名称'),
    v.metadata({ examples: ['勤怠タグの名称'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('勤怠タグ備考'),
    v.metadata({ examples: ['勤怠タグの備考'] }),
  ),
  max_amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(999),
    ),
    v.description('勤怠タグ回数上限'),
    v.metadata({ examples: [1] }),
  ),
  published: v.pipe(
    v.boolean(),
    v.description('勤怠タグ公開ステータス'),
    v.metadata({ examples: [true] }),
  ),
  is_employee_usable: v.pipe(
    v.boolean(),
    v.description('対象従業員が利用可能かどうか'),
    v.metadata({ examples: [true] }),
  ),
})

export type ApiV1EmployeesAttendanceTagSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = v.partial(
  v.object({
    employee_attendance_tags: v.array(ApiV1EmployeesAttendanceTagSerializerSchema),
    employee_attendance_mins_tags: v.array(ApiV1EmployeesAttendanceMinsTagSerializerSchema),
  }),
)

export type ApiV1EmployeesAttendanceTagsControllerIndexResponse = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema
>

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = v.partial(
  v.object({
    employee_attendance_tags: v.array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
    employee_attendance_mins_tags: v.array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  }),
)

export type ApiV1EmployeesAttendanceTagsControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagsControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = v.object({
  attendance_tag_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(999),
    ),
    v.description('勤怠タグ回数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1EmployeesAttendanceTagUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  employee_attendance_tags: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema),
      v.description('更新対象の勤怠タグのリスト'),
    ),
  ),
  employee_attendance_mins_tags: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema),
      v.description('更新対象の勤怠時間数タグのリスト'),
    ),
  ),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = v.partial(
  v.object({
    employee_attendance_tags: v.array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
    employee_attendance_mins_tags: v.array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  }),
)

export type ApiV1EmployeesAttendanceTagsControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummarySchema = v.object({
  attendance_tag: v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('勤怠タグID'),
      v.metadata({ examples: [1] }),
    ),
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('勤怠タグ名称'),
      v.metadata({ examples: ['勤怠タグの名称'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('勤怠タグ備考'),
      v.metadata({ examples: ['勤怠タグの備考'] }),
    ),
    max_amount: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(999),
      ),
      v.description('勤怠タグ回数上限'),
      v.metadata({ examples: [1] }),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('勤怠タグ公開ステータス'),
      v.metadata({ examples: [true] }),
    ),
    is_employee_usable: v.pipe(
      v.boolean(),
      v.description('対象従業員が利用可能かどうか'),
      v.metadata({ examples: [true] }),
    ),
  }),
  amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(99999),
    ),
    v.description('勤怠タグ回数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1EmployeesAttendanceTagSummary = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSummarySchema
>

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = v.object({
  attendance_mins_tag: v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('勤怠タグID'),
      v.metadata({ examples: [1] }),
    ),
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('勤怠タグ名称'),
      v.metadata({ examples: ['勤怠タグの名称'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('勤怠タグ備考'),
      v.metadata({ examples: ['勤怠タグの備考'] }),
    ),
    input_unit_mins: v.pipe(
      v.union([
        v.literal(1),
        v.literal(5),
        v.literal(10),
        v.literal(15),
        v.literal(30),
        v.literal(60),
      ]),
      v.description('時間数入力単位（分）'),
      v.metadata({ examples: [15] }),
    ),
    max_mins: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(5999),
      ),
      v.description('時間数上限（分）'),
      v.metadata({ examples: [180] }),
    ),
    published: v.pipe(
      v.boolean(),
      v.description('勤怠タグ公開ステータス'),
      v.metadata({ examples: [true] }),
    ),
    is_employee_usable: v.pipe(
      v.boolean(),
      v.description('対象従業員が利用可能かどうか'),
      v.metadata({ examples: [true] }),
    ),
  }),
  mins: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(44640),
    ),
    v.description('勤怠タグ時間数（分）'),
    v.metadata({ examples: [60] }),
  ),
})

export type ApiV1EmployeesAttendanceMinsTagSummary = v.InferOutput<
  typeof ApiV1EmployeesAttendanceMinsTagSummarySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = v.partial(
  v.object({
    employee_attendance_tag_summaries: v.array(ApiV1EmployeesAttendanceTagSummarySchema),
    employee_attendance_mins_tag_summaries: v.array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  }),
)

export type ApiV1EmployeesAttendanceTagSummariesControllerShowResponse = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = v.object({
  attendance_tag_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(99999),
    ),
    v.description('勤怠タグ回数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = v.object({
  attendance_tag_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('勤怠タグID'),
    v.metadata({ examples: [1] }),
  ),
  mins: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(44640),
    ),
    v.description('勤怠タグ時間数（分）'),
    v.metadata({ examples: [60] }),
  ),
})

export type ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  employee_attendance_tag_summaries: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema),
      v.description('更新対象の勤怠タグサマリのリスト'),
    ),
  ),
  employee_attendance_mins_tag_summaries: v.optional(
    v.pipe(
      v.array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema),
      v.description('更新対象の時間数タグサマリのリスト'),
    ),
  ),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = v.partial(
  v.object({
    employee_attendance_tag_summaries: v.array(ApiV1EmployeesAttendanceTagSummarySchema),
    employee_attendance_mins_tag_summaries: v.array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  }),
)

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema
>

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = v.object({
  group_memberships: v.array(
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
        ),
        v.description('グループ所属ID'),
        v.metadata({ examples: [1] }),
      ),
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('開始日'),
        v.metadata({ examples: ['2000-01-01'] }),
      ),
      end_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('終了日'),
        v.metadata({ examples: ['2020-01-01'] }),
      ),
      boss_id: v.optional(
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
          v.description('上司ID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      main_duty: v.pipe(
        v.picklist(['unspecified', 'sub_duty', 'main_duty']),
        v.description('主務'),
        v.metadata({ examples: ['main_duty'] }),
      ),
      group_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('部門ID'),
        v.metadata({ examples: [10] }),
      ),
      group_code: v.pipe(
        v.string(),
        v.description('部門コード'),
        v.metadata({ examples: ['group2'] }),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('部門名称'),
        v.metadata({ examples: ['営業部'] }),
      ),
      position_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('役職ID'),
          v.metadata({ examples: [1] }),
        ),
      ),
      position_code: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('役職コード'),
          v.metadata({ examples: ['position1'] }),
        ),
      ),
      position_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('役職名称'),
          v.metadata({ examples: ['部長'] }),
        ),
      ),
    }),
  ),
  total_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1EmployeesGroupMembershipsIndexSerializer = v.InferOutput<
  typeof ApiV1EmployeesGroupMembershipsIndexSerializerSchema
>

export const ApiV1AllowanceSerializerSchema = v.object({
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
    v.description('その他手当ID'),
  ),
  company_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('事業所ID'),
  ),
  name: v.pipe(v.string(), v.description('その他手当名')),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('説明'))),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly', 'bonus']),
    v.description('支給タイミング'),
  ),
  calc_type: v.pipe(
    v.picklist(['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag']),
    v.description('計算タイプ'),
  ),
  is_active: v.pipe(v.boolean(), v.description('表示状態')),
  amount: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('金額（変動手当の場合はnull）'),
    ),
  ),
  amount_source: v.pipe(
    v.picklist(['direct', 'system_overtime_charge', 'system_deduction_charge']),
    v.description('金額ソース'),
  ),
  is_daily_prorated: v.pipe(
    v.boolean(),
    v.description('日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）'),
  ),
  formula_element: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description(
        '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  formula_element_code: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
        ]),
      ),
      v.description('計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）'),
    ),
  ),
  round_type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['round', 'floor', 'ceil'])),
      v.description('端数処理（calc_typeがfixedの場合はnull）'),
    ),
  ),
  rate_multiplier: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
      ),
    ),
  ),
  company_profile_custom_field_id: v.optional(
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
      v.description('カスタム項目ID（calc_typeがcustomの場合のみ）'),
    ),
  ),
  attendance_tag_id: v.optional(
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
      v.description('勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）'),
    ),
  ),
  is_affect_income_tax: v.pipe(v.boolean(), v.description('所得税の計算に含める')),
  is_affect_employment_insurance: v.pipe(v.boolean(), v.description('社会保険料の計算に含める')),
  is_affect_labor_insurance: v.pipe(v.boolean(), v.description('労働保険料の計算に含める')),
  is_affect_overtime_wage_base: v.pipe(
    v.boolean(),
    v.description('割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）'),
  ),
  is_affect_attendance_deduction_base: v.pipe(
    v.boolean(),
    v.description('勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）'),
  ),
  is_affect_fixed_wage: v.pipe(
    v.boolean(),
    v.description('固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）'),
  ),
})

export type ApiV1AllowanceSerializer = v.InferOutput<typeof ApiV1AllowanceSerializerSchema>

export const ApiV1AllowancesIndexResponseSchema = v.object({
  allowances: v.array(ApiV1AllowanceSerializerSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1AllowancesIndexResponse = v.InferOutput<typeof ApiV1AllowancesIndexResponseSchema>

export const ApiV1AllowanceResponseSchema = v.object({ allowance: ApiV1AllowanceSerializerSchema })

export type ApiV1AllowanceResponse = v.InferOutput<typeof ApiV1AllowanceResponseSchema>

export const ApiV1DeductionSerializerSchema = v.object({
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
    v.description('控除ID'),
  ),
  company_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('事業所ID'),
  ),
  name: v.pipe(v.string(), v.description('控除名')),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('説明'))),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly', 'bonus']),
    v.description('控除タイミング'),
  ),
  calc_type: v.pipe(v.picklist(['fixed', 'attendance_day_tag']), v.description('計算タイプ')),
  is_active: v.pipe(v.boolean(), v.description('表示状態')),
  amount: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('金額')),
  is_affect_income_tax: v.pipe(v.boolean(), v.description('所得税の計算に含める')),
  attendance_tag_id: v.optional(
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
      v.description('勤怠タグID（calc_typeがattendance_day_tagの場合のみ）'),
    ),
  ),
})

export type ApiV1DeductionSerializer = v.InferOutput<typeof ApiV1DeductionSerializerSchema>

export const ApiV1DeductionsIndexResponseSchema = v.object({
  deductions: v.array(ApiV1DeductionSerializerSchema),
  total_count: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
    v.description('合計件数'),
    v.metadata({ examples: [1] }),
  ),
})

export type ApiV1DeductionsIndexResponse = v.InferOutput<typeof ApiV1DeductionsIndexResponseSchema>

export const ApiV1DeductionResponseSchema = v.object({ deduction: ApiV1DeductionSerializerSchema })

export type ApiV1DeductionResponse = v.InferOutput<typeof ApiV1DeductionResponseSchema>

export const ApiV1DeductionCreateRequestSerializerSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(240)),
    v.description('控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可'),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('説明。最大255文字'),
    ),
  ),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly', 'bonus']),
    v.description('控除タイミング'),
  ),
  calc_type: v.pipe(v.literal('fixed'), v.description('計算タイプ')),
  amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-99999999), v.maxValue(99999999)),
    v.description('金額。-100,000,000 より大きく 100,000,000 未満'),
  ),
  is_affect_income_tax: v.pipe(v.boolean(), v.description('所得税の計算に含める')),
})

export type ApiV1DeductionCreateRequestSerializer = v.InferOutput<
  typeof ApiV1DeductionCreateRequestSerializerSchema
>

export const ApiV1DeductionsControllerCreateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
  ),
  deduction: ApiV1DeductionCreateRequestSerializerSchema,
})

export type ApiV1DeductionsControllerCreateBody = v.InferOutput<
  typeof ApiV1DeductionsControllerCreateBodySchema
>

export const ApiV1AllowanceCreateRequestSerializerSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(240)),
    v.description(
      'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('説明。最大255文字'),
    ),
  ),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly']),
    v.description('支給タイミング（bonus は指定不可）'),
  ),
  calc_type: v.pipe(v.literal('fixed'), v.description('計算タイプ（fixed のみ対応）')),
  amount_source: v.pipe(v.literal('direct'), v.description('金額ソース（direct のみ対応）')),
  amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-99999999), v.maxValue(99999999)),
    v.description('金額。-100,000,000 より大きく 100,000,000 未満'),
  ),
  is_daily_prorated: v.optional(
    v.pipe(v.boolean(), v.description('日割り計算対象フラグ（デフォルト false）')),
  ),
  is_affect_income_tax: v.optional(
    v.pipe(v.boolean(), v.description('所得税の計算に含める（デフォルト true）')),
  ),
  is_affect_employment_insurance: v.optional(
    v.pipe(v.boolean(), v.description('社会保険料の計算に含める（デフォルト true）')),
  ),
  is_affect_labor_insurance: v.optional(
    v.pipe(v.boolean(), v.description('労働保険料の計算に含める（デフォルト true）')),
  ),
  is_affect_overtime_wage_base: v.optional(
    v.pipe(v.boolean(), v.description('割増賃金の計算に含める（デフォルト true）')),
  ),
  is_affect_attendance_deduction_base: v.optional(
    v.pipe(v.boolean(), v.description('勤怠控除の基礎に含める（デフォルト true）')),
  ),
  is_affect_fixed_wage: v.optional(
    v.pipe(v.boolean(), v.description('固定的賃金の計算に含める（デフォルト true）')),
  ),
})

export type ApiV1AllowanceCreateRequestSerializer = v.InferOutput<
  typeof ApiV1AllowanceCreateRequestSerializerSchema
>

export const ApiV1AllowancesControllerCreateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
  ),
  allowance: ApiV1AllowanceCreateRequestSerializerSchema,
})

export type ApiV1AllowancesControllerCreateBody = v.InferOutput<
  typeof ApiV1AllowancesControllerCreateBodySchema
>

export const ApiV1EmployeesAllowanceRuleSerializerSchema = v.object({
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
    v.description('従業員手当ID'),
  ),
  employee_id: v.pipe(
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
    v.description('従業員ID'),
  ),
  allowance_id: v.pipe(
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
    v.description('手当ID'),
  ),
  allowance_name: v.pipe(v.string(), v.description('手当名')),
  amount: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）'),
    ),
  ),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly', 'bonus']),
    v.description('支給タイミング'),
  ),
  calc_type: v.pipe(
    v.picklist(['fixed', 'variable', 'custom', 'attendance_day_tag', 'attendance_time_tag']),
    v.description('計算タイプ'),
  ),
})

export type ApiV1EmployeesAllowanceRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesAllowanceRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleSerializerSchema = v.object({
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
    v.description('従業員控除ID'),
  ),
  employee_id: v.pipe(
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
    v.description('従業員ID'),
  ),
  deduction_id: v.pipe(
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
    v.description('控除ID'),
  ),
  deduction_name: v.pipe(v.string(), v.description('控除名')),
  amount: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('控除の金額'))),
  frequency: v.pipe(
    v.picklist(['salary_this_month', 'salary_monthly', 'bonus']),
    v.description('控除タイミング'),
  ),
  calc_type: v.pipe(v.picklist(['fixed', 'attendance_day_tag']), v.description('計算タイプ')),
})

export type ApiV1EmployeesDeductionRuleSerializer = v.InferOutput<
  typeof ApiV1EmployeesDeductionRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = v.object({
  deduction_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('控除ID'),
    v.metadata({ examples: [1] }),
  ),
  amount: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(-99999999),
      v.maxValue(99999999),
    ),
    v.description('金額（数値のみ）'),
    v.metadata({ examples: [30000] }),
  ),
})

export type ApiV1EmployeesDeductionRuleUpdateRequestSerializer = v.InferOutput<
  typeof ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    v.description('事業所ID'),
    v.metadata({ examples: [1] }),
  ),
  year: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    v.description('対象年'),
    v.metadata({ examples: [2024] }),
  ),
  month: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(12),
    ),
    v.description('対象月'),
    v.metadata({ examples: [6] }),
  ),
  employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesDeductionRulesControllerUpdateBody = v.InferOutput<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = v.partial(
  v.object({ employee_deduction_rule: ApiV1EmployeesDeductionRuleSerializerSchema }),
)

export type ApiV1EmployeesDeductionRulesControllerUpdateResponse = v.InferOutput<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema
>

export const ErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
    errors: v.array(
      v.partial(
        v.object({
          type: v.string(),
          messages: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['リクエストの形式が不正です。'] })),
          ),
        }),
      ),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const UnauthorizedErrorSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.metadata({ examples: ['ログインをしてください。'] })),
    messages: v.string(),
  }),
)

export type UnauthorizedError = v.InferOutput<typeof UnauthorizedErrorSchema>

export const ForbiddenErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [403] })),
    errors: v.array(
      v.partial(
        v.object({
          type: v.string(),
          messages: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['アクセス権限がありません。'] })),
          ),
        }),
      ),
    ),
  }),
)

export type ForbiddenError = v.InferOutput<typeof ForbiddenErrorSchema>

export const AccessDeniedErrorSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.metadata({ examples: ['access_denied'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['アクセスする権限がありません'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['expired_access_token'] })),
  }),
)

export type AccessDeniedError = v.InferOutput<typeof AccessDeniedErrorSchema>

export const NotfoundErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [404] })),
    errors: v.array(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['not_found'] })),
          messages: v.array(
            v.pipe(
              v.string(),
              v.metadata({ examples: ['存在しないか既に削除されたレコードです。'] }),
            ),
          ),
        }),
      ),
    ),
  }),
)

export type NotfoundError = v.InferOutput<typeof NotfoundErrorSchema>

export const InternalServerErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [500] })),
    errors: v.array(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['internal_server_error'] })),
          messages: v.array(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'エラーが発生しました。再試行しても解消しない場合は、サポートセンターまでご連絡ください。',
                ],
              }),
            ),
          ),
        }),
      ),
    ),
  }),
)

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const BearerSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }

export const getApiV1UsersMeHandler = defineHandler({ response: ApiV1UsersMeSerializerSchema })

export const getApiV1CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    with_no_payroll_calculation: v.pipe(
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
  }),
  response: v.array(ApiV1CompaniesEmployeeSerializerSchema),
})

export const getApiV1EmployeesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    with_no_payroll_calculation: v.pipe(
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
  }),
  response: ApiV1EmployeesIndexSerializerSchema,
})

export const postApiV1EmployeesHandler = defineHandler({
  json: ApiV1EmployeesControllerCreateBodySchema,
  response: ApiV1EmployeesControllerCreateResponseSchema,
})

export const getApiV1EmployeesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1EmployeesControllerShowResponseSchema,
})

export const putApiV1EmployeesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesControllerUpdateBodySchema,
  response: ApiV1EmployeesControllerUpdateResponseSchema,
})

export const deleteApiV1EmployeesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1EmployeesProfileRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesProfileRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdDependentRulesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
})

export const putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema,
  response: ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: v.object({
    employee_allowance_rules: v.array(ApiV1EmployeesAllowanceRuleSerializerSchema),
  }),
})

export const putApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.description('対象年'),
      v.metadata({ examples: [2024] }),
    ),
    month: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.description('対象月'),
      v.metadata({ examples: [6] }),
    ),
    employee_allowance_rule: v.object({
      allowance_id: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('手当ID'),
        v.metadata({ examples: [1] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-99999999),
          v.maxValue(99999999),
        ),
        v.description('金額（数値のみ）'),
        v.metadata({ examples: [30000] }),
      ),
    }),
  }),
  response: v.partial(
    v.object({ employee_allowance_rule: ApiV1EmployeesAllowanceRuleSerializerSchema }),
  ),
})

export const deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: v.object({
    employee_deduction_rules: v.array(ApiV1EmployeesDeductionRuleSerializerSchema),
  }),
})

export const putApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  json: ApiV1EmployeesDeductionRulesControllerUpdateBodySchema,
  response: ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
})

export const deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
})

export const getApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: v.union([
    ApiV1EmployeesWorkRecordSerializerSchema,
    LegacyApiV1EmployeesWorkRecordSerializerSchema,
  ]),
})

export const putApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
  }),
  json: v.union([
    ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ]),
  response: ApiV1EmployeesWorkRecordSerializerSchema,
})

export const deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    work_records: v.optional(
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
  }),
  response: ApiV1EmployeesWorkRecordSummarySerializerSchema,
})

export const putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema,
  response: ApiV1EmployeesWorkRecordSummarySerializerSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    from_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    to_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
})

export const postApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeesTimeClocksControllerCreateBodySchema,
  response: ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1EmployeesTimeClocksControllerShowResponseSchema,
})

export const getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
  }),
  response: ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
})

export const getApiV1EmployeesEmployeeIdSpecialHolidaysHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      employee_special_holidays: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
              v.description('特別休暇付与ID'),
              v.metadata({ examples: [1] }),
            ),
            company_id: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
              v.description('事業所ID'),
              v.metadata({ examples: [1] }),
            ),
            employee_id: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
              v.description('従業員ID'),
              v.metadata({ examples: [1] }),
            ),
            special_holiday_setting_id: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
              v.description('特別休暇設定ID'),
              v.metadata({ examples: [1] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('特別休暇名称'),
              v.metadata({ examples: ['育休'] }),
            ),
            type_name: v.pipe(
              v.string(),
              v.description('特別休暇・休業休職種別名'),
              v.metadata({ examples: ['育児休業日'] }),
            ),
            paid_type: v.pipe(
              v.picklist(['paid', 'unpaid']),
              v.description('有給・無給区分（paid: 有給、unpaid: 無休）'),
              v.metadata({ examples: ['paid'] }),
            ),
            attendance_rate_calc_type: v.pipe(
              v.picklist(['in_workdays', 'not_in_workdays', 'not_in_total_workdays']),
              v.description(
                '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
              ),
              v.metadata({ examples: ['in_workdays'] }),
            ),
            usage_day: v.pipe(
              v.picklist(['full', 'half', 'hour']),
              v.description('最小消化単位（full: 全休、half: 半休、hour: 時間休）'),
              v.metadata({ examples: ['half'] }),
            ),
            valid_date_from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('有効期間開始日(YYYY-MM-DD)(例:2023-01-01)'),
            ),
            valid_date_to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('有効期間終了日(YYYY-MM-DD)(例:2023-01-31)'),
            ),
            days: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              v.description('付与日数'),
              v.metadata({ examples: [2] }),
            ),
            used: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.minValue(0),
                v.maxValue(999999999.9999),
              ),
              v.description('使用数'),
              v.metadata({ examples: [0.5] }),
            ),
            num_days_and_hours_used: v.pipe(
              v.partial(
                v.object({
                  days: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('日数'),
                    v.metadata({ examples: [0.5] }),
                  ),
                  hours: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('時間数'),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              v.description('使用日数・時間数'),
            ),
            left: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.minValue(0),
                v.maxValue(999999999.9999),
              ),
              v.description('残数'),
              v.metadata({ examples: [1.5] }),
            ),
            num_days_and_hours_left: v.pipe(
              v.partial(
                v.object({
                  days: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('日数'),
                    v.metadata({ examples: [1.5] }),
                  ),
                  hours: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('時間数'),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              v.description('残日数・時間数'),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2000, maximum: 2100, examples: [2021] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2000),
        v.maxValue(2100),
      ),
      v.metadata({ examples: [2021] }),
    ),
    month: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 12, examples: [1] }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(12),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema,
  response: ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
})

export const putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
  }),
  json: ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema,
  response: ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
})

export const getApiV1SalariesEmployeePayrollStatementsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
})

export const getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
})

export const putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('事業所ID'),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
      v.description('更新対象の年'),
      v.metadata({ examples: [2024] }),
    ),
    month: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
      v.description('更新対象の月'),
      v.metadata({ examples: [10] }),
    ),
    remark: v.object({
      body: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('備考本文（500 文字以内）'),
        v.metadata({ examples: ['備考の本文'] }),
      ),
    }),
  }),
  response: v.object({
    employee_payroll_statement_remark: v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('給与明細備考ID')),
      employee_payroll_statement_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('給与明細ID'),
      ),
      body: v.pipe(v.string(), v.description('備考本文')),
    }),
  }),
})

export const getApiV1BonusesEmployeePayrollStatementsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
})

export const getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(12),
    ),
  }),
  response: ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
})

export const getApiV1EmployeeGroupMembershipsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    base_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    with_no_payroll_calculation: v.pipe(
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
    employee_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(8192))),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
})

export const getApiV1EmployeesEmployeeIdGroupMembershipsHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    base_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
})

export const getApiV1GroupsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1GroupsIndexResponseSchema,
})

export const postApiV1GroupsHandler = defineHandler({
  json: ApiV1GroupCreateRequestSchema,
  response: ApiV1GroupResponseSchema,
})

export const putApiV1GroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1GroupUpdateRequestSchema,
  response: ApiV1GroupResponseSchema,
})

export const deleteApiV1GroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1AllowancesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    frequency: v.optional(v.picklist(['salary', 'salary_monthly', 'salary_this_month', 'bonus'])),
    is_active: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ApiV1AllowancesIndexResponseSchema,
})

export const postApiV1AllowancesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1AllowancesControllerCreateBodySchema,
  response: ApiV1AllowanceResponseSchema,
})

export const getApiV1AllowancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1AllowanceResponseSchema,
})

export const getApiV1DeductionsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    frequency: v.optional(v.picklist(['salary', 'salary_monthly', 'salary_this_month', 'bonus'])),
    is_active: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ApiV1DeductionsIndexResponseSchema,
})

export const postApiV1DeductionsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1DeductionsControllerCreateBodySchema,
  response: ApiV1DeductionResponseSchema,
})

export const getApiV1DeductionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1DeductionResponseSchema,
})

export const getApiV1PositionsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1PositionIndexResponseSchema,
})

export const postApiV1PositionsHandler = defineHandler({
  json: ApiV1PositionRequestSchema,
  response: ApiV1PositionResponseSchema,
})

export const putApiV1PositionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1PositionRequestSchema,
  response: ApiV1PositionResponseSchema,
})

export const deleteApiV1PositionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.metadata({ examples: ['in_progress'] }),
      ),
    ),
    application_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    approver_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    applicant_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    passed_auto_check: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1MonthlyAttendanceIndexResponseSchema,
})

export const postApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  json: ApiV1MonthlyAttendanceCreateRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const getApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const putApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1MonthlyAttendanceUpdateRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1MonthlyAttendanceResponseSchema,
})

export const getApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.metadata({ examples: ['in_progress'] }),
      ),
    ),
    application_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    approver_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    applicant_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    passed_auto_check: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: v.object({
    work_times: v.array(ApiV1WorkTimeIndexResponseParamsSchema),
    total_count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('合計件数'),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('事業所ID（必須）'),
      v.metadata({ examples: [1] }),
    ),
    target_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('対象日（必須）'),
    ),
    clear_work_time: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
      ),
    ),
    work_records: v.optional(v.pipe(v.array(v.unknown()), v.description('勤務時間のリスト'))),
    lateness_mins: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('遅刻分の時間（分単位）'),
      ),
    ),
    early_leaving_mins: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('早退分の時間（分単位）'),
      ),
    ),
    break_records: v.optional(v.pipe(v.array(v.unknown()), v.description('休憩時間のリスト'))),
    comment: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('申請理由'),
        v.metadata({ examples: ['申請理由'] }),
      ),
    ),
    approval_flow_route_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('申請経路ID（必須）'),
      v.metadata({ examples: [1] }),
    ),
    approver_id: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('承認者のユーザーID'),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  response: v.object({ work_time: ApiV1WorkTimeResponseParamsSchema }),
})

export const getApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const putApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const deleteApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsWorkTimesIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
})

export const getApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.metadata({ examples: ['in_progress'] }),
      ),
    ),
    application_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    approver_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    applicant_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    passed_auto_check: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1PaidHolidayIndexResponseSchema,
})

export const postApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  json: v.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  response: ApiV1PaidHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1PaidHolidayResponseSchema,
})

export const putApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  response: ApiV1PaidHolidayResponseSchema,
})

export const deleteApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1PaidHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.metadata({ examples: ['in_progress'] }),
      ),
    ),
    application_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    approver_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    applicant_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    passed_auto_check: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1specialHolidayIndexResponseSchema,
})

export const postApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  json: ApiV1specialHolidayRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1specialHolidayResponseSchema,
})

export const putApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1specialHolidayRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1specialHolidayResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
        v.metadata({ examples: ['in_progress'] }),
      ),
    ),
    application_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    approver_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    applicant_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    start_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_target_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    passed_auto_check: v.optional(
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
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647, examples: [0] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  response: ApiV1OvertimeWorkIndexResponseSchema,
})

export const postApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  json: ApiV1OvertimeWorkRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1OvertimeWorkResponseSchema,
})

export const putApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1OvertimeWorkRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const deleteApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1ApprovalActionRequestSchema,
  response: ApiV1OvertimeWorkResponseSchema,
})

export const getApiV1ApprovalRequestsOvertimeWorksSettingHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    date: v.string(),
  }),
  response: v.object({
    start_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('所定出勤時刻'),
        v.metadata({ examples: ['12:00'] }),
      ),
    ),
    end_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('所定退勤時刻'),
        v.metadata({ examples: ['23:59'] }),
      ),
    ),
    should_reflect_in_work_record: v.pipe(
      v.boolean(),
      v.description('勤務カレンダーに反映するかどうか'),
      v.metadata({ examples: [true] }),
    ),
    early_work_mins_unit: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [[0, 15, 30, 45]] })),
        ),
        v.description('早出に指定できる分の単位'),
      ),
    ),
    overtime_work_mins_unit: v.optional(
      v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [[0, 30]] }))),
        v.description('残業に指定できる分の単位'),
      ),
    ),
  }),
})

export const getApiV1ApprovalFlowRoutesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    included_user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    ),
    usage: v.optional(v.picklist(['AttendanceWorkflow', 'PersonalDataWorkflow'])),
  }),
  response: ApiV1ApprovalFlowRoutesIndexResponseSchema,
})

export const getApiV1ApprovalFlowRoutesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1ApprovalFlowRouteResponseSchema,
})

export const getApiV1YearendAdjustmentsYearEmployeesHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
})

export const getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
})

export const putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
})

export const putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
})

export const putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
})

export const putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
})

export const putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('更新対象事業所ID（必須）'),
      v.metadata({ examples: [1] }),
    ),
    housing_loan_deduction: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(999999999),
      ),
      v.description('住宅借入金等特別控除（必須）'),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: v.partial(
    v.object({
      housing_loan_deduction: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(999999999),
        ),
        v.description('住宅借入金等特別控除'),
        v.metadata({ examples: [1] }),
      ),
      housing_loans: v.pipe(
        v.array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema),
        v.description('住宅ローン'),
      ),
    }),
  ),
})

export const postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
})

export const putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  response: ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
})

export const deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 2000, maximum: 2100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(2000),
      v.maxValue(2100),
    ),
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
})
