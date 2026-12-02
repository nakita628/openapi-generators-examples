import { Hono } from 'hono'
import {
  getApiV1UsersMeHandler,
  getApiV1CompaniesCompanyIdEmployeesHandler,
  getApiV1EmployeesHandler,
  postApiV1EmployeesHandler,
  getApiV1EmployeesIdHandler,
  putApiV1EmployeesIdHandler,
  deleteApiV1EmployeesIdHandler,
  getApiV1EmployeesEmployeeIdProfileRuleHandler,
  putApiV1EmployeesEmployeeIdProfileRuleHandler,
  getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler,
  putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler,
  getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler,
  putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler,
  getApiV1EmployeesEmployeeIdDependentRulesHandler,
  putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler,
  getApiV1EmployeesEmployeeIdBankAccountRuleHandler,
  putApiV1EmployeesEmployeeIdBankAccountRuleHandler,
  getApiV1EmployeesEmployeeIdBasicPayRuleHandler,
  putApiV1EmployeesEmployeeIdBasicPayRuleHandler,
  getApiV1EmployeesEmployeeIdAllowanceRulesHandler,
  putApiV1EmployeesEmployeeIdAllowanceRulesHandler,
  deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler,
  getApiV1EmployeesEmployeeIdDeductionRulesHandler,
  putApiV1EmployeesEmployeeIdDeductionRulesHandler,
  deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler,
  getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler,
  getApiV1EmployeesEmployeeIdWorkRecordsDateHandler,
  putApiV1EmployeesEmployeeIdWorkRecordsDateHandler,
  deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler,
  getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler,
  putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler,
  getApiV1EmployeesEmployeeIdTimeClocksHandler,
  postApiV1EmployeesEmployeeIdTimeClocksHandler,
  getApiV1EmployeesEmployeeIdTimeClocksIdHandler,
  getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler,
  getApiV1EmployeesEmployeeIdSpecialHolidaysHandler,
  getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler,
  putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler,
  getApiV1EmployeesEmployeeIdAttendanceTagsHandler,
  getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler,
  putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler,
  getApiV1SalariesEmployeePayrollStatementsHandler,
  getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler,
  putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler,
  getApiV1BonusesEmployeePayrollStatementsHandler,
  getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler,
  getApiV1EmployeeGroupMembershipsHandler,
  getApiV1EmployeesEmployeeIdGroupMembershipsHandler,
  getApiV1GroupsHandler,
  postApiV1GroupsHandler,
  putApiV1GroupsIdHandler,
  deleteApiV1GroupsIdHandler,
  getApiV1AllowancesHandler,
  postApiV1AllowancesHandler,
  getApiV1AllowancesIdHandler,
  getApiV1DeductionsHandler,
  postApiV1DeductionsHandler,
  getApiV1DeductionsIdHandler,
  getApiV1PositionsHandler,
  postApiV1PositionsHandler,
  putApiV1PositionsIdHandler,
  deleteApiV1PositionsIdHandler,
  getApiV1ApprovalRequestsMonthlyAttendancesHandler,
  postApiV1ApprovalRequestsMonthlyAttendancesHandler,
  getApiV1ApprovalRequestsMonthlyAttendancesIdHandler,
  putApiV1ApprovalRequestsMonthlyAttendancesIdHandler,
  deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler,
  postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler,
  getApiV1ApprovalRequestsWorkTimesHandler,
  postApiV1ApprovalRequestsWorkTimesHandler,
  getApiV1ApprovalRequestsWorkTimesIdHandler,
  putApiV1ApprovalRequestsWorkTimesIdHandler,
  deleteApiV1ApprovalRequestsWorkTimesIdHandler,
  postApiV1ApprovalRequestsWorkTimesIdActionsHandler,
  getApiV1ApprovalRequestsPaidHolidaysHandler,
  postApiV1ApprovalRequestsPaidHolidaysHandler,
  getApiV1ApprovalRequestsPaidHolidaysIdHandler,
  putApiV1ApprovalRequestsPaidHolidaysIdHandler,
  deleteApiV1ApprovalRequestsPaidHolidaysIdHandler,
  postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler,
  getApiV1ApprovalRequestsSpecialHolidaysHandler,
  postApiV1ApprovalRequestsSpecialHolidaysHandler,
  getApiV1ApprovalRequestsSpecialHolidaysIdHandler,
  putApiV1ApprovalRequestsSpecialHolidaysIdHandler,
  deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler,
  postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler,
  getApiV1ApprovalRequestsOvertimeWorksHandler,
  postApiV1ApprovalRequestsOvertimeWorksHandler,
  getApiV1ApprovalRequestsOvertimeWorksIdHandler,
  putApiV1ApprovalRequestsOvertimeWorksIdHandler,
  deleteApiV1ApprovalRequestsOvertimeWorksIdHandler,
  postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler,
  getApiV1ApprovalRequestsOvertimeWorksSettingHandler,
  getApiV1ApprovalFlowRoutesHandler,
  getApiV1ApprovalFlowRoutesIdHandler,
  getApiV1YearendAdjustmentsYearEmployeesHandler,
  getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler,
  deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler,
  postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler,
  deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler,
  putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler,
  postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler,
  putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler,
  deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users/me',
    getApiV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies/:company_id/employees',
    getApiV1CompaniesCompanyIdEmployeesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees',
    getApiV1EmployeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/employees',
    postApiV1EmployeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:id',
    getApiV1EmployeesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:id',
    putApiV1EmployeesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/employees/:id',
    deleteApiV1EmployeesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/profile_rule',
    getApiV1EmployeesEmployeeIdProfileRuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/profile_rule',
    putApiV1EmployeesEmployeeIdProfileRuleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/health_insurance_rule',
    getApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/health_insurance_rule',
    putApiV1EmployeesEmployeeIdHealthInsuranceRuleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/welfare_pension_insurance_rule',
    getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/employees/:employee_id/welfare_pension_insurance_rule',
    putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/dependent_rules',
    getApiV1EmployeesEmployeeIdDependentRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/dependent_rules/bulk_update',
    putApiV1EmployeesEmployeeIdDependentRulesBulkUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/bank_account_rule',
    getApiV1EmployeesEmployeeIdBankAccountRuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/bank_account_rule',
    putApiV1EmployeesEmployeeIdBankAccountRuleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/basic_pay_rule',
    getApiV1EmployeesEmployeeIdBasicPayRuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/basic_pay_rule',
    putApiV1EmployeesEmployeeIdBasicPayRuleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/allowance_rules',
    getApiV1EmployeesEmployeeIdAllowanceRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/allowance_rules',
    putApiV1EmployeesEmployeeIdAllowanceRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/employees/:employee_id/allowance_rules/:id',
    deleteApiV1EmployeesEmployeeIdAllowanceRulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/deduction_rules',
    getApiV1EmployeesEmployeeIdDeductionRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/deduction_rules',
    putApiV1EmployeesEmployeeIdDeductionRulesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/employees/:employee_id/deduction_rules/:id',
    deleteApiV1EmployeesEmployeeIdDeductionRulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/profile_custom_fields',
    getApiV1EmployeesEmployeeIdProfileCustomFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/work_records/:date',
    getApiV1EmployeesEmployeeIdWorkRecordsDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/work_records/:date',
    putApiV1EmployeesEmployeeIdWorkRecordsDateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/employees/:employee_id/work_records/:date',
    deleteApiV1EmployeesEmployeeIdWorkRecordsDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks',
    getApiV1EmployeesEmployeeIdTimeClocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/employees/:employee_id/time_clocks',
    postApiV1EmployeesEmployeeIdTimeClocksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks/:id',
    getApiV1EmployeesEmployeeIdTimeClocksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks/available_types',
    getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/special_holidays',
    getApiV1EmployeesEmployeeIdSpecialHolidaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tags',
    getApiV1EmployeesEmployeeIdAttendanceTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tags/:date',
    getApiV1EmployeesEmployeeIdAttendanceTagsDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/employees/:employee_id/attendance_tags/:date',
    putApiV1EmployeesEmployeeIdAttendanceTagsDateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/salaries/employee_payroll_statements',
    getApiV1SalariesEmployeePayrollStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/salaries/employee_payroll_statements/:employee_id',
    getApiV1SalariesEmployeePayrollStatementsEmployeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/salaries/employee_payroll_statements/:employee_id/remark',
    putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/bonuses/employee_payroll_statements',
    getApiV1BonusesEmployeePayrollStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bonuses/employee_payroll_statements/:employee_id',
    getApiV1BonusesEmployeePayrollStatementsEmployeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employee_group_memberships',
    getApiV1EmployeeGroupMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/employees/:employee_id/group_memberships',
    getApiV1EmployeesEmployeeIdGroupMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups',
    getApiV1GroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups',
    postApiV1GroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/groups/:id',
    putApiV1GroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/groups/:id',
    deleteApiV1GroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/allowances',
    getApiV1AllowancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/allowances',
    postApiV1AllowancesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/allowances/:id',
    getApiV1AllowancesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/deductions',
    getApiV1DeductionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/deductions',
    postApiV1DeductionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/deductions/:id',
    getApiV1DeductionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/positions',
    getApiV1PositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/positions',
    postApiV1PositionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/positions/:id',
    putApiV1PositionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/positions/:id',
    deleteApiV1PositionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/monthly_attendances',
    getApiV1ApprovalRequestsMonthlyAttendancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/monthly_attendances',
    postApiV1ApprovalRequestsMonthlyAttendancesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/monthly_attendances/:id',
    getApiV1ApprovalRequestsMonthlyAttendancesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/approval_requests/monthly_attendances/:id',
    putApiV1ApprovalRequestsMonthlyAttendancesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/approval_requests/monthly_attendances/:id',
    deleteApiV1ApprovalRequestsMonthlyAttendancesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/monthly_attendances/:id/actions',
    postApiV1ApprovalRequestsMonthlyAttendancesIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/work_times',
    getApiV1ApprovalRequestsWorkTimesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/work_times',
    postApiV1ApprovalRequestsWorkTimesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/work_times/:id',
    getApiV1ApprovalRequestsWorkTimesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/approval_requests/work_times/:id',
    putApiV1ApprovalRequestsWorkTimesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/approval_requests/work_times/:id',
    deleteApiV1ApprovalRequestsWorkTimesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/work_times/:id/actions',
    postApiV1ApprovalRequestsWorkTimesIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/paid_holidays',
    getApiV1ApprovalRequestsPaidHolidaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/paid_holidays',
    postApiV1ApprovalRequestsPaidHolidaysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/paid_holidays/:id',
    getApiV1ApprovalRequestsPaidHolidaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/approval_requests/paid_holidays/:id',
    putApiV1ApprovalRequestsPaidHolidaysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/approval_requests/paid_holidays/:id',
    deleteApiV1ApprovalRequestsPaidHolidaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/paid_holidays/:id/actions',
    postApiV1ApprovalRequestsPaidHolidaysIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/special_holidays',
    getApiV1ApprovalRequestsSpecialHolidaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/special_holidays',
    postApiV1ApprovalRequestsSpecialHolidaysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/special_holidays/:id',
    getApiV1ApprovalRequestsSpecialHolidaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/approval_requests/special_holidays/:id',
    putApiV1ApprovalRequestsSpecialHolidaysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/approval_requests/special_holidays/:id',
    deleteApiV1ApprovalRequestsSpecialHolidaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/special_holidays/:id/actions',
    postApiV1ApprovalRequestsSpecialHolidaysIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/overtime_works',
    getApiV1ApprovalRequestsOvertimeWorksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/overtime_works',
    postApiV1ApprovalRequestsOvertimeWorksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/overtime_works/:id',
    getApiV1ApprovalRequestsOvertimeWorksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/approval_requests/overtime_works/:id',
    putApiV1ApprovalRequestsOvertimeWorksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/approval_requests/overtime_works/:id',
    deleteApiV1ApprovalRequestsOvertimeWorksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/approval_requests/overtime_works/:id/actions',
    postApiV1ApprovalRequestsOvertimeWorksIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_requests/overtime_works/setting',
    getApiV1ApprovalRequestsOvertimeWorksSettingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_flow_routes',
    getApiV1ApprovalFlowRoutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/approval_flow_routes/:id',
    getApiV1ApprovalFlowRoutesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/yearend_adjustments/:year/employees',
    getApiV1YearendAdjustmentsYearEmployeesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/yearend_adjustments/:year/employees/:employee_id',
    getApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/employees/:employee_id',
    putApiV1YearendAdjustmentsYearEmployeesEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/payroll_and_bonus/:employee_id',
    putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/dependents/:employee_id',
    putApiV1YearendAdjustmentsYearDependentsEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id',
    putApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id',
    deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id',
    postApiV1YearendAdjustmentsYearInsurancesEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id',
    putApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id',
    deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loan_deductions/:employee_id',
    putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id',
    postApiV1YearendAdjustmentsYearHousingLoansEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
