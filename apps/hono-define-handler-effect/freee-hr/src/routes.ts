import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiV1EmployeeUpdateRequestSerializerSchema = Schema.Struct({
  num: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      jsonSchemaExamples: ['A-001'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '従業員名（freee人事労務上での表示にのみ使用される名前です。出力書類には姓名が使用されます。）\n- 給与計算対象外の従業員情報の場合は必須になります。',
      jsonSchemaExamples: ['山田 太郎'],
    }),
  ),
  base_pension_num: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description: '基礎年金番号 数値文字列10桁固定長 例: 1111111111',
      jsonSchemaExamples: ['1111111111'],
    }),
  ),
  employment_insurance_reference_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({
      description:
        '被保険者番号（雇用保険） 数値文字列11桁固定長 例: 11111111111\n- 給与計算対象外の従業員情報の場合に指定するとエラーになります。',
      jsonSchemaExamples: ['11111111111'],
    }),
  ),
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '生年月日 null不可', jsonSchemaExamples: ['2000-01-01'] }),
  entry_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '入社日 null不可', jsonSchemaExamples: ['2021-04-01'] }),
  retire_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '退職日\n- 退職していない場合は指定不要です。\n- 指定する場合はentry_date以降の日付を指定してください。\n- retire_dateをクリアする場合、nullを指定してください。',
      jsonSchemaExamples: ['2022-03-31'],
    }),
  ),
  company_reference_date_rule_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、締め日支払い日は変わりません。\n- 指定した従業員が給与計算対象外の場合、指定するとエラーになります。',
      jsonSchemaExamples: ['当月締め翌月払い'],
    }),
  ),
})

export type ApiV1EmployeeUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: '項目名' })),
  time: Schema.optionalKey(Schema.String.annotate({ description: '時間' })),
  amount: Schema.optionalKey(Schema.String.annotate({ description: '控除額' })),
})

export type ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema
>

export const ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema =
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: '項目名' })),
    amount: Schema.optionalKey(Schema.String.annotate({ description: '金額' })),
  })

export type ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer =
  Schema.Schema.Type<
    typeof ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema
  >

export const ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '項目名', jsonSchemaExamples: ['時間外労働'] }),
  ),
  time: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '時間(単位: 分)。固定残業代の場合、nullになります。',
      jsonSchemaExamples: ['60.0'],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: '手当金額', jsonSchemaExamples: ['1000.0'] }),
  ),
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'コード（事業所毎に設定可能な小文字英数最大10桁のコード）',
      jsonSchemaExamples: ['12345abcde'],
    }),
  ),
})

export type ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema
>

export const ApiV1EmployeeCreateRequestSerializerSchema = Schema.Struct({
  num: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      jsonSchemaExamples: ['A-001'],
    }),
  ),
  working_hours_system_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000562403-労働時間制度と勤務-賃金設定について" target="_blank">勤務・賃金設定名</a>\nで設定した名称を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      jsonSchemaExamples: ['固定'],
    }),
  ),
  company_reference_date_rule_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({
      description:
        '<a href="https://support.freee.co.jp/hc/ja/articles/360000666303-締め日支払い日を変更する方法は-" target="_blank">締め日支払い日グループ名</a>\nで設定した締め日支払い日を指定してください。\n- 未指定の際は、最初に登録したデータが利用されます。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      jsonSchemaExamples: ['15日締め（当月25日払い）'],
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      '姓（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    jsonSchemaExamples: ['山田'],
  }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      '名（必須）<br>\nlast_nameとfirst_nameを空白文字で結合した文字列がdisplay_nameとして登録されます。\n- 例）last_name=田中、first_name＝太郎の場合、display_name＝田中 太郎\n- display_nameはput apiで更新可能です。',
    jsonSchemaExamples: ['太郎'],
  }),
  last_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓カナ（必須）', jsonSchemaExamples: ['ヤマダ'] }),
  first_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名カナ（必須）', jsonSchemaExamples: ['タロウ'] }),
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '生年月日（必須）', jsonSchemaExamples: ['2000-01-01'] }),
  entry_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '入社日（必須）', jsonSchemaExamples: ['2021-04-01'] }),
  pay_calc_type: Schema.optionalKey(
    Schema.Literals(['monthly', 'daily', 'hourly']).annotate({
      description:
        '給与方式 monthly: 月給, daily: 日給, hourly: 時給\n- フレックスタイム制を使用している場合はmonthly以外指定できません。\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      jsonSchemaExamples: ['monthly'],
    }),
  ),
  pay_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999),
    ).annotate({
      description:
        '基本給\n- 入力パラメータのno_payroll_calculationがfalseの場合は必須になります。\n- 入力パラメータのno_payroll_calculationがtrueの場合に指定するとエラーになります。',
      jsonSchemaExamples: [220000],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['unselected', 'male', 'female']).annotate({
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      jsonSchemaExamples: ['male'],
    }),
  ),
  married: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '配偶者の有無（デフォルト: false）' }),
  ),
  no_payroll_calculation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: '給与計算対象外の従業員情報を作成する場合はtrueを指定します',
    jsonSchemaExamples: [true],
  }),
})

export type ApiV1EmployeeCreateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeCreateRequestSerializerSchema
>

export const ApiV1GroupMembershipSerializerSchema = Schema.Struct({
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '開始日', jsonSchemaExamples: ['2000-01-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '終了日', jsonSchemaExamples: ['2020-01-01'] }),
  ),
  boss_id: Schema.optionalKey(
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
        ),
    ).annotate({ description: '上司ID', jsonSchemaExamples: [1] }),
  ),
  main_duty: Schema.optionalKey(
    Schema.Literals(['unspecified', 'sub_duty', 'main_duty']).annotate({
      description: '主務',
      jsonSchemaExamples: ['main_duty'],
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '部門ID',
      jsonSchemaExamples: [10],
    }),
  ),
  group_code: Schema.optionalKey(
    Schema.String.annotate({ description: '部門コード', jsonSchemaExamples: ['group2'] }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({ description: '部門名称', jsonSchemaExamples: ['営業部'] }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '部門階層レベル',
      jsonSchemaExamples: [2],
    }),
  ),
  position_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '役職ID',
      jsonSchemaExamples: [1],
    }),
  ),
  position_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '役職コード',
      jsonSchemaExamples: ['position1'],
    }),
  ),
  position_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '役職名称',
      jsonSchemaExamples: ['部長'],
    }),
  ),
  parent_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '親部門ID',
      jsonSchemaExamples: [1],
    }),
  ),
  parent_group_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '親部門コード',
      jsonSchemaExamples: ['group1'],
    }),
  ),
  parent_group_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '親部門名称',
      jsonSchemaExamples: ['営業統括'],
    }),
  ),
})

export type ApiV1GroupMembershipSerializer = Schema.Schema.Type<
  typeof ApiV1GroupMembershipSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '給与明細ID' }),
  ),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  ),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  employee_name: Schema.optionalKey(Schema.String.annotate({ description: '従業員の姓名' })),
  employee_display_name: Schema.optionalKey(
    Schema.String.annotate({ description: '従業員の表示名' }),
  ),
  employee_num: Schema.optionalKey(Schema.String.annotate({ description: '従業員番号' })),
  pay_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '支払日' }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '給与計算開始日（固定給）' }),
  ),
  closing_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '給与計算締日（固定給）' }),
  ),
  variable_pay_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: '給与計算開始日（変動給） 残業手当、遅刻早退・欠勤などの計算に使われる期間',
    }),
  ),
  variable_pay_closing_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '給与計算締日（変動給）' }),
  ),
  fixed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '給与明細が確定されているかどうか' }),
  ),
  calc_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '計算状況ステータス calculating: 計算中, calculated: 計算完了, overwritten: 直接編集, imported: インポート, error: エラー',
    }),
  ),
  calculated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '計算状況ステータスの更新日' }),
  ),
  pay_calc_type: Schema.optionalKey(
    Schema.Literals(['monthly', 'daily', 'hourly', '']).annotate({
      description: '給与形態 monthly: 月給, daily: 日給, hourly: 時給, (空文字列): 計算中',
      jsonSchemaExamples: ['monthly'],
    }),
  ),
  board_member_remuneration_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '役員報酬' }),
  ),
  basic_pay_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '基本給' }),
  ),
  work_days: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '労働日数' })),
  normal_work_time: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '労働時間のうち、所定労働時間に該当するもの',
    }),
  ),
  normal_work_days: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '所定労働出勤日数' }),
  ),
  work_mins_by_paid_holiday: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '有給休暇時間数' }),
  ),
  num_paid_holidays: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '有給日数' }),
  ),
  is_board_member: Schema.optionalKey(Schema.Boolean.annotate({ description: '役員かどうか' })),
  total_attendance_deduction_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '勤怠控除額合計' }),
  ),
  total_allowance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '支給手当額合計' }),
  ),
  total_deduction_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '控除額合計' }),
  ),
  total_deduction_employer_share: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '法定福利費の会社負担分の合計（健康保険、厚生年金、雇用保険等）',
    }),
  ),
  net_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '差引支給額(手取り額)' }),
  ),
  gross_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '総支給額(額面)' }),
  ),
  total_worked_days_count: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '平日と休日の合計労働日数（日給用）' }),
  ),
  total_taxable_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '課税対象支給額' }),
  ),
  total_expense_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '総経費精算額' }),
  ),
  total_transfer_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '総振込額' }),
  ),
  total_annual_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '課税支給累計額' }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ).annotate({ description: '支給項目（基本給、残業代、通勤手当等）' }),
  ),
  deductions: Schema.optionalKey(
    Schema.Array(
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ).annotate({ description: '控除項目（健康保険、厚生年金、雇用保険等）' }),
  ),
  deductions_employer_share: Schema.optionalKey(
    Schema.Array(
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ).annotate({ description: '法定福利費の会社負担分（健康保険、厚生年金、雇用保険等）' }),
  ),
  attendances: Schema.optionalKey(
    Schema.Array(ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema).annotate({
      description: '勤怠控除項目（遅刻早退控除、欠勤控除等）',
    }),
  ),
  overtime_pays: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema),
    ).annotate({ description: '時間外労働項目(法定内残業、時間外労働、法定休日労働、深夜労働等)' }),
  ),
  remark: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '備考' })),
})

export type ApiV1SalariesEmployeePayrollStatementSerializer = Schema.Schema.Type<
  typeof ApiV1SalariesEmployeePayrollStatementSerializerSchema
>

export const ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '給与明細備考ID' }),
  ),
  employee_payroll_statement_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '給与明細ID' }),
  ),
  body: Schema.optionalKey(Schema.String.annotate({ description: '備考本文' })),
})

export type ApiV1SalariesEmployeePayrollStatementRemarkSerializer = Schema.Schema.Type<
  typeof ApiV1SalariesEmployeePayrollStatementRemarkSerializerSchema
>

export const ApiV1HolidaysAndHoursSerializerSchema = Schema.Struct({
  days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '日数 0.5は半休を表す' }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '時間数' }),
  ),
})

export type ApiV1HolidaysAndHoursSerializer = Schema.Schema.Type<
  typeof ApiV1HolidaysAndHoursSerializerSchema
>

export const ApiV1EmployeesProfileRuleSerializerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    company_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
    ),
    employee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
    ),
    last_name: Schema.optionalKey(Schema.String.annotate({ description: '姓' })),
    first_name: Schema.optionalKey(Schema.String.annotate({ description: '名' })),
    last_name_kana: Schema.optionalKey(Schema.String.annotate({ description: '姓カナ' })),
    first_name_kana: Schema.optionalKey(Schema.String.annotate({ description: '名カナ' })),
    zipcode1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '住民票住所の郵便番号1',
        jsonSchemaExamples: ['000'],
      }),
    ),
    zipcode2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '住民票住所の郵便番号2',
        jsonSchemaExamples: ['0000'],
      }),
    ),
    prefecture_code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(46),
        ),
      ).annotate({
        description:
          '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        jsonSchemaExamples: [4],
      }),
    ),
    address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '住民票住所の市区町村以降の住所' }),
    ),
    address_kana: Schema.optionalKey(
      Schema.String.annotate({ description: '住民票住所の市区町村以降の住所カナ' }),
    ),
    phone1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
        jsonSchemaExamples: ['000'],
      }),
    ),
    phone2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
        jsonSchemaExamples: ['0000'],
      }),
    ),
    phone3: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
        jsonSchemaExamples: ['0000'],
      }),
    ),
    residential_zipcode1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '現住所の郵便番号１',
        jsonSchemaExamples: ['000'],
      }),
    ),
    residential_zipcode2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '現住所の郵便番号２',
        jsonSchemaExamples: ['0000'],
      }),
    ),
    residential_prefecture_code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-1),
          Schema.isLessThanOrEqualTo(46),
        ),
      ).annotate({
        description:
          '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
        jsonSchemaExamples: [4],
      }),
    ),
    residential_address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '現住所の住所' }),
    ),
    residential_address_kana: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '現住所の住所カナ' }),
    ),
    employment_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
      }),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '肩書' })),
    gender: Schema.optionalKey(
      Schema.Literals(['unselected', 'male', 'female']).annotate({
        description: '性別　unselected: 未選択, male: 男性, female: 女性',
        jsonSchemaExamples: ['male'],
      }),
    ),
    married: Schema.optionalKey(Schema.Boolean.annotate({ description: '配偶者の有無' })),
    is_working_student: Schema.optionalKey(
      Schema.Boolean.annotate({ description: '勤労学生かどうか' }),
    ),
    widow_type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '寡夫／寡婦かどうか na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
      }),
    ),
    disability_type: Schema.optionalKey(
      Schema.String.annotate({
        description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({ description: 'メールアドレス', jsonSchemaExamples: ['test@example.com'] }),
    ),
    householder_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: '世帯主の名前 世帯主の続柄がmyselfの場合は空白',
        jsonSchemaExamples: ['山田 吾郎'],
      }),
    ),
    householder: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({
        description:
          '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
        jsonSchemaExamples: ['father'],
      }),
    ),
  }),
)

export type ApiV1EmployeesProfileRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileRuleSerializerSchema
>

export const ApiV1EmployeesHealthInsuranceRuleSerializerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '健康保険ルールID' }),
    ),
    company_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
    ),
    employee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
    ),
    entried: Schema.optionalKey(
      Schema.Boolean.annotate({ description: '健康保険に加入しているかどうか' }),
    ),
    health_insurance_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の健康保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    health_insurance_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の健康保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    health_insurance_qualification_required: Schema.optionalKey(
      Schema.Boolean.annotate({ description: '健康保険の資格確認書の発行が必要かどうか' }),
    ),
    manual_health_insurance_amount_of_employee_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [8888],
      }),
    ),
    manual_health_insurance_amount_of_employee_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [7777],
      }),
    ),
    manual_health_insurance_amount_of_company_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [6666.0001],
      }),
    ),
    manual_health_insurance_amount_of_company_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [5555.0001],
      }),
    ),
    care_insurance_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の介護保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    care_insurance_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の介護保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    manual_care_insurance_amount_of_employee_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [4444],
      }),
    ),
    manual_care_insurance_amount_of_employee_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [3333],
      }),
    ),
    manual_care_insurance_amount_of_company_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [2222.0001],
      }),
    ),
    manual_care_insurance_amount_of_company_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [1111.0001],
      }),
    ),
    child_support_fund_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の子ども・子育て支援金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    child_support_fund_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の子ども・子育て支援金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    manual_child_support_fund_amount_of_employee_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [4000],
      }),
    ),
    manual_child_support_fund_amount_of_employee_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [3000],
      }),
    ),
    manual_child_support_fund_amount_of_company_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        jsonSchemaExamples: [2000.0001],
      }),
    ),
    manual_child_support_fund_amount_of_company_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
        jsonSchemaExamples: [1000.0001],
      }),
    ),
    reference_num: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '健康保険の被保険者整理番号' }),
    ),
    standard_monthly_remuneration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '標準報酬月額' }),
    ),
  }),
)

export type ApiV1EmployeesHealthInsuranceRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesHealthInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    child_allowance_contribution_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の子ども・子育て拠出金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    child_allowance_contribution_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の子ども・子育て拠出金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    company_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
    ),
    employee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
    ),
    entried: Schema.optionalKey(
      Schema.Boolean.annotate({ description: '厚生年金保険に加入しているかどうか' }),
    ),
    manual_child_allowance_contribution_amount_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
        jsonSchemaExamples: [111.0001],
      }),
    ),
    manual_child_allowance_contribution_amount_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の子ども・子育て拠出金の直接指定金額',
        jsonSchemaExamples: [222.0001],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_company_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [333.0001],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_company_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [444.0001],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_employee_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [555],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_employee_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [666],
      }),
    ),
    reference_num: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '厚生年金保険の被保険者整理番号' }),
    ),
    standard_monthly_remuneration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '標準報酬月額' }),
    ),
    welfare_pension_insurance_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の厚生年金保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    welfare_pension_insurance_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の厚生年金保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
  }),
)

export type ApiV1EmployeesWelfarePensionInsuranceRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema
>

export const ApiV1EmployeesDependentRuleSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '家族情報ルールID' }),
  ),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  ),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: '姓' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: '名' })),
  last_name_kana: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '姓カナ' }),
  ),
  first_name_kana: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '名カナ' }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['unselected', 'male', 'female']).annotate({
      description: '性別　unselected: 未選択, male: 男性, female: 女性',
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '続柄 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '生年月日' }),
  ),
  residence_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '同居・別居 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    }),
  ),
  zipcode1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '住民票住所の郵便番号1' }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '住民票住所の郵便番号2' }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(46),
      ),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      jsonSchemaExamples: [4],
    }),
  ),
  address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '住民票住所の市区町村以降の住所' }),
  ),
  address_kana: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '住民票住所の市区町村以降の住所カナ' }),
  ),
  base_pension_num: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '基礎年金番号' }),
  ),
  income: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '年間所得' }),
  ),
  annual_revenue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '年間収入' }),
  ),
  disability_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '障害に該当するか na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    }),
  ),
  occupation: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '職業' })),
  annual_remittance_amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '一年間の送金額' }),
  ),
  employment_insurance_receive_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unselected',
        'receiving_employment_insurance',
        'not_receiving_employment_insurance',
        'pending_employment_insurance',
      ]),
    ).annotate({
      description:
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
    }),
  ),
  employment_insurance_receives_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
    }),
  ),
  health_insurance_qualification_required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
  phone_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['unselected', 'home', 'office', 'mobile', 'other'])).annotate({
      description:
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
    }),
  ),
  phone1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
      jsonSchemaExamples: ['000'],
    }),
  ),
  phone2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  phone3: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  social_insurance_and_tax_dependent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ',
    }),
  ),
  social_insurance_dependent_acquisition_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '社会保険の扶養加入日' }),
  ),
  social_insurance_dependent_acquisition_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ]).annotate({
      description:
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    }),
  ),
  social_insurance_other_dependent_acquisition_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '社会保険のその他の扶養加入理由' }),
  ),
  social_insurance_dependent_disqualification_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '社会保険の扶養喪失日' }),
  ),
  social_insurance_dependent_disqualification_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ]).annotate({
      description:
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    }),
  ),
  social_insurance_other_dependent_disqualification_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '社会保険のその他の扶養喪失理由' }),
  ),
  tax_dependent_acquisition_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '税扶養の加入日' }),
  ),
  tax_dependent_acquisition_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ]).annotate({
      description:
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    }),
  ),
  tax_other_dependent_acquisition_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '税扶養のその他の加入理由' }),
  ),
  tax_dependent_disqualification_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '税扶養の喪失日' }),
  ),
  tax_dependent_disqualification_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ]).annotate({
      description:
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    }),
  ),
  tax_other_dependent_disqualification_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '税扶養のその他の喪失理由' }),
  ),
  non_resident_dependents_reason: Schema.optionalKey(
    Schema.Literals([
      'none',
      'over_16_to_under_30_or_over_70',
      'study_abroad',
      'handicapped',
      'over_38_man',
    ]).annotate({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
    }),
  ),
})

