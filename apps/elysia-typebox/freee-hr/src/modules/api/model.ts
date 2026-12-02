import { t, type UnwrapSchema } from 'elysia'
import {
  ApiV1CompaniesEmployeeSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
  ApiV1EmployeesAllowanceRuleSerializerSchema,
  ApiV1EmployeesDeductionRuleSerializerSchema,
  ApiV1EmployeesWorkRecordSerializerSchema,
  ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ApiV1PaidHolidayRequestSchema,
  ApiV1WorkTimeIndexResponseParamsSchema,
  ApiV1WorkTimeResponseParamsSchema,
  LegacyApiV1EmployeesWorkRecordSerializerSchema,
  LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  LegacyApiV1PaidHolidayRequestSchema,
} from '../../components/schemas'

export const ApiModel = {
  get_company_employeesParams: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_company_employeesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
    with_no_payroll_calculation: t.Optional(t.Boolean({ default: false })),
  }),
  get_company_employeesResponse200: t.Array(ApiV1CompaniesEmployeeSerializerSchema),
  get_employeesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
    with_no_payroll_calculation: t.Optional(t.Boolean({ default: false })),
  }),
  get_employeeParams: t.Object({ employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_employeeQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  update_employeeParams: t.Object({ employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_employeeParams: t.Object({ employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_employeeQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_employee_profile_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_profile_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  update_employee_profile_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_health_insurance_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employee_health_insurance_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  update_employee_health_insurance_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employee_welfare_pension_insurance_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_welfare_pension_insurance_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  update_employee_welfare_pension_insurance_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_dependent_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_dependent_rulesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  bulk_update_employee_dependent_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_bank_account_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_bank_account_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  update_employee_bank_account_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_basic_pay_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employee_basic_pay_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  update_employee_basic_pay_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employee_allowance_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_allowance_rulesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  get_employee_allowance_rulesResponse200: t.Object({
    employee_allowance_rules: t.Array(ApiV1EmployeesAllowanceRuleSerializerSchema),
  }),
  update_employee_allowance_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_employee_allowance_rulesBody: t.Object({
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
    month: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 12,
      example: 6,
      description: '対象月',
    }),
    employee_allowance_rule: t.Object({
      allowance_id: t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 1,
        description: '手当ID',
      }),
      amount: t.Integer({
        format: 'int32',
        minimum: -99999999,
        maximum: 99999999,
        example: 30000,
        description: '金額（数値のみ）',
      }),
    }),
  }),
  update_employee_allowance_rulesResponse200: t.Object({
    employee_allowance_rule: t.Optional(ApiV1EmployeesAllowanceRuleSerializerSchema),
  }),
  destroy_employee_allowance_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_employee_allowance_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  get_employee_deduction_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_deduction_rulesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  get_employee_deduction_rulesResponse200: t.Object({
    employee_deduction_rules: t.Array(ApiV1EmployeesDeductionRuleSerializerSchema),
  }),
  update_employee_deduction_rulesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_employee_deduction_rulesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  destroy_employee_deduction_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_employee_deduction_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  get_employee_profile_custom_fields_ruleParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employee_profile_custom_fields_ruleQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  get_employee_work_recordParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Date(),
  }),
  get_employee_work_recordQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_work_recordResponse200: t.Union([
    ApiV1EmployeesWorkRecordSerializerSchema,
    LegacyApiV1EmployeesWorkRecordSerializerSchema,
  ]),
  update_employee_work_recordParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Date(),
  }),
  update_employee_work_recordBody: t.Union([
    ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ]),
  destroy_employee_work_recordParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Date(),
  }),
  destroy_employee_work_recordQuery: t.Object({
    company_id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_work_record_summaryParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  get_employee_work_record_summaryQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    work_records: t.Optional(t.Boolean()),
  }),
  update_employee_work_record_summaryParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  get_employee_time_clocksParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_time_clocksQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    from_date: t.Optional(t.Date()),
    to_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  create_employee_time_clockParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_time_clockParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_time_clockQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_time_clocks_available_typesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_time_clocks_available_typesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Optional(t.Date()),
  }),
  get_employees_special_holidaysParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1 }),
  }),
  get_employees_special_holidaysQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Optional(t.Date()),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
  }),
  get_employees_special_holidaysResponse200: t.Object({
    employee_special_holidays: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '特別休暇付与ID',
            }),
          ),
          company_id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '事業所ID',
            }),
          ),
          employee_id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '従業員ID',
            }),
          ),
          special_holiday_setting_id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '特別休暇設定ID',
            }),
          ),
          name: t.Optional(t.String({ example: '育休', description: '特別休暇名称' })),
          type_name: t.Optional(
            t.String({ example: '育児休業日', description: '特別休暇・休業休職種別名' }),
          ),
          paid_type: t.Optional(
            t.UnionEnum(['paid', 'unpaid'], {
              example: 'paid',
              description: '有給・無給区分（paid: 有給、unpaid: 無休）',
              default: undefined,
            }),
          ),
          attendance_rate_calc_type: t.Optional(
            t.UnionEnum(['in_workdays', 'not_in_workdays', 'not_in_total_workdays'], {
              example: 'in_workdays',
              description:
                '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
              default: undefined,
            }),
          ),
          usage_day: t.Optional(
            t.UnionEnum(['full', 'half', 'hour'], {
              example: 'half',
              description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
              default: undefined,
            }),
          ),
          valid_date_from: t.Optional(
            t.Date({ description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)' }),
          ),
          valid_date_to: t.Optional(
            t.Date({ description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)' }),
          ),
          days: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 2147483647,
              example: 2,
              description: '付与日数',
            }),
          ),
          used: t.Optional(
            t.Number({
              format: 'float',
              minimum: 0,
              maximum: 999999999.9999,
              example: 0.5,
              description: '使用数',
            }),
          ),
          num_days_and_hours_used: t.Optional(
            t.Object(
              {
                days: t.Optional(t.Number({ format: 'float', example: 0.5, description: '日数' })),
                hours: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    example: 0,
                    description: '時間数',
                  }),
                ),
              },
              { description: '使用日数・時間数' },
            ),
          ),
          left: t.Optional(
            t.Number({
              format: 'float',
              minimum: 0,
              maximum: 999999999.9999,
              example: 1.5,
              description: '残数',
            }),
          ),
          num_days_and_hours_left: t.Optional(
            t.Object(
              {
                days: t.Optional(t.Number({ format: 'float', example: 1.5, description: '日数' })),
                hours: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    example: 0,
                    description: '時間数',
                  }),
                ),
              },
              { description: '残日数・時間数' },
            ),
          ),
        }),
      ),
    ),
  }),
  get_employees_attendance_tag_summariesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  get_employees_attendance_tag_summariesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_employees_attendance_tag_summariesParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2021 }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 1 }),
  }),
  get_employees_attendance_tagsParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employees_attendance_tagsQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employees_attendance_tags_by_dateParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Date(),
  }),
  get_employees_attendance_tags_by_dateQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_employees_attendance_tagsParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.Date(),
  }),
  get_salaries_employee_payroll_statementsQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  get_salaries_employee_payroll_statementParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_salaries_employee_payroll_statementQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  update_employee_payroll_statement_remarkParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_employee_payroll_statement_remarkBody: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647, example: 1, description: '事業所ID' }),
    year: t.Integer({ minimum: 2000, maximum: 2100, example: 2024, description: '更新対象の年' }),
    month: t.Integer({ minimum: 1, maximum: 12, example: 10, description: '更新対象の月' }),
    remark: t.Object({
      body: t.String({
        maxLength: 500,
        example: '備考の本文',
        description: '備考本文（500 文字以内）',
      }),
    }),
  }),
  update_employee_payroll_statement_remarkResponse200: t.Object({
    employee_payroll_statement_remark: t.Object({
      id: t.Integer({ maximum: 9007199254740991, description: '給与明細備考ID' }),
      employee_payroll_statement_id: t.Integer({
        maximum: 9007199254740991,
        description: '給与明細ID',
      }),
      body: t.String({ description: '備考本文' }),
    }),
  }),
  get_bonuses_employee_payroll_statementsQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_bonuses_employee_payroll_statementParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_bonuses_employee_payroll_statementQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    month: t.Integer({ minimum: 1, maximum: 12 }),
  }),
  get_employee_group_membershipsQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    base_date: t.Date(),
    with_no_payroll_calculation: t.Optional(t.Boolean({ default: false })),
    employee_ids: t.Optional(t.String({ maxLength: 8192 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_employee_group_memberships_by_employee_idParams: t.Object({
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_employee_group_memberships_by_employee_idQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    base_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_groupsQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  update_groupParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_groupParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_groupQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_allowancesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    frequency: t.Optional(
      t.UnionEnum(['salary', 'salary_monthly', 'salary_this_month', 'bonus'], {
        default: undefined,
      }),
    ),
    is_active: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  create_allowanceQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_allowanceParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_allowanceQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_deductionsQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    frequency: t.Optional(
      t.UnionEnum(['salary', 'salary_monthly', 'salary_this_month', 'bonus'], {
        default: undefined,
      }),
    ),
    is_active: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  create_deductionQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_deductionParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_deductionQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_positionsQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  update_positionParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_positionParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  destroy_positionQuery: t.Object({ company_id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_approval_requests_monthly_attendancesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        default: undefined,
      }),
    ),
    application_number: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_issue_date: t.Optional(t.Date()),
    end_issue_date: t.Optional(t.Date()),
    approver_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    applicant_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_target_date: t.Optional(t.Date()),
    end_target_date: t.Optional(t.Date()),
    passed_auto_check: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_approval_requests_monthly_attendanceParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_monthly_attendanceQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_monthly_attendanceParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_monthly_attendanceParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_monthly_attendanceQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_monthly_attendanceParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_work_timesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        default: undefined,
      }),
    ),
    application_number: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_issue_date: t.Optional(t.Date()),
    end_issue_date: t.Optional(t.Date()),
    approver_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    applicant_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_target_date: t.Optional(t.Date()),
    end_target_date: t.Optional(t.Date()),
    passed_auto_check: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_approval_requests_work_timesResponse200: t.Object({
    work_times: t.Array(ApiV1WorkTimeIndexResponseParamsSchema),
    total_count: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '合計件数',
    }),
  }),
  create_approval_requests_work_timeBody: t.Object({
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '事業所ID（必須）',
    }),
    target_date: t.Date({ description: '対象日（必須）' }),
    clear_work_time: t.Optional(
      t.Boolean({
        description:
          'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
        default: false,
      }),
    ),
    work_records: t.Optional(t.Array(t.Unknown(), { description: '勤務時間のリスト' })),
    lateness_mins: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '遅刻分の時間（分単位）',
      }),
    ),
    early_leaving_mins: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '早退分の時間（分単位）',
      }),
    ),
    break_records: t.Optional(t.Array(t.Unknown(), { description: '休憩時間のリスト' })),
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
  }),
  create_approval_requests_work_timeResponse201: t.Object({
    work_time: ApiV1WorkTimeResponseParamsSchema,
  }),
  get_approval_requests_work_timeParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_work_timeQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_work_timeResponse200: t.Unknown(),
  update_approval_requests_work_timeParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_work_timeBody: t.Unknown(),
  update_approval_requests_work_timeResponse200: t.Unknown(),
  destroy_approval_requests_work_timeParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_work_timeQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_work_timeParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_work_timeResponse201: t.Unknown(),
  get_approval_requests_paid_holidaysQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        default: undefined,
      }),
    ),
    application_number: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_issue_date: t.Optional(t.Date()),
    end_issue_date: t.Optional(t.Date()),
    approver_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    applicant_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_target_date: t.Optional(t.Date()),
    end_target_date: t.Optional(t.Date()),
    passed_auto_check: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  create_approval_requests_paid_holidayBody: t.Union([
    ApiV1PaidHolidayRequestSchema,
    LegacyApiV1PaidHolidayRequestSchema,
  ]),
  get_approval_requests_paid_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_paid_holidayQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_paid_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_paid_holidayBody: t.Union([
    ApiV1PaidHolidayRequestSchema,
    LegacyApiV1PaidHolidayRequestSchema,
  ]),
  destroy_approval_requests_paid_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_paid_holidayQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_paid_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_special_holidaysQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        default: undefined,
      }),
    ),
    application_number: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_issue_date: t.Optional(t.Date()),
    end_issue_date: t.Optional(t.Date()),
    approver_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    applicant_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_target_date: t.Optional(t.Date()),
    end_target_date: t.Optional(t.Date()),
    passed_auto_check: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_approval_requests_special_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_special_holidayQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_special_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_special_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_special_holidayQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_special_holidayParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_overtime_worksQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'feedback'], {
        example: 'in_progress',
        default: undefined,
      }),
    ),
    application_number: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_issue_date: t.Optional(t.Date()),
    end_issue_date: t.Optional(t.Date()),
    approver_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    applicant_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    start_target_date: t.Optional(t.Date()),
    end_target_date: t.Optional(t.Date()),
    passed_auto_check: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, example: 0 })),
  }),
  get_approval_requests_overtime_workParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_overtime_workQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  update_approval_requests_overtime_workParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_overtime_workParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_approval_requests_overtime_workQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  action_approval_requests_overtime_workParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_approval_requests_overtime_work_settingQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    date: t.String(),
  }),
  get_approval_requests_overtime_work_settingResponse200: t.Object({
    start_at: t.Optional(t.Date({ example: '12:00', description: '所定出勤時刻' })),
    end_at: t.Optional(t.Date({ example: '23:59', description: '所定退勤時刻' })),
    should_reflect_in_work_record: t.Boolean({
      example: true,
      description: '勤務カレンダーに反映するかどうか',
    }),
    early_work_mins_unit: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991, example: [0, 15, 30, 45] }), {
        description: '早出に指定できる分の単位',
      }),
    ),
    overtime_work_mins_unit: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991, example: [0, 30] }), {
        description: '残業に指定できる分の単位',
      }),
    ),
  }),
  get_approval_flow_routesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    included_user_id: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647 })),
    usage: t.Optional(
      t.UnionEnum(['AttendanceWorkflow', 'PersonalDataWorkflow'], { default: undefined }),
    ),
  }),
  get_approval_flow_routeParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  get_approval_flow_routeQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_yearend_adjustment_employeesParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
  }),
  get_yearend_adjustment_employeesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  get_yearend_adjustment_employeeParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  get_yearend_adjustment_employeeQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_employeeParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_payroll_and_bonusParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_dependentsParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_previous_jobParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_previous_jobParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_previous_jobQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  post_yearend_adjustment_insurancesParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_insurancesParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_insurancesParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_insurancesQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_housing_loan_deductionParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_housing_loan_deductionBody: t.Object({
    company_id: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: '更新対象事業所ID（必須）',
    }),
    housing_loan_deduction: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 999999999,
      example: 1,
      description: '住宅借入金等特別控除（必須）',
    }),
  }),
  put_yearend_adjustment_housing_loan_deductionResponse200: t.Object({
    housing_loan_deduction: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 999999999,
        example: 1,
        description: '住宅借入金等特別控除',
      }),
    ),
    housing_loans: t.Optional(
      t.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema, {
        description: '住宅ローン',
      }),
    ),
  }),
  post_yearend_adjustment_housing_loanParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  put_yearend_adjustment_housing_loanParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_housing_loanParams: t.Object({
    year: t.Integer({ minimum: 2000, maximum: 2100 }),
    employee_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
    id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
  destroy_yearend_adjustment_housing_loanQuery: t.Object({
    company_id: t.Integer({ minimum: 1, maximum: 2147483647 }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
