import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiV1AllowanceCreateRequestSerializerSchema,
  ApiV1AllowanceResponseSchema,
  ApiV1AllowancesIndexResponseSchema,
  ApiV1ApprovalFlowRouteResponseSchema,
  ApiV1ApprovalFlowRoutesIndexResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
  ApiV1CompaniesEmployeeSerializerSchema,
  ApiV1DeductionCreateRequestSerializerSchema,
  ApiV1DeductionResponseSchema,
  ApiV1DeductionsIndexResponseSchema,
  ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
  ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
  ApiV1EmployeesAllowanceRuleSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
  ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
  ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
  ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
  ApiV1EmployeesControllerCreateBodySchema,
  ApiV1EmployeesControllerCreateResponseSchema,
  ApiV1EmployeesControllerShowResponseSchema,
  ApiV1EmployeesControllerUpdateResponseSchema,
  ApiV1EmployeesDeductionRuleSerializerSchema,
  ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
  ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
  ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
  ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesIndexSerializerSchema,
  ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
  ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesProfileRulesControllerShowResponseSchema,
  ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
  ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
  ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
  ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
  ApiV1EmployeesTimeClocksControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesWorkRecordSerializerSchema,
  ApiV1EmployeesWorkRecordSummarySerializerSchema,
  ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ApiV1GroupCreateRequestSchema,
  ApiV1GroupResponseSchema,
  ApiV1GroupUpdateRequestParamsSchema,
  ApiV1GroupsIndexResponseSchema,
  ApiV1MonthlyAttendanceCreateRequestSchema,
  ApiV1MonthlyAttendanceIndexResponseSchema,
  ApiV1MonthlyAttendanceResponseSchema,
  ApiV1OvertimeWorkIndexResponseSchema,
  ApiV1OvertimeWorkRequestSchema,
  ApiV1OvertimeWorkResponseSchema,
  ApiV1PaidHolidayIndexResponseSchema,
  ApiV1PaidHolidayRequestSchema,
  ApiV1PaidHolidayResponseSchema,
  ApiV1PositionIndexResponseSchema,
  ApiV1PositionRequestParamsSchema,
  ApiV1PositionRequestSchema,
  ApiV1PositionResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1UsersMeSerializerSchema,
  ApiV1WorkTimeIndexResponseParamsSchema,
  ApiV1WorkTimeResponseParamsSchema,
  ApiV1specialHolidayIndexResponseSchema,
  ApiV1specialHolidayRequestSchema,
  ApiV1specialHolidayResponseSchema,
  LegacyApiV1EmployeesWorkRecordSerializerSchema,
  LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  LegacyApiV1PaidHolidayRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1UsersMe: t.procedure.output(ApiV1UsersMeSerializerSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompaniesCompanyIdEmployees: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'with_no_payroll_calculation?': 'boolean',
      }),
    )
    .output(type(ApiV1CompaniesEmployeeSerializerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Employees: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
        'with_no_payroll_calculation?': 'boolean',
      }),
    )
    .output(ApiV1EmployeesIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Employees: t.procedure
    .input(ApiV1EmployeesControllerCreateBodySchema)
    .output(ApiV1EmployeesControllerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
        employee_health_insurance_rule:
          ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDependentRules: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDependentRulesBulkUpdate: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({ employee_allowance_rules: type(ApiV1EmployeesAllowanceRuleSerializerSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(type({ 'employee_allowance_rule?': ApiV1EmployeesAllowanceRuleSerializerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdAllowanceRulesId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({ employee_deduction_rules: type(ApiV1EmployeesDeductionRuleSerializerSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdDeductionRulesId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileCustomFields: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    )
    .output(
      type(ApiV1EmployeesWorkRecordSerializerSchema).or(
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        body: type(ApiV1EmployeesWorkRecordsControllerUpdateBodySchema).or(
          LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
        ),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        company_id:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'work_records?': 'boolean',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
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
        'total_normal_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('所定労働時間（分）'),
        'total_excess_statutory_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        ),
        'total_overtime_within_statutory_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('給与計算に用いられる法定内残業時間（分）'),
        'total_holiday_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('法定休日労働時間（分）'),
        'total_latenight_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('深夜労働時間（分）'),
        'total_actual_excess_statutory_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
        ),
        'total_actual_overtime_within_statutory_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('実労働時間ベースの法定内残業時間（分）'),
        'total_overtime_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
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
        'total_early_leaving_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('早退時間（分）'),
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
        'total_shortage_work_mins?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('不足時間（分）（フレックスタイム制でのみ使用）'),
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
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksAvailableTypes: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdSpecialHolidays: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    )
    .output(
      type({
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
              'hours?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('時間数'),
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
              'hours?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('時間数'),
            }).describe('残日数・時間数'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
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
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTags: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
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
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatements: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type('number.integer >= 1 & number.integer <= 2147483647').describe('事業所ID'),
        year: type('number.integer >= 2000 & number.integer <= 2100').describe('更新対象の年'),
        month: type('number.integer >= 1 & number.integer <= 12').describe('更新対象の月'),
        remark: type({
          body: type('string')
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
            .describe('備考本文（500 文字以内）'),
        }),
      }),
    )
    .output(
      type({
        employee_payroll_statement_remark: type({
          id: type('number.integer').describe('給与明細備考ID'),
          employee_payroll_statement_id: type('number.integer').describe('給与明細ID'),
          body: type('string').describe('備考本文'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatements: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        month: 'number.integer >= 1 & number.integer <= 12',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeeGroupMemberships: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        base_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'with_no_payroll_calculation?': 'boolean',
        'employee_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeeGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdGroupMemberships: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'base_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeesGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groups: t.procedure
    .input(type({ company_id: 'number.integer >= 1 & number.integer <= 2147483647' }))
    .output(ApiV1GroupsIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Groups: t.procedure
    .input(ApiV1GroupCreateRequestSchema)
    .output(ApiV1GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupsId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('作成対象事業所ID（必須）'),
        group: ApiV1GroupUpdateRequestParamsSchema,
      }),
    )
    .output(ApiV1GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupsId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allowances: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'frequency?': "'salary' | 'salary_monthly' | 'salary_this_month' | 'bonus'",
        'is_active?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1AllowancesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Allowances: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        allowance: ApiV1AllowanceCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AllowancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Deductions: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'frequency?': "'salary' | 'salary_monthly' | 'salary_this_month' | 'bonus'",
        'is_active?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1DeductionsIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Deductions: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        deduction: ApiV1DeductionCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1DeductionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DeductionsId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1DeductionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Positions: t.procedure
    .input(type({ company_id: 'number.integer >= 1 & number.integer <= 2147483647' }))
    .output(ApiV1PositionIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Positions: t.procedure
    .input(ApiV1PositionRequestSchema)
    .output(ApiV1PositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PositionsId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('作成対象事業所ID（必須）'),
        position: ApiV1PositionRequestParamsSchema,
      }),
    )
    .output(ApiV1PositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PositionsId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
        'application_number?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'approver_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'applicant_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'passed_auto_check?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1MonthlyAttendanceIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(ApiV1MonthlyAttendanceCreateRequestSchema)
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('事業所ID（必須）'),
        approval_flow_route_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('申請経路ID（必須）'),
        'approver_id?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('承認者のユーザーID'),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendancesIdActions: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
        'application_number?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'approver_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'applicant_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'passed_auto_check?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        work_times: type(ApiV1WorkTimeIndexResponseParamsSchema).array(),
        total_count: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe('合計件数'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ work_time: ApiV1WorkTimeResponseParamsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        body: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimesIdActions: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
        'application_number?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'approver_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'applicant_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'passed_auto_check?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1PaidHolidayIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(type(ApiV1PaidHolidayRequestSchema).or(LegacyApiV1PaidHolidayRequestSchema))
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        body: type(ApiV1PaidHolidayRequestSchema).or(LegacyApiV1PaidHolidayRequestSchema),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidaysIdActions: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
        'application_number?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'approver_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'applicant_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'passed_auto_check?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1specialHolidayIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(ApiV1specialHolidayRequestSchema)
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidaysIdActions: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'status?': "'draft' | 'in_progress' | 'approved' | 'feedback'",
        'application_number?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'approver_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'applicant_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'start_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_target_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'passed_auto_check?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1OvertimeWorkIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(ApiV1OvertimeWorkRequestSchema)
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorksIdActions: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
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
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksSetting: t.procedure
    .input(
      type({ company_id: 'number.integer >= 1 & number.integer <= 2147483647', date: 'string' }),
    )
    .output(
      type({
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('所定出勤時刻'),
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('所定退勤時刻'),
        should_reflect_in_work_record: type('boolean').describe('勤務カレンダーに反映するかどうか'),
        'early_work_mins_unit?': type('number.integer[]').describe('早出に指定できる分の単位'),
        'overtime_work_mins_unit?': type('number.integer[]').describe('残業に指定できる分の単位'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutes: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        'included_user_id?': 'number.integer >= 1 & number.integer <= 2147483647',
        'usage?': "'AttendanceWorkflow' | 'PersonalDataWorkflow'",
      }),
    )
    .output(ApiV1ApprovalFlowRoutesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutesId: t.procedure
    .input(
      type({
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1ApprovalFlowRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployees: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        payroll_and_bonus:
          ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearDependentsEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        dependents: type(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema)
          .array()
          .describe('家族情報'),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearInsurancesEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        housing_loan_deduction: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
        ).describe('住宅借入金等特別控除（必須）'),
      }),
    )
    .output(
      type({
        'housing_loan_deduction?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999999999',
        ).describe('住宅借入金等特別控除'),
        'housing_loans?': type(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
          .array()
          .describe('住宅ローン'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearHousingLoansEmployeeId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      type({
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
        company_id: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
        ).describe('更新対象事業所ID（必須）'),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      type({
        company_id: 'number.integer >= 1 & number.integer <= 2147483647',
        year: 'number.integer >= 2000 & number.integer <= 2100',
        employee_id: 'number.integer >= 1 & number.integer <= 2147483647',
        id: 'number.integer >= 1 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