export type ApiV1EmployeesDependentRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesDependentRuleSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleSerializerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '銀行口座ルールID' }),
    ),
    company_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
    ),
    employee_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
    ),
    bank_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '金融機関名' }),
    ),
    bank_name_kana: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '金融機関名カナ' }),
    ),
    bank_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '金融機関コード' }),
    ),
    branch_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '支店名' }),
    ),
    branch_name_kana: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '支店名カナ' }),
    ),
    branch_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '支店コード' }),
    ),
    account_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '口座番号' }),
    ),
    account_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: '口座名義カナ' }),
    ),
    account_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
      }),
    ),
  }),
)

export type ApiV1EmployeesBankAccountRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesBankAccountRuleSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleSerializerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '従業員の基本給ID' }),
    ),
    company_id: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '事業所ID' }),
    ),
    employee_id: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '従業員ID' }),
    ),
    pay_calc_type: Schema.optionalKey(
      Schema.Literals(['monthly', 'daily', 'hourly']).annotate({
        description: '給与方式 monthly: 月給, daily: 日給, hourly: 時給',
      }),
    ),
    pay_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(99999999),
      ).annotate({ description: '基本給' }),
    ),
  }),
)

export type ApiV1EmployeesBasicPayRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesBasicPayRuleSerializerSchema
>

export const ApiV1EmployeeSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  ),
  num: Schema.optionalKey(Schema.String.annotate({ description: '従業員番号' })),
  display_name: Schema.optionalKey(Schema.String.annotate({ description: '従業員名（表示名）' })),
  base_pension_num: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '基礎年金番号' }),
  ),
  employment_insurance_reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '被保険者番号（雇用保険）' }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '生年月日' }),
  ),
  entry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '入社日' }),
  ),
  retire_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '退職日' }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
    }),
  ),
  profile_rule: Schema.optionalKey(ApiV1EmployeesProfileRuleSerializerSchema),
  health_insurance_rule: Schema.optionalKey(ApiV1EmployeesHealthInsuranceRuleSerializerSchema),
  welfare_pension_insurance_rule: Schema.optionalKey(
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  ),
  dependent_rules: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesDependentRuleSerializerSchema).annotate({ description: '家族情報' }),
  ),
  bank_account_rule: Schema.optionalKey(ApiV1EmployeesBankAccountRuleSerializerSchema),
  basic_pay_rule: Schema.optionalKey(ApiV1EmployeesBasicPayRuleSerializerSchema),
  payroll_calculation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '給与計算対象従業員の場合trueを返します',
      jsonSchemaExamples: [true],
    }),
  ),
  company_reference_date_rule_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '締め日支払い日グループ名(給与計算対象外従業員の場合、nullを返します)',
      jsonSchemaExamples: ['当月締め翌月払い'],
    }),
  ),
})

export type ApiV1EmployeeSerializer = Schema.Schema.Type<typeof ApiV1EmployeeSerializerSchema>

export const ApiV1EmployeesIndexSerializerSchema = Schema.Struct({
  employees: Schema.optionalKey(Schema.Array(ApiV1EmployeeSerializerSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '合計件数' }),
  ),
})

export type ApiV1EmployeesIndexSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesIndexSerializerSchema
>

export const ApiV1GroupResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '部門ID', jsonSchemaExamples: [3] }),
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '部門コード', jsonSchemaExamples: ['group2'] }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '部門名称', jsonSchemaExamples: ['営業部門'] }),
  level: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description: '部門階層レベル（数字が大きいほど階層が深いです。）',
    jsonSchemaExamples: [2],
  }),
  parent_group_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '親部門ID', jsonSchemaExamples: [2] }),
  ),
  parent_group_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '親部門コード', jsonSchemaExamples: ['group1'] }),
  ),
  parent_group_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '親部門名称', jsonSchemaExamples: ['営業統括'] }),
  ),
})

export type ApiV1GroupResponseParams = Schema.Schema.Type<typeof ApiV1GroupResponseParamsSchema>

export const ApiV1GroupsIndexResponseSchema = Schema.Struct({
  groups: Schema.Array(ApiV1GroupResponseParamsSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1GroupsIndexResponse = Schema.Schema.Type<typeof ApiV1GroupsIndexResponseSchema>

export const ApiV1GroupCreateRequestParamsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: '部門コード（入力しない場合、空文字が入力されます。）',
      jsonSchemaExamples: ['group2'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '部門名称（必須）', jsonSchemaExamples: ['営業部門'] }),
  parent_group_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '親部門ID（部門階層レベルが10以内になるように親部門IDを指定してください。）',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type ApiV1GroupCreateRequestParams = Schema.Schema.Type<
  typeof ApiV1GroupCreateRequestParamsSchema
>

export const ApiV1GroupUpdateRequestParamsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: '部門コード（入力しない場合、空文字が入力されます。）',
      jsonSchemaExamples: ['group2'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '部門名称', jsonSchemaExamples: ['営業部門'] }),
})

export type ApiV1GroupUpdateRequestParams = Schema.Schema.Type<
  typeof ApiV1GroupUpdateRequestParamsSchema
>

export const ApiV1PositionResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '役職ID', jsonSchemaExamples: [1] }),
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '役職コード', jsonSchemaExamples: ['position1'] }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '役職名称', jsonSchemaExamples: ['部長'] }),
})

export type ApiV1PositionResponseParams = Schema.Schema.Type<
  typeof ApiV1PositionResponseParamsSchema
>

export const ApiV1PositionIndexResponseSchema = Schema.Struct({
  positions: Schema.Array(ApiV1PositionResponseParamsSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1PositionIndexResponse = Schema.Schema.Type<typeof ApiV1PositionIndexResponseSchema>

export const ApiV1PositionRequestParamsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: '役職コード（入力しない場合、空文字が入力されます。）',
      jsonSchemaExamples: ['position1'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '役職名称（必須）', jsonSchemaExamples: ['部長'] }),
})

export type ApiV1PositionRequestParams = Schema.Schema.Type<typeof ApiV1PositionRequestParamsSchema>

export const ApiV1EmployeeGroupMembershipSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '従業員ID',
      jsonSchemaExamples: [1],
    }),
  ),
  num: Schema.optionalKey(
    Schema.String.annotate({ description: '従業員番号', jsonSchemaExamples: ['A-001'] }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '従業員名（表示名）',
      jsonSchemaExamples: ['山田 太郎'],
    }),
  ),
  entry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '入社日', jsonSchemaExamples: ['2021-04-01'] }),
  ),
  retire_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '退職日', jsonSchemaExamples: ['2022-03-31'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
      jsonSchemaExamples: [1],
    }),
  ),
  login_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
      jsonSchemaExamples: ['example@example.com'],
    }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '生年月日', jsonSchemaExamples: ['2000-01-01'] }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['unselected', 'male', 'female']).annotate({
      description: '性別　unselected: 未選択, male: 男性, female: 女性',
      jsonSchemaExamples: ['male'],
    }),
  ),
  payroll_calculation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '給与計算対象従業員の場合trueを返します',
      jsonSchemaExamples: [true],
    }),
  ),
  group_memberships: Schema.optionalKey(Schema.Array(ApiV1GroupMembershipSerializerSchema)),
})

export type ApiV1EmployeeGroupMembershipSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeGroupMembershipSerializerSchema
>

export const ApiV1MonthlyAttendanceIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日', jsonSchemaExamples: ['2022-02-01'] }),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
})

export type ApiV1MonthlyAttendanceIndexResponseParams = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowLogsParamsSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '申請操作をしたユーザーのユーザーID', jsonSchemaExamples: [1] }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['apply', 'approve', 'cancel', 'feedback']).annotate({
      description: '申請操作。（apply:申請する、approve:承認、cancel:取り消し、feedback:差戻し）',
      jsonSchemaExamples: ['approve'],
    }),
  ),
  update_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '申請操作をした日付時間',
      jsonSchemaExamples: ['2022-06-08T09:46:46.000+09:00'],
    }),
  ),
})

export type ApiV1ApprovalFlowLogsParams = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowLogsParamsSchema
>

export const ApiV1ApprovalFlowCommentsParamsSchema = Schema.Struct({
  comment: Schema.String.annotate({
    description: 'コメント本文',
    jsonSchemaExamples: ['確認しました。'],
  }),
  user_id: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({
    description:
      'コメントを書いたユーザーのユーザーID<br>\n次の場合、nullになります。\n- 従業員に紐付かない管理者が書いた\n- 書いた従業員が削除されている\n- 書いた従業員がユーザーアカウントに紐付いていない（招待の解除など）',
    jsonSchemaExamples: [1],
  }),
  posted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'コメントを書いた日付時間',
    jsonSchemaExamples: ['2022-06-08T09:46:46.000+09:00'],
  }),
})

export type ApiV1ApprovalFlowCommentsParams = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowCommentsParamsSchema
>

export const ApiV1MonthlyAttendanceResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日', jsonSchemaExamples: ['2022-02-01'] }),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  approval_flow_route_name: Schema.String.annotate({
    description: '申請経路名',
    jsonSchemaExamples: ['申請経路'],
  }),
  approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
    description: '承認履歴',
  }),
  comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      jsonSchemaExamples: [1],
    }),
  ),
  current_round: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    jsonSchemaExamples: [1],
  }),
})

export type ApiV1MonthlyAttendanceResponseParams = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceResponseParamsSchema
>

export const ApiV1PaidHolidayIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  values: Schema.Array(
    Schema.Struct({
      type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hourly']).annotate({
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        jsonSchemaExamples: ['half'],
      }),
      start_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定開始時間', jsonSchemaExamples: ['12:00'] }),
      ),
      end_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定終了時間', jsonSchemaExamples: ['23:59'] }),
      ),
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1PaidHolidayIndexResponseParams = Schema.Schema.Type<
  typeof ApiV1PaidHolidayIndexResponseParamsSchema
>

export const LegacyApiV1PaidHolidayIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    jsonSchemaExamples: ['half'],
  }),
  start_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type LegacyApiV1PaidHolidayIndexResponseParams = Schema.Schema.Type<
  typeof LegacyApiV1PaidHolidayIndexResponseParamsSchema
>

export const ApiV1PaidHolidayResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  values: Schema.Array(
    Schema.Struct({
      type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hourly']).annotate({
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        jsonSchemaExamples: ['half'],
      }),
      start_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定開始時間', jsonSchemaExamples: ['12:00'] }),
      ),
      end_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定終了時間', jsonSchemaExamples: ['23:59'] }),
      ),
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  approval_flow_route_name: Schema.String.annotate({
    description: '申請経路名',
    jsonSchemaExamples: ['申請経路'],
  }),
  approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
    description: '承認履歴',
  }),
  comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      jsonSchemaExamples: [1],
    }),
  ),
  current_round: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    jsonSchemaExamples: [1],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1PaidHolidayResponseParams = Schema.Schema.Type<
  typeof ApiV1PaidHolidayResponseParamsSchema
>

export const LegacyApiV1PaidHolidayResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）※ 削除予定のため paid_holiday->values->type を参照してください',
    jsonSchemaExamples: ['half'],
  }),
  start_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '[deprecated] 取得予定開始時間 ※ 削除予定のため paid_holiday->values->start_at を参照してください',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '[deprecated] 取得予定終了時間 ※ 削除予定のため paid_holiday->values->end_at を参照してください',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  approval_flow_route_name: Schema.String.annotate({
    description: '申請経路名',
    jsonSchemaExamples: ['申請経路'],
  }),
  approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
    description: '承認履歴',
  }),
  comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      jsonSchemaExamples: [1],
    }),
  ),
  current_round: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    jsonSchemaExamples: [1],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type LegacyApiV1PaidHolidayResponseParams = Schema.Schema.Type<
  typeof LegacyApiV1PaidHolidayResponseParamsSchema
>

export const ApiV1OvertimeWorkIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  start_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定開始時間（必須）',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定終了時間（必須）',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
})

export type ApiV1OvertimeWorkIndexResponseParams = Schema.Schema.Type<
  typeof ApiV1OvertimeWorkIndexResponseParamsSchema
>

export const ApiV1OvertimeWorkResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  start_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定開始時間（必須）',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定終了時間（必須）',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
    description: '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
    jsonSchemaExamples: [null],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  approval_flow_route_name: Schema.String.annotate({
    description: '申請経路名',
    jsonSchemaExamples: ['申請経路'],
  }),
  approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
    description: '承認履歴',
  }),
  comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      jsonSchemaExamples: [1],
    }),
  ),
  current_round: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    jsonSchemaExamples: [1],
  }),
})

export type ApiV1OvertimeWorkResponseParams = Schema.Schema.Type<
  typeof ApiV1OvertimeWorkResponseParamsSchema
>

export const ApiV1UsersCompanySerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: '事業所名' })),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '事業所におけるロール。\n\n- `company_admin`: 管理者\n- `self_only`: 一般\n- `attendance_manager`: 勤怠管理者\n- `physician`: 産業医\n- `shift_admin`: AIシフト担当者\n- `time_clock_device_setter`: 打刻機設定者\n\n[各権限でできることは各アカウントの権限についてのヘルプページを参照してください。](https://support.freee.co.jp/hc/ja/articles/204087410#3)',
    }),
  ),
  external_cid: Schema.optionalKey(
    Schema.String.annotate({ description: '事業所番号(半角英数字10桁)' }),
  ),
  employee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '事業所に所属する従業員としての従業員ID、従業員情報が未登録の場合はnullになります。',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '事業所に所属する従業員の表示名' }),
  ),
})

export type ApiV1UsersCompanySerializer = Schema.Schema.Type<
  typeof ApiV1UsersCompanySerializerSchema
>

export const ApiV1UsersMeSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ユーザーID' }),
  ),
  companies: Schema.optionalKey(
    Schema.Array(ApiV1UsersCompanySerializerSchema).annotate({
      description: 'ユーザーが属する事業所の一覧',
    }),
  ),
})

export type ApiV1UsersMeSerializer = Schema.Schema.Type<typeof ApiV1UsersMeSerializerSchema>

export const ApiV1EmployeeGroupMembershipsIndexSerializerSchema = Schema.Struct({
  employee_group_memberships: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeGroupMembershipSerializerSchema),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '合計件数',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ApiV1EmployeeGroupMembershipsIndexSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeGroupMembershipsIndexSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '賞与明細ID' }),
  ),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  ),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  employee_name: Schema.optionalKey(Schema.String.annotate({ description: '従業員の姓名' })),
  employee_display_name: Schema.optionalKey(
    Schema.String.annotate({ description: '従業員の表示名' }),
  ),
  employee_num: Schema.optionalKey(Schema.String.annotate({ description: '従業員番号' })),
  closing_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '確定日' }),
  ),
  pay_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '支払日' }),
  ),
  fixed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '賞与明細が確定されているかどうか' }),
  ),
  calc_status: Schema.optionalKey(
    Schema.String.annotate({
      description: '計算状況ステータス calculating: 計算中, calculated: 計算完了, error: エラー',
    }),
  ),
  calculated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '計算状況ステータスの更新日' }),
  ),
  bonus_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '賞与額' }),
  ),
  total_allowance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '手当額合計' }),
  ),
  total_deduction_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '控除額合計' }),
  ),
  net_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '差引支給額(手取り額)' }),
  ),
  gross_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '総支給額(額面)' }),
  ),
  total_taxable_payment_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '課税対象支給額' }),
  ),
  allowances: Schema.optionalKey(
    Schema.Array(
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ).annotate({ description: '手当' }),
  ),
  deductions: Schema.optionalKey(
    Schema.Array(
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ).annotate({ description: '控除項目（所得税、社会保険料等）' }),
  ),
  remark: Schema.optionalKey(Schema.String.annotate({ description: '備考' })),
})

export type ApiV1BonusesEmployeePayrollStatementSerializer = Schema.Schema.Type<
  typeof ApiV1BonusesEmployeePayrollStatementSerializerSchema
>

export const ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema = Schema.Struct({
  employee_payroll_statements: Schema.optionalKey(
    Schema.Array(ApiV1BonusesEmployeePayrollStatementSerializerSchema),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '合計件数' }),
  ),
})

export type ApiV1BonusesEmployeePayrollStatementsIndexSerializer = Schema.Schema.Type<
  typeof ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema
>

export const ApiV1CompaniesEmployeeSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  num: Schema.optionalKey(Schema.String.annotate({ description: '従業員番号' })),
  display_name: Schema.optionalKey(Schema.String.annotate({ description: '従業員名（表示名）' })),
  entry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '入社日' }),
  ),
  retire_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '退職日' }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'ユーザーID(従業員詳細未設定の場合、nullになります。)',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ログイン用メールアドレス(従業員詳細未設定の場合、nullになります。)',
    }),
  ),
  payroll_calculation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '給与計算対象従業員の場合trueを返します',
      jsonSchemaExamples: [true],
    }),
  ),
  closing_day: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '締め日(給与計算対象外従業員の場合、nullを返します)',
      jsonSchemaExamples: [31],
    }),
  ),
  pay_day: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '支払日(給与計算対象外従業員の場合、nullを返します)',
      jsonSchemaExamples: [15],
    }),
  ),
  month_of_pay_day: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '翌月払いか、当月払いか(給与計算対象外従業員の場合、nullを返します)',
      jsonSchemaExamples: ['next_month'],
    }),
  ),
})

export type ApiV1CompaniesEmployeeSerializer = Schema.Schema.Type<
  typeof ApiV1CompaniesEmployeeSerializerSchema
>

export const ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema = Schema.Struct({
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名 null不可', jsonSchemaExamples: ['太郎'] }),
  last_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  first_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名カナ', jsonSchemaExamples: ['タロウ'] }),
  zipcode1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: '住民票住所の郵便番号1', jsonSchemaExamples: ['000'] }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: '住民票住所の郵便番号2', jsonSchemaExamples: ['0000'] }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      jsonSchemaExamples: [4],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '住民票住所の市区町村以降の住所' }),
  ),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '住民票住所の市区町村以降の住所カナ' }),
  ),
  phone1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({
      description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
      jsonSchemaExamples: ['000'],
    }),
  ),
  phone2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  phone3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  residential_zipcode1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: '現住所の郵便番号１', jsonSchemaExamples: ['000'] }),
  ),
  residential_zipcode2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: '現住所の郵便番号２', jsonSchemaExamples: ['0000'] }),
  ),
  residential_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '現住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      jsonSchemaExamples: [4],
    }),
  ),
  residential_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '現住所の住所' }),
  ),
  residential_address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '現住所の住所カナ' }),
  ),
  employment_type: Schema.optionalKey(
    Schema.Literals([
      'board-member',
      'regular',
      'fixed-term',
      'part-time',
      'temporary',
      '',
    ]).annotate({
      description:
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '肩書' }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['unselected', 'male', 'female']).annotate({
      description:
        '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
      jsonSchemaExamples: ['male'],
    }),
  ),
  married: Schema.optionalKey(Schema.Boolean.annotate({ description: 'null不可 配偶者の有無' })),
  is_working_student: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'null不可 勤労学生かどうか' }),
  ),
  widow_type: Schema.optionalKey(
    Schema.Literals(['na', 'widower', 'widow', 'special_widow', 'one_parent']).annotate({
      description:
        '寡夫／寡婦かどうか null不可 na: 空白, widower: 寡夫, widow: 寡婦, special_widow: 特別寡婦, one_parent: ひとり親',
    }),
  ),
  disability_type: Schema.optionalKey(
    Schema.Literals(['na', 'general', 'heavy']).annotate({
      description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'メールアドレス', jsonSchemaExamples: ['test@example.com'] }),
  ),
  householder_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '世帯主の名前<br>世帯主の続柄に myself:本人 を指定している場合は、世帯主の名前は自動で従業員名で更新するため指定できません。',
      jsonSchemaExamples: ['山田 吾郎'],
    }),
  ),
  householder: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '世帯主の続柄 myself:本人, husband:夫, wife:妻, father:父, mother:母, child:子供, senior_brother:兄, junior_brother:弟, senior_sister:姉, junior_sister:妹, grandchild:孫, grandfather:祖父, grandmother:祖母, father_in_law:義父, mother_in_law:義母, grandfather_in_law:義祖父, grandmother_in_law:義祖母, other:その他',
      jsonSchemaExamples: ['father'],
    }),
  ),
})

