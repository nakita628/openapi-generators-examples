import { Elysia, t } from 'elysia'
import {
  ApiV1AllowanceCreateRequestSerializerSchema,
  ApiV1AllowanceResponseSchema,
  ApiV1AllowanceSerializerSchema,
  ApiV1AllowancesControllerCreateBodySchema,
  ApiV1AllowancesIndexResponseSchema,
  ApiV1ApprovalActionRequestSchema,
  ApiV1ApprovalFlowCommentsParamsSchema,
  ApiV1ApprovalFlowLogsParamsSchema,
  ApiV1ApprovalFlowRouteIndexResponseParamsSchema,
  ApiV1ApprovalFlowRouteResponseSchema,
  ApiV1ApprovalFlowRouteResponseParamsSchema,
  ApiV1ApprovalFlowRoutesIndexResponseSchema,
  ApiV1BonusesEmployeePayrollStatementSerializerSchema,
  ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
  ApiV1CompaniesEmployeeSerializerSchema,
  ApiV1DeductionCreateRequestSerializerSchema,
  ApiV1DeductionResponseSchema,
  ApiV1DeductionSerializerSchema,
  ApiV1DeductionsControllerCreateBodySchema,
  ApiV1DeductionsIndexResponseSchema,
  ApiV1EmployeeCreateRequestSerializerSchema,
  ApiV1EmployeeGroupMembershipSerializerSchema,
  ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema,
  ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema,
  ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
  ApiV1EmployeeProfileCustomFieldSerializerSchema,
  ApiV1EmployeeSerializerSchema,
  ApiV1EmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
  ApiV1EmployeeYearendAdjustmentDependentSerializerSchema,
  ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema,
  ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema,
  ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentParamsSchema,
  ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
  ApiV1EmployeesAllowanceRuleSerializerSchema,
  ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema,
  ApiV1EmployeesAssignedAttendanceTagSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagSummarySchema,
  ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagSerializerSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
  ApiV1EmployeesAttendanceTagSummarySchema,
  ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
  ApiV1EmployeesBankAccountRuleSerializerSchema,
  ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
  ApiV1EmployeesBasicPayRuleSerializerSchema,
  ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
  ApiV1EmployeesControllerCreateBodySchema,
  ApiV1EmployeesControllerCreateResponseSchema,
  ApiV1EmployeesControllerShowResponseSchema,
  ApiV1EmployeesControllerUpdateBodySchema,
  ApiV1EmployeesControllerUpdateResponseSchema,
  ApiV1EmployeesDeductionRuleSerializerSchema,
  ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDeductionRulesControllerUpdateBodySchema,
  ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
  ApiV1EmployeesDependentRuleSerializerSchema,
  ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
  ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
  ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema,
  ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
  ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesIndexSerializerSchema,
  ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
  ApiV1EmployeesProfileRuleSerializerSchema,
  ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesProfileRulesControllerShowResponseSchema,
  ApiV1EmployeesProfileRulesControllerUpdateBodySchema,
  ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
  ApiV1EmployeesTimeClockSerializerSchema,
  ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
  ApiV1EmployeesTimeClocksControllerCreateBodySchema,
  ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
  ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
  ApiV1EmployeesTimeClocksControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
  ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
  ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
  ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
  ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
  ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
  ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
  ApiV1EmployeesWorkRecordHolidayMinsSchema,
  ApiV1EmployeesWorkRecordHolidayRequestSchema,
  ApiV1EmployeesWorkRecordHolidayResponseSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema,
  ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
  ApiV1EmployeesWorkRecordHolidayTypeSchema,
  ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
  ApiV1EmployeesWorkRecordSerializerSchema,
  ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
  ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
  ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
  ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema,
  ApiV1EmployeesWorkRecordSummarySerializerSchema,
  ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema,
  ApiV1EmployeesWorkRecordTimeRangeSerializerSchema,
  ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ApiV1FlowRouteStepSrializerSchema,
  ApiV1GroupCreateRequestSchema,
  ApiV1GroupCreateRequestParamsSchema,
  ApiV1GroupMembershipSerializerSchema,
  ApiV1GroupResponseSchema,
  ApiV1GroupResponseParamsSchema,
  ApiV1GroupUpdateRequestSchema,
  ApiV1GroupUpdateRequestParamsSchema,
  ApiV1GroupsIndexResponseSchema,
  ApiV1HolidaysAndHoursSerializerSchema,
  ApiV1MonthlyAttendanceCreateRequestSchema,
  ApiV1MonthlyAttendanceIndexResponseSchema,
  ApiV1MonthlyAttendanceIndexResponseParamsSchema,
  ApiV1MonthlyAttendanceResponseSchema,
  ApiV1MonthlyAttendanceResponseParamsSchema,
  ApiV1MonthlyAttendanceUpdateRequestSchema,
  ApiV1OvertimeWorkIndexResponseSchema,
  ApiV1OvertimeWorkIndexResponseParamsSchema,
  ApiV1OvertimeWorkRequestSchema,
  ApiV1OvertimeWorkResponseSchema,
  ApiV1OvertimeWorkResponseParamsSchema,
  ApiV1PaidHolidayIndexResponseSchema,
  ApiV1PaidHolidayIndexResponseParamsSchema,
  ApiV1PaidHolidayRequestSchema,
  ApiV1PaidHolidayResponseSchema,
  ApiV1PaidHolidayResponseParamsSchema,
  ApiV1PositionIndexResponseSchema,
  ApiV1PositionRequestSchema,
  ApiV1PositionRequestParamsSchema,
  ApiV1PositionResponseSchema,
  ApiV1PositionResponseParamsSchema,
  ApiV1ProfileCustomFieldGroupSerializerSchema,
  ApiV1SalariesEmployeePayrollStatementSerializerSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1UsersCompanySerializerSchema,
  ApiV1UsersMeSerializerSchema,
  ApiV1WorkTimeIndexResponseParamsSchema,
  ApiV1WorkTimeResponseParamsSchema,
  ApiV1specialHolidayIndexResponseSchema,
  ApiV1specialHolidayRequestSchema,
  ApiV1specialHolidayResponseSchema,
  LegacyApiV1EmployeesWorkRecordSerializerSchema,
  LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  LegacyApiV1PaidHolidayIndexResponseParamsSchema,
  LegacyApiV1PaidHolidayRequestSchema,
  LegacyApiV1PaidHolidayResponseParamsSchema,
  AccessDeniedErrorSchema,
  UnauthorizedErrorSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ApiV1AllowanceCreateRequestSerializer: ApiV1AllowanceCreateRequestSerializerSchema,
    ApiV1AllowanceResponse: ApiV1AllowanceResponseSchema,
    ApiV1AllowanceSerializer: ApiV1AllowanceSerializerSchema,
    ApiV1AllowancesControllerCreateBody: ApiV1AllowancesControllerCreateBodySchema,
    ApiV1AllowancesIndexResponse: ApiV1AllowancesIndexResponseSchema,
    ApiV1ApprovalActionRequest: ApiV1ApprovalActionRequestSchema,
    ApiV1ApprovalFlowCommentsParams: ApiV1ApprovalFlowCommentsParamsSchema,
    ApiV1ApprovalFlowLogsParams: ApiV1ApprovalFlowLogsParamsSchema,
    ApiV1ApprovalFlowRouteIndexResponseParams: ApiV1ApprovalFlowRouteIndexResponseParamsSchema,
    ApiV1ApprovalFlowRouteResponse: ApiV1ApprovalFlowRouteResponseSchema,
    ApiV1ApprovalFlowRouteResponseParams: ApiV1ApprovalFlowRouteResponseParamsSchema,
    ApiV1ApprovalFlowRoutesIndexResponse: ApiV1ApprovalFlowRoutesIndexResponseSchema,
    ApiV1BonusesEmployeePayrollStatementSerializer:
      ApiV1BonusesEmployeePayrollStatementSerializerSchema,
    ApiV1BonusesEmployeePayrollStatementsControllerShowResponse:
      ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
    ApiV1BonusesEmployeePayrollStatementsIndexSerializer:
      ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
    ApiV1CompaniesEmployeeSerializer: ApiV1CompaniesEmployeeSerializerSchema,
    ApiV1DeductionCreateRequestSerializer: ApiV1DeductionCreateRequestSerializerSchema,
    ApiV1DeductionResponse: ApiV1DeductionResponseSchema,
    ApiV1DeductionSerializer: ApiV1DeductionSerializerSchema,
    ApiV1DeductionsControllerCreateBody: ApiV1DeductionsControllerCreateBodySchema,
    ApiV1DeductionsIndexResponse: ApiV1DeductionsIndexResponseSchema,
    ApiV1EmployeeCreateRequestSerializer: ApiV1EmployeeCreateRequestSerializerSchema,
    ApiV1EmployeeGroupMembershipSerializer: ApiV1EmployeeGroupMembershipSerializerSchema,
    ApiV1EmployeeGroupMembershipsIndexSerializer:
      ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
    ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializer:
      ApiV1EmployeePayrollStatementsEmployeeAttendanceItemSerializerSchema,
    ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializer:
      ApiV1EmployeePayrollStatementsEmployeeOvertimePayItemSerializerSchema,
    ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializer:
      ApiV1EmployeePayrollStatementsEmployeePayrollStatementItemSerializerSchema,
    ApiV1EmployeeProfileCustomFieldSerializer: ApiV1EmployeeProfileCustomFieldSerializerSchema,
    ApiV1EmployeeSerializer: ApiV1EmployeeSerializerSchema,
    ApiV1EmployeeUpdateRequestSerializer: ApiV1EmployeeUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentControllerIndexResponse:
      ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerShowResponse:
      ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody:
      ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
    ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse:
      ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
    ApiV1EmployeeYearendAdjustmentDependentSerializer:
      ApiV1EmployeeYearendAdjustmentDependentSerializerSchema,
    ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentEmployeeSerializer:
      ApiV1EmployeeYearendAdjustmentEmployeeSerializerSchema,
    ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentHousingLoanSerializer:
      ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
    ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentInsuranceSerializer:
      ApiV1EmployeeYearendAdjustmentInsuranceSerializerSchema,
    ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentParams: ApiV1EmployeeYearendAdjustmentParamsSchema,
    ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializer:
      ApiV1EmployeeYearendAdjustmentPayrollAndBonusSerializerSchema,
    ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
    ApiV1EmployeeYearendAdjustmentPreviousJobSerializer:
      ApiV1EmployeeYearendAdjustmentPreviousJobSerializerSchema,
    ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializer:
      ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
    ApiV1EmployeesAllowanceRuleSerializer: ApiV1EmployeesAllowanceRuleSerializerSchema,
    ApiV1EmployeesAssignedAttendanceMinsTagSerializer:
      ApiV1EmployeesAssignedAttendanceMinsTagSerializerSchema,
    ApiV1EmployeesAssignedAttendanceTagSerializer:
      ApiV1EmployeesAssignedAttendanceTagSerializerSchema,
    ApiV1EmployeesAttendanceMinsTagSerializer: ApiV1EmployeesAttendanceMinsTagSerializerSchema,
    ApiV1EmployeesAttendanceMinsTagSummary: ApiV1EmployeesAttendanceMinsTagSummarySchema,
    ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializer:
      ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
    ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializer:
      ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema,
    ApiV1EmployeesAttendanceTagSerializer: ApiV1EmployeesAttendanceTagSerializerSchema,
    ApiV1EmployeesAttendanceTagSummariesControllerShowResponse:
      ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
    ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody:
      ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema,
    ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse:
      ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
    ApiV1EmployeesAttendanceTagSummary: ApiV1EmployeesAttendanceTagSummarySchema,
    ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializer:
      ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema,
    ApiV1EmployeesAttendanceTagUpdateRequestSerializer:
      ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema,
    ApiV1EmployeesAttendanceTagsControllerIndexResponse:
      ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
    ApiV1EmployeesAttendanceTagsControllerShowResponse:
      ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
    ApiV1EmployeesAttendanceTagsControllerUpdateBody:
      ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema,
    ApiV1EmployeesAttendanceTagsControllerUpdateResponse:
      ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
    ApiV1EmployeesBankAccountRuleSerializer: ApiV1EmployeesBankAccountRuleSerializerSchema,
    ApiV1EmployeesBankAccountRuleUpdateRequestSerializer:
      ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesBankAccountRulesControllerShowResponse:
      ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
    ApiV1EmployeesBankAccountRulesControllerUpdateBody:
      ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema,
    ApiV1EmployeesBankAccountRulesControllerUpdateResponse:
      ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
    ApiV1EmployeesBasicPayRuleSerializer: ApiV1EmployeesBasicPayRuleSerializerSchema,
    ApiV1EmployeesBasicPayRuleUpdateRequestSerializer:
      ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesBasicPayRulesControllerShowResponse:
      ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
    ApiV1EmployeesBasicPayRulesControllerUpdateBody:
      ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema,
    ApiV1EmployeesBasicPayRulesControllerUpdateResponse:
      ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
    ApiV1EmployeesControllerCreateBody: ApiV1EmployeesControllerCreateBodySchema,
    ApiV1EmployeesControllerCreateResponse: ApiV1EmployeesControllerCreateResponseSchema,
    ApiV1EmployeesControllerShowResponse: ApiV1EmployeesControllerShowResponseSchema,
    ApiV1EmployeesControllerUpdateBody: ApiV1EmployeesControllerUpdateBodySchema,
    ApiV1EmployeesControllerUpdateResponse: ApiV1EmployeesControllerUpdateResponseSchema,
    ApiV1EmployeesDeductionRuleSerializer: ApiV1EmployeesDeductionRuleSerializerSchema,
    ApiV1EmployeesDeductionRuleUpdateRequestSerializer:
      ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesDeductionRulesControllerUpdateBody:
      ApiV1EmployeesDeductionRulesControllerUpdateBodySchema,
    ApiV1EmployeesDeductionRulesControllerUpdateResponse:
      ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
    ApiV1EmployeesDependentRuleSerializer: ApiV1EmployeesDependentRuleSerializerSchema,
    ApiV1EmployeesDependentRuleUpdateRequestSerializer:
      ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesDependentRulesControllerBulkUpdateBody:
      ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema,
    ApiV1EmployeesDependentRulesControllerBulkUpdateResponse:
      ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
    ApiV1EmployeesDependentRulesControllerIndexResponse:
      ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
    ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializer:
      ApiV1EmployeesEmployeeMultiHourlyWageWorkRecordSummarySerializerSchema,
    ApiV1EmployeesGroupMembershipsIndexSerializer:
      ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
    ApiV1EmployeesHealthInsuranceRuleSerializer: ApiV1EmployeesHealthInsuranceRuleSerializerSchema,
    ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializer:
      ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesHealthInsuranceRulesControllerShowResponse:
      ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
    ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody:
      ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema,
    ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse:
      ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
    ApiV1EmployeesIndexSerializer: ApiV1EmployeesIndexSerializerSchema,
    ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse:
      ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
    ApiV1EmployeesProfileRuleSerializer: ApiV1EmployeesProfileRuleSerializerSchema,
    ApiV1EmployeesProfileRuleUpdateRequestSerializer:
      ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesProfileRulesControllerShowResponse:
      ApiV1EmployeesProfileRulesControllerShowResponseSchema,
    ApiV1EmployeesProfileRulesControllerUpdateBody:
      ApiV1EmployeesProfileRulesControllerUpdateBodySchema,
    ApiV1EmployeesProfileRulesControllerUpdateResponse:
      ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
    ApiV1EmployeesTimeClockSerializer: ApiV1EmployeesTimeClockSerializerSchema,
    ApiV1EmployeesTimeClocksControllerAvailableTypesResponse:
      ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
    ApiV1EmployeesTimeClocksControllerCreateBody:
      ApiV1EmployeesTimeClocksControllerCreateBodySchema,
    ApiV1EmployeesTimeClocksControllerCreateResponse:
      ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
    ApiV1EmployeesTimeClocksControllerIndexResponse:
      ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
    ApiV1EmployeesTimeClocksControllerShowResponse:
      ApiV1EmployeesTimeClocksControllerShowResponseSchema,
    ApiV1EmployeesWelfarePensionInsuranceRuleSerializer:
      ApiV1EmployeesWelfarePensionInsuranceRuleSerializerSchema,
    ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializer:
      ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse:
      ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody:
      ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
    ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse:
      ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
    ApiV1EmployeesWorkRecordAnnualPaidHolidayRequest:
      ApiV1EmployeesWorkRecordAnnualPaidHolidayRequestSchema,
    ApiV1EmployeesWorkRecordAnnualPaidHolidayResponse:
      ApiV1EmployeesWorkRecordAnnualPaidHolidayResponseSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidayRequest:
      ApiV1EmployeesWorkRecordCompensatoryHolidayRequestSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidayResponse:
      ApiV1EmployeesWorkRecordCompensatoryHolidayResponseSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDate:
      ApiV1EmployeesWorkRecordCompensatoryHolidaySourceDateSchema,
    ApiV1EmployeesWorkRecordCompensatoryHolidayType:
      ApiV1EmployeesWorkRecordCompensatoryHolidayTypeSchema,
    ApiV1EmployeesWorkRecordHolidayMins: ApiV1EmployeesWorkRecordHolidayMinsSchema,
    ApiV1EmployeesWorkRecordHolidayRequest: ApiV1EmployeesWorkRecordHolidayRequestSchema,
    ApiV1EmployeesWorkRecordHolidayResponse: ApiV1EmployeesWorkRecordHolidayResponseSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRangeRequest:
      ApiV1EmployeesWorkRecordHolidayTimeRangeRequestSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRangeResponse:
      ApiV1EmployeesWorkRecordHolidayTimeRangeResponseSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRangesRequest:
      ApiV1EmployeesWorkRecordHolidayTimeRangesRequestSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRangesResponse:
      ApiV1EmployeesWorkRecordHolidayTimeRangesResponseSchema,
    ApiV1EmployeesWorkRecordHolidayTimeRequestFields:
      ApiV1EmployeesWorkRecordHolidayTimeRequestFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayTimeResponseFields:
      ApiV1EmployeesWorkRecordHolidayTimeResponseFieldsSchema,
    ApiV1EmployeesWorkRecordHolidayType: ApiV1EmployeesWorkRecordHolidayTypeSchema,
    ApiV1EmployeesWorkRecordHolidayTypeFields: ApiV1EmployeesWorkRecordHolidayTypeFieldsSchema,
    ApiV1EmployeesWorkRecordSerializer: ApiV1EmployeesWorkRecordSerializerSchema,
    ApiV1EmployeesWorkRecordSpecialHolidayRequest:
      ApiV1EmployeesWorkRecordSpecialHolidayRequestSchema,
    ApiV1EmployeesWorkRecordSpecialHolidayResponse:
      ApiV1EmployeesWorkRecordSpecialHolidayResponseSchema,
    ApiV1EmployeesWorkRecordSpecialHolidaySettingId:
      ApiV1EmployeesWorkRecordSpecialHolidaySettingIdSchema,
    ApiV1EmployeesWorkRecordSummaryControllerUpdateBody:
      ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema,
    ApiV1EmployeesWorkRecordSummarySerializer: ApiV1EmployeesWorkRecordSummarySerializerSchema,
    ApiV1EmployeesWorkRecordTimeRangeResponseSerializer:
      ApiV1EmployeesWorkRecordTimeRangeResponseSerializerSchema,
    ApiV1EmployeesWorkRecordTimeRangeSerializer: ApiV1EmployeesWorkRecordTimeRangeSerializerSchema,
    ApiV1EmployeesWorkRecordsControllerUpdateBody:
      ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    ApiV1FlowRouteStepSrializer: ApiV1FlowRouteStepSrializerSchema,
    ApiV1GroupCreateRequest: ApiV1GroupCreateRequestSchema,
    ApiV1GroupCreateRequestParams: ApiV1GroupCreateRequestParamsSchema,
    ApiV1GroupMembershipSerializer: ApiV1GroupMembershipSerializerSchema,
    ApiV1GroupResponse: ApiV1GroupResponseSchema,
    ApiV1GroupResponseParams: ApiV1GroupResponseParamsSchema,
    ApiV1GroupUpdateRequest: ApiV1GroupUpdateRequestSchema,
    ApiV1GroupUpdateRequestParams: ApiV1GroupUpdateRequestParamsSchema,
    ApiV1GroupsIndexResponse: ApiV1GroupsIndexResponseSchema,
    ApiV1HolidaysAndHoursSerializer: ApiV1HolidaysAndHoursSerializerSchema,
    ApiV1MonthlyAttendanceCreateRequest: ApiV1MonthlyAttendanceCreateRequestSchema,
    ApiV1MonthlyAttendanceIndexResponse: ApiV1MonthlyAttendanceIndexResponseSchema,
    ApiV1MonthlyAttendanceIndexResponseParams: ApiV1MonthlyAttendanceIndexResponseParamsSchema,
    ApiV1MonthlyAttendanceResponse: ApiV1MonthlyAttendanceResponseSchema,
    ApiV1MonthlyAttendanceResponseParams: ApiV1MonthlyAttendanceResponseParamsSchema,
    ApiV1MonthlyAttendanceUpdateRequest: ApiV1MonthlyAttendanceUpdateRequestSchema,
    ApiV1OvertimeWorkIndexResponse: ApiV1OvertimeWorkIndexResponseSchema,
    ApiV1OvertimeWorkIndexResponseParams: ApiV1OvertimeWorkIndexResponseParamsSchema,
    ApiV1OvertimeWorkRequest: ApiV1OvertimeWorkRequestSchema,
    ApiV1OvertimeWorkResponse: ApiV1OvertimeWorkResponseSchema,
    ApiV1OvertimeWorkResponseParams: ApiV1OvertimeWorkResponseParamsSchema,
    ApiV1PaidHolidayIndexResponse: ApiV1PaidHolidayIndexResponseSchema,
    ApiV1PaidHolidayIndexResponseParams: ApiV1PaidHolidayIndexResponseParamsSchema,
    ApiV1PaidHolidayRequest: ApiV1PaidHolidayRequestSchema,
    ApiV1PaidHolidayResponse: ApiV1PaidHolidayResponseSchema,
    ApiV1PaidHolidayResponseParams: ApiV1PaidHolidayResponseParamsSchema,
    ApiV1PositionIndexResponse: ApiV1PositionIndexResponseSchema,
    ApiV1PositionRequest: ApiV1PositionRequestSchema,
    ApiV1PositionRequestParams: ApiV1PositionRequestParamsSchema,
    ApiV1PositionResponse: ApiV1PositionResponseSchema,
    ApiV1PositionResponseParams: ApiV1PositionResponseParamsSchema,
    ApiV1ProfileCustomFieldGroupSerializer: ApiV1ProfileCustomFieldGroupSerializerSchema,
    ApiV1SalariesEmployeePayrollStatementSerializer:
      ApiV1SalariesEmployeePayrollStatementSerializerSchema,
    ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse:
      ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
    ApiV1SalariesEmployeePayrollStatementsControllerShowResponse:
      ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
    ApiV1UsersCompanySerializer: ApiV1UsersCompanySerializerSchema,
    ApiV1UsersMeSerializer: ApiV1UsersMeSerializerSchema,
    ApiV1WorkTimeIndexResponseParams: ApiV1WorkTimeIndexResponseParamsSchema,
    ApiV1WorkTimeResponseParams: ApiV1WorkTimeResponseParamsSchema,
    ApiV1specialHolidayIndexResponse: ApiV1specialHolidayIndexResponseSchema,
    ApiV1specialHolidayRequest: ApiV1specialHolidayRequestSchema,
    ApiV1specialHolidayResponse: ApiV1specialHolidayResponseSchema,
    LegacyApiV1EmployeesWorkRecordSerializer: LegacyApiV1EmployeesWorkRecordSerializerSchema,
    LegacyApiV1EmployeesWorkRecordsControllerUpdateBody:
      LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
    LegacyApiV1PaidHolidayIndexResponseParams: LegacyApiV1PaidHolidayIndexResponseParamsSchema,
    LegacyApiV1PaidHolidayRequest: LegacyApiV1PaidHolidayRequestSchema,
    LegacyApiV1PaidHolidayResponseParams: LegacyApiV1PaidHolidayResponseParamsSchema,
    AccessDeniedError: AccessDeniedErrorSchema,
    UnauthorizedError: UnauthorizedErrorSchema,
  })
  .get('/api/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ApiV1UsersMeSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['ログインユーザー'],
      summary: 'ログインユーザーの取得',
      description:
        '<h2 id="">概要</h2>\n<p>このリクエストの認可セッションにおけるログインユーザーの情報を返します。</p>\n<p>freee人事労務では一人のログインユーザーを複数の事業所に関連付けられるため、このユーザーと関連のあるすべての事業所の情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>他のAPIのパラメータとしてcompany_idが求められる場合は、このAPIで取得したcompany_idを使用します。</li>\n  <li>給与計算対象外の従業員のemployee_idとdisplay_nameは取得できません。</li>\n</ul>',
      operationId: 'get_users_me',
    },
  })
  .get('/api/v1/companies/:company_id/employees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_company_employeesParams,
    query: ApiModel.get_company_employeesQuery,
    response: {
      200: ApiModel.get_company_employeesResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '全期間の従業員一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>退職ユーザーも含めて取得可能です。</li>\n</ul>',
      operationId: 'get_company_employees',
    },
  })
  .get('/api/v1/employees', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_employeesQuery,
    response: {
      200: 'ApiV1EmployeesIndexSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '従業員一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した対象年月に事業所に所属する従業員をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した年月に退職済みユーザーは取得できません。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n</ul>',
      operationId: 'get_employees',
    },
  })
  .post('/api/v1/employees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1EmployeesControllerCreateBody',
    response: {
      201: 'ApiV1EmployeesControllerCreateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '従業員の作成',
      description:
        '<h2 id="">概要</h2>\n<p>従業員を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_employee',
    },
  })
  .get('/api/v1/employees/:employee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employeeParams,
    query: ApiModel.get_employeeQuery,
    response: {
      200: 'ApiV1EmployeesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '従業員の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定したIDの従業員を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した年月に退職済みユーザーは取得できません。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n</ul>',
      operationId: 'get_employee',
    },
  })
  .put('/api/v1/employees/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employeeParams,
    body: 'ApiV1EmployeesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '従業員の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_employee',
    },
  })
  .delete('/api/v1/employees/:employee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_employeeParams,
    query: ApiModel.destroy_employeeQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員'],
      summary: '従業員の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定したIDの従業員を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee',
    },
  })
  .get('/api/v1/employees/:employee_id/profile_rule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_profile_ruleParams,
    query: ApiModel.get_employee_profile_ruleQuery,
    response: {
      200: 'ApiV1EmployeesProfileRulesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の姓名・住所など'],
      summary: '従業員の姓名・住所などの取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の姓名などの情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、給与計算対象外の従業員には非対応です。employee_idに給与計算対象外の従業員IDを指定した場合、本APIを利用できません。</li>\n</ul>',
      operationId: 'get_employee_profile_rule',
    },
  })
  .put('/api/v1/employees/:employee_id/profile_rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_profile_ruleParams,
    body: 'ApiV1EmployeesProfileRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesProfileRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の姓名・住所など'],
      summary: '従業員の姓名・住所などの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の姓名・住所などを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、給与計算対象外の従業員には非対応です。employee_idに給与計算対象外の従業員IDを指定した場合、本APIを利用できません。</li>\n</ul>',
      operationId: 'update_employee_profile_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/health_insurance_rule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_health_insurance_ruleParams,
    query: ApiModel.get_employee_health_insurance_ruleQuery,
    response: {
      200: 'ApiV1EmployeesHealthInsuranceRulesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の健康保険'],
      summary: '従業員の健康保険の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の健康保険情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'get_employee_health_insurance_rule',
    },
  })
  .put('/api/v1/employees/:employee_id/health_insurance_rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_health_insurance_ruleParams,
    body: 'ApiV1EmployeesHealthInsuranceRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の健康保険'],
      summary: '従業員の健康保険の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の健康保険情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の計算方法と保険料の更新はできません。</li>\n</ul>',
      operationId: 'update_employee_health_insurance_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/welfare_pension_insurance_rule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_welfare_pension_insurance_ruleParams,
    query: ApiModel.get_employee_welfare_pension_insurance_ruleQuery,
    response: {
      200: 'ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の厚生年金保険'],
      summary: '従業員の厚生年金保険の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の厚生年金保険情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の厚生年金保険料の計算方法が自動計算の場合、給与計算時の厚生年金保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'get_employee_welfare_pension_insurance_rule',
    },
  })
  .put('/api/v1/employees/:employee_id/welfare_pension_insurance_rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_welfare_pension_insurance_ruleParams,
    body: 'ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の厚生年金保険'],
      summary: '従業員の厚生年金保険の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の厚生年金保険情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の厚生年金保険料の計算方法が自動計算の場合、給与計算時の厚生年金保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'update_employee_welfare_pension_insurance_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/dependent_rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_dependent_rulesParams,
    query: ApiModel.get_employee_dependent_rulesQuery,
    response: {
      200: 'ApiV1EmployeesDependentRulesControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の家族情報'],
      summary: '従業員の家族情報の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の家族情報を返します。</p>',
      operationId: 'get_employee_dependent_rules',
    },
  })
  .put('/api/v1/employees/:employee_id/dependent_rules/bulk_update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulk_update_employee_dependent_rulesParams,
    body: 'ApiV1EmployeesDependentRulesControllerBulkUpdateBody',
    response: {
      200: 'ApiV1EmployeesDependentRulesControllerBulkUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の家族情報'],
      summary: '従業員の家族情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の家族情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>idがない場合は新規作成、destroyがtrueの場合は削除になります。</li>\n  <li>residence_type=live_in: 同居の場合、以下のパラメータに指定した値はWebに反映されません。</li>\n  <ul>\n    <li>zipcode1</li>\n    <li>zipcode2</li>\n    <li>prefecture_code</li>\n    <li>address</li>\n    <li>address_kana</li>\n    <li>annual_remittance_amount</li>\n  </ul>\n  <li>residence_type=non_resident: 別居(国外)の場合、以下のパラメータに指定した値はWebに反映されません。</li>\n  <ul>\n    <li>prefecture_code</li>\n  </ul>\n</ul>',
      operationId: 'bulk_update_employee_dependent_rules',
    },
  })
  .get('/api/v1/employees/:employee_id/bank_account_rule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_bank_account_ruleParams,
    query: ApiModel.get_employee_bank_account_ruleQuery,
    response: {
      200: 'ApiV1EmployeesBankAccountRulesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の銀行口座'],
      summary: '従業員の銀行口座の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の銀行口座情報を返します。</p>',
      operationId: 'get_employee_bank_account_rule',
    },
  })
  .put('/api/v1/employees/:employee_id/bank_account_rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_bank_account_ruleParams,
    body: 'ApiV1EmployeesBankAccountRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesBankAccountRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の銀行口座'],
      summary: '従業員の銀行口座の更新',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員の銀行口座1の情報を更新します。</p>',
      operationId: 'update_employee_bank_account_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/basic_pay_rule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_basic_pay_ruleParams,
    query: ApiModel.get_employee_basic_pay_ruleQuery,
    response: {
      200: 'ApiV1EmployeesBasicPayRulesControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の基本給'],
      summary: '従業員の基本給の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の基本給情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_basic_pay_rule',
    },
  })
  .put('/api/v1/employees/:employee_id/basic_pay_rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_basic_pay_ruleParams,
    body: 'ApiV1EmployeesBasicPayRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesBasicPayRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の基本給'],
      summary: '従業員の基本給の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の基本給情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_employee_basic_pay_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/allowance_rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_allowance_rulesParams,
    query: ApiModel.get_employee_allowance_rulesQuery,
    response: {
      200: ApiModel.get_employee_allowance_rulesResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員手当'],
      summary: '従業員の手当情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_allowance_rules',
    },
  })
  .put('/api/v1/employees/:employee_id/allowance_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_allowance_rulesParams,
    body: ApiModel.update_employee_allowance_rulesBody,
    response: {
      200: ApiModel.update_employee_allowance_rulesResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員手当'],
      summary: '従業員の手当情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>賞与に紐づく手当（frequency=bonus）の場合、対象年月に賞与情報が登録されている必要があります。</li>\n</ul>',
      operationId: 'update_employee_allowance_rules',
    },
  })
  .delete('/api/v1/employees/:employee_id/allowance_rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_employee_allowance_ruleParams,
    query: ApiModel.destroy_employee_allowance_ruleQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員手当'],
      summary: '従業員の手当情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee_allowance_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/deduction_rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_deduction_rulesParams,
    query: ApiModel.get_employee_deduction_rulesQuery,
    response: {
      200: ApiModel.get_employee_deduction_rulesResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員控除'],
      summary: '従業員の控除情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_deduction_rules',
    },
  })
  .put('/api/v1/employees/:employee_id/deduction_rules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_deduction_rulesParams,
    query: ApiModel.update_employee_deduction_rulesQuery,
    body: 'ApiV1EmployeesDeductionRulesControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesDeductionRulesControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員控除'],
      summary: '従業員の控除情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>賞与に紐づく控除（frequency=bonus）の場合、対象年月に賞与情報が登録されている必要があります。</li>\n</ul>',
      operationId: 'update_employee_deduction_rules',
    },
  })
  .delete('/api/v1/employees/:employee_id/deduction_rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_employee_deduction_ruleParams,
    query: ApiModel.destroy_employee_deduction_ruleQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員控除'],
      summary: '従業員の控除情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee_deduction_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/profile_custom_fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_profile_custom_fields_ruleParams,
    query: ApiModel.get_employee_profile_custom_fields_ruleQuery,
    response: {
      200: 'ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['従業員のカスタム項目'],
      summary: '従業員のカスタム項目の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付のカスタム項目情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定年月に在籍していない従業員および給与計算対象外の従業員ではデータが存在しないため、空の配列が返ります。</li>\n</ul>',
      operationId: 'get_employee_profile_custom_fields_rule',
    },
  })
  .get('/api/v1/employees/:employee_id/work_records/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_work_recordParams,
    query: ApiModel.get_employee_work_recordQuery,
    response: {
      200: ApiModel.get_employee_work_recordResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠'],
      summary: '勤怠の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠情報を返します。</p>',
      operationId: 'get_employee_work_record',
    },
  })
  .put('/api/v1/employees/:employee_id/work_records/:date', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employee_work_recordParams,
    body: ApiModel.update_employee_work_recordBody,
    response: {
      200: 'ApiV1EmployeesWorkRecordSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠'],
      summary: '勤怠の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の勤怠情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>振替出勤・振替休日・代休出勤・代休の登録はAPIでは行うことができません。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>出勤日について出退勤時刻および休憩時間を更新する場合は以下のようなパラメータをリクエストします。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2017-05-25 12:00:00",\n            "clock_out_at": "2017-05-25 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>勤務パターンや既定の所定労働時間を変更する場合は use_default_work_pattern に false を指定するとともに、各設定を上書きするパラメータをリクエストします。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2017-05-25 12:00:00",\n            "clock_out_at": "2017-05-25 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "day_pattern": "normal_day",\n        "normal_work_clock_in_at": "2017-05-25 11:00:00",\n        "normal_work_clock_out_at": "2017-12-20 20:00:00",\n        "normal_work_mins": 0,\n        "use_default_work_pattern": false\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について半休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "paid_holidays": [\n          {\n            "type": "half"\n            "mins": 240\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について午前休または午後休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 16:00:00",\n            "clock_out_at": "2023-12-22 16:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 14:00:00",\n        "clock_out_at": "2023-12-22 18:00:00",\n        "paid_holidays": [\n          {\n            "type": "morning_off"\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について半日単位の年次有給休暇と時間単位の年次有給休暇を同日に取得する場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 16:00:00",\n            "clock_out_at": "2023-12-22 16:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 14:00:00",\n        "clock_out_at": "2023-12-22 18:00:00",\n        "paid_holidays": [\n          {\n            "type": "half",\n            "mins": 240\n          },\n          {\n            "type": "hourly",\n            "mins": 120\n          },\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について全休の場合は以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday (全休の場合1.0を指定します)</li>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "special_holiday": 1.0\n        "special_holiday_setting_id": 1\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について時間休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n      <li>hourly_special_holiday_mins (時間休により計上される所定労働時間を分で指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "special_holiday_setting_id": 1,\n        "hourly_special_holiday_mins": 120\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について午前休または午後休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n      <li>half_holiday_type (morning_off または afternoon_off を指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 12:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 09:00:00",\n        "clock_out_at": "2023-12-22 13:00:00",\n        "special_holiday_setting_id": 1,\n        "half_holiday_type": "afternoon_off"\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>欠勤を付ける場合は company_idとis_absence 以外のパラメータは必要ありません。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "is_absence": true\n      }\n      </code>\n    </pre>\n  </li>\n\n</ul>',
      operationId: 'update_employee_work_record',
    },
  })
  .delete('/api/v1/employees/:employee_id/work_records/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_employee_work_recordParams,
    query: ApiModel.destroy_employee_work_recordQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠'],
      summary: '勤怠の削除',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員の勤怠情報を削除します。</p>',
      operationId: 'destroy_employee_work_record',
    },
  })
  .get(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.get_employee_work_record_summaryParams,
      query: ApiModel.get_employee_work_record_summaryQuery,
      response: {
        200: 'ApiV1EmployeesWorkRecordSummarySerializer',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        500: t.Void(),
      },
      detail: {
        tags: ['勤怠情報サマリ'],
        summary: '勤怠情報月次サマリの取得',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員、月の勤怠情報のサマリを返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>work_recordsオプションにtrueを指定することで、明細となる日次の勤怠情報もあわせて返却します。</li>\n</ul>',
        operationId: 'get_employee_work_record_summary',
      },
    },
  )
  .put(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.update_employee_work_record_summaryParams,
      body: 'ApiV1EmployeesWorkRecordSummaryControllerUpdateBody',
      response: {
        200: 'ApiV1EmployeesWorkRecordSummarySerializer',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        500: t.Void(),
      },
      detail: {
        tags: ['勤怠情報サマリ'],
        summary: '勤怠情報月次サマリの更新',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員、月の勤怠情報のサマリを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>日毎の勤怠の更新はこのAPIではできません。日毎の勤怠の操作には勤怠APIを使用して下さい。</li>\n  <li>勤怠データが存在しない場合は新規作成、既に存在する場合は上書き更新されます。</li>\n  <li>値が設定された項目のみ更新されます。値が設定されなかった場合は自動的に0が設定されます。</li>\n</ul>',
        operationId: 'update_employee_work_record_summary',
      },
    },
  )
  .get('/api/v1/employees/:employee_id/time_clocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_time_clocksParams,
    query: ApiModel.get_employee_time_clocksQuery,
    response: {
      200: 'ApiV1EmployeesTimeClocksControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻一覧の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・期間の打刻情報を返します。</p>',
      operationId: 'get_employee_time_clocks',
    },
  })
  .post('/api/v1/employees/:employee_id/time_clocks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.create_employee_time_clockParams,
    body: 'ApiV1EmployeesTimeClocksControllerCreateBody',
    response: {
      201: 'ApiV1EmployeesTimeClocksControllerCreateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻の登録',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の打刻情報を登録します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>休憩開始の連続や退勤のみなど、整合性の取れていない打刻は登録できません。\n打刻可能種別の取得APIを呼ぶことで、その従業員がその時点で登録可能な打刻種別が取得できます。</li>\n\n  <li>出勤の打刻は</li>\n  <ul>\n    <li>前日の出勤時刻から24時間以内の場合、前日の退勤打刻が必須です。</li>\n    <li> 前日の出勤時刻から24時間経過している場合は、前日の退勤打刻がなくとも出勤打刻を登録することができます。</li>\n  </ul>\n\n  <li>退勤の打刻は</li>\n  <ul>\n    <li><a href=\\"https://support.freee.co.jp/hc/ja/articles/900004490226-%E5%8B%A4%E6%80%A0%E5%9F%BA%E6%9C%AC%E8%A8%AD%E5%AE%9A%E3%82%92%E8%A1%8C%E3%81%86#h_01EYPYTR9HZ7YB8V5F18VMD1BT"target=\\"_blank\\">『退勤を自動打刻する』</a>の設定を使用している場合は、出勤打刻から24時間経過しても退勤打刻がない場合に、退勤打刻が自動で登録されます。</li>\n    <li>すでに登録されている退勤打刻よりも後の時刻であれば上書き登録することができます。</li>\n  </ul>\n\n  <li>打刻が日をまたぐ場合は、base_date(打刻日)に前日の日付を指定してください。</li>\n\n  <li>datetime(打刻日時)を指定できるのは管理者の権限を持ったユーザーのみです。</li>\n</ul>',
      operationId: 'create_employee_time_clock',
    },
  })
  .get('/api/v1/employees/:employee_id/time_clocks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_time_clockParams,
    query: ApiModel.get_employee_time_clockQuery,
    response: {
      200: 'ApiV1EmployeesTimeClocksControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・指定した打刻の詳細情報を返します。</p>',
      operationId: 'get_employee_time_clock',
    },
  })
  .get('/api/v1/employees/:employee_id/time_clocks/available_types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_time_clocks_available_typesParams,
    query: ApiModel.get_employee_time_clocks_available_typesQuery,
    response: {
      200: 'ApiV1EmployeesTimeClocksControllerAvailableTypesResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻可能種別の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の打刻可能種別と打刻基準日を返します。</p>\n<p>例: すでに出勤した状態だと、休憩開始、退勤が配列で返ります。</p>',
      operationId: 'get_employee_time_clocks_available_types',
    },
  })
  .get('/api/v1/employees/:employee_id/special_holidays', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employees_special_holidaysParams,
    query: ApiModel.get_employees_special_holidaysQuery,
    response: {
      200: ApiModel.get_employees_special_holidaysResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['従業員の特別休暇'],
      summary: '従業員の特別休暇一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員に付与された特別休暇情報をリストで返します。</p>',
      operationId: 'get_employees_special_holidays',
    },
  })
  .get(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.get_employees_attendance_tag_summariesParams,
      query: ApiModel.get_employees_attendance_tag_summariesQuery,
      response: {
        200: 'ApiV1EmployeesAttendanceTagSummariesControllerShowResponse',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['勤怠タグサマリ'],
        summary: '勤怠タグ月次サマリの取得',
        description:
          '<h2 id="">概要</h2>\n<p>\n  指定した従業員・年月の勤怠タグサマリの一覧を返します。<br />\n  年月は給与支払い月を指定してください。\n</p>',
        operationId: 'get_employees_attendance_tag_summaries',
      },
    },
  )
  .put(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.update_employees_attendance_tag_summariesParams,
      body: 'ApiV1EmployeesAttendanceTagSummariesControllerUpdateBody',
      response: {
        200: 'ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponse',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['勤怠タグサマリ'],
        summary: '勤怠タグ月次サマリの更新',
        description:
          '<h2 id="">概要</h2>\n<p>\n  指定した従業員・年月の勤怠タグサマリを更新します。<br />\n  年月は給与支払い月を指定してください。\n</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した従業員・年月の勤怠タグサマリが存在する場合は、上書き更新されます。</li>\n  <li>指定がなかった勤怠タグは自動的に0が設定されます。</li>\n</ul>',
        operationId: 'update_employees_attendance_tag_summaries',
      },
    },
  )
  .get('/api/v1/employees/:employee_id/attendance_tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employees_attendance_tagsParams,
    query: ApiModel.get_employees_attendance_tagsQuery,
    response: {
      200: 'ApiV1EmployeesAttendanceTagsControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠タグ'],
      summary: '勤怠タグ一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の利用可能な勤怠タグの一覧を返します。</p>',
      operationId: 'get_employees_attendance_tags',
    },
  })
  .get('/api/v1/employees/:employee_id/attendance_tags/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employees_attendance_tags_by_dateParams,
    query: ApiModel.get_employees_attendance_tags_by_dateQuery,
    response: {
      200: 'ApiV1EmployeesAttendanceTagsControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠タグ'],
      summary: '勤怠タグと利用回数の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠タグと利用回数の一覧を返します。</p>',
      operationId: 'get_employees_attendance_tags_by_date',
    },
  })
  .put('/api/v1/employees/:employee_id/attendance_tags/:date', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_employees_attendance_tagsParams,
    body: 'ApiV1EmployeesAttendanceTagsControllerUpdateBody',
    response: {
      200: 'ApiV1EmployeesAttendanceTagsControllerUpdateResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤怠タグ'],
      summary: '勤怠タグの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠タグを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した従業員・日付の勤怠タグが存在する場合は、上書き更新されます。</li>\n  <li>指定がなかった勤怠タグは削除されます。</li>\n</ul>',
      operationId: 'update_employees_attendance_tags',
    },
  })
  .get('/api/v1/salaries/employee_payroll_statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_salaries_employee_payroll_statementsQuery,
    response: {
      200: 'ApiV1SalariesEmployeePayrollStatementsControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['給与明細'],
      summary: '給与明細一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員の給与明細をリストで返します。</p>\n<p>指定した年月に支払いのある給与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>複数時給を設定している場合はpaymentsに内訳が返されます。</li>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>給与計算中の場合は、各パラメータはnullおよび空配列が返ります。</li>\n</ul>',
      operationId: 'get_salaries_employee_payroll_statements',
    },
  })
  .get('/api/v1/salaries/employee_payroll_statements/:employee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_salaries_employee_payroll_statementParams,
    query: ApiModel.get_salaries_employee_payroll_statementQuery,
    response: {
      200: 'ApiV1SalariesEmployeePayrollStatementsControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['給与明細'],
      summary: '給与明細の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員ID、年月の給与明細を返します。</p>\n<p>指定した年月に支払いのある給与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>複数時給を設定している場合はpaymentsに内訳が返されます。</li>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>給与計算中の場合は、各パラメータはnullおよび空配列が返ります。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<pre>\n  <code>\n  {\n  "employee_payroll_statement": {\n    "id": 1,\n    "company_id": 1,\n    "employee_id": 1,\n    "employee_name": "給与 太郎",\n    "employee_display_name": "給与 太郎",\n    "employee_num": "001",\n    "pay_date": "2018-02-25",\n    "start_date": "2018-02-01",\n    "closing_date": "2018-02-28",\n    "variable_pay_start_date": "2018-01-01",\n    "variable_pay_closing_date": "2018-01-31",\n    "fixed": true,\n    "calc_status": "calculated",\n    "calculated_at": "2018-09-27T05:06:45.315Z",\n    "pay_calc_type": "monthly",\n    "board_member_remuneration_amount": "400000.0",\n    "basic_pay_amount": "300000.0",\n    "work_days": "21.0",\n    "normal_work_time": "8.0",\n    "normal_work_days": "21.0",\n    "work_mins_by_paid_holiday": "480.0",\n    "num_paid_holidays": "1.0",\n    "is_board_member": true,\n    "total_attendance_deduction_amount": "0.0",\n    "total_allowance_amount": "0.0",\n    "total_deduction_amount": "23830.0",\n    "total_deduction_employer_share": "16830.0",\n    "net_payment_amount": "277170.0",\n    "gross_payment_amount": "301000.0",\n    "total_worked_days_count": "21.0",\n    "total_taxable_payment_amount": "301000.0",\n    "total_expense_amount": "0.0",\n    "total_transfer_amount": "277170.0",\n    "total_annual_payment_amount": "600000.0",\n    "payments": [{ "name": "基本給", "amount": "300000.0"},{ "name": "残業代", "amount": "1000.0"}],\n    "deductions": [{"name": "所得税", "amount": "7000.0"}, {"name": "健康保険料", "amount": "16830.0"}],\n    "deductions_emloyers_share": [{"name": "健康保険料(会社負担分)", "amount": "16830.0"}],\n    "attendances": [{"name": "遅刻・早退", "time": "0.0", "amount": "0.0"}],\n    "overtime_pays": [{ "name": "時間外労働", "time": "60.0", "amount": "1000.0", "code": null }, { "name": "カスタム固定残業代", "time": null, "amount": "10000.0", "code": "a001" }],\n    "remark": "備考"\n    }\n  }\n  </code>\n</pre>',
      operationId: 'get_salaries_employee_payroll_statement',
    },
  })
  .put(
    '/api/v1/salaries/employee_payroll_statements/:employee_id/remark',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.update_employee_payroll_statement_remarkParams,
      body: ApiModel.update_employee_payroll_statement_remarkBody,
      response: {
        200: ApiModel.update_employee_payroll_statement_remarkResponse200,
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['給与明細'],
        summary: '給与明細の備考の更新',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の給与明細の備考を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
        operationId: 'update_employee_payroll_statement_remark',
      },
    },
  )
  .get('/api/v1/bonuses/employee_payroll_statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_bonuses_employee_payroll_statementsQuery,
    response: {
      200: 'ApiV1BonusesEmployeePayrollStatementsIndexSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['賞与明細'],
      summary: '賞与明細一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員の賞与明細をリストで返します。</p>\n<p>指定した年月に支払いのある賞与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_bonuses_employee_payroll_statements',
    },
  })
  .get('/api/v1/bonuses/employee_payroll_statements/:employee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_bonuses_employee_payroll_statementParams,
    query: ApiModel.get_bonuses_employee_payroll_statementQuery,
    response: {
      200: 'ApiV1BonusesEmployeePayrollStatementsControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['賞与明細'],
      summary: '賞与明細の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員ID、年月の賞与明細を返します。</p>\n<p>指定した年月に支払いのある賞与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<pre>\n  <code>\n    {\n    "employee_payroll_statement": {\n      "id": 1,\n      "company_id": 1,\n      "employee_id": 1,\n      "employee_name": "給与 太郎",\n      "employee_display_name": "給与 太郎",\n      "employee_num": "001",\n      "closing_date": "2018-03-31",\n      "pay_date": "2018-03-31",\n      "fixed": true,\n      "calc_status": "calculated",\n      "calculated_at": "2018-09-27T05:06:45.315Z",\n      "bonus_amount": "300000.0",\n      "total_allowance_amount": "0.0",\n      "total_deduction_amount": "23830.0",\n      "net_payment_amount": "268000.0",\n      "gross_payment_amount": "330000.0",\n      "total_taxable_payment_amount": "330000.0",\n      "allowances": [{"name": "地域手当", "amount": "30000.0"}],\n      "deductions": [{"name": "所得税", "amount": "46000.0"}, {"name": "健康保険料", "amount": "16000.0"}],\n      "remark": "備考"\n    }\n    }\n  </code>\n</pre>',
      operationId: 'get_bonuses_employee_payroll_statement',
    },
  })
  .get('/api/v1/employee_group_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_employee_group_membershipsQuery,
    response: {
      200: 'ApiV1EmployeeGroupMembershipsIndexSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['所属'],
      summary: '所属一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における所属情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_group_memberships',
    },
  })
  .get('/api/v1/employees/:employee_id/group_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_employee_group_memberships_by_employee_idParams,
    query: ApiModel.get_employee_group_memberships_by_employee_idQuery,
    response: {
      200: 'ApiV1EmployeesGroupMembershipsIndexSerializer',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['所属'],
      summary: '従業員の所属取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の所属情報をリストで返します。</p>\n<p>base_dateを指定した場合は指定日付時点の所属情報を、base_dateを省略した場合は全期間の所属履歴を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_group_memberships_by_employee_id',
    },
  })
  .get('/api/v1/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_groupsQuery,
    response: {
      200: 'ApiV1GroupsIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['部門'],
      summary: '部門一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における部門情報をリストで返します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_groups',
    },
  })
  .post('/api/v1/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1GroupCreateRequest',
    response: {
      201: 'ApiV1GroupResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['部門'],
      summary: '部門の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門を新規作成します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_group',
    },
  })
  .put('/api/v1/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_groupParams,
    body: 'ApiV1GroupUpdateRequest',
    response: {
      200: 'ApiV1GroupResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['部門'],
      summary: '部門の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門の情報を更新します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_group',
    },
  })
  .delete('/api/v1/groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_groupParams,
    query: ApiModel.destroy_groupQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['部門'],
      summary: '部門の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門の情報を削除します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_group',
    },
  })
  .get('/api/v1/allowances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_allowancesQuery,
    response: {
      200: 'ApiV1AllowancesIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['その他手当'],
      summary: 'その他手当一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_allowances',
    },
  })
  .post('/api/v1/allowances', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.create_allowanceQuery,
    body: 'ApiV1AllowancesControllerCreateBody',
    response: {
      201: 'ApiV1AllowanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['その他手当'],
      summary: 'その他手当の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_allowance',
    },
  })
  .get('/api/v1/allowances/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_allowanceParams,
    query: ApiModel.get_allowanceQuery,
    response: {
      200: 'ApiV1AllowanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['その他手当'],
      summary: 'その他手当の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_allowance',
    },
  })
  .get('/api/v1/deductions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_deductionsQuery,
    response: {
      200: 'ApiV1DeductionsIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['その他控除'],
      summary: 'その他控除一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_deductions',
    },
  })
  .post('/api/v1/deductions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.create_deductionQuery,
    body: 'ApiV1DeductionsControllerCreateBody',
    response: {
      201: 'ApiV1DeductionResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['その他控除'],
      summary: 'その他控除の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_deduction',
    },
  })
  .get('/api/v1/deductions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_deductionParams,
    query: ApiModel.get_deductionQuery,
    response: {
      200: 'ApiV1DeductionResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['その他控除'],
      summary: 'その他控除の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_deduction',
    },
  })
  .get('/api/v1/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_positionsQuery,
    response: {
      200: 'ApiV1PositionIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['役職'],
      summary: '役職一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における役職情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_positions',
    },
  })
  .post('/api/v1/positions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1PositionRequest',
    response: {
      201: 'ApiV1PositionResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['役職'],
      summary: '役職の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_position',
    },
  })
  .put('/api/v1/positions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_positionParams,
    body: 'ApiV1PositionRequest',
    response: {
      200: 'ApiV1PositionResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['役職'],
      summary: '役職の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職の情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_position',
    },
  })
  .delete('/api/v1/positions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_positionParams,
    query: ApiModel.destroy_positionQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['役職'],
      summary: '役職の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職の情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>従業員に役職が適用されている場合、従業員の役職情報も削除されます。</li>\n</ul>',
      operationId: 'destroy_position',
    },
  })
  .get('/api/v1/approval_requests/monthly_attendances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_monthly_attendancesQuery,
    response: {
      200: 'ApiV1MonthlyAttendanceIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における月次勤怠締め申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_monthly_attendances',
    },
  })
  .post('/api/v1/approval_requests/monthly_attendances', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1MonthlyAttendanceCreateRequest',
    response: {
      201: 'ApiV1MonthlyAttendanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_monthly_attendance',
    },
  })
  .get('/api/v1/approval_requests/monthly_attendances/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_requests_monthly_attendanceParams,
    query: ApiModel.get_approval_requests_monthly_attendanceQuery,
    response: {
      200: 'ApiV1MonthlyAttendanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_monthly_attendance',
    },
  })
  .put('/api/v1/approval_requests/monthly_attendances/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_approval_requests_monthly_attendanceParams,
    body: 'ApiV1MonthlyAttendanceUpdateRequest',
    response: {
      200: 'ApiV1MonthlyAttendanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_monthly_attendance',
    },
  })
  .delete('/api/v1/approval_requests/monthly_attendances/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_approval_requests_monthly_attendanceParams,
    query: ApiModel.destroy_approval_requests_monthly_attendanceQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_monthly_attendance',
    },
  })
  .post('/api/v1/approval_requests/monthly_attendances/:id/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.action_approval_requests_monthly_attendanceParams,
    body: 'ApiV1ApprovalActionRequest',
    response: {
      201: 'ApiV1MonthlyAttendanceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_monthly_attendance',
    },
  })
  .get('/api/v1/approval_requests/work_times', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_work_timesQuery,
    response: {
      200: ApiModel.get_approval_requests_work_timesResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における勤務時間修正申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_work_times',
    },
  })
  .post('/api/v1/approval_requests/work_times', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.create_approval_requests_work_timeBody,
    response: {
      201: ApiModel.create_approval_requests_work_timeResponse201,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正を新規作成します。</p>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>勤務時間を修正する場合は以下のようなパラメータを指定します。\n    <pre>\n      <code>\n        {\n          "company_id": 1,\n          "target_date": "2017-05-25",\n          "break_records": [\n            {\n              "clock_in_at": "12:00:00",\n              "clock_out_at": "13:00:00"\n            }\n          ],\n          "work_records": [\n            {\n              "clock_in_at": "09:10:00",\n              "clock_out_at": "18:20:00"\n            }\n          ],\n          "approval_flow_route_id": 1\n        }\n      </code>\n    </pre>\n  </li>\n</ul>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_work_time',
    },
  })
  .get('/api/v1/approval_requests/work_times/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_requests_work_timeParams,
    query: ApiModel.get_approval_requests_work_timeQuery,
    response: {
      200: ApiModel.get_approval_requests_work_timeResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_work_time',
    },
  })
  .put('/api/v1/approval_requests/work_times/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_approval_requests_work_timeParams,
    body: ApiModel.update_approval_requests_work_timeBody,
    response: {
      200: ApiModel.update_approval_requests_work_timeResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を更新します。</p>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>勤務時間を修正する場合は以下のようなパラメータを指定します。\n    <pre>\n      <code>\n        {\n          "company_id": 1,\n          "target_date": "2017-05-25",\n          "break_records": [\n            {\n              "clock_in_at": "12:00:00",\n              "clock_out_at": "13:00:00"\n            }\n          ],\n          "work_records": [\n            {\n              "clock_in_at": "09:10:00",\n              "clock_out_at": "18:20:00"\n            }\n          ],\n          "approval_flow_route_id": 1\n        }\n      </code>\n    </pre>\n  </li>\n</ul>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_work_time',
    },
  })
  .delete('/api/v1/approval_requests/work_times/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_approval_requests_work_timeParams,
    query: ApiModel.destroy_approval_requests_work_timeQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_work_time',
    },
  })
  .post('/api/v1/approval_requests/work_times/:id/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.action_approval_requests_work_timeParams,
    body: 'ApiV1ApprovalActionRequest',
    response: {
      201: ApiModel.action_approval_requests_work_timeResponse201,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_work_time',
    },
  })
  .get('/api/v1/approval_requests/paid_holidays', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_paid_holidaysQuery,
    response: {
      200: 'ApiV1PaidHolidayIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における有給休暇申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_paid_holidays',
    },
  })
  .post('/api/v1/approval_requests/paid_holidays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.create_approval_requests_paid_holidayBody,
    response: {
      201: 'ApiV1PaidHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_paid_holiday',
    },
  })
  .get('/api/v1/approval_requests/paid_holidays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_requests_paid_holidayParams,
    query: ApiModel.get_approval_requests_paid_holidayQuery,
    response: {
      200: 'ApiV1PaidHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_paid_holiday',
    },
  })
  .put('/api/v1/approval_requests/paid_holidays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_approval_requests_paid_holidayParams,
    body: ApiModel.update_approval_requests_paid_holidayBody,
    response: {
      200: 'ApiV1PaidHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_paid_holiday',
    },
  })
  .delete('/api/v1/approval_requests/paid_holidays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_approval_requests_paid_holidayParams,
    query: ApiModel.destroy_approval_requests_paid_holidayQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_paid_holiday',
    },
  })
  .post('/api/v1/approval_requests/paid_holidays/:id/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.action_approval_requests_paid_holidayParams,
    body: 'ApiV1ApprovalActionRequest',
    response: {
      201: 'ApiV1PaidHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>全休の有給休暇申請は承認されると申請者の有給の残数が減ります。</li>\n  <li>半休と時間休の有給休暇申請は承認されても申請者の有給の残数が減らない場合があります。以下の条件を満たす場合、申請者の有給の残数が減ります。</li>\n  <ul>\n    <li>申請承認後、申請者が申請の対象日に出勤打刻と退勤打刻をする。</li>\n    <li>申請承認前に、申請者が申請の対象日に勤怠を登録している。</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_paid_holiday',
    },
  })
  .get('/api/v1/approval_requests/special_holidays', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_special_holidaysQuery,
    response: {
      200: 'ApiV1specialHolidayIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における特別休暇申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_special_holidays',
    },
  })
  .post('/api/v1/approval_requests/special_holidays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1specialHolidayRequest',
    response: {
      201: 'ApiV1specialHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_special_holiday',
    },
  })
  .get('/api/v1/approval_requests/special_holidays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_requests_special_holidayParams,
    query: ApiModel.get_approval_requests_special_holidayQuery,
    response: {
      200: 'ApiV1specialHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_special_holiday',
    },
  })
  .put('/api/v1/approval_requests/special_holidays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_approval_requests_special_holidayParams,
    body: 'ApiV1specialHolidayRequest',
    response: {
      200: 'ApiV1specialHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_special_holiday',
    },
  })
  .delete('/api/v1/approval_requests/special_holidays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_approval_requests_special_holidayParams,
    query: ApiModel.destroy_approval_requests_special_holidayQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_special_holiday',
    },
  })
  .post('/api/v1/approval_requests/special_holidays/:id/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.action_approval_requests_special_holidayParams,
    body: 'ApiV1ApprovalActionRequest',
    response: {
      201: 'ApiV1specialHolidayResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>全休の特別休暇申請は承認されると申請者の特別休暇の残数が減ります。</li>\n  <li>半休と時間休の特別休暇申請は承認されても申請者の特別休暇の残数が減らない場合があります。以下の条件を満たす場合、申請者の特別休暇の残数が減ります。</li>\n  <ul>\n    <li>申請承認後、申請者が申請の対象日に出勤打刻と退勤打刻をする。</li>\n    <li>申請承認前に、申請者が申請の対象日に勤怠を登録している。</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_special_holiday',
    },
  })
  .get('/api/v1/approval_requests/overtime_works', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_overtime_worksQuery,
    response: {
      200: 'ApiV1OvertimeWorkIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における残業申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_works',
    },
  })
  .post('/api/v1/approval_requests/overtime_works', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiV1OvertimeWorkRequest',
    response: {
      201: 'ApiV1OvertimeWorkResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請の内容を勤怠に反映させるかの設定次第でリクエスト時に指定するパラメータが異なります。残業申請に必要な設定情報の取得APIで確認してください。</li>\n  <ul>\n    <li>勤怠に反映する設定の場合</li>\n    <ul>\n      <li>設定情報の取得APIで受け取った値を用いてパラメータを指定します。</li>\n      <li>早出（early_work_start_at, early_work_end_at）か残業（overtime_work_start_at, overtime_work_end_at）のどちらか、もしくは両方を指定してください。</li>\n      <ul>\n        <li>早出・残業両方とも指定しなかった場合は取り消し申請となります。対象日の承認済み残業申請は全て取り消され、打刻データがあれば勤怠に反映し直します。</li>\n      </ul>\n      <li>早出の終了時刻（early_work_end_at）は所定の出勤時刻と同じ、残業の開始時刻（overtime_work_start_at）は所定の退勤時刻と同じ時刻を指定する必要があります。</li>\n      <li>早出・残業の時刻に指定できる分の単位はそれぞれ設定（early_work_mins_unit, overtime_work_mins_unit）の通りです。</li>\n    </ul>\n    <li>勤怠に反映しない設定の場合</li>\n    <ul>\n      <li>残業開始（start_at）と残業終了（end_at）を指定してください。</li>\n    </ul>\n  </ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_overtime_work',
    },
  })
  .get('/api/v1/approval_requests/overtime_works/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_requests_overtime_workParams,
    query: ApiModel.get_approval_requests_overtime_workQuery,
    response: {
      200: 'ApiV1OvertimeWorkResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_work',
    },
  })
  .put('/api/v1/approval_requests/overtime_works/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_approval_requests_overtime_workParams,
    body: 'ApiV1OvertimeWorkRequest',
    response: {
      200: 'ApiV1OvertimeWorkResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請の内容を勤怠に反映させるかの設定次第でリクエスト時に指定するパラメータが異なります。残業申請に必要な設定情報の取得APIで確認してください。</li>\n  <ul>\n    <li>勤怠に反映する設定の場合</li>\n    <ul>\n      <li>設定情報の取得APIで受け取った値を用いてパラメータを指定します。</li>\n      <li>早出（early_work_start_at, early_work_end_at）か残業（overtime_work_start_at, overtime_work_end_at）のどちらか、もしくは両方を指定してください。</li>\n      <ul>\n        <li>早出・残業両方とも指定しなかった場合は取り消し申請となります。対象日の承認済み残業申請は全て取り消され、打刻データがあれば勤怠に反映し直します。</li>\n      </ul>\n      <li>早出の終了時刻（early_work_end_at）は所定の出勤時刻と同じ、残業の開始時刻（overtime_work_start_at）は所定の退勤時刻と同じ時刻を指定する必要があります。</li>\n      <li>早出・残業の時刻に指定できる分の単位はそれぞれ設定（early_work_mins_unit, overtime_work_mins_unit）の通りです。</li>\n    </ul>\n    <li>勤怠に反映しない設定の場合</li>\n    <ul>\n      <li>残業開始（start_at）と残業終了（end_at）を指定してください。</li>\n    </ul>\n  </ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_overtime_work',
    },
  })
  .delete('/api/v1/approval_requests/overtime_works/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.destroy_approval_requests_overtime_workParams,
    query: ApiModel.destroy_approval_requests_overtime_workQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_overtime_work',
    },
  })
  .post('/api/v1/approval_requests/overtime_works/:id/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.action_approval_requests_overtime_workParams,
    body: 'ApiV1ApprovalActionRequest',
    response: {
      201: 'ApiV1OvertimeWorkResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_overtime_work',
    },
  })
  .get('/api/v1/approval_requests/overtime_works/setting', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_requests_overtime_work_settingQuery,
    response: {
      200: ApiModel.get_approval_requests_overtime_work_settingResponse200,
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['残業申請'],
      summary: '残業申請に必要な設定情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の残業申請に必要な設定情報を取得します。</p>\n<ul>\n  <li>取得できる設定の一覧</li>\n  <ul>\n    <li>勤怠カレンダーに申請を反映するかどうかの設定</li>\n    <ul>\n      <li>この設定により、残業申請の作成や更新のリクエスト時に使用するパラメータが変わります。詳細は、残業申請の作成や更新の仕様を参照してください。</li>\n    </ul>\n    <li>所定の出退勤時間</li>\n    <ul>\n      <li>反映あり申請の場合、残業申請の作成や更新のリクエスト時に所定の出退勤時間が必要になります。詳細は、残業申請の作成や更新の仕様を参照してください。</li>\n    </ul>\n    <li>申請で指定できる分の単位</li>\n    <ul>\n      <li>反映あり申請の場合、勤務賃金設定の申請の単位設定によって、残業申請できる分単位が変わります。</li>\n    </ul>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_work_setting',
    },
  })
  .get('/api/v1/approval_flow_routes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.get_approval_flow_routesQuery,
    response: {
      200: 'ApiV1ApprovalFlowRoutesIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['申請経路'],
      summary: '申請経路一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の申請経路一覧を取得する。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した事業所の従業員に紐づくユーザーのみ実行可能です。</li>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_flow_routes',
    },
  })
  .get('/api/v1/approval_flow_routes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_approval_flow_routeParams,
    query: ApiModel.get_approval_flow_routeQuery,
    response: {
      200: 'ApiV1ApprovalFlowRouteResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['申請経路'],
      summary: '申請経路の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の申請経路を取得する。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した事業所の従業員に紐づくユーザーのみ実行可能です。</li>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_flow_route',
    },
  })
  .get('/api/v1/yearend_adjustments/:year/employees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_yearend_adjustment_employeesParams,
    query: ApiModel.get_yearend_adjustment_employeesQuery,
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerIndexResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整対象一覧の取得',
      description: '\n指定した年の年末調整対象のリスト返します。',
      operationId: 'get_yearend_adjustment_employees',
    },
  })
  .get('/api/v1/yearend_adjustments/:year/employees/:employee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_yearend_adjustment_employeeParams,
    query: ApiModel.get_yearend_adjustment_employeeQuery,
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerShowResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整の取得',
      description:
        '指定した年、従業員IDの年末調整の詳細内容を返します。<br>\n年末調整対象外の従業員は、本人情報、給与・賞与、前職情報のみが取得できます。',
      operationId: 'get_yearend_adjustment_employee',
    },
  })
  .put('/api/v1/yearend_adjustments/:year/employees/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.put_yearend_adjustment_employeeParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBody',
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整従業員情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の姓名・住所などを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_employee',
    },
  })
  .put(
    '/api/v1/yearend_adjustments/:year/payroll_and_bonus/:employee_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.put_yearend_adjustment_payroll_and_bonusParams,
      body: 'ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBody',
      response: {
        200: 'ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponse',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員給与・賞与の更新',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の給与・賞与を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'put_yearend_adjustment_payroll_and_bonus',
      },
    },
  )
  .put('/api/v1/yearend_adjustments/:year/dependents/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.put_yearend_adjustment_dependentsParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBody',
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整家族情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した年末調整の家族情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n  <li>idがない場合は新規作成、destroyがtrueの場合は削除になります。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_dependents',
    },
  })
  .put('/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.put_yearend_adjustment_previous_jobParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBody',
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整従業員前職情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の前職情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_previous_job',
    },
  })
  .delete(
    '/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.destroy_yearend_adjustment_previous_jobParams,
      query: ApiModel.destroy_yearend_adjustment_previous_jobQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員前職情報の削除',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の前職情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'destroy_yearend_adjustment_previous_job',
      },
    },
  )
  .post('/api/v1/yearend_adjustments/:year/insurances/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.post_yearend_adjustment_insurancesParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody',
    response: {
      201: 'ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整従業員保険料情報の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を作成します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'post_yearend_adjustment_insurances',
    },
  })
  .put('/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.put_yearend_adjustment_insurancesParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBody',
    response: {
      200: 'ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整従業員保険料情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n  <li>certification_type="xml"の場合、recipient_first_name、recipient_last_name、recipient_relationshipのみが更新の対象となります。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_insurances',
    },
  })
  .delete(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.destroy_yearend_adjustment_insurancesParams,
      query: ApiModel.destroy_yearend_adjustment_insurancesQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員保険料情報の削除',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を削除します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'destroy_yearend_adjustment_insurances',
      },
    },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loan_deductions/:employee_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.put_yearend_adjustment_housing_loan_deductionParams,
      body: ApiModel.put_yearend_adjustment_housing_loan_deductionBody,
      response: {
        200: ApiModel.put_yearend_adjustment_housing_loan_deductionResponse200,
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員住宅ローン控除額の更新',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローン控除額を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'put_yearend_adjustment_housing_loan_deduction',
      },
    },
  )
  .post('/api/v1/yearend_adjustments/:year/housing_loans/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.post_yearend_adjustment_housing_loanParams,
    body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody',
    response: {
      201: 'ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse',
      400: t.Void(),
      401: 'UnauthorizedError',
      403: 'AccessDeniedError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['年末調整'],
      summary: '年末調整従業員住宅ローンの作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを作成します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'post_yearend_adjustment_housing_loan',
    },
  })
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.put_yearend_adjustment_housing_loanParams,
      body: 'ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBody',
      response: {
        200: 'ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponse',
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員住宅ローンの更新',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'put_yearend_adjustment_housing_loan',
      },
    },
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.destroy_yearend_adjustment_housing_loanParams,
      query: ApiModel.destroy_yearend_adjustment_housing_loanQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: 'UnauthorizedError',
        403: 'AccessDeniedError',
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['年末調整'],
        summary: '年末調整従業員住宅ローンの削除',
        description:
          '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを削除します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
        operationId: 'destroy_yearend_adjustment_housing_loan',
      },
    },
  )