export type ApiV1EmployeesProfileRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema = Schema.Struct(
  {
    name: Schema.optionalKey(Schema.String.annotate({ description: '時給名' })),
    total_normal_time_mins: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: '所定内労働時間（分）' }),
    ),
  },
)

export type ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeSerializerSchema = Schema.Struct({
  clock_in_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '開始時刻', jsonSchemaExamples: ['2018-07-31 08:00:00'] }),
  clock_out_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '終了時刻', jsonSchemaExamples: ['2018-07-31 08:00:00'] }),
})

export type ApiV1EmployeesWorkRecordTimeRangeSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordTimeRangeSerializerSchema
>

export const ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema = Schema.Struct({
  clock_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '開始時刻' }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '終了時刻' }),
  ),
})

export type ApiV1EmployeesWorkRecordTimeRangeResponseSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeSchema = Schema.Literals([
  'full',
  'half',
  'morning_off',
  'afternoon_off',
  'hourly',
]).annotate({
  description:
    '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off、時間休: hourly）',
})

export type ApiV1EmployeesWorkRecordHolidayType = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema = Schema.Struct({
  holiday_type: ApiV1EmployeesWorkRecordHolidayTypeSchema,
})

export type ApiV1EmployeesWorkRecordHolidayTypeFields = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
>

export const ApiV1EmployeesWorkRecordHolidayMinsSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1440),
).annotate({ description: '休暇により計上する時間（分単位）' })

export type ApiV1EmployeesWorkRecordHolidayMins = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayMinsSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    start_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({ description: '取得開始時刻', jsonSchemaExamples: ['2018-07-31 08:00:00'] }),
    end_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({ description: '取得終了時刻', jsonSchemaExamples: ['2018-07-31 09:00:00'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['start_at', 'end_at'].includes(key)),
  ),
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangeRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema = Schema.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema,
)
  .check(Schema.isMinLength(1))
  .annotate({ description: '時間休の取得時間帯' })

export type ApiV1EmployeesWorkRecordHolidayTimeRangesRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema = Schema.Struct({
  mins: Schema.optionalKey(ApiV1EmployeesWorkRecordHolidayMinsSchema),
  time_ranges: Schema.optionalKey(ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema),
})

export type ApiV1EmployeesWorkRecordHolidayTimeRequestFields = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema = (() => {
  const M0 = ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
  const M1 = ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
  const M2 = Schema.Struct({
    holiday_category: Schema.Literal('annual_paid_holiday').annotate({
      description: '休暇カテゴリ',
    }),
  })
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
})()

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ description: '特別休暇設定ID' })

export type ApiV1EmployeesWorkRecordSpecialHolidaySettingId = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema = (() => {
  const M0 = ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
  const M1 = ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema
  const M2 = Schema.Struct({
    holiday_category: Schema.Literal('special_holiday').annotate({ description: '休暇カテゴリ' }),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  })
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
})()

export type ApiV1EmployeesWorkRecordSpecialHolidayRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema = Schema.Literals([
  'full',
  'half',
  'morning_off',
  'afternoon_off',
]).annotate({
  description: '取得単位（全休: full、半休: half、午前休: morning_off、午後休: afternoon_off）',
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayType = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
).annotate({ description: '代休の元となる休日出勤日', jsonSchemaExamples: ['2018-07-31'] })

export type ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema = Schema.Struct({
  holiday_category: Schema.Literal('compensatory_holiday').annotate({
    description: '休暇カテゴリ',
  }),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayRequestSchema = Schema.Union([
  (() => {
    const M0 = ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('annual_paid_holiday') })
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
    const M0 = ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('special_holiday') })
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
    const M0 = ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('compensatory_holiday') })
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
]).annotate({
  description:
    '休暇の内訳。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。\nannual_paid_holiday と有給の special_holiday の half では mins を指定します。無給の special_holiday の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\ncompensatory_holiday では mins と time_ranges を指定しません。\nannual_paid_holiday と special_holiday の hourly では、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。\nhourly の mins は60分単位です。',
})

export type ApiV1EmployeesWorkRecordHolidayRequest = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayRequestSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    start_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '取得開始時刻' }),
    end_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '取得終了時刻' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['start_at', 'end_at'].includes(key)),
  ),
)

export type ApiV1EmployeesWorkRecordHolidayTimeRangeResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema = Schema.Array(
  ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
).annotate({ description: '時間休の取得時間帯' })

export type ApiV1EmployeesWorkRecordHolidayTimeRangesResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema = Schema.Struct({
  mins: Schema.optionalKey(ApiV1EmployeesWorkRecordHolidayMinsSchema),
  time_ranges: Schema.optionalKey(ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema),
})

export type ApiV1EmployeesWorkRecordHolidayTimeResponseFields = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
>

export const ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema = (() => {
  const M0 = ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
  const M1 = ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
  const M2 = Schema.Struct({
    holiday_category: Schema.Literal('annual_paid_holiday').annotate({
      description: '休暇カテゴリ',
    }),
  })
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
})()

export type ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema = (() => {
  const M0 = ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema
  const M1 = ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema
  const M2 = Schema.Struct({
    holiday_category: Schema.Literal('special_holiday').annotate({ description: '休暇カテゴリ' }),
    special_holiday_setting_id: ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  })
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
})()

export type ApiV1EmployeesWorkRecordSpecialHolidayResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema = Schema.Struct({
  holiday_category: Schema.Literal('compensatory_holiday').annotate({
    description: '休暇カテゴリ',
  }),
  holiday_type: ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  source_date: ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
})

export type ApiV1EmployeesWorkRecordCompensatoryHolidayResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema
>

export const ApiV1EmployeesWorkRecordHolidayResponseSchema = Schema.Union([
  (() => {
    const M0 = ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('annual_paid_holiday') })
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
    const M0 = ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('special_holiday') })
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
    const M0 = ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema
    const M1 = Schema.Struct({ holiday_category: Schema.Literal('compensatory_holiday') })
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
]).annotate({
  description:
    '休暇の内訳。\nfull では mins と time_ranges を返しません。\nhalf では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly では mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
})

export type ApiV1EmployeesWorkRecordHolidayResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordHolidayResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema = Schema.Struct({
  entried: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '健康保険に加入しているかどうか null不可' }),
  ),
  health_insurance_salary_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '給与計算時の健康保険料の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  health_insurance_bonus_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '賞与計算時の健康保険料の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  manual_health_insurance_amount_of_employee_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '給与計算時の健康保険料の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [8888],
    }),
  ),
  manual_health_insurance_amount_of_employee_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '賞与計算時の健康保険料の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [7777],
    }),
  ),
  manual_health_insurance_amount_of_company_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '給与計算時の健康保険料の直接指定金額（会社負担分）',
      jsonSchemaExamples: [6666.0001],
    }),
  ),
  manual_health_insurance_amount_of_company_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '賞与計算時の健康保険料の直接指定金額（会社負担分）',
      jsonSchemaExamples: [5555.0001],
    }),
  ),
  care_insurance_salary_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '給与計算時の介護保険料の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  care_insurance_bonus_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '賞与計算時の介護保険料の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  manual_care_insurance_amount_of_employee_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '給与計算時の介護保険料の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [4444],
    }),
  ),
  manual_care_insurance_amount_of_employee_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '賞与計算時の介護保険料の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [3333],
    }),
  ),
  manual_care_insurance_amount_of_company_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '給与計算時の介護保険料の直接指定金額（会社負担分）',
      jsonSchemaExamples: [2222.0001],
    }),
  ),
  manual_care_insurance_amount_of_company_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '賞与計算時の介護保険料の直接指定金額（会社負担分）',
      jsonSchemaExamples: [1111.0001],
    }),
  ),
  child_support_fund_salary_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '給与計算時の子ども・子育て支援金の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  child_support_fund_bonus_calc_type: Schema.optionalKey(
    Schema.Literals(['auto', 'manual']).annotate({
      description: '賞与計算時の子ども・子育て支援金の計算方法',
      jsonSchemaExamples: ['manual'],
    }),
  ),
  manual_child_support_fund_amount_of_employee_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '給与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [4000],
    }),
  ),
  manual_child_support_fund_amount_of_employee_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ),
    ).annotate({
      description: '賞与計算時の子ども・子育て支援金の直接指定金額（従業員負担分）',
      jsonSchemaExamples: [3000],
    }),
  ),
  manual_child_support_fund_amount_of_company_salary: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '給与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      jsonSchemaExamples: [2000.0001],
    }),
  ),
  manual_child_support_fund_amount_of_company_bonus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(-999999999.9999),
        Schema.isLessThanOrEqualTo(999999999.9999),
      ),
    ).annotate({
      description: '賞与計算時の子ども・子育て支援金の直接指定金額（会社負担分）',
      jsonSchemaExamples: [1000.0001],
    }),
  ),
  reference_num: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '健康保険の被保険者整理番号', jsonSchemaExamples: ['0000000000'] }),
  ),
  standard_monthly_remuneration: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '標準報酬月額 null不可', jsonSchemaExamples: [58000] }),
  health_insurance_qualification_required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
})

export type ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description: '家族情報ルールID（idがない場合は新規作成になる)',
      jsonSchemaExamples: [1],
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名 null不可', jsonSchemaExamples: ['花子'] }),
  last_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  ),
  first_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名カナ', jsonSchemaExamples: ['ハナコ'] }),
  ),
  gender: Schema.Literals(['unselected', 'male', 'female']).annotate({
    description:
      '性別　unselected: 未選択, male: 男性, female: 女性（デフォルト: unselected: 未選択）',
    jsonSchemaExamples: ['male'],
  }),
  relationship: Schema.Literals([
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
  ]).annotate({
    description:
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
  }),
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({ description: '生年月日 null不可', jsonSchemaExamples: ['1999-01-01'] }),
  residence_type: Schema.Literals(['live_in', 'resident', 'non_resident']).annotate({
    description:
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  }),
  zipcode1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: '住民票住所の郵便番号1', jsonSchemaExamples: ['000'] }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: '住民票住所の郵便番号2', jsonSchemaExamples: ['0000'] }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      jsonSchemaExamples: [4],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '住民票住所の市区町村以降の住所' }),
  ),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '住民票住所の市区町村以降の住所カナ' }),
  ),
  base_pension_num: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '基礎年金番号', jsonSchemaExamples: ['1234567890'] }),
  ),
  income: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999999999),
  ).annotate({ description: '年間所得 null不可' }),
  annual_revenue: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999999999),
  ).annotate({ description: '年間収入 null不可' }),
  disability_type: Schema.Literals(['na', 'general', 'heavy']).annotate({
    description: '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  }),
  occupation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '職業' }),
  ),
  annual_remittance_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '一年間の送金額' }),
  ),
  employment_insurance_receive_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unselected',
        'receiving_employment_insurance',
        'not_receiving_employment_insurance',
        'pending_employment_insurance',
      ]),
    ).annotate({
      description:
        '雇用保険受給の有無\n- unselected 未選択\n- receiving_employment_insurance 雇用保険受給有り\n- not_receiving_employment_insurance 雇用保険受給無し\n- pending_employment_insurance 申請中',
      jsonSchemaExamples: ['receiving_employment_insurance'],
    }),
  ),
  employment_insurance_receives_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '雇用保険受給開始年月日 employment_insurance_receive_statusが未選択、無しの場合は指定できません。',
      jsonSchemaExamples: ['2021-04-01'],
    }),
  ),
  health_insurance_qualification_required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '健康保険の資格確認書の発行が必要かどうか' }),
  ),
  phone_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['unselected', 'home', 'office', 'mobile', 'other'])).annotate({
      description:
        '電話番号の種別\n- unselected 未選択\n- home 自宅\n- office 勤務先\n- mobile 携帯\n- other その他',
    }),
  ),
  phone1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({
      description: '電話番号1（先頭番号、例:03-1111-222x の03部分）',
      jsonSchemaExamples: ['000'],
    }),
  ),
  phone2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({
      description: '電話番号2（中間番号、例:03-1111-222x の1111部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  phone3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({
      description: '電話番号3（末尾番号、例:03-1111-222x の222x部分）',
      jsonSchemaExamples: ['0000'],
    }),
  ),
  destroy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '家族情報を削除するか', jsonSchemaExamples: [false] }),
  ),
  social_insurance_and_tax_dependent: Schema.Literals([
    'social_insurance_and_tax',
    'tax_only',
    'social_insurance_only',
    'not_dependent',
  ]).annotate({
    description:
      '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
  }),
  social_insurance_dependent_acquisition_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '社会保険の扶養加入日' }),
  ),
  social_insurance_dependent_acquisition_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ]).annotate({
      description:
        '社会保険の扶養加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": 未選択, birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    }),
  ),
  social_insurance_other_dependent_acquisition_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '社会保険のその他の扶養加入理由' }),
  ),
  social_insurance_dependent_disqualification_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '社会保険の扶養喪失日' }),
  ),
  social_insurance_dependent_disqualification_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ]).annotate({
      description:
        '社会保険の扶養喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    }),
  ),
  social_insurance_other_dependent_disqualification_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '社会保険のその他の扶養喪失理由' }),
  ),
  tax_dependent_acquisition_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '税扶養の加入日' }),
  ),
  tax_dependent_acquisition_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'start_working',
      'marriage',
      'turnover',
      'decrease_in_income',
      'other',
      'birth',
      'live_in',
    ]).annotate({
      description:
        '税扶養の加入理由 配偶者の場合 "": 未選択, start_working: 配偶者の就職, marriage: 婚姻, turnover: 離職, decrease_in_income: 収入減少, other: その他 配偶者以外の場合 "": birth: 出生, turnover: 離職, decrease_in_income: 収入減, live_in: 同居, other: その他',
    }),
  ),
  tax_other_dependent_acquisition_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '税扶養のその他の加入理由' }),
  ),
  tax_dependent_disqualification_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '税扶養の喪失日' }),
  ),
  tax_dependent_disqualification_reason: Schema.optionalKey(
    Schema.Literals([
      '',
      'death',
      'divorce',
      'start_working_or_increase_in_income',
      'reach_75_years_old',
      'disability',
      'other',
      'start_working',
      'increase_in_income',
    ]).annotate({
      description:
        '税扶養の喪失理由 配偶者の場合 "": 未選択, death: 死亡, divorce: 離婚, start_working_or_increase_in_income: 就職・収入増加, reach_75_years_old: 歳到達, disability: 障害認定, other: その他 配偶者以外の場合 "": 未選択, death: 死亡, start_working: 就職, increase_in_income: 収入増加, reach_75_years_old: ７５歳到達, disability: 障害認定, other: その他',
    }),
  ),
  tax_other_dependent_disqualification_reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '税扶養のその他の喪失理由' }),
  ),
  non_resident_dependents_reason: Schema.optionalKey(
    Schema.Literals([
      'none',
      'over_16_to_under_30_or_over_70',
      'study_abroad',
      'handicapped',
      'over_38_man',
    ]).annotate({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払',
    }),
  ),
})

export type ApiV1EmployeesDependentRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesTimeClockSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '打刻ID' }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '打刻日' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['clock_in', 'break_begin', 'break_end', 'clock_out']).annotate({
      description:
        '打刻種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
    }),
  ),
  datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '打刻時刻' }),
  ),
  original_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'オリジナルの打刻時間' }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '打刻メモ' }),
  ),
})

export type ApiV1EmployeesTimeClockSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClockSerializerSchema
>

export const ApiV1EmployeesWorkRecordSerializerSchema = Schema.Struct({
  break_records: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema).annotate({
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema).annotate({
      description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
    }),
  ),
  clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '対象日付' }),
  ),
  day_pattern: Schema.optionalKey(
    Schema.Literals(['normal_day', 'prescribed_holiday', 'legal_holiday']).annotate({
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
    }),
  ),
  schedule_pattern: Schema.optionalKey(
    Schema.Literals([
      '',
      'substitute_holiday_work',
      'substitute_holiday',
      'compensatory_holiday_work',
      'compensatory_holiday',
      'special_holiday',
    ]).annotate({
      description:
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
    }),
  ),
  early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '早退分の時間（分単位）' }),
  ),
  half_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  half_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  is_absence: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤かどうか', jsonSchemaExamples: [false] }),
  ),
  is_editable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '勤怠データが編集可能かどうか' }),
  ),
  lateness_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '遅刻分の時間（分単位）' }),
  ),
  normal_work_clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '所定労働開始時刻' }),
  ),
  normal_work_clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '所定労働終了時刻' }),
  ),
  normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定労働時間' }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '勤怠メモ' }),
  ),
  paid_holiday: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  paid_holidays: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.Literals(['full', 'half', 'morning_off', 'afternoon_off', 'hourly']).annotate({
          description:
            '有給休暇の種別取得単位（full:全休、half:半休、morning_off:午前休、 afternoon_off:午後休、hourly:時間休）',
          jsonSchemaExamples: ['half'],
        }),
        mins: Schema.Number.check(Schema.isInt32()).annotate({
          description: '年次有給休暇の休暇時間（分単位）',
          jsonSchemaExamples: [240],
        }),
        days: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: '年次有給休暇の消化日数（全休：1, 半日単位：0.5, 時間休：0）',
          jsonSchemaExamples: [0.5],
        }),
      }),
    ).annotate({
      description: '[deprecated] 年次有給休暇の実績 ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  holidays: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordHolidayResponseSchema).annotate({
      description:
        '休暇の内訳（年次有給休暇、特別休暇、代休）。\nfull では mins と time_ranges を返しません。half では mins を返します。\nmorning_off、afternoon_off では mins を返さず、時間帯を持つ実績の場合は time_ranges を返します。\nhourly は年休・特休のみで、mins を返し、時間帯を持つ実績の場合は time_ranges も返します。',
    }),
  ),
  special_holiday: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday_setting_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  use_attendance_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
  ),
  use_half_compensatory_holiday: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    }),
  ),
  total_prescribed_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定休日労働時間（分）' }),
  ),
  total_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '法定休日労働時間（分）' }),
  ),
  total_latenight_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '深夜労働時間（分）' }),
  ),
  not_auto_calc_work_time: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
      jsonSchemaExamples: [false],
    }),
  ),
  total_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_latenight_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '法定内残業時間（分）' }),
  ),
  total_latenight_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '深夜の法定内残業時間（分）' }),
  ),
  total_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定外法定外労働時間（分）' }),
  ),
  total_latenight_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '深夜の所定外法定外労働時間（分）',
    }),
  ),
})

export type ApiV1EmployeesWorkRecordSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSerializerSchema
>

export const LegacyApiV1EmployeesWorkRecordSerializerSchema = Schema.Struct({
  break_records: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema).annotate({
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema).annotate({
      description: '出退勤のリスト\n  - 登録されている全ての出退勤時間のリストを返します。',
    }),
  ),
  clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        '出勤時刻\n  - 出勤時刻を返します。出退勤が複数登録されている場合は、最初の出退勤の出勤時間を返します。',
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        '退勤時刻\n  - 退勤時刻を返します。出退勤が複数登録されている場合は、最後の出退勤の退勤時間を返します。',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '対象日付' }),
  ),
  day_pattern: Schema.optionalKey(
    Schema.Literals(['normal_day', 'prescribed_holiday', 'legal_holiday']).annotate({
      description:
        '勤務パターン\n- normal_day: 所定労働日\n- prescribed_holiday: 所定休日\n- legal_holiday: 法定休日',
    }),
  ),
  schedule_pattern: Schema.optionalKey(
    Schema.Literals([
      '',
      'substitute_holiday_work',
      'substitute_holiday',
      'compensatory_holiday_work',
      'compensatory_holiday',
      'special_holiday',
    ]).annotate({
      description:
        'スケジュールパターン\n- substitute_holiday_work: 振替出勤\n- substitute_holiday: 振替休日\n- compensatory_holiday_work: 代休出勤\n- compensatory_holiday: 代休\n- special_holiday: 特別休暇',
    }),
  ),
  early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '早退分の時間（分単位）' }),
  ),
  half_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  half_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  is_absence: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤かどうか', jsonSchemaExamples: [false] }),
  ),
  is_editable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '勤怠データが編集可能かどうか' }),
  ),
  lateness_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '遅刻分の時間（分単位）' }),
  ),
  normal_work_clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '所定労働開始時刻' }),
  ),
  normal_work_clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '所定労働終了時刻' }),
  ),
  normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定労働時間' }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '勤怠メモ' }),
  ),
  paid_holiday: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '[deprecated] この日に対する有給取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_paid_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_paid_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        '[deprecated] この日に対する特別休暇取得日数。半休の場合は0.5が入ります。時間休の場合はhourly_special_holiday_minsを所定労働時間で割った値が入るため、実際の時間を確認するにはhourly_special_holiday_minsを参照してください。 ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday_setting_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  use_attendance_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'デフォルトの勤務時間設定を使っているかどうか' }),
  ),
  use_half_compensatory_holiday: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[deprecated] 代休の半休を利用したかどうか ※ 削除予定のため holidays を参照してください',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '時間外労働時間（分）（Webの勤怠登録画面にて詳細項目の「勤務時間の長さを自動で計算しない」にチェックを入れた場合0が返却されます。時間外労働時間はtotal_overtime_except_normal_work_minsを参照してください。）',
    }),
  ),
  total_prescribed_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定休日労働時間（分）' }),
  ),
  total_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '法定休日労働時間（分）' }),
  ),
  total_latenight_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '深夜労働時間（分）' }),
  ),
  not_auto_calc_work_time: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '勤怠登録時に勤務時間の長さを自動で計算しないかどうか',
      jsonSchemaExamples: [false],
    }),
  ),
  total_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_latenight_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 深夜の法定内残業時間（分） ※ 削除予定のため total_latenight_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '法定内残業時間（分）' }),
  ),
  total_latenight_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '深夜の法定内残業時間（分）' }),
  ),
  total_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定外法定外労働時間（分）' }),
  ),
  total_latenight_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '深夜の所定外法定外労働時間（分）',
    }),
  ),
})

export type LegacyApiV1EmployeesWorkRecordSerializer = Schema.Schema.Type<
  typeof LegacyApiV1EmployeesWorkRecordSerializerSchema
>

export const ApiV1EmployeesWorkRecordSummarySerializerSchema = Schema.Struct({
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '給与支払い年' }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(12),
    ).annotate({ description: '給与支払い月' }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '集計開始日' }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '集計終了日' }),
  ),
  work_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '労働日数' }),
  ),
  total_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '総勤務時間（分）' }),
  ),
  total_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定内労働時間（分）' }),
  ),
  total_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '給与計算に用いられる法定内残業時間（分）',
    }),
  ),
  total_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定外法定外労働時間' }),
  ),
  total_overtime_within_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '所定内法定外労働時間（裁量労働制の場合はみなしベース）',
    }),
  ),
  total_prescribed_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '所定休日労働時間（分）' }),
  ),
  total_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '法定休日労働時間（分）' }),
  ),
  total_latenight_work_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '深夜労働allow(company)時間（分）',
    }),
  ),
  num_absences: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '欠勤日数' }),
  ),
  num_paid_holidays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '有給取得日数' }),
  ),
  num_paid_holidays_and_hours: Schema.optionalKey(ApiV1HolidaysAndHoursSerializerSchema),
  num_paid_holidays_left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '有給残日数' }),
  ),
  num_paid_holidays_and_hours_left: Schema.optionalKey(ApiV1HolidaysAndHoursSerializerSchema),
  num_substitute_holidays_used: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '振替休日の使用日数' }),
  ),
  num_compensatory_holidays_used: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '代休の使用日数' }),
  ),
  num_special_holidays_used: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '特別休暇の使用日数' }),
  ),
  num_special_holidays_and_hours_used: Schema.optionalKey(ApiV1HolidaysAndHoursSerializerSchema),
  total_lateness_and_early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '遅刻早退時間（分）' }),
  ),
  multi_hourly_wages: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema).annotate({
      description: '複数時給の労働時間の内訳（複数時給を設定している従業員のみ）',
    }),
  ),
  work_records: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        ApiV1EmployeesWorkRecordSerializerSchema,
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ]),
    ).annotate({ description: '日々の勤怠情報' }),
  ),
  total_shortage_work_mins: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '不足時間（分）',
    }),
  ),
  total_deemed_paid_excess_statutory_work_mins: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '[deprecated] みなし外の法定内残業時間（分） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_deemed_paid_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'みなし外の法定内残業時間（分）',
    }),
  ),
  total_deemed_paid_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'みなし外の時間外労働時間（分）',
    }),
  ),
})

export type ApiV1EmployeesWorkRecordSummarySerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSummarySerializerSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema = Schema.Struct(
  {
    entried: Schema.optionalKey(
      Schema.Boolean.annotate({ description: '厚生年金保険に加入しているかどうか null不可' }),
    ),
    welfare_pension_insurance_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の厚生年金保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    welfare_pension_insurance_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の厚生年金保険料の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_employee_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '給与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [1111],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_employee_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-999999999),
          Schema.isLessThanOrEqualTo(999999999),
        ),
      ).annotate({
        description: '賞与計算時の厚生年金保険料の直接指定金額（従業員負担分）',
        jsonSchemaExamples: [2222],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_company_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [3333.0001],
      }),
    ),
    manual_welfare_pension_insurance_amount_of_company_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の厚生年金保険料の直接指定金額（会社負担分）',
        jsonSchemaExamples: [4444.0001],
      }),
    ),
    child_allowance_contribution_salary_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '給与計算時の子ども・子育て拠出金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    child_allowance_contribution_bonus_calc_type: Schema.optionalKey(
      Schema.Literals(['auto', 'manual']).annotate({
        description: '賞与計算時の子ども・子育て拠出金の計算方法',
        jsonSchemaExamples: ['manual'],
      }),
    ),
    manual_child_allowance_contribution_amount_salary: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '給与計算時の子ども・子育て拠出金の直接指定金額',
        jsonSchemaExamples: [5555.0001],
      }),
    ),
    manual_child_allowance_contribution_amount_bonus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-999999999.9999),
          Schema.isLessThanOrEqualTo(999999999.9999),
        ),
      ).annotate({
        description: '賞与計算時の子ども・子育て拠出金の直接指定金額',
        jsonSchemaExamples: [6666.0001],
      }),
    ),
    reference_num: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: '厚生年金保険の被保険者整理番号',
        jsonSchemaExamples: ['0000000000'],
      }),
    ),
    standard_monthly_remuneration: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '標準報酬月額 null不可', jsonSchemaExamples: [88000] }),
  },
)

export type ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema = Schema.Struct({
  bank_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '金融機関名' }),
  ),
  bank_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '金融機関名カナ 英字カナのみ' }),
  ),
  bank_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: '金融機関コード 数値文字列4桁', jsonSchemaExamples: ['0000'] }),
  ),
  branch_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '支店名' }),
  ),
  branch_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '支店名カナ　英字カナのみ' }),
  ),
  branch_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: '支店コード 数値文字列3桁', jsonSchemaExamples: ['000'] }),
  ),
  account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 7, {
        expected: 'a string of at most 7 characters',
      }),
    ).annotate({ description: '口座番号 数値文字列7桁', jsonSchemaExamples: ['0000000'] }),
  ),
  account_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: '口座名義カナ　英字カナのみ' }),
  ),
  account_type: Schema.optionalKey(
    Schema.Literals(['ordinary', 'current', 'saving']).annotate({
      description: '預金種類 ordinary: 普通預金, current: 当座預金, saving: 貯蓄預金',
    }),
  ),
})

export type ApiV1EmployeesBankAccountRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema = Schema.Struct({
  pay_calc_type: Schema.Literals(['monthly', 'daily', 'hourly']).annotate({
    description: '給与方式 null不可 monthly: 月給, daily: 日給, hourly: 時給',
    jsonSchemaExamples: ['monthly'],
  }),
  pay_amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({ description: '基本給 null不可', jsonSchemaExamples: [220000] }),
})

export type ApiV1EmployeesBasicPayRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeeProfileCustomFieldSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'カスタム項目ID',
      jsonSchemaExamples: [1],
    }),
  ),
  field_type: Schema.optionalKey(
    Schema.Literals(['file', 'text', 'number', 'date', 'selector', 'time']).annotate({
      description:
        '項目タイプ file: ファイル, text: テキスト, number: 数値, date: 日付, selector: セレクター, time: 時間',
      jsonSchemaExamples: ['file'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '項目名', jsonSchemaExamples: ['証明書ファイル'] }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '値（項目タイプがfileの場合、nullを返します）',
      jsonSchemaExamples: ['null'],
    }),
  ),
  file_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ファイル名（項目タイプがfile以外の場合、nullを返します）',
      jsonSchemaExamples: ['証明書ファイル.jpeg'],
    }),
  ),
})

export type ApiV1EmployeeProfileCustomFieldSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeProfileCustomFieldSerializerSchema
>

export const ApiV1ProfileCustomFieldGroupSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'グループID',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'グループ名', jsonSchemaExamples: ['資格取得結果'] }),
  ),
  profile_custom_field_rules: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeProfileCustomFieldSerializerSchema).annotate({
      description: 'カスタム項目',
    }),
  ),
})

export type ApiV1ProfileCustomFieldGroupSerializer = Schema.Schema.Type<
  typeof ApiV1ProfileCustomFieldGroupSerializerSchema
>

export const ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema = Schema.Struct({
  profile_custom_field_groups: Schema.optionalKey(
    Schema.Array(ApiV1ProfileCustomFieldGroupSerializerSchema),
  ),
})

export type ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesControllerShowResponseSchema = Schema.Struct({
  employee: Schema.optionalKey(ApiV1EmployeeSerializerSchema),
})

export type ApiV1EmployeesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesControllerShowResponseSchema
>

export const ApiV1EmployeesControllerCreateResponseSchema = Schema.Struct({
  employee: Schema.optionalKey(ApiV1EmployeeSerializerSchema),
})

export type ApiV1EmployeesControllerCreateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesControllerCreateResponseSchema
>

export const ApiV1EmployeesControllerCreateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '作成対象事業所ID（必須）' }),
  employee: ApiV1EmployeeCreateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerCreateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesControllerCreateBodySchema
>

export const ApiV1EmployeesControllerUpdateResponseSchema = Schema.Struct({
  employee: Schema.optionalKey(ApiV1EmployeeSerializerSchema),
})

export type ApiV1EmployeesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesControllerUpdateResponseSchema
>

export const ApiV1EmployeesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  year: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(2000),
      Schema.isLessThanOrEqualTo(2100),
    ).annotate({
      description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
      jsonSchemaExamples: [2021],
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(12),
    ).annotate({
      description:
        '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
      jsonSchemaExamples: [1],
    }),
  ),
  employee: ApiV1EmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesControllerUpdateBodySchema
>

export const ApiV1EmployeesProfileRulesControllerShowResponseSchema = Schema.Struct({
  employee_profile_rule: Schema.optionalKey(ApiV1EmployeesProfileRuleSerializerSchema),
})

export type ApiV1EmployeesProfileRulesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileRulesControllerShowResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateResponseSchema = Schema.Struct({
  employee_profile_rule: Schema.optionalKey(ApiV1EmployeesProfileRuleSerializerSchema),
})

export type ApiV1EmployeesProfileRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesProfileRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）' }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesProfileRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesProfileRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema = Schema.Struct({
  employee_health_insurance_rule: Schema.optionalKey(
    ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
  ),
})

export type ApiV1EmployeesHealthInsuranceRulesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema = Schema.Struct({
  employee_health_insurance_rule: Schema.optionalKey(
    ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
  ),
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_health_insurance_rule: ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema = Schema.Struct(
  {
    employee_welfare_pension_insurance_rule: Schema.optionalKey(
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ),
  },
)

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema =
  Schema.Struct({
    employee_welfare_pension_insurance_rule: Schema.optionalKey(
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ),
  })

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）' }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_welfare_pension_insurance_rule:
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDependentRulesControllerIndexResponseSchema = Schema.Struct({
  employee_dependent_rules: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesDependentRuleSerializerSchema),
  ),
})

export type ApiV1EmployeesDependentRulesControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesDependentRulesControllerIndexResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema = Schema.Struct({
  employee_dependent_rules: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesDependentRuleSerializerSchema).annotate({
      description: '家族情報ルール',
    }),
  ),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema
>

export const ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）' }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_dependent_rules: Schema.Array(
    ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
  ).annotate({ description: '家族情報ルール' }),
})

export type ApiV1EmployeesDependentRulesControllerBulkUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema
>

export const ApiV1EmployeesBankAccountRulesControllerShowResponseSchema = Schema.Struct({
  employee_bank_account_rule: Schema.optionalKey(ApiV1EmployeesBankAccountRuleSerializerSchema),
})

export type ApiV1EmployeesBankAccountRulesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesBankAccountRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema = Schema.Struct({
  employee_bank_account_rule: Schema.optionalKey(ApiV1EmployeesBankAccountRuleSerializerSchema),
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）' }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBankAccountRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesBasicPayRulesControllerShowResponseSchema = Schema.Struct({
  employee_basic_pay_rule: Schema.optionalKey(ApiV1EmployeesBasicPayRuleSerializerSchema),
})

export type ApiV1EmployeesBasicPayRulesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesBasicPayRulesControllerShowResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema = Schema.Struct({
  employee_basic_pay_rule: Schema.optionalKey(ApiV1EmployeesBasicPayRuleSerializerSchema),
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema
>

export const ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({
    description:
      '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
    jsonSchemaExamples: [1],
  }),
  employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesBasicPayRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordsControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）' }),
  break_records: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema).annotate({
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema).annotate({
      description: '出退勤のリスト',
    }),
  ),
  clock_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  day_pattern: Schema.optionalKey(
    Schema.Literals(['normal_day', 'prescribed_holiday', 'legal_holiday']).annotate({
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
    }),
  ),
  early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({ description: '早退分の時間（分単位）' }),
  ),
  is_absence: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（holidays、paid_holidays、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    }),
  ),
  lateness_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({ description: '遅刻分の時間（分単位）' }),
  ),
  normal_work_clock_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  normal_work_clock_out_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  normal_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '勤怠メモ' }),
  ),
  paid_holidays: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.Literals(['full', 'half', 'morning_off', 'afternoon_off', 'hourly']).annotate({
          description:
            '有給休暇の種別を指定します（全休：full, 半休：half, 午前休：morning_off, 午後休：afternoon_off, 時間休：hourly）',
          jsonSchemaExamples: ['half'],
        }),
        mins: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              '有給休暇を利用した時間（分単位） ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          }),
        ),
      }),
    ).annotate({
      description: '[deprecated] 年次有給休暇の内訳 ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  holidays: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordHolidayRequestSchema).annotate({
      description:
        '休暇の内訳。年次有給休暇、特別休暇、代休を指定できます。\nfull、morning_off、afternoon_off では mins と time_ranges を指定しません。年休と有給の特休の half では mins を指定します。無給の特休の half では mins を指定できません。\nhalf を2つ組み合わせて全休にする場合は、どちらの half でも mins を指定できません。\n年休・特休の hourly は、対象日に適用される勤務賃金設定の時間休の入力方式に従い、時間数方式の場合は mins、時間帯方式の場合は time_ranges を指定します。mins は60分単位です。代休では holiday_type にかかわらず mins と time_ranges を指定しません。\n特別休暇では special_holiday_setting_id、代休では source_date が必須です。',
    }),
  ),
  special_holiday: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      jsonSchemaExamples: ['1.0'],
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday_setting_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  half_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  use_attendance_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    }),
  ),
})

export type ApiV1EmployeesWorkRecordsControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '事業所ID（必須）' }),
  ),
  break_records: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema).annotate({
      description: '休憩時間のリスト',
    }),
  ),
  work_record_segments: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesWorkRecordTimeRangeSerializerSchema).annotate({
      description: '出退勤のリスト',
    }),
  ),
  clock_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '出勤時刻  \n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '退勤時刻\n\n複数の出退勤を指定できないため非推奨です。 `work_record_segments` を利用してください。',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  day_pattern: Schema.optionalKey(
    Schema.Literals(['normal_day', 'prescribed_holiday', 'legal_holiday']).annotate({
      description:
        '勤務パターン（所定労働日: normal_day, 所定休日: prescribed_holiday, 法定休日: legal_holiday）\n\nprescribed_holiday、legal_holidayを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- early_leaving_mins\n- lateness_mins\n- paid_holiday',
    }),
  ),
  early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({ description: '早退分の時間（分単位）' }),
  ),
  is_absence: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '欠勤かどうか\n\nis_absenceにtrueを指定すると、以下のパラメータについて、指定した値が反映されず無視されます。\n- break_records\n  - clock_in_at\n  - clock_out_at\n- clock_in_at\n- clock_out_at\n- early_leaving_mins\n- lateness_mins\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins\n\nただし、休暇（paid_holiday、half_paid_holiday_mins、hourly_paid_holiday_mins、special_holiday、half_special_holiday_mins、hourly_special_holiday_mins）を指定した場合は休暇の登録が優先され、is_absence の指定は無視されます。',
    }),
  ),
  lateness_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({ description: '遅刻分の時間（分単位）' }),
  ),
  normal_work_clock_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '所定労働開始時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  normal_work_clock_out_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description:
        '所定労働終了時刻。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
  normal_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '所定労働時間。指定しない場合はデフォルト設定が使用されます。（デフォルト設定は従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。）',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '勤怠メモ' }),
  ),
  paid_holiday: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        '[deprecated] この日の有休取得日数。1日単位で指定します。 ※ paid_holidays を指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      jsonSchemaExamples: ['1.0'],
      jsonSchemaDeprecated: true,
    }),
  ),
  half_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 有給休暇の半休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_paid_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 有給休暇の時間休を利用した時間（分単位） ※ paid_holidaysを指定する場合にはこちらの値は参照されません ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        '[deprecated] この日の特別休暇取得日数。1日単位で指定します。 ※ 削除予定のため holidays をご利用ください',
      jsonSchemaExamples: ['1.0'],
      jsonSchemaDeprecated: true,
    }),
  ),
  special_holiday_setting_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '[deprecated] 特別休暇設定ID ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  half_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 特別休暇の半休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  hourly_special_holiday_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        '[deprecated] 特別休暇の時間休を利用した時間（分単位） ※ 削除予定のため holidays をご利用ください',
      jsonSchemaDeprecated: true,
    }),
  ),
  use_attendance_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '欠勤・遅刻・早退を控除対象時間に算入するかどうか' }),
  ),
  use_default_work_pattern: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'デフォルトの勤務設定を使うかどうか。\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の休日の設定を参照して値が決まります\n- day_pattern\n\ntrueを指定した場合、以下のパラメータについて、指定した値に関係なく、従業員に設定した勤務賃金設定の出退勤時刻と労働時間の設定を参照して値が決まります。\n- normal_work_clock_in_at\n- normal_work_clock_out_at\n- normal_work_mins',
    }),
  ),
})

export type LegacyApiV1EmployeesWorkRecordsControllerUpdateBody = Schema.Schema.Type<
  typeof LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema
>

export const ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  work_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '総勤務日数' }),
  ),
  work_days_on_weekdays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '所定労働日の勤務日数' }),
  ),
  work_days_on_prescribed_holidays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '所定休日の勤務日数' }),
  ),
  work_days_on_legal_holidays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '法定休日の勤務日数' }),
  ),
  total_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '労働時間（分）' }),
  ),
  total_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '所定労働時間（分）' }),
  ),
  total_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '給与計算に用いられる法定内残業時間（分）' }),
  ),
  total_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '法定休日労働時間（分）' }),
  ),
  total_latenight_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '深夜労働時間（分）' }),
  ),
  total_actual_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_actual_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '実労働時間ベースの法定内残業時間（分）' }),
  ),
  total_overtime_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_overtime_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '時間外労働時間（分）' }),
  ),
  total_prescribed_holiday_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '所定休日労働時間（分）' }),
  ),
  num_absences: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '欠勤日数' }),
  ),
  num_absences_for_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999.999),
    ).annotate({
      description:
        '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  total_lateness_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '遅刻時間（分）' }),
  ),
  total_lateness_mins_for_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  total_early_leaving_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '早退時間（分）' }),
  ),
  total_early_leaving_mins_for_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
    }),
  ),
  num_paid_holidays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({ description: '有給取得日数' }),
  ),
  total_shortage_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '不足時間（分）（フレックスタイム制でのみ使用）' }),
  ),
  total_deemed_paid_excess_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
      jsonSchemaDeprecated: true,
    }),
  ),
  total_deemed_paid_overtime_within_statutory_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）' }),
  ),
  total_deemed_paid_overtime_except_normal_work_mins: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）' }),
  ),
})

export type ApiV1EmployeesWorkRecordSummaryControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema
>

export const ApiV1EmployeesTimeClocksControllerIndexResponseSchema = Schema.Array(
  ApiV1EmployeesTimeClockSerializerSchema,
)

export type ApiV1EmployeesTimeClocksControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClocksControllerIndexResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerShowResponseSchema = Schema.Struct({
  employee_time_clock: Schema.optionalKey(ApiV1EmployeesTimeClockSerializerSchema),
})

export type ApiV1EmployeesTimeClocksControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClocksControllerShowResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema = Schema.Struct({
  available_types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['clock_in', 'break_begin', 'break_end', 'clock_out']).annotate({
        jsonSchemaExamples: ['clock_in'],
      }),
    ).annotate({
      description:
        '打刻可能種別(clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤)',
    }),
  ),
  base_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '打刻基準日', jsonSchemaExamples: ['2018-07-31'] }),
  ),
})

export type ApiV1EmployeesTimeClocksControllerAvailableTypesResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateResponseSchema = Schema.Struct({
  employee_time_clock: Schema.optionalKey(ApiV1EmployeesTimeClockSerializerSchema),
})

export type ApiV1EmployeesTimeClocksControllerCreateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClocksControllerCreateResponseSchema
>

export const ApiV1EmployeesTimeClocksControllerCreateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '(required)' }),
  type: Schema.Literals(['clock_in', 'break_begin', 'break_end', 'clock_out']).annotate({
    description:
      '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
  }),
  base_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
      jsonSchemaExamples: ['2018-07-31'],
    }),
  ),
  datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
    ).annotate({
      description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
      jsonSchemaExamples: ['2018-07-31 08:00:00'],
    }),
  ),
})

export type ApiV1EmployeesTimeClocksControllerCreateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesTimeClocksControllerCreateBodySchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema = Schema.Struct({
  employee_payroll_statements: Schema.optionalKey(
    Schema.Array(ApiV1SalariesEmployeePayrollStatementSerializerSchema),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description: '指定した年月に支払いのある給与明細の合計件数',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema
>

export const ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema = Schema.Struct({
  employee_payroll_statement: Schema.optionalKey(
    ApiV1SalariesEmployeePayrollStatementSerializerSchema,
  ),
})

export type ApiV1SalariesEmployeePayrollStatementsControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema = Schema.Struct({
  employee_payroll_statement: Schema.optionalKey(
    ApiV1BonusesEmployeePayrollStatementSerializerSchema,
  ),
})

export type ApiV1BonusesEmployeePayrollStatementsControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema
>

export const ApiV1GroupCreateRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '作成対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  group: ApiV1GroupCreateRequestParamsSchema,
})

export type ApiV1GroupCreateRequest = Schema.Schema.Type<typeof ApiV1GroupCreateRequestSchema>

export const ApiV1GroupResponseSchema = Schema.Struct({ group: ApiV1GroupResponseParamsSchema })

export type ApiV1GroupResponse = Schema.Schema.Type<typeof ApiV1GroupResponseSchema>

export const ApiV1GroupUpdateRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '作成対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  group: ApiV1GroupUpdateRequestParamsSchema,
})

export type ApiV1GroupUpdateRequest = Schema.Schema.Type<typeof ApiV1GroupUpdateRequestSchema>

export const ApiV1PositionResponseSchema = Schema.Struct({
  position: ApiV1PositionResponseParamsSchema,
})

export type ApiV1PositionResponse = Schema.Schema.Type<typeof ApiV1PositionResponseSchema>

export const ApiV1PositionRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '作成対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  position: ApiV1PositionRequestParamsSchema,
})

export type ApiV1PositionRequest = Schema.Schema.Type<typeof ApiV1PositionRequestSchema>

export const ApiV1MonthlyAttendanceIndexResponseSchema = Schema.Struct({
  monthly_attendances: Schema.Array(ApiV1MonthlyAttendanceIndexResponseParamsSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1MonthlyAttendanceIndexResponse = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceIndexResponseSchema
>

export const ApiV1MonthlyAttendanceResponseSchema = Schema.Struct({
  monthly_attendance: ApiV1MonthlyAttendanceResponseParamsSchema,
})

export type ApiV1MonthlyAttendanceResponse = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceResponseSchema
>

export const ApiV1MonthlyAttendanceCreateRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  target_year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '対象年（必須）', jsonSchemaExamples: [2022] }),
  target_month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({ description: '対象月（必須）', jsonSchemaExamples: [1] }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1MonthlyAttendanceCreateRequest = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceCreateRequestSchema
>

export const ApiV1MonthlyAttendanceUpdateRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1MonthlyAttendanceUpdateRequest = Schema.Schema.Type<
  typeof ApiV1MonthlyAttendanceUpdateRequestSchema
>

export const ApiV1WorkTimeIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  clear_work_time: Schema.Boolean.annotate({
    description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
  }),
  clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '勤務開始時間\n  - 勤務時間が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '勤務終了時間\n  - 勤務時間が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  work_records: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        clock_in_at: Schema.String.check(
          Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
        ).annotate({ description: '開始時刻', jsonSchemaExamples: ['12:00'] }),
        clock_out_at: Schema.String.check(
          Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
        ).annotate({ description: '終了時刻', jsonSchemaExamples: ['23:59'] }),
      }),
    ).annotate({
      description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。',
    }),
  ),
  lateness_mins: Schema.Number.check(Schema.isInt32()).annotate({
    description: '遅刻分の時間（分単位）',
  }),
  early_leaving_mins: Schema.Number.check(Schema.isInt32()).annotate({
    description: '早退分の時間（分単位）',
  }),
  break_records: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        clock_in_at: Schema.String.check(
          Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
        ).annotate({ description: '開始時刻', jsonSchemaExamples: ['12:00'] }),
        clock_out_at: Schema.String.check(
          Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
        ).annotate({ description: '終了時刻', jsonSchemaExamples: ['23:59'] }),
      }),
    ).annotate({ description: '休憩時間のリスト' }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1WorkTimeIndexResponseParams = Schema.Schema.Type<
  typeof ApiV1WorkTimeIndexResponseParamsSchema
>

export const ApiV1WorkTimeResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  application_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
  applicant_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
  approver_ids: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
    ).annotate({
      description:
        '承認者のユーザーID配列\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
    }),
  ),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日' }),
  clear_work_time: Schema.Boolean.annotate({
    description: '勤務時間削除フラグ（false:勤務時間を修正する、true:勤務時間を削除する）',
    jsonSchemaExamples: [false],
  }),
  clock_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '勤務開始時間\n  - 勤務が複数登録されている場合は、最初の勤務の出勤時間を返します。',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  clock_out_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description:
        '勤務終了時間\n  - 勤務が複数登録されている場合は、最後の勤務の退勤時間を返します。',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  work_records: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: '勤務時間のリスト\n  - 登録されている全ての勤務時間のリストを返します。',
    }),
  ),
  lateness_mins: Schema.Number.check(Schema.isInt32()).annotate({
    description: '遅刻分の時間（分単位）',
  }),
  early_leaving_mins: Schema.Number.check(Schema.isInt32()).annotate({
    description: '早退分の時間（分単位）',
  }),
  break_records: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: '休憩時間のリスト' }),
  ),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '申請日' }),
  comment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
    description:
      '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
    jsonSchemaExamples: ['in_progress'],
  }),
  passed_auto_check: Schema.Boolean.annotate({
    description: '自動チェック結果',
    jsonSchemaExamples: [true],
  }),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  approval_flow_route_name: Schema.String.annotate({
    description: '申請経路名',
    jsonSchemaExamples: ['申請経路'],
  }),
  approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
    description: '承認履歴',
  }),
  comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
    description:
      '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
  }),
  current_step_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
      jsonSchemaExamples: [1],
    }),
  ),
  current_round: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({
    description:
      '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    jsonSchemaExamples: [1],
  }),
  proxy_applicant_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1WorkTimeResponseParams = Schema.Schema.Type<
  typeof ApiV1WorkTimeResponseParamsSchema
>

export const ApiV1PaidHolidayIndexResponseSchema = Schema.Struct({
  paid_holidays: Schema.Array(
    Schema.Union([
      ApiV1PaidHolidayIndexResponseParamsSchema,
      LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    ]),
  ),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1PaidHolidayIndexResponse = Schema.Schema.Type<
  typeof ApiV1PaidHolidayIndexResponseSchema
>

export const ApiV1PaidHolidayResponseSchema = Schema.Struct({
  paid_holiday: Schema.Union([
    ApiV1PaidHolidayResponseParamsSchema,
    LegacyApiV1PaidHolidayResponseParamsSchema,
  ]),
})

export type ApiV1PaidHolidayResponse = Schema.Schema.Type<typeof ApiV1PaidHolidayResponseSchema>

export const ApiV1PaidHolidayRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日（必須）', jsonSchemaExamples: ['2018-07-31'] }),
  values: Schema.Array(
    Schema.Struct({
      type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hourly']).annotate({
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hourly:時間休）',
        jsonSchemaExamples: ['half'],
      }),
      start_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({
          description:
            '取得予定開始時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          jsonSchemaExamples: ['12:00'],
        }),
      ),
      end_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({
          description:
            '取得予定終了時間 ※ 全休の場合や午前休、午後休の場合にはこちらの値は参照されません',
          jsonSchemaExamples: ['23:59'],
        }),
      ),
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1PaidHolidayRequest = Schema.Schema.Type<typeof ApiV1PaidHolidayRequestSchema>

export const LegacyApiV1PaidHolidayRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日（必須）', jsonSchemaExamples: ['2018-07-31'] }),
  holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
    description:
      '[deprecated] 取得単位。（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休） ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のためvalues->type を指定してください',
    jsonSchemaExamples: ['half'],
  }),
  start_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
      description:
        '[deprecated] 取得予定開始時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->start_at を指定してください',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
      description:
        '[deprecated] 取得予定終了時間 ※ paid_holidays->values を指定している場合にはこちらの値は参照されません ※ 削除予定のため values->end_at を指定してください',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type LegacyApiV1PaidHolidayRequest = Schema.Schema.Type<
  typeof LegacyApiV1PaidHolidayRequestSchema
>

export const ApiV1specialHolidayIndexResponseSchema = Schema.Struct({
  special_holidays: Schema.Array(
    Schema.Struct({
      id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
      company_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
      application_number: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
      applicant_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
      approver_ids: Schema.optionalKey(
        Schema.Array(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
        ).annotate({
          description:
            '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
        }),
      ),
      target_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ).annotate({ description: '対象日' }),
      special_holiday_setting_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '特別休暇設定ID', jsonSchemaExamples: [1] }),
      special_holiday_name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: '特別休暇名称', jsonSchemaExamples: ['特別休暇名称'] }),
      holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
        description:
          '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
        jsonSchemaExamples: ['half'],
      }),
      start_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定開始時間', jsonSchemaExamples: ['12:00'] }),
      ),
      end_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
        ).annotate({ description: '取得予定終了時間', jsonSchemaExamples: ['23:59'] }),
      ),
      issue_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ).annotate({ description: '申請日' }),
      comment: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
      ),
      status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
        description:
          '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
        jsonSchemaExamples: ['in_progress'],
      }),
      revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
        description:
          '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
        jsonSchemaExamples: [null],
      }),
      passed_auto_check: Schema.Boolean.annotate({
        description: '自動チェック結果',
        jsonSchemaExamples: [true],
      }),
      proxy_applicant_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1specialHolidayIndexResponse = Schema.Schema.Type<
  typeof ApiV1specialHolidayIndexResponseSchema
>

export const ApiV1specialHolidayResponseSchema = Schema.Struct({
  special_holiday: Schema.Struct({
    id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '申請ID', jsonSchemaExamples: [1] }),
    company_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
    application_number: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '申請No', jsonSchemaExamples: [1] }),
    applicant_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '申請者のユーザーID', jsonSchemaExamples: [1] }),
    approver_ids: Schema.optionalKey(
      Schema.Array(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
      ).annotate({
        description:
          '承認者のユーザーID配列<br>\n次の場合、空配列になります。\n- 指定なしの申請経路を利用した、申請ステータスが承認済み以外の申請\n- 申請が差戻された',
      }),
    ),
    target_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '対象日' }),
    special_holiday_setting_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '特別休暇設定ID', jsonSchemaExamples: [1] }),
    special_holiday_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '特別休暇名称', jsonSchemaExamples: ['特別休暇名称'] }),
    holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
      description:
        '取得単位。（full:全休、half:半休、morning:午前休、afternoon:午後休、hour:時間休）',
      jsonSchemaExamples: ['half'],
    }),
    start_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ).annotate({ description: '取得予定開始時間', jsonSchemaExamples: ['12:00'] }),
    ),
    end_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ).annotate({ description: '取得予定終了時間', jsonSchemaExamples: ['23:59'] }),
    ),
    issue_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '申請日' }),
    comment: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
    ),
    status: Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
      description:
        '申請ステータス。（draft:下書き、in_progress:申請中、approved:承認済、feedback:差戻し）',
      jsonSchemaExamples: ['in_progress'],
    }),
    revoke_status: Schema.NullOr(Schema.Literals(['revoking', 'revoked'])).annotate({
      description:
        '取消申請ステータス。（null:取消申請されてない、revoking:取消中、revoked:取消済）',
      jsonSchemaExamples: [null],
    }),
    passed_auto_check: Schema.Boolean.annotate({
      description: '自動チェック結果',
      jsonSchemaExamples: [true],
    }),
    approval_flow_route_id: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
    approval_flow_route_name: Schema.String.annotate({
      description: '申請経路名',
      jsonSchemaExamples: ['申請経路'],
    }),
    approval_flow_logs: Schema.Array(ApiV1ApprovalFlowLogsParamsSchema).annotate({
      description: '承認履歴',
    }),
    comments: Schema.Array(ApiV1ApprovalFlowCommentsParamsSchema).annotate({
      description:
        '申請についたコメント（投稿順）<br>\n申請者・代理申請者・承認者・管理者が書いたコメントだけを返します。自動で付くコメントは含みません。',
    }),
    current_step_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({
        description: '現在承認ステップID<br>\n申請を差戻した場合、nullになります。',
        jsonSchemaExamples: [1],
      }),
    ),
    current_round: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '現在のround。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      jsonSchemaExamples: [1],
    }),
    proxy_applicant_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ).annotate({ description: '代理申請者のユーザーID', jsonSchemaExamples: [1] }),
    ),
  }),
})

export type ApiV1specialHolidayResponse = Schema.Schema.Type<
  typeof ApiV1specialHolidayResponseSchema
>

export const ApiV1specialHolidayRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日（必須）', jsonSchemaExamples: ['2018-07-31'] }),
  special_holiday_setting_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '特別休暇設定ID（必須）', jsonSchemaExamples: [1] }),
  holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
    description:
      '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
    jsonSchemaExamples: ['half'],
  }),
  start_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
      description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
      description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1specialHolidayRequest = Schema.Schema.Type<typeof ApiV1specialHolidayRequestSchema>

export const ApiV1OvertimeWorkIndexResponseSchema = Schema.Struct({
  overtime_works: Schema.Array(ApiV1OvertimeWorkIndexResponseParamsSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1OvertimeWorkIndexResponse = Schema.Schema.Type<
  typeof ApiV1OvertimeWorkIndexResponseSchema
>

export const ApiV1OvertimeWorkResponseSchema = Schema.Struct({
  overtime_work: ApiV1OvertimeWorkResponseParamsSchema,
})

export type ApiV1OvertimeWorkResponse = Schema.Schema.Type<typeof ApiV1OvertimeWorkResponseSchema>

export const ApiV1OvertimeWorkRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
  target_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '対象日（必須）' }),
  start_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定開始時間',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
      description: '取得予定終了時間',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  early_work_start_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description: '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  early_work_end_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description: '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  overtime_work_start_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description: '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  overtime_work_end_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    ).annotate({
      description: '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
      jsonSchemaExamples: ['23:59'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
  ),
  approval_flow_route_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
  approver_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1OvertimeWorkRequest = Schema.Schema.Type<typeof ApiV1OvertimeWorkRequestSchema>

export const ApiV1ApprovalActionRequestSchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  approval_action: Schema.Literals(['approve', 'cancel', 'feedback', 'force_feedback']).annotate({
    description:
      '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
    jsonSchemaExamples: ['approve'],
  }),
  target_round: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({
    description:
      '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
    jsonSchemaExamples: [1],
  }),
  target_step_id: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({
    description: '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
    jsonSchemaExamples: [1],
  }),
  next_approver_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '次のステップの承認者のユーザーID', jsonSchemaExamples: [1] }),
  ),
})

export type ApiV1ApprovalActionRequest = Schema.Schema.Type<typeof ApiV1ApprovalActionRequestSchema>

export const ApiV1ApprovalFlowRouteIndexResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '申請経路名', jsonSchemaExamples: ['申請経路'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: '申請経路の説明',
      jsonSchemaExamples: ['申請経路の説明'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '更新したユーザーのユーザーID', jsonSchemaExamples: [1] }),
  ),
  definition_system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'システム作成の申請経路かどうか',
      jsonSchemaExamples: [true],
    }),
  ),
  first_step_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '最初の承認ステップのID', jsonSchemaExamples: [1] }),
  ),
  usages: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AttendanceWorkflow', 'PersonalDataWorkflow']).annotate({
        jsonSchemaExamples: ['AttendanceWorkflow'],
      }),
    ).annotate({
      description:
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    }),
  ),
})

export type ApiV1ApprovalFlowRouteIndexResponseParams = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowRouteIndexResponseParamsSchema
>

export const ApiV1ApprovalFlowRoutesIndexResponseSchema = Schema.Struct({
  approval_flow_routes: Schema.Array(ApiV1ApprovalFlowRouteIndexResponseParamsSchema),
})

export type ApiV1ApprovalFlowRoutesIndexResponse = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowRoutesIndexResponseSchema
>

export const ApiV1FlowRouteStepSrializerSchema = Schema.Array(
  Schema.Struct({
    id: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '承認ステップID', jsonSchemaExamples: [1] }),
    next_step_id: Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '次の承認ステップID', jsonSchemaExamples: [2] }),
    resource_type: Schema.Literals([
      'predefined_user',
      'selected_user',
      'unspecified',
      'and_resource',
      'or_resource',
      'and_position',
      'or_position',
    ]).annotate({
      description:
        '承認方法( predefined_user: メンバー指定 (1人), selected_user: 申請時にメンバー指定,unspecified: 指定なし, and_resource: メンバー指定 (複数、全員の承認), or_resource: メンバー指定 (複数、1人の承認), and_position: 役職指定 (複数、全員の承認), or_position: 役職指定 (複数、1人の承認) ) ',
      jsonSchemaExamples: ['predefined_user'],
    }),
    user_ids: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [3] }),
      ).annotate({ description: '承認者のユーザーID (配列)' }),
    ),
  }),
).annotate({ description: '承認ステップ（配列）' })

export type ApiV1FlowRouteStepSrializer = Schema.Schema.Type<
  typeof ApiV1FlowRouteStepSrializerSchema
>

export const ApiV1ApprovalFlowRouteResponseParamsSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '申請経路ID', jsonSchemaExamples: [1] }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '申請経路名', jsonSchemaExamples: ['申請経路'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: '申請経路の説明',
      jsonSchemaExamples: ['申請経路の説明'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '更新したユーザーのユーザーID', jsonSchemaExamples: [1] }),
  ),
  definition_system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'システム作成の申請経路かどうか',
      jsonSchemaExamples: [true],
    }),
  ),
  first_step_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '最初の承認ステップのID', jsonSchemaExamples: [1] }),
  ),
  usages: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AttendanceWorkflow', 'PersonalDataWorkflow']).annotate({
        jsonSchemaExamples: ['AttendanceWorkflow'],
      }),
    ).annotate({
      description:
        '申請種別（申請経路を使用できる申請種別を示します。例えば、AttendanceWorkflow の場合は、勤怠申請で使用できる申請経路です。）\n- AttendanceWorkflow - 勤怠申請\n- PersonalDataWorkflow - 身上変更申請',
    }),
  ),
  steps: Schema.optionalKey(ApiV1FlowRouteStepSrializerSchema),
})

export type ApiV1ApprovalFlowRouteResponseParams = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowRouteResponseParamsSchema
>

export const ApiV1ApprovalFlowRouteResponseSchema = Schema.Struct({
  approval_flow_route: ApiV1ApprovalFlowRouteResponseParamsSchema,
})

export type ApiV1ApprovalFlowRouteResponse = Schema.Schema.Type<
  typeof ApiV1ApprovalFlowRouteResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentParamsSchema = Schema.Struct({
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  num: Schema.optionalKey(Schema.String.annotate({ description: '従業員番号' })),
  employee_display_name: Schema.optionalKey(Schema.String.annotate({ description: '従業員名' })),
  is_not_adjust: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '年末調整対象外\n- true - 年末調整対象外\n- false - 年末調整対象',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['initialized', 'in_employee_progress', 'submitted', 'fixed']).annotate({
      description:
        '年末調整ステータス\n- initialized - 入力依頼前\n- in_employee_progress - 従業員入力中\n- submitted - 従業員入力済\n- fixed - 確定',
    }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentParams = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentParamsSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema = Schema.Struct({
  employees: Schema.optionalKey(Schema.Array(ApiV1EmployeeYearendAdjustmentParamsSchema)),
  total_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '合計件数' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema = Schema.Struct({
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名 null不可', jsonSchemaExamples: ['太郎'] }),
  last_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  first_name_kana: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名カナ', jsonSchemaExamples: ['タロウ'] }),
  zipcode1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: '住民票住所の郵便番号1', jsonSchemaExamples: ['141'] }),
  zipcode2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4, {
      expected: 'a string of at most 4 characters',
    }),
  ).annotate({ description: '住民票住所の郵便番号2', jsonSchemaExamples: ['0031'] }),
  prefecture_code: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-1),
    Schema.isLessThanOrEqualTo(46),
  ).annotate({
    description:
      '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
    jsonSchemaExamples: [12],
  }),
  address: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: '住民票住所の市区町村以降の住所',
    jsonSchemaExamples: ['品川区大崎1-2-2'],
  }),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: '住民票住所の市区町村以降の住所カナ',
      jsonSchemaExamples: ['シナガワクオオサキ1-2-2'],
    }),
  ),
  payer_type: Schema.optionalKey(
    Schema.Literals(['kou', 'otsu', 'hei']).annotate({
      description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
    }),
  ),
  widow_type: Schema.optionalKey(
    Schema.Literals(['na', 'widow', 'one_parent']).annotate({
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
    }),
  ),
  disability_type: Schema.optionalKey(
    Schema.Literals(['na', 'general', 'heavy']).annotate({
      description: '障害者かどうか null不可 na: 空白, general: 障害者, heavy: 特別障害者',
    }),
  ),
  married: Schema.optionalKey(Schema.Boolean.annotate({ description: '配偶者の有無 null不可' })),
  is_working_student: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '勤労学生かどうか null不可' }),
  ),
  is_foreigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '外国人かどうか null不可' }),
  ),
  other_company_revenue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(1999999999),
      ),
    ).annotate({ description: 'その他の事業所の給与収入', jsonSchemaExamples: [1000000] }),
  ),
  all_other_income: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(1999999999),
      ),
    ).annotate({ description: '給与以外の所得', jsonSchemaExamples: [1000000] }),
  ),
  householder: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    }),
  ),
  householder_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '世帯主の名前', jsonSchemaExamples: ['山田 太郎'] }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema
>

export const ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema = Schema.Struct({
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '従業員ID' }),
  ),
  num: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '従業員番号<br>\n従業員を判別しやすいよう管理することができます。（例: 1人目の正社員を A-001 と入力）',
      jsonSchemaExamples: ['A-001'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名 null不可', jsonSchemaExamples: ['太郎'] }),
  ),
  last_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  ),
  first_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名カナ', jsonSchemaExamples: ['タロウ'] }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '生年月日' }),
  ),
  entry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '入社日' }),
  ),
  retire_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '退職日' }),
  ),
  employment_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '雇用形態 board-member: 役員, regular: 正社員, fixed-term: 契約社員, part-time: アルバイト・パート, temporary: 派遣社員, (空文字列): その他',
    }),
  ),
  title: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '肩書' })),
  zipcode1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({ description: '住民票住所の郵便番号1', jsonSchemaExamples: ['141'] }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({ description: '住民票住所の郵便番号2', jsonSchemaExamples: ['0031'] }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(46),
      ),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)',
      jsonSchemaExamples: [12],
    }),
  ),
  address: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: '住民票住所の市区町村以降の住所',
      jsonSchemaExamples: ['品川区大崎1-2-2'],
    }),
  ),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: '住民票住所の市区町村以降の住所カナ',
      jsonSchemaExamples: ['シナガワクオオサキ1-2-2'],
    }),
  ),
  payer_type: Schema.optionalKey(
    Schema.Literals(['kou', 'otsu', 'hei']).annotate({
      description: '所得税納税者区分 kou: 甲, otsu: 乙, hei: 丙',
    }),
  ),
  widow_type: Schema.optionalKey(
    Schema.Literals(['na', 'widow', 'one_parent']).annotate({
      description: '寡夫／寡婦かどうか null不可 na: 空白, widow: 寡婦, one_parent: ひとり親',
    }),
  ),
  disability_type: Schema.optionalKey(
    Schema.Literals(['na', 'general', 'heavy']).annotate({
      description: '障害者かどうか na: 空白, general: 障害者, heavy: 特別障害者',
    }),
  ),
  married: Schema.optionalKey(Schema.Boolean.annotate({ description: '配偶者の有無' })),
  is_working_student: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '勤労学生かどうか' }),
  ),
  is_foreigner: Schema.optionalKey(Schema.Boolean.annotate({ description: '外国人かどうか' })),
  other_company_revenue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1999999999),
      ),
    ).annotate({ description: 'その他の事業所の給与収入', jsonSchemaExamples: [1000000] }),
  ),
  all_other_income: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(1999999999),
      ),
    ).annotate({ description: '給与以外の所得', jsonSchemaExamples: [1000000] }),
  ),
  householder: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '世帯主の続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他',
    }),
  ),
  householder_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '世帯主の名前', jsonSchemaExamples: ['山田 太郎'] }),
  ),
  is_calc_income_tax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '所得税の計算対象かどうか' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentEmployeeSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema = Schema.Struct({
  employees: Schema.optionalKey(ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentDependentSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '家族情報ID',
      jsonSchemaExamples: [1],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名 null不可', jsonSchemaExamples: ['花子'] }),
  ),
  last_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  ),
  first_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名カナ', jsonSchemaExamples: ['ハナコ'] }),
  ),
  relationship: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
    }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: '生年月日 null不可 1900年1月1日から現在年+5年12月31日まで登録可能',
      jsonSchemaExamples: ['1999-01-01'],
    }),
  ),
  social_insurance_and_tax_dependent: Schema.optionalKey(
    Schema.Literals([
      'social_insurance_and_tax',
      'tax_only',
      'social_insurance_only',
      'not_dependent',
    ]).annotate({
      description:
        '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
    }),
  ),
  income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。\n配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。<br>\n<br>\n2026年以降の年末調整で、freee人事労務の年末調整画面から「公的年金収入」を入力している場合、公的年金等の所得は「給与以外の所得」に合算して返却されます。\nこの場合、「所得」は「給与所得と年金所得の双方を有する者に対する所得金額調整控除」を適用した後の金額となるため、「給与収入」と「給与以外の所得」から算出した金額とは一致しないことがあります。',
    }),
  ),
  employment_revenue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  all_other_income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  disability_type: Schema.optionalKey(
    Schema.Literals(['na', 'general', 'heavy']).annotate({
      description:
        '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
    }),
  ),
  residence_type: Schema.optionalKey(
    Schema.Literals(['live_in', 'resident', 'non_resident']).annotate({
      description:
        '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
    }),
  ),
  zipcode1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      jsonSchemaExamples: ['141'],
    }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({
      description:
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      jsonSchemaExamples: ['0031'],
    }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      jsonSchemaExamples: [12],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      jsonSchemaExamples: ['品川区大崎1-2-2'],
    }),
  ),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      jsonSchemaExamples: ['シナガワクオオサキ1-2-2'],
    }),
  ),
  annual_remittance_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  non_resident_dependents_reason: Schema.optionalKey(
    Schema.Literals([
      'none',
      'over_16_to_under_30_or_over_70',
      'study_abroad',
      'handicapped',
      'over_38_man',
    ]).annotate({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  is_resident_tax_only_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、レスポンスに含まれません。',
    }),
  ),
  retirement_income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '退職所得' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentDependentSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentDependentSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '保険料id' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'life_care_pension_insurance',
      'earthquake_non_life_insurance',
      'social_insurance',
      'other_insurance',
    ]).annotate({
      description:
        '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
      jsonSchemaExamples: ['life'],
    }),
  ),
  new_or_old: Schema.optionalKey(
    Schema.Literals(['new', 'old', 'none']).annotate({
      description:
        '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['freee生命保険株式会社'],
    }),
  ),
  kind_of_purpose: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['利差配当付終身'],
    }),
  ),
  period: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['終身'],
    }),
  ),
  policyholder_last_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['契約'],
    }),
  ),
  policyholder_first_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['太郎'],
    }),
  ),
  recipient_last_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['受取'],
    }),
  ),
  recipient_first_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['太郎'],
    }),
  ),
  recipient_relationship: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['child'],
    }),
  ),
  payment_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/)),
    ).annotate({
      description:
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['2000-04-01'],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999),
    ).annotate({ description: '保険料額', jsonSchemaExamples: [1000000] }),
  ),
  certification_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('xml')).annotate({
      description:
        '電子的控除証明書などの認証方法を利用した場合、その認証方法が反映されます。<br>\nxml: 電子的控除証明書を利用。証明書画像データの提出が免除されます。またrecipient_first_name、recipient_last_name、recipient_relationship以外のカラムが更新不可となります。',
    }),
  ),
  is_group_insurance: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: '団体保険に該当するかどうか' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '住宅ローンID', jsonSchemaExamples: [1] }),
  ),
  residence_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '居住開始の年月日', jsonSchemaExamples: ['2022-03-31'] }),
  ),
  remaining_balance_at_yearend: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '住宅借入金等年末残高', jsonSchemaExamples: [5000000] }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['general', 'qualified', 'extension', 'earthquake']).annotate({
      description:
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ返却されます。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により登録できません。',
    }),
  ),
  specific_case_type: Schema.optionalKey(
    Schema.Literals([
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ]).annotate({
      description:
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
    }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentHousingLoanSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema = Schema.Struct({
  fixed_payroll: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定給与額', jsonSchemaExamples: [10000000] }),
  ),
  fixed_payroll_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定給与控除額', jsonSchemaExamples: [1000000] }),
  ),
  fixed_payroll_income_tax: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定給与所得税額', jsonSchemaExamples: [1000000] }),
  ),
  fixed_bonus: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定賞与額', jsonSchemaExamples: [10000000] }),
  ),
  fixed_bonus_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定賞与控除額', jsonSchemaExamples: [1000000] }),
  ),
  fixed_bonus_income_tax: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '確定賞与所得税額', jsonSchemaExamples: [1000000] }),
  ),
  unentered_payroll_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力給与額', jsonSchemaExamples: [500000] }),
  ),
  unentered_payroll_deduction_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力給与控除額', jsonSchemaExamples: [500000] }),
  ),
  unentered_payroll_income_tax_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力給与所得税額', jsonSchemaExamples: [500000] }),
  ),
  unentered_bonus_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力賞与額', jsonSchemaExamples: [500000] }),
  ),
  unentered_bonus_deduction_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力賞与控除額', jsonSchemaExamples: [500000] }),
  ),
  unentered_bonus_income_tax_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '未入力賞与所得税額', jsonSchemaExamples: [500000] }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema = Schema.NullOr(
  Schema.Struct({
    income: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '前職の支払金額', jsonSchemaExamples: [5000000] }),
    ),
    deduction: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '前職の社会保険料等の金額', jsonSchemaExamples: [1200000] }),
    ),
    withholding_tax_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '前職の源泉徴収額', jsonSchemaExamples: [100000] }),
    ),
    company_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: '前職の社名', jsonSchemaExamples: ['株式会社 前職'] }),
    ),
    company_address: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: '前職の事業所住所', jsonSchemaExamples: ['品川区大崎1-2-2'] }),
    ),
    retire_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
        jsonSchemaExamples: ['2022-03-31'],
      }),
    ),
  }),
)

export type ApiV1EmployeeYearendAdjustmentPreviousJobSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema = Schema.Struct({
  employee: Schema.optionalKey(
    ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema.annotate({ description: '本人情報' }),
  ),
  dependents: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema).annotate({
      description: '家族情報(年末調整対象外の場合は取得できません。)',
    }),
  ),
  insurances: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema).annotate({
      description: '保険料情報(年末調整対象外の場合は取得できません。)',
    }),
  ),
  housing_loan_deduction: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description: '住宅借入金等特別控除(年末調整対象外の場合は取得できません。)',
      jsonSchemaExamples: [500000],
    }),
  ),
  housing_loans: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema).annotate({
      description: '住宅ローン(年末調整対象外の場合は取得できません。)',
    }),
  ),
  payroll_and_bonus: Schema.optionalKey(
    ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema.annotate({
      description: '給与・賞与',
    }),
  ),
  previous_job: Schema.optionalKey(
    Schema.NullOr(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema).annotate({
      description: '前職情報',
    }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema =
  Schema.Struct({
    unentered_payroll_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力給与額', jsonSchemaExamples: [1000000] }),
    ),
    unentered_payroll_deduction_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力給与控除額', jsonSchemaExamples: [1000000] }),
    ),
    unentered_payroll_income_tax_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力給与所得税額', jsonSchemaExamples: [1000000] }),
    ),
    unentered_bonus_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力賞与額', jsonSchemaExamples: [1000000] }),
    ),
    unentered_bonus_deduction_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力賞与控除額', jsonSchemaExamples: [1000000] }),
    ),
    unentered_bonus_income_tax_amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(-999999999),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '未入力賞与所得税額', jsonSchemaExamples: [1000000] }),
    ),
  })

export type ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer =
  Schema.Schema.Type<
    typeof ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema
  >

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema =
  Schema.Struct({
    company_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
    payroll_and_bonus: ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
  })

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema =
  Schema.Struct({
    payroll_and_bonus: Schema.optionalKey(
      ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
    ),
  })

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse =
  Schema.Schema.Type<
    typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema
  >

export const ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description: '家族情報ID（idがない場合は新規作成になる)',
      jsonSchemaExamples: [1],
    }),
  ),
  destroy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '家族情報を削除するか true: 削除する, false: 削除しない',
      jsonSchemaExamples: [false],
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '姓 null不可', jsonSchemaExamples: ['山田'] }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '名 null不可', jsonSchemaExamples: ['花子'] }),
  last_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '姓カナ', jsonSchemaExamples: ['ヤマダ'] }),
  ),
  first_name_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '名カナ', jsonSchemaExamples: ['ハナコ'] }),
  ),
  relationship: Schema.Literals([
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
  ]).annotate({
    description:
      '続柄 null不可 spouse: 配偶者, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, great_grandfather: 曽祖父, great_grandmother: 曽祖母, spouses_child: 配偶者の連れ子',
  }),
  birth_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({
    description: '生年月日 null不可 1900年1月1日から現在年+5の12月31日まで登録可能',
    jsonSchemaExamples: ['1999-01-01'],
  }),
  social_insurance_and_tax_dependent: Schema.Literals([
    'social_insurance_and_tax',
    'tax_only',
    'social_insurance_only',
    'not_dependent',
  ]).annotate({
    description:
      '扶養状況 social_insurance_and_tax: 所得税・住民税と社会保険, tax_only: 所得税・住民税のみ, social_insurance_only: 社会保険のみ, not_dependent: 扶養していない',
  }),
  income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '所得 配偶者は「扶養状況」がsocial_insurance_only又はnot_dependentの場合のみ更新可能。配偶者以外は更新可能。 配偶者で「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合、「給与収入」、「給与以外の所得」から自動で「所得」が計算されます。',
    }),
  ),
  employment_revenue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '給与収入 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  all_other_income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '給与以外の所得 配偶者は「扶養状況」がsocial_insurance_and_tax又はtax_onlyの場合のみ更新可能。配偶者以外は更新不可。更新不可の場合は0となります。',
    }),
  ),
  disability_type: Schema.Literals(['na', 'general', 'heavy']).annotate({
    description: '障害に該当するか null不可 na: 障害なし, general: 一般の障害者, heavy: 特別障害者',
  }),
  residence_type: Schema.Literals(['live_in', 'resident', 'non_resident']).annotate({
    description:
      '同居・別居 null不可 live_in: 同居, resident: 別居(国内), non_resident: 別居(国外)',
  }),
  zipcode1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        '住民票住所の郵便番号1 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号1」を登録',
      jsonSchemaExamples: ['141'],
    }),
  ),
  zipcode2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4, {
          expected: 'a string of at most 4 characters',
        }),
      ),
    ).annotate({
      description:
        '住民票住所の郵便番号2 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の郵便番号2」を登録',
      jsonSchemaExamples: ['0031'],
    }),
  ),
  prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '住民票住所の都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄)  「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の都道府県コード」を登録',
      jsonSchemaExamples: [12],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '住民票住所の市区町村以降の住所 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所」を登録',
      jsonSchemaExamples: ['品川区大崎1-2-2'],
    }),
  ),
  address_kana: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '住民票住所の市区町村以降の住所カナ 「同居・別居」が「同居」の場合は「年末調整従業員情報」の「住民票住所の市区町村以降の住所カナ」を登録',
      jsonSchemaExamples: ['シナガワクオオサキ1-2-2'],
    }),
  ),
  annual_remittance_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({
      description:
        '国外居住親族への年間の送金額 「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  non_resident_dependents_reason: Schema.optionalKey(
    Schema.Literals([
      'none',
      'over_16_to_under_30_or_over_70',
      'study_abroad',
      'handicapped',
      'over_38_man',
    ]).annotate({
      description:
        '非居住者である親族の条件 none: なし, over_16_to_under_30_or_over_70: 16歳以上30歳未満又は70歳以上, study_abroad: 留学, handicapped: 障害者, over_38_man: 38万円以上の支払 続柄が「配偶者」または「同居・別居」が「同居」、「別居(国内)」の場合は登録不可',
    }),
  ),
  is_resident_tax_only_deduction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '住民税のみの控除対象かどうか 2025年以前の年末調整でのみ更新可能。2026年以降の年末調整では入力された所得額から住民税の控除対象かどうかが自動判定されるため、指定しても無視されます。',
    }),
  ),
  retirement_income: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '退職所得' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  dependents: Schema.Array(
    ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
  ).annotate({ description: '家族情報' }),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema = Schema.Struct(
  {
    dependents: Schema.optionalKey(
      Schema.Array(ApiV1EmployeeYearendAdjustmentDependentSerializerSchema).annotate({
        description: '家族情報',
      }),
    ),
  },
)

export type ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema = Schema.Struct(
  {
    income: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '前職の支払金額', jsonSchemaExamples: [5000000] }),
    deduction: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '前職の社会保険料等の金額', jsonSchemaExamples: [1200000] }),
    withholding_tax_amount: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '前職の源泉徴収額', jsonSchemaExamples: [100000] }),
    company_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '前職の社名', jsonSchemaExamples: ['株式会社 前職'] }),
    company_address: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '前職の事業所住所', jsonSchemaExamples: ['品川区大崎1-2-2'] }),
    retire_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: '前職の退職日 現在年-10年1月1日から現在年+5年12月31日まで登録可能',
      jsonSchemaExamples: ['2022-03-31'],
    }),
  },
)

export type ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema =
  Schema.Struct({
    previous_job: Schema.optionalKey(ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema),
  })

export type ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema = Schema.Struct({
  type: Schema.Literals([
    'life_care_pension_insurance',
    'earthquake_non_life_insurance',
    'social_insurance',
    'other_insurance',
  ]).annotate({
    description:
      '保険の種類 life_care_pension_insurance: 生命保険・介護医療保険・個人年金保険, earthquake_non_life_insurance: 地震保険・旧長期損害保険, social_insurance: 社会保険, other_insurance: その他の保険（小規模企業共済等）',
  }),
  category: Schema.Literals([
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
  ]).annotate({
    description:
      '区分<br>\n保険会社等が発行する証明書類に基づいて区分を設定してください。<br>\n保険の種類によって設定可能な値が変わります。<br>\n・life_care_pension_insurance<br>\n　life: 生命保険<br>\n　care: 介護保険<br>\n　pension: 個人年金保険<br>\n・earthquake_non_life_insurance<br>\n　earthquake: 地震保険<br>\n　old_long_term_non_life: 旧長期損害保険<br>\n・social_insurance<br>\n　national_pension: 国民年金<br>\n　national_pension_fund_premium: 国民年金基金<br>\n　national_health: 国民健康保険<br>\n　health: 健康保険<br>\n　care_insurance_deduction_of_pension: 介護保険<br>\n　employee_pension: 厚生年金<br>\n　advanced_elderly_medical: 後期高齢者医療保険<br>\n　none: その他（印刷後に手書き）<br>\n・other_insurance<br>\n　sema: 独立行政法人中小企業基盤整備機構の共済契約の掛金<br>\n　idc: 個人型確定拠出年金（iDeCo）<br>\n　cdc: 企業型確定拠出年金<br>\n　dsma: 心身障害者扶養共済制度に関する契約の掛金<br>',
    jsonSchemaExamples: ['life'],
  }),
  new_or_old: Schema.Literals(['new', 'old', 'none']).annotate({
    description:
      '新旧区分<br>\n区分が生命保険または個人年金保険の時のみ、新制度なら new を、旧制度なら old を指定します。<br>\n上記以外の保険では none を指定してください。',
  }),
  company_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険会社等の名称<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['freee生命保険株式会社'],
    }),
  ),
  kind_of_purpose: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の種類（目的）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['利差配当付終身'],
    }),
  ),
  period: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        '保険期間又は年金支払期間（終身、0年〜100年、0ヶ月〜11ヶ月のいずれか）<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['終身'],
    }),
  ),
  policyholder_last_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の契約者 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['契約'],
    }),
  ),
  policyholder_first_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険等の契約者 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険または地震保険・旧長期損害保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['太郎'],
    }),
  ),
  recipient_last_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険金等の受取人 姓<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['受取'],
    }),
  ),
  recipient_first_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        '保険金等の受取人 名<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['太郎'],
    }),
  ),
  recipient_relationship: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        '保険金等の受取人 あなたとの続柄 myself: 本人, husband: 夫, wife: 妻, father: 父, mother: 母, child: 子, senior_brother: 兄, junior_brother: 弟, senior_sister: 姉, junior_sister: 妹, grandchild: 孫, grandfather: 祖父, grandmother: 祖母, father_in_law: 義父, mother_in_law: 義母, grandfather_in_law: 義祖父, grandmother_in_law: 義祖母, other: その他, "": 空欄<br>\n保険の種類にて、生命保険・介護医療保険・個人年金保険、地震保険・旧長期損害保険または社会保険を選択している時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['child'],
    }),
  ),
  payment_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^([1-2][0-9]{3}-[0-9]{2}-[0-9]{2})?$/)),
    ).annotate({
      description:
        '年金の支払開始日 1900年1月1日から現在年+100の12月31日まで登録可能。<br>\n区分が個人年金保険の時のみ、入力した値が反映されます。<br>\n上記以外の保険では入力した値は反映されません。',
      jsonSchemaExamples: ['2000-04-01'],
    }),
  ),
  amount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({ description: '保険料額', jsonSchemaExamples: [1000000] }),
  is_group_insurance: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: '団体保険に該当するかどうか' }),
  ),
})

export type ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema = Schema.Struct({
  insurances: Schema.optionalKey(
    Schema.Array(ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema),
  ),
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema
>

export const ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema = Schema.Struct(
  {
    residence_start_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[2-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description: '居住開始の年月日 2000年1月1日から現在年+5の12月31日まで登録可能',
      jsonSchemaExamples: ['2022-03-31'],
    }),
    remaining_balance_at_yearend: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-999999999),
      Schema.isLessThanOrEqualTo(999999999),
    ).annotate({ description: '住宅借入金等年末残高', jsonSchemaExamples: [5000000] }),
    category: Schema.Literals(['general', 'qualified', 'extension', 'earthquake']).annotate({
      description:
        '住宅借入金等特別控除区分 general: 住: 一般の住宅借入金等, qualified: 認: 認定住宅の新築等, extension: 増: 特定増改築等, earthquake: 震: 震災特例法による特別控除 extensionは2025年以前の年末調整でのみ登録可能。2026年以降の年末調整では特定増改築等住宅借入金等特別控除の廃止により指定するとエラーになります。',
    }),
    specific_case_type: Schema.Literals([
      'not_qualified',
      'specified',
      'special_specified_or_special_exception',
      'exception_special_exception',
      'special_residential_house',
    ]).annotate({
      description:
        '特定取得/特別特定取得 not_qualified: 該当しない, specified: 特定取得, special_specified_or_special_exception: 特別特定取得または特別特例取得, exception_special_exception: 特例特別特例取得 special_residential_house 特家',
    }),
  },
)

export type ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
  housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
})

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema
>

export const ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema =
  Schema.Struct({
    housing_loan_deduction: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '住宅借入金等特別控除', jsonSchemaExamples: [500000] }),
    ),
    housing_loans: Schema.optionalKey(
      Schema.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema).annotate({
        description: '住宅ローン',
      }),
    ),
  })

export type ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse = Schema.Schema.Type<
  typeof ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema
>

export const ApiV1EmployeesAssignedAttendanceTagSerializerSchema = Schema.Struct({
  attendance_tag: Schema.Struct({
    id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
    company_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
    name: Schema.String.annotate({
      description: '勤怠タグ名称',
      jsonSchemaExamples: ['勤怠タグの名称'],
    }),
    description: Schema.String.annotate({
      description: '勤怠タグ備考',
      jsonSchemaExamples: ['勤怠タグの備考'],
    }),
    max_amount: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({ description: '勤怠タグ回数上限', jsonSchemaExamples: [1] }),
    published: Schema.Boolean.annotate({
      description: '勤怠タグ公開ステータス',
      jsonSchemaExamples: [true],
    }),
    is_employee_usable: Schema.Boolean.annotate({
      description: '対象従業員が利用可能かどうか',
      jsonSchemaExamples: [true],
    }),
  }),
  amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: '勤怠タグ回数', jsonSchemaExamples: [1] }),
})

export type ApiV1EmployeesAssignedAttendanceTagSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAssignedAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSerializerSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({
    description: '勤怠タグ名称',
    jsonSchemaExamples: ['勤怠タグの名称'],
  }),
  description: Schema.String.annotate({
    description: '勤怠タグ備考',
    jsonSchemaExamples: ['勤怠タグの備考'],
  }),
  input_unit_mins: Schema.Literals([1, 5, 10, 15, 30, 60]).annotate({
    description: '勤怠タグ時間数入力単位（分）',
    jsonSchemaExamples: [15],
  }),
  max_mins: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5999),
  ).annotate({ description: '勤怠タグ時間数上限（分）', jsonSchemaExamples: [480] }),
  published: Schema.Boolean.annotate({
    description: '勤怠タグ公開ステータス',
    jsonSchemaExamples: [true],
  }),
  is_employee_usable: Schema.Boolean.annotate({
    description: '対象従業員が利用可能かどうか',
    jsonSchemaExamples: [true],
  }),
})

export type ApiV1EmployeesAttendanceMinsTagSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema = Schema.Struct({
  attendance_mins_tag: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  mins: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5999),
  ).annotate({ description: '勤怠タグ時間数（分）', jsonSchemaExamples: [60] }),
})

export type ApiV1EmployeesAssignedAttendanceMinsTagSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema = Schema.Struct({
  attendance_tag_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  mins: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5999),
  ).annotate({ description: '勤怠タグ時間数（分）', jsonSchemaExamples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSerializerSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({
    description: '勤怠タグ名称',
    jsonSchemaExamples: ['勤怠タグの名称'],
  }),
  description: Schema.String.annotate({
    description: '勤怠タグ備考',
    jsonSchemaExamples: ['勤怠タグの備考'],
  }),
  max_amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: '勤怠タグ回数上限', jsonSchemaExamples: [1] }),
  published: Schema.Boolean.annotate({
    description: '勤怠タグ公開ステータス',
    jsonSchemaExamples: [true],
  }),
  is_employee_usable: Schema.Boolean.annotate({
    description: '対象従業員が利用可能かどうか',
    jsonSchemaExamples: [true],
  }),
})

export type ApiV1EmployeesAttendanceTagSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema = Schema.Struct({
  employee_attendance_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceTagSerializerSchema),
  ),
  employee_attendance_mins_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceMinsTagSerializerSchema),
  ),
})

export type ApiV1EmployeesAttendanceTagsControllerIndexResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema
>

export const ApiV1EmployeesAttendanceTagsControllerShowResponseSchema = Schema.Struct({
  employee_attendance_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
  ),
  employee_attendance_mins_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  ),
})

export type ApiV1EmployeesAttendanceTagsControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagsControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema = Schema.Struct({
  attendance_tag_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: '勤怠タグ回数', jsonSchemaExamples: [1] }),
})

export type ApiV1EmployeesAttendanceTagUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  employee_attendance_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema).annotate({
      description: '更新対象の勤怠タグのリスト',
    }),
  ),
  employee_attendance_mins_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema).annotate({
      description: '更新対象の勤怠時間数タグのリスト',
    }),
  ),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema = Schema.Struct({
  employee_attendance_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAssignedAttendanceTagSerializerSchema),
  ),
  employee_attendance_mins_tags: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema),
  ),
})

export type ApiV1EmployeesAttendanceTagsControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummarySchema = Schema.Struct({
  attendance_tag: Schema.Struct({
    id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
    company_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
    name: Schema.String.annotate({
      description: '勤怠タグ名称',
      jsonSchemaExamples: ['勤怠タグの名称'],
    }),
    description: Schema.String.annotate({
      description: '勤怠タグ備考',
      jsonSchemaExamples: ['勤怠タグの備考'],
    }),
    max_amount: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({ description: '勤怠タグ回数上限', jsonSchemaExamples: [1] }),
    published: Schema.Boolean.annotate({
      description: '勤怠タグ公開ステータス',
      jsonSchemaExamples: [true],
    }),
    is_employee_usable: Schema.Boolean.annotate({
      description: '対象従業員が利用可能かどうか',
      jsonSchemaExamples: [true],
    }),
  }),
  amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999),
  ).annotate({ description: '勤怠タグ回数', jsonSchemaExamples: [1] }),
})

export type ApiV1EmployeesAttendanceTagSummary = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSummarySchema
>

export const ApiV1EmployeesAttendanceMinsTagSummarySchema = Schema.Struct({
  attendance_mins_tag: Schema.Struct({
    id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
    company_id: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
    name: Schema.String.annotate({
      description: '勤怠タグ名称',
      jsonSchemaExamples: ['勤怠タグの名称'],
    }),
    description: Schema.String.annotate({
      description: '勤怠タグ備考',
      jsonSchemaExamples: ['勤怠タグの備考'],
    }),
    input_unit_mins: Schema.Literals([1, 5, 10, 15, 30, 60]).annotate({
      description: '時間数入力単位（分）',
      jsonSchemaExamples: [15],
    }),
    max_mins: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5999),
    ).annotate({ description: '時間数上限（分）', jsonSchemaExamples: [180] }),
    published: Schema.Boolean.annotate({
      description: '勤怠タグ公開ステータス',
      jsonSchemaExamples: [true],
    }),
    is_employee_usable: Schema.Boolean.annotate({
      description: '対象従業員が利用可能かどうか',
      jsonSchemaExamples: [true],
    }),
  }),
  mins: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(44640),
  ).annotate({ description: '勤怠タグ時間数（分）', jsonSchemaExamples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagSummary = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceMinsTagSummarySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema = Schema.Struct({
  employee_attendance_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceTagSummarySchema),
  ),
  employee_attendance_mins_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  ),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerShowResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema
>

export const ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema = Schema.Struct({
  attendance_tag_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999),
  ).annotate({ description: '勤怠タグ回数', jsonSchemaExamples: [1] }),
})

export type ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema = Schema.Struct({
  attendance_tag_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '勤怠タグID', jsonSchemaExamples: [1] }),
  mins: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(44640),
  ).annotate({ description: '勤怠タグ時間数（分）', jsonSchemaExamples: [60] }),
})

export type ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  employee_attendance_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema).annotate({
      description: '更新対象の勤怠タグサマリのリスト',
    }),
  ),
  employee_attendance_mins_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema).annotate({
      description: '更新対象の時間数タグサマリのリスト',
    }),
  ),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema
>

export const ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema = Schema.Struct({
  employee_attendance_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceTagSummarySchema),
  ),
  employee_attendance_mins_tag_summaries: Schema.optionalKey(
    Schema.Array(ApiV1EmployeesAttendanceMinsTagSummarySchema),
  ),
})

export type ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema
>

export const ApiV1EmployeesGroupMembershipsIndexSerializerSchema = Schema.Struct({
  group_memberships: Schema.Array(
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
        )
        .annotate({ description: 'グループ所属ID', jsonSchemaExamples: [1] }),
      start_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: '開始日', jsonSchemaExamples: ['2000-01-01'] }),
      end_date: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: '終了日', jsonSchemaExamples: ['2020-01-01'] }),
      boss_id: Schema.optionalKey(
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
        ).annotate({ description: '上司ID', jsonSchemaExamples: [1] }),
      ),
      main_duty: Schema.Literals(['unspecified', 'sub_duty', 'main_duty']).annotate({
        description: '主務',
        jsonSchemaExamples: ['main_duty'],
      }),
      group_id: Schema.Number.check(Schema.isInt32()).annotate({
        description: '部門ID',
        jsonSchemaExamples: [10],
      }),
      group_code: Schema.String.annotate({
        description: '部門コード',
        jsonSchemaExamples: ['group2'],
      }),
      group_name: Schema.String.annotate({
        description: '部門名称',
        jsonSchemaExamples: ['営業部'],
      }),
      position_id: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: '役職ID',
          jsonSchemaExamples: [1],
        }),
      ),
      position_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '役職コード',
          jsonSchemaExamples: ['position1'],
        }),
      ),
      position_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: '役職名称',
          jsonSchemaExamples: ['部長'],
        }),
      ),
    }),
  ),
  total_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: '合計件数',
    jsonSchemaExamples: [1],
  }),
})

export type ApiV1EmployeesGroupMembershipsIndexSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesGroupMembershipsIndexSerializerSchema
>

export const ApiV1AllowanceSerializerSchema = Schema.Struct({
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
    .annotate({ description: 'その他手当ID' }),
  company_id: Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  name: Schema.String.annotate({ description: 'その他手当名' }),
  description: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '説明' })),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly', 'bonus']).annotate({
    description: '支給タイミング',
  }),
  calc_type: Schema.Literals([
    'fixed',
    'variable',
    'custom',
    'attendance_day_tag',
    'attendance_time_tag',
  ]).annotate({ description: '計算タイプ' }),
  is_active: Schema.Boolean.annotate({ description: '表示状態' }),
  amount: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '金額（変動手当の場合はnull）',
    }),
  ),
  amount_source: Schema.Literals([
    'direct',
    'system_overtime_charge',
    'system_deduction_charge',
  ]).annotate({ description: '金額ソース' }),
  is_daily_prorated: Schema.Boolean.annotate({
    description: '日割り計算対象フラグ（calc_typeがfixed以外の場合はfalse）',
  }),
  formula_element: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        '[deprecated] 計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull） ※ 削除予定のため formula_element_code を参照してください',
      jsonSchemaDeprecated: true,
    }),
  ),
  formula_element_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: '計算の基となる勤怠項目・カスタム項目の識別子（calc_typeがfixedの場合はnull）',
    }),
  ),
  round_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['round', 'floor', 'ceil'])).annotate({
      description: '端数処理（calc_typeがfixedの場合はnull）',
    }),
  ),
  rate_multiplier: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        '乗数（amount_sourceがsystem_deduction_charge/system_overtime_chargeの場合のみ）',
    }),
  ),
  company_profile_custom_field_id: Schema.optionalKey(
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
        ),
    ).annotate({ description: 'カスタム項目ID（calc_typeがcustomの場合のみ）' }),
  ),
  attendance_tag_id: Schema.optionalKey(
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
        ),
    ).annotate({
      description: '勤怠タグID（calc_typeがattendance_day_tag/attendance_time_tagの場合のみ）',
    }),
  ),
  is_affect_income_tax: Schema.Boolean.annotate({ description: '所得税の計算に含める' }),
  is_affect_employment_insurance: Schema.Boolean.annotate({
    description: '社会保険料の計算に含める',
  }),
  is_affect_labor_insurance: Schema.Boolean.annotate({ description: '労働保険料の計算に含める' }),
  is_affect_overtime_wage_base: Schema.Boolean.annotate({
    description: '割増賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  }),
  is_affect_attendance_deduction_base: Schema.Boolean.annotate({
    description: '勤怠控除の基礎に含める（frequencyがbonusの場合は常にfalse）',
  }),
  is_affect_fixed_wage: Schema.Boolean.annotate({
    description: '固定的賃金の計算に含める（frequencyがbonusの場合は常にfalse）',
  }),
})

export type ApiV1AllowanceSerializer = Schema.Schema.Type<typeof ApiV1AllowanceSerializerSchema>

export const ApiV1AllowancesIndexResponseSchema = Schema.Struct({
  allowances: Schema.Array(ApiV1AllowanceSerializerSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1AllowancesIndexResponse = Schema.Schema.Type<
  typeof ApiV1AllowancesIndexResponseSchema
>

export const ApiV1AllowanceResponseSchema = Schema.Struct({
  allowance: ApiV1AllowanceSerializerSchema,
})

export type ApiV1AllowanceResponse = Schema.Schema.Type<typeof ApiV1AllowanceResponseSchema>

export const ApiV1DeductionSerializerSchema = Schema.Struct({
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
    .annotate({ description: '控除ID' }),
  company_id: Schema.Number.check(Schema.isInt32()).annotate({ description: '事業所ID' }),
  name: Schema.String.annotate({ description: '控除名' }),
  description: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '説明' })),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly', 'bonus']).annotate({
    description: '控除タイミング',
  }),
  calc_type: Schema.Literals(['fixed', 'attendance_day_tag']).annotate({
    description: '計算タイプ',
  }),
  is_active: Schema.Boolean.annotate({ description: '表示状態' }),
  amount: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: '金額' }),
  is_affect_income_tax: Schema.Boolean.annotate({ description: '所得税の計算に含める' }),
  attendance_tag_id: Schema.optionalKey(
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
        ),
    ).annotate({ description: '勤怠タグID（calc_typeがattendance_day_tagの場合のみ）' }),
  ),
})

export type ApiV1DeductionSerializer = Schema.Schema.Type<typeof ApiV1DeductionSerializerSchema>

export const ApiV1DeductionsIndexResponseSchema = Schema.Struct({
  deductions: Schema.Array(ApiV1DeductionSerializerSchema),
  total_count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
})

export type ApiV1DeductionsIndexResponse = Schema.Schema.Type<
  typeof ApiV1DeductionsIndexResponseSchema
>

export const ApiV1DeductionResponseSchema = Schema.Struct({
  deduction: ApiV1DeductionSerializerSchema,
})

export type ApiV1DeductionResponse = Schema.Schema.Type<typeof ApiV1DeductionResponseSchema>

export const ApiV1DeductionCreateRequestSerializerSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 240, {
      expected: 'a string of at most 240 characters',
    }),
  ).annotate({
    description: '控除名。最大240文字、給与控除グループまたは賞与控除グループ内で重複不可',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '説明。最大255文字' }),
  ),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly', 'bonus']).annotate({
    description: '控除タイミング',
  }),
  calc_type: Schema.Literal('fixed').annotate({ description: '計算タイプ' }),
  amount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-99999999),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({ description: '金額。-100,000,000 より大きく 100,000,000 未満' }),
  is_affect_income_tax: Schema.Boolean.annotate({ description: '所得税の計算に含める' }),
})

export type ApiV1DeductionCreateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1DeductionCreateRequestSerializerSchema
>

export const ApiV1DeductionsControllerCreateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID' }),
  deduction: ApiV1DeductionCreateRequestSerializerSchema,
})

export type ApiV1DeductionsControllerCreateBody = Schema.Schema.Type<
  typeof ApiV1DeductionsControllerCreateBodySchema
>

export const ApiV1AllowanceCreateRequestSerializerSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 240, {
      expected: 'a string of at most 240 characters',
    }),
  ).annotate({
    description:
      'その他手当名。最大240文字、同一 frequency 内（salary_this_month/salary_monthly または bonus）で重複不可',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '説明。最大255文字' }),
  ),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly']).annotate({
    description: '支給タイミング（bonus は指定不可）',
  }),
  calc_type: Schema.Literal('fixed').annotate({ description: '計算タイプ（fixed のみ対応）' }),
  amount_source: Schema.Literal('direct').annotate({
    description: '金額ソース（direct のみ対応）',
  }),
  amount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-99999999),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({ description: '金額。-100,000,000 より大きく 100,000,000 未満' }),
  is_daily_prorated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '日割り計算対象フラグ（デフォルト false）' }),
  ),
  is_affect_income_tax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '所得税の計算に含める（デフォルト true）' }),
  ),
  is_affect_employment_insurance: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '社会保険料の計算に含める（デフォルト true）' }),
  ),
  is_affect_labor_insurance: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '労働保険料の計算に含める（デフォルト true）' }),
  ),
  is_affect_overtime_wage_base: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '割増賃金の計算に含める（デフォルト true）' }),
  ),
  is_affect_attendance_deduction_base: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '勤怠控除の基礎に含める（デフォルト true）' }),
  ),
  is_affect_fixed_wage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '固定的賃金の計算に含める（デフォルト true）' }),
  ),
})

export type ApiV1AllowanceCreateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1AllowanceCreateRequestSerializerSchema
>

export const ApiV1AllowancesControllerCreateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID' }),
  allowance: ApiV1AllowanceCreateRequestSerializerSchema,
})

export type ApiV1AllowancesControllerCreateBody = Schema.Schema.Type<
  typeof ApiV1AllowancesControllerCreateBodySchema
>

export const ApiV1EmployeesAllowanceRuleSerializerSchema = Schema.Struct({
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
    .annotate({ description: '従業員手当ID' }),
  employee_id: Schema.Union([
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
    .annotate({ description: '従業員ID' }),
  allowance_id: Schema.Union([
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
    .annotate({ description: '手当ID' }),
  allowance_name: Schema.String.annotate({ description: '手当名' }),
  amount: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '手当の金額（勤怠に応じた手当・カスタム項目手当の場合は単価）',
    }),
  ),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly', 'bonus']).annotate({
    description: '支給タイミング',
  }),
  calc_type: Schema.Literals([
    'fixed',
    'variable',
    'custom',
    'attendance_day_tag',
    'attendance_time_tag',
  ]).annotate({ description: '計算タイプ' }),
})

export type ApiV1EmployeesAllowanceRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesAllowanceRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleSerializerSchema = Schema.Struct({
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
    .annotate({ description: '従業員控除ID' }),
  employee_id: Schema.Union([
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
    .annotate({ description: '従業員ID' }),
  deduction_id: Schema.Union([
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
    .annotate({ description: '控除ID' }),
  deduction_name: Schema.String.annotate({ description: '控除名' }),
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '控除の金額' }),
  ),
  frequency: Schema.Literals(['salary_this_month', 'salary_monthly', 'bonus']).annotate({
    description: '控除タイミング',
  }),
  calc_type: Schema.Literals(['fixed', 'attendance_day_tag']).annotate({
    description: '計算タイプ',
  }),
})

export type ApiV1EmployeesDeductionRuleSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesDeductionRuleSerializerSchema
>

export const ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema = Schema.Struct({
  deduction_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '控除ID', jsonSchemaExamples: [1] }),
  amount: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(-99999999),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({ description: '金額（数値のみ）', jsonSchemaExamples: [30000] }),
})

export type ApiV1EmployeesDeductionRuleUpdateRequestSerializer = Schema.Schema.Type<
  typeof ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateBodySchema = Schema.Struct({
  company_id: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
  year: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2000),
    Schema.isLessThanOrEqualTo(2100),
  ).annotate({ description: '対象年', jsonSchemaExamples: [2024] }),
  month: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ).annotate({ description: '対象月', jsonSchemaExamples: [6] }),
  employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
})

export type ApiV1EmployeesDeductionRulesControllerUpdateBody = Schema.Schema.Type<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateBodySchema
>

export const ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema = Schema.Struct({
  employee_deduction_rule: Schema.optionalKey(ApiV1EmployeesDeductionRuleSerializerSchema),
})

export type ApiV1EmployeesDeductionRulesControllerUpdateResponse = Schema.Schema.Type<
  typeof ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema
>

export const ErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['リクエストの形式が不正です。'] }),
          ),
        ),
      }),
    ),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const UnauthorizedErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ログインをしてください。'] }),
  ),
  messages: Schema.optionalKey(Schema.String),
})

export type UnauthorizedError = Schema.Schema.Type<typeof UnauthorizedErrorSchema>

export const ForbiddenErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [403] }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['アクセス権限がありません。'] }),
          ),
        ),
      }),
    ),
  ),
})

export type ForbiddenError = Schema.Schema.Type<typeof ForbiddenErrorSchema>

export const AccessDeniedErrorSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['access_denied'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['アクセスする権限がありません'] }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['expired_access_token'] }),
  ),
})

export type AccessDeniedError = Schema.Schema.Type<typeof AccessDeniedErrorSchema>

export const NotfoundErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [404] }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['not_found'] })),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['存在しないか既に削除されたレコードです。'],
            }),
          ),
        ),
      }),
    ),
  ),
})

export type NotfoundError = Schema.Schema.Type<typeof NotfoundErrorSchema>

export const InternalServerErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [500] }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['internal_server_error'] }),
        ),
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'エラーが発生しました。再試行しても解消しない場合は、サポートセンターまでご連絡ください。',
              ],
            }),
          ),
        ),
      }),
    ),
  ),
})

export type InternalServerError = Schema.Schema.Type<typeof InternalServerErrorSchema>

export const BearerSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }

export const getApiV1UsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiV1UsersMeSerializerSchema),
})

export const getApiV1CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
      with_no_payroll_calculation: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ApiV1CompaniesEmployeeSerializerSchema)),
})

export const getApiV1EmployeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
      with_no_payroll_calculation: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesIndexSerializerSchema),
})

export const postApiV1EmployeesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateResponseSchema),
})

export const getApiV1EmployeesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesControllerShowResponseSchema),
})

export const putApiV1EmployeesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesControllerUpdateResponseSchema),
})

export const deleteApiV1EmployeesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerShowResponseSchema),
})

export const putApiV1EmployeesEmployeeIdProfileRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema),
})

export const getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
  ),
})

export const putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
  ),
})

export const putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdDependentRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesDependentRulesControllerIndexResponseSchema),
})

export const putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerShowResponseSchema),
})

export const putApiV1EmployeesEmployeeIdBankAccountRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema),
})

export const getApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema),
})

export const putApiV1EmployeesEmployeeIdBasicPayRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema),
})

export const getApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_allowance_rules: Schema.Array(ApiV1EmployeesAllowanceRuleSerializerSchema),
    }),
  ),
})

export const putApiV1EmployeesEmployeeIdAllowanceRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
      year: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(2000),
        Schema.isLessThanOrEqualTo(2100),
      ).annotate({ description: '対象年', jsonSchemaExamples: [2024] }),
      month: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(12),
      ).annotate({ description: '対象月', jsonSchemaExamples: [6] }),
      employee_allowance_rule: Schema.Struct({
        allowance_id: Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ).annotate({ description: '手当ID', jsonSchemaExamples: [1] }),
        amount: Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-99999999),
          Schema.isLessThanOrEqualTo(99999999),
        ).annotate({ description: '金額（数値のみ）', jsonSchemaExamples: [30000] }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_allowance_rule: Schema.optionalKey(ApiV1EmployeesAllowanceRuleSerializerSchema),
    }),
  ),
})

export const deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_deduction_rules: Schema.Array(ApiV1EmployeesDeductionRuleSerializerSchema),
    }),
  ),
})

export const putApiV1EmployeesEmployeeIdDeductionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesDeductionRulesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema),
})

export const deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      ApiV1EmployeesWorkRecordSerializerSchema,
      LegacyApiV1EmployeesWorkRecordSerializerSchema,
    ]),
  ),
})

export const putApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
      LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSerializerSchema),
})

export const deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      work_records: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema),
})

export const putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema),
})

export const getApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      from_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      to_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerIndexResponseSchema),
})

export const postApiV1EmployeesEmployeeIdTimeClocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerCreateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerCreateResponseSchema),
})

export const getApiV1EmployeesEmployeeIdTimeClocksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerShowResponseSchema),
})

export const getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdSpecialHolidaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_special_holidays: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({ description: '特別休暇付与ID', jsonSchemaExamples: [1] }),
            ),
            company_id: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
            ),
            employee_id: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({ description: '従業員ID', jsonSchemaExamples: [1] }),
            ),
            special_holiday_setting_id: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({ description: '特別休暇設定ID', jsonSchemaExamples: [1] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: '特別休暇名称', jsonSchemaExamples: ['育休'] }),
            ),
            type_name: Schema.optionalKey(
              Schema.String.annotate({
                description: '特別休暇・休業休職種別名',
                jsonSchemaExamples: ['育児休業日'],
              }),
            ),
            paid_type: Schema.optionalKey(
              Schema.Literals(['paid', 'unpaid']).annotate({
                description: '有給・無給区分（paid: 有給、unpaid: 無休）',
                jsonSchemaExamples: ['paid'],
              }),
            ),
            attendance_rate_calc_type: Schema.optionalKey(
              Schema.Literals(['in_workdays', 'not_in_workdays', 'not_in_total_workdays']).annotate(
                {
                  description:
                    '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
                  jsonSchemaExamples: ['in_workdays'],
                },
              ),
            ),
            usage_day: Schema.optionalKey(
              Schema.Literals(['full', 'half', 'hour']).annotate({
                description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
                jsonSchemaExamples: ['half'],
              }),
            ),
            valid_date_from: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)' }),
            ),
            valid_date_to: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)' }),
            ),
            days: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({ description: '付与日数', jsonSchemaExamples: [2] }),
            ),
            used: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999999999.9999),
              ).annotate({ description: '使用数', jsonSchemaExamples: [0.5] }),
            ),
            num_days_and_hours_used: Schema.optionalKey(
              Schema.Struct({
                days: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '日数', jsonSchemaExamples: [0.5] }),
                ),
                hours: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: '時間数',
                    jsonSchemaExamples: [0],
                  }),
                ),
              }).annotate({ description: '使用日数・時間数' }),
            ),
            left: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999999999.9999),
              ).annotate({ description: '残数', jsonSchemaExamples: [1.5] }),
            ),
            num_days_and_hours_left: Schema.optionalKey(
              Schema.Struct({
                days: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '日数', jsonSchemaExamples: [1.5] }),
                ),
                hours: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: '時間数',
                    jsonSchemaExamples: [0],
                  }),
                ),
              }).annotate({ description: '残日数・時間数' }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
  ),
})

export const putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        )
        .annotate({ jsonSchemaExamples: [2021] }),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
  ),
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema),
})

export const getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema),
})

export const putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema),
})

export const getApiV1SalariesEmployeePayrollStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
  ),
})

export const getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
  ),
})

export const putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
      year: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2000),
        Schema.isLessThanOrEqualTo(2100),
      ).annotate({ description: '更新対象の年', jsonSchemaExamples: [2024] }),
      month: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(12),
      ).annotate({ description: '更新対象の月', jsonSchemaExamples: [10] }),
      remark: Schema.Struct({
        body: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ).annotate({ description: '備考本文（500 文字以内）', jsonSchemaExamples: ['備考の本文'] }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_payroll_statement_remark: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ description: '給与明細備考ID' }),
        employee_payroll_statement_id: Schema.Number.check(Schema.isInt()).annotate({
          description: '給与明細ID',
        }),
        body: Schema.String.annotate({ description: '備考本文' }),
      }),
    }),
  ),
})

export const getApiV1BonusesEmployeePayrollStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema),
})

export const getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
  ),
})

export const getApiV1EmployeeGroupMembershipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      base_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      with_no_payroll_calculation: Schema.String.check(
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
      employee_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 8192, {
            expected: 'a string of at most 8192 characters',
          }),
        ),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeeGroupMembershipsIndexSerializerSchema),
})

export const getApiV1EmployeesEmployeeIdGroupMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      base_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeesGroupMembershipsIndexSerializerSchema),
})

export const getApiV1GroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1GroupsIndexResponseSchema),
})

export const postApiV1GroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1GroupCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1GroupResponseSchema),
})

export const putApiV1GroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1GroupUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1GroupResponseSchema),
})

export const deleteApiV1GroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const getApiV1AllowancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      frequency: Schema.optionalKey(
        Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
      ),
      is_active: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1AllowancesIndexResponseSchema),
})

export const postApiV1AllowancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1AllowancesControllerCreateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema),
})

export const getApiV1AllowancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema),
})

export const getApiV1DeductionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      frequency: Schema.optionalKey(
        Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
      ),
      is_active: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1DeductionsIndexResponseSchema),
})

export const postApiV1DeductionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1DeductionsControllerCreateBodySchema),
  response: Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema),
})

export const getApiV1DeductionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema),
})

export const getApiV1PositionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1PositionIndexResponseSchema),
})

export const postApiV1PositionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1PositionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1PositionResponseSchema),
})

export const putApiV1PositionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1PositionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1PositionResponseSchema),
})

export const deleteApiV1PositionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const getApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
          jsonSchemaExamples: ['in_progress'],
        }),
      ),
      application_number: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      approver_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      applicant_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      passed_auto_check: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceIndexResponseSchema),
})

export const postApiV1ApprovalRequestsMonthlyAttendancesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema),
})

export const getApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema),
})

export const putApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema),
})

export const deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema),
})

export const getApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
          jsonSchemaExamples: ['in_progress'],
        }),
      ),
      application_number: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      approver_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      applicant_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      passed_auto_check: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      work_times: Schema.Array(ApiV1WorkTimeIndexResponseParamsSchema),
      total_count: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
    }),
  ),
})

export const postApiV1ApprovalRequestsWorkTimesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
      target_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ).annotate({ description: '対象日（必須）' }),
      clear_work_time: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
      }),
      work_records: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: '勤務時間のリスト' }),
      ),
      lateness_mins: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: '遅刻分の時間（分単位）' }),
      ),
      early_leaving_mins: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: '早退分の時間（分単位）' }),
      ),
      break_records: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: '休憩時間のリスト' }),
      ),
      comment: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
      ),
      approval_flow_route_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
      approver_id: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ work_time: ApiV1WorkTimeResponseParamsSchema }),
  ),
})

export const getApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const putApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
  ),
  response: Schema.toStandardSchemaV1(
    Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteApiV1ApprovalRequestsWorkTimesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1ApprovalRequestsWorkTimesIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema),
  response: Schema.toStandardSchemaV1(
    Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
          jsonSchemaExamples: ['in_progress'],
        }),
      ),
      application_number: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      approver_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      applicant_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      passed_auto_check: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1PaidHolidayIndexResponseSchema),
})

export const postApiV1ApprovalRequestsPaidHolidaysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema),
})

export const getApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema),
})

export const putApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema),
})

export const deleteApiV1ApprovalRequestsPaidHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema),
})

export const getApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
          jsonSchemaExamples: ['in_progress'],
        }),
      ),
      application_number: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      approver_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      applicant_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      passed_auto_check: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1specialHolidayIndexResponseSchema),
})

export const postApiV1ApprovalRequestsSpecialHolidaysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1specialHolidayRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema),
})

export const getApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema),
})

export const putApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1specialHolidayRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema),
})

export const deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema),
})

export const getApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
          jsonSchemaExamples: ['in_progress'],
        }),
      ),
      application_number: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_issue_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      approver_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      applicant_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      start_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_target_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      passed_auto_check: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1OvertimeWorkIndexResponseSchema),
})

export const postApiV1ApprovalRequestsOvertimeWorksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiV1OvertimeWorkRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema),
})

export const getApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema),
})

export const putApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1OvertimeWorkRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema),
})

export const deleteApiV1ApprovalRequestsOvertimeWorksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema),
  response: Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema),
})

export const getApiV1ApprovalRequestsOvertimeWorksSettingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: '所定出勤時刻', jsonSchemaExamples: ['12:00'] }),
      ),
      end_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: '所定退勤時刻', jsonSchemaExamples: ['23:59'] }),
      ),
      should_reflect_in_work_record: Schema.Boolean.annotate({
        description: '勤務カレンダーに反映するかどうか',
        jsonSchemaExamples: [true],
      }),
      early_work_mins_unit: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [[0, 15, 30, 45]] }),
        ).annotate({ description: '早出に指定できる分の単位' }),
      ),
      overtime_work_mins_unit: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [[0, 30]] }),
        ).annotate({ description: '残業に指定できる分の単位' }),
      ),
    }),
  ),
})

export const getApiV1ApprovalFlowRoutesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      included_user_id: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      usage: Schema.optionalKey(Schema.Literals(['AttendanceWorkflow', 'PersonalDataWorkflow'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1ApprovalFlowRoutesIndexResponseSchema),
})

export const getApiV1ApprovalFlowRoutesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1ApprovalFlowRouteResponseSchema),
})

export const getApiV1YearendAdjustmentsYearEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema),
})

export const getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema),
})

export const putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
  ),
})

export const putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
  ),
})

export const putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
  ),
})

export const putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
  ),
})

export const deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ),
})

export const putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ),
})

export const deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})

export const putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
      housing_loan_deduction: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(999999999),
      ).annotate({ description: '住宅借入金等特別控除（必須）', jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      housing_loan_deduction: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(999999999),
        ).annotate({ description: '住宅借入金等特別控除', jsonSchemaExamples: [1] }),
      ),
      housing_loans: Schema.optionalKey(
        Schema.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema).annotate({
          description: '住宅ローン',
        }),
      ),
    }),
  ),
})

export const postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ),
})

export const putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  ),
  response: Schema.toStandardSchemaV1(
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ),
})

export const deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2000),
          Schema.isLessThanOrEqualTo(2100),
        ),
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
})
