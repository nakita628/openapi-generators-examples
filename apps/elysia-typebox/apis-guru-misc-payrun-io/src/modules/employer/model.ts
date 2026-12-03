import { t, type UnwrapSchema } from 'elysia'

export const EmployerModel = {
  GetEmployerParams: t.Object({ EmployerId: t.String() }),
  GetEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployerParams: t.Object({ EmployerId: t.String() }),
  PutEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployerParams: t.Object({ EmployerId: t.String() }),
  DeleteEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchEmployerParams: t.Object({ EmployerId: t.String() }),
  PatchEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLineTypeFromEmployerParams: t.Object({ EmployerId: t.String(), CisLineTypeId: t.String() }),
  GetCisLineTypeFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutCisLineTypeIntoEmployerParams: t.Object({ EmployerId: t.String(), CisLineTypeId: t.String() }),
  PutCisLineTypeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisLineTypeParams: t.Object({ EmployerId: t.String(), CisLineTypeId: t.String() }),
  DeleteCisLineTypeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromCisLineTypeParams: t.Object({
    EmployerId: t.String(),
    CisLineTypeId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromCisLineTypeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutCisLineTypeTagParams: t.Object({
    EmployerId: t.String(),
    CisLineTypeId: t.String(),
    TagId: t.String(),
  }),
  PutCisLineTypeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisLineTypeTagParams: t.Object({
    EmployerId: t.String(),
    CisLineTypeId: t.String(),
    TagId: t.String(),
  }),
  DeleteCisLineTypeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromCisLineTypeParams: t.Object({ EmployerId: t.String(), CisLineTypeId: t.String() }),
  GetTagsFromCisLineTypeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLineTypesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetCisLineTypesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostCisLineTypeIntoEmployerParams: t.Object({ EmployerId: t.String() }),
  PostCisLineTypeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLineTypesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetCisLineTypesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllCisLineTypeTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllCisLineTypeTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisTransactionFromEmployerParams: t.Object({
    EmployerId: t.String(),
    CisTransactionId: t.String(),
  }),
  GetCisTransactionFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisTransactionParams: t.Object({ EmployerId: t.String(), CisTransactionId: t.String() }),
  DeleteCisTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisTransactionsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetCisTransactionsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsMessageFromEmployerParams: t.Object({ EmployerId: t.String(), DpsMessageId: t.String() }),
  GetDpsMessageFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutDpsMessageParams: t.Object({ EmployerId: t.String(), DpsMessageId: t.String() }),
  PutDpsMessageHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteDpsMessageParams: t.Object({ EmployerId: t.String(), DpsMessageId: t.String() }),
  DeleteDpsMessageHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchDpsMessageParams: t.Object({ EmployerId: t.String(), DpsMessageId: t.String() }),
  PatchDpsMessageHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetDpsMessagesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetDpsMessagesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostDpsMessageParams: t.Object({ EmployerId: t.String() }),
  PostDpsMessageHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeFromEmployerParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetEmployeeFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployeeIntoEmployerParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  PutEmployeeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  DeleteEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  PatchEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAEAssessmentFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    AEAssessmentId: t.String(),
  }),
  GetAEAssessmentFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutNewAEAssessmentParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    AEAssessmentId: t.String(),
  }),
  PutNewAEAssessmentHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteAEAssessmentParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    AEAssessmentId: t.String(),
  }),
  DeleteAEAssessmentHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAEAssessmentsFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetAEAssessmentsFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNewAEAssessmentParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  PostNewAEAssessmentHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCommentariesFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetCommentariesFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCommentaryFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    CommentaryId: t.String(),
  }),
  GetCommentaryFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalLinesFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetJournalLinesFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayInstructionFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
  }),
  GetPayInstructionFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayInstructionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
  }),
  PutPayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayInstructionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
  }),
  DeletePayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchPayInstructionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
  }),
  PatchPayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPayInstructionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromPayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayInstructionTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
    TagId: t.String(),
  }),
  PutPayInstructionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayInstructionTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
    TagId: t.String(),
  }),
  DeletePayInstructionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPayInstructionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayInstructionId: t.String(),
  }),
  GetTagsFromPayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayInstructionsFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
  }),
  GetPayInstructionsFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostPayInstructionParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  PostPayInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayInstructionsWithTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
  }),
  GetPayInstructionsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPayInstructionTagsParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetAllPayInstructionTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayLineFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayLineId: t.String(),
  }),
  GetPayLineFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPayLineParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayLineId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromPayLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayLineTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayLineId: t.String(),
    TagId: t.String(),
  }),
  PutPayLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayLineTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayLineId: t.String(),
    TagId: t.String(),
  }),
  DeletePayLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPayLineParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    PayLineId: t.String(),
  }),
  GetTagsFromPayLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayLinesFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetPayLinesFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayLinesWithTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
  }),
  GetPayLinesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPayLineTagsParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetAllPayLineTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunsFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetPayRunsFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetEmployeeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployeeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeleteEmployeeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeRevisionSummaryByNumberParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetEmployeeRevisionSummaryByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeRevisionsParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetEmployeeRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeRevisionSummariesParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetEmployeeRevisionSummariesHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSecretParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    SecretId: t.String(),
  }),
  GetEmployeeSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployeeSecretParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    SecretId: t.String(),
  }),
  PutEmployeeSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployeeSecretParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    SecretId: t.String(),
  }),
  DeleteEmployeeSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSecretsParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetEmployeeSecretsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostEmployeeSecretParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  PostEmployeeSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSummaryFromEmployerParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
  }),
  GetEmployeeSummaryFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromEmployeeParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployeeTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
  }),
  PutEmployeeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployeeTagParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
  }),
  DeleteEmployeeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromEmployeeRevisionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    TagId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagFromEmployeeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromEmployeeParams: t.Object({ EmployerId: t.String(), EmployeeId: t.String() }),
  GetTagsFromEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromEmployeeRevisionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagsFromEmployeeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetEmployeeByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployeeRevisionParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  DeleteEmployeeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSummaryByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EmployeeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetEmployeeSummaryByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetEmployeesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostEmployeeIntoEmployerParams: t.Object({ EmployerId: t.String() }),
  PostEmployeeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSummariesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetEmployeeSummariesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetEmployeesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllEmployeeTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllEmployeeTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesByEffectiveDateParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  GetEmployeesByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeeSummariesByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetEmployeeSummariesByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemeFromEmployerParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
  }),
  GetHolidaySchemeFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutHolidaySchemeIntoEmployerParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
  }),
  PutHolidaySchemeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteHolidaySchemeParams: t.Object({ EmployerId: t.String(), HolidaySchemeId: t.String() }),
  DeleteHolidaySchemeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchHolidaySchemeParams: t.Object({ EmployerId: t.String(), HolidaySchemeId: t.String() }),
  PatchHolidaySchemeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetHolidaySchemeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteHolidaySchemeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeleteHolidaySchemeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemeRevisionsParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
  }),
  GetHolidaySchemeRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromHolidaySchemeParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromHolidaySchemeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutHolidaySchemeTagParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    TagId: t.String(),
  }),
  PutHolidaySchemeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteHolidaySchemeTagParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    TagId: t.String(),
  }),
  DeleteHolidaySchemeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromHolidaySchemeRevisionParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    TagId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagFromHolidaySchemeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromHolidaySchemeParams: t.Object({ EmployerId: t.String(), HolidaySchemeId: t.String() }),
  GetTagsFromHolidaySchemeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromHolidaySchemeRevisionParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagsFromHolidaySchemeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemeByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetHolidaySchemeByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteHolidaySchemeRevisionParams: t.Object({
    EmployerId: t.String(),
    HolidaySchemeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  DeleteHolidaySchemeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetHolidaySchemesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostHolidaySchemeIntoEmployerParams: t.Object({ EmployerId: t.String() }),
  PostHolidaySchemeIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetHolidaySchemesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllHolidaySchemeTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllHolidaySchemeTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetHolidaySchemesByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetHolidaySchemesByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalInstructionFromEmployerParams: t.Object({
    EmployerId: t.String(),
    JournalInstructionId: t.String(),
  }),
  GetJournalInstructionFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutJournalInstructionParams: t.Object({
    EmployerId: t.String(),
    JournalInstructionId: t.String(),
  }),
  PutJournalInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteJournalInstructionParams: t.Object({
    EmployerId: t.String(),
    JournalInstructionId: t.String(),
  }),
  DeleteJournalInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalInstructionsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetJournalInstructionsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostJournalInstructionParams: t.Object({ EmployerId: t.String() }),
  PostJournalInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalLineFromEmployerParams: t.Object({ EmployerId: t.String(), JournalLineId: t.String() }),
  GetJournalLineFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromJournalLineParams: t.Object({
    EmployerId: t.String(),
    JournalLineId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromJournalLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutJournalLineTagParams: t.Object({
    EmployerId: t.String(),
    JournalLineId: t.String(),
    TagId: t.String(),
  }),
  PutJournalLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteJournalLineTagParams: t.Object({
    EmployerId: t.String(),
    JournalLineId: t.String(),
    TagId: t.String(),
  }),
  DeleteJournalLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromJournalLineParams: t.Object({ EmployerId: t.String(), JournalLineId: t.String() }),
  GetTagsFromJournalLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalLinesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetJournalLinesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllJournalLinesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetAllJournalLinesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllJournalLineTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllJournalLineTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetNominalCodeFromEmployerParams: t.Object({ EmployerId: t.String(), NominalCodeId: t.String() }),
  GetNominalCodeFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutNominalCodeParams: t.Object({ EmployerId: t.String(), NominalCodeId: t.String() }),
  PutNominalCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteNominalCodeParams: t.Object({ EmployerId: t.String(), NominalCodeId: t.String() }),
  DeleteNominalCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodesFromNominalCodeParams: t.Object({ EmployerId: t.String(), NominalCodeId: t.String() }),
  GetPayCodesFromNominalCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetNominalCodesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetNominalCodesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostNominalCodeParams: t.Object({ EmployerId: t.String() }),
  PostNominalCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodeFromEmployerParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  GetPayCodeFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayCodeParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  PutPayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayCodeParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  DeletePayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchPayCodeParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  PatchPayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetPayCodeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayCodeRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeletePayCodeRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodeRevisionsParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  GetPayCodeRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPayCodeParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromPayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayCodeTagParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    TagId: t.String(),
  }),
  PutPayCodeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayCodeTagParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    TagId: t.String(),
  }),
  DeletePayCodeTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPayCodeParams: t.Object({ EmployerId: t.String(), PayCodeId: t.String() }),
  GetTagsFromPayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodeByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetPayCodeByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayCodeRevisionParams: t.Object({
    EmployerId: t.String(),
    PayCodeId: t.String(),
    EffectiveDate: t.Date(),
  }),
  DeletePayCodeRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetPayCodesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostPayCodeParams: t.Object({ EmployerId: t.String() }),
  PostPayCodeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetPayCodesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPayCodeTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllPayCodeTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayCodesByEffectiveDateParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  GetPayCodesByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayScheduleFromEmployerParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  GetPayScheduleFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayScheduleParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  PutPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayScheduleParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  DeletePayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesFromPayScheduleParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
  }),
  GetEmployeesFromPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesFromPayScheduleOnEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetEmployeesFromPayScheduleOnEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunFromPayScheduleParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetPayRunFromPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  DeletePayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAEAssessmentsFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetAEAssessmentsFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCommentariesFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetCommentariesFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayRunEmployeeParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
    EmployeeId: t.String(),
  }),
  DeletePayRunEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCommentaryFromPayRunByEmployeeParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
    EmployeeId: t.String(),
  }),
  GetCommentaryFromPayRunByEmployeeHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployeesFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetEmployeesFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalLinesFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetJournalLinesFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayLinesFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetPayLinesFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetReportLinesFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetReportLinesFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayRunTagParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
    TagId: t.String(),
  }),
  PutPayRunTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayRunTagParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
    TagId: t.String(),
  }),
  DeletePayRunTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPayRunParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    PayRunId: t.String(),
  }),
  GetTagsFromPayRunHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunsFromPayScheduleParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  GetPayRunsFromPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPayRunsWithTagParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    TagId: t.String(),
  }),
  GetPayRunsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPayRunTagsParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  GetAllPayRunTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPayScheduleParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPayScheduleTagParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    TagId: t.String(),
  }),
  PutPayScheduleTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePayScheduleTagParams: t.Object({
    EmployerId: t.String(),
    PayScheduleId: t.String(),
    TagId: t.String(),
  }),
  DeletePayScheduleTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPayScheduleParams: t.Object({ EmployerId: t.String(), PayScheduleId: t.String() }),
  GetTagsFromPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPaySchedulesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetPaySchedulesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostPayScheduleParams: t.Object({ EmployerId: t.String() }),
  PostPayScheduleHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPaySchedulesWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetPaySchedulesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPayScheduleTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllPayScheduleTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionFromEmployerParams: t.Object({ EmployerId: t.String(), PensionId: t.String() }),
  GetPensionFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPensionIntoEmployerParams: t.Object({ EmployerId: t.String(), PensionId: t.String() }),
  PutPensionIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePensionParams: t.Object({ EmployerId: t.String(), PensionId: t.String() }),
  DeletePensionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchPensionParams: t.Object({ EmployerId: t.String(), PensionId: t.String() }),
  PatchPensionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    PensionId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetPensionRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePensionRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    PensionId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeletePensionRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionRevisionsParams: t.Object({ EmployerId: t.String(), PensionId: t.String() }),
  GetPensionRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    PensionId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetPensionByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePensionRevisionParams: t.Object({
    EmployerId: t.String(),
    PensionId: t.String(),
    EffectiveDate: t.Date(),
  }),
  DeletePensionRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetPensionsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostPensionIntoEmployerParams: t.Object({ EmployerId: t.String() }),
  PostPensionIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetPensionsByEffectiveDateParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  GetPensionsByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetReportLineFromEmployerParams: t.Object({ EmployerId: t.String(), ReportLineId: t.String() }),
  GetReportLineFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetReportLinesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetReportLinesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetReportingInstructionFromEmployerParams: t.Object({
    EmployerId: t.String(),
    ReportingInstructionId: t.String(),
  }),
  GetReportingInstructionFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutReportingInstructionParams: t.Object({
    EmployerId: t.String(),
    ReportingInstructionId: t.String(),
  }),
  PutReportingInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteReportingInstructionParams: t.Object({
    EmployerId: t.String(),
    ReportingInstructionId: t.String(),
  }),
  DeleteReportingInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetReportingInstructionsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetReportingInstructionsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostReportingInstructionParams: t.Object({ EmployerId: t.String() }),
  PostReportingInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetEmployerRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployerRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeleteEmployerRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerRevisionSummaryByNumberParams: t.Object({
    EmployerId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetEmployerRevisionSummaryByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerRevisionsParams: t.Object({ EmployerId: t.String() }),
  GetEmployerRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerRevisionSummariesParams: t.Object({ EmployerId: t.String() }),
  GetEmployerRevisionSummariesHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiTransactionFromEmployerParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
  }),
  GetRtiTransactionFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteRtiTransactionParams: t.Object({ EmployerId: t.String(), RtiTransactionId: t.String() }),
  DeleteRtiTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiTransactionSummaryFromEmployerParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
  }),
  GetRtiTransactionSummaryFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromRtiTransactionParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromRtiTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutRtiTransactionTagParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
    TagId: t.String(),
  }),
  PutRtiTransactionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteRtiTransactionTagParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
    TagId: t.String(),
  }),
  DeleteRtiTransactionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromRtiTransactionParams: t.Object({
    EmployerId: t.String(),
    RtiTransactionId: t.String(),
  }),
  GetTagsFromRtiTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiTransactionsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetRtiTransactionsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiTransactionSummariesFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetRtiTransactionSummariesFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetRtiTransactionsWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetRtiTransactionsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllRtiTransactionTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllRtiTransactionTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSecretParams: t.Object({ EmployerId: t.String(), SecretId: t.String() }),
  GetEmployerSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployerSecretParams: t.Object({ EmployerId: t.String(), SecretId: t.String() }),
  PutEmployerSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployerSecretParams: t.Object({ EmployerId: t.String(), SecretId: t.String() }),
  DeleteEmployerSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSecretsParams: t.Object({ EmployerId: t.String() }),
  GetEmployerSecretsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostEmployerSecretParams: t.Object({ EmployerId: t.String() }),
  PostEmployerSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorFromEmployerParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  GetSubContractorFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutSubContractorIntoEmployerParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  PutSubContractorIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteSubContractorParams: t.Object({ EmployerId: t.String(), SubContractorId: t.String() }),
  DeleteSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchSubContractorParams: t.Object({ EmployerId: t.String(), SubContractorId: t.String() }),
  PatchSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisInstructionFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
  }),
  GetCisInstructionFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutCisInstructionIntoSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
  }),
  PutCisInstructionIntoSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisInstructionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
  }),
  DeleteCisInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchCisInstructionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
  }),
  PatchCisInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromCisInstructionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromCisInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutCisInstructionTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
    TagId: t.String(),
  }),
  PutCisInstructionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisInstructionTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
    TagId: t.String(),
  }),
  DeleteCisInstructionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromCisInstructionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisInstructionId: t.String(),
  }),
  GetTagsFromCisInstructionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisInstructionsFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  GetCisInstructionsFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostCisInstructionIntoSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  PostCisInstructionIntoSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisInstructionsWithTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
  }),
  GetCisInstructionsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllCisInstructionTagsParams: t.Object({ EmployerId: t.String(), SubContractorId: t.String() }),
  GetAllCisInstructionTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLineFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
  }),
  GetCisLineFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisLineParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
  }),
  DeleteCisLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromCisLineParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromCisLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutCisLineTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
    TagId: t.String(),
  }),
  PutCisLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteCisLineTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
    TagId: t.String(),
  }),
  DeleteCisLineTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromCisLineParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    CisLineId: t.String(),
  }),
  GetTagsFromCisLineHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLinesFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  GetCisLinesFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetCisLinesWithTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
  }),
  GetCisLinesWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllCisLineTagsParams: t.Object({ EmployerId: t.String(), SubContractorId: t.String() }),
  GetAllCisLineTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetJournalLinesFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  GetJournalLinesFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    RevisionNumber: t.String(),
  }),
  GetSubContractorRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteSubContractorRevisionByNumberParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    RevisionNumber: t.String(),
  }),
  DeleteSubContractorRevisionByNumberHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorRevisionsParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
  }),
  GetSubContractorRevisionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromSubContractorParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutSubContractorTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
  }),
  PutSubContractorTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteSubContractorTagParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
  }),
  DeleteSubContractorTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromSubContractorRevisionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    TagId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagFromSubContractorRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromSubContractorParams: t.Object({ EmployerId: t.String(), SubContractorId: t.String() }),
  GetTagsFromSubContractorHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromSubContractorRevisionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagsFromSubContractorRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetSubContractorByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteSubContractorRevisionParams: t.Object({
    EmployerId: t.String(),
    SubContractorId: t.String(),
    EffectiveDate: t.Date(),
  }),
  DeleteSubContractorRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetSubContractorsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostSubContractorIntoEmployerParams: t.Object({ EmployerId: t.String() }),
  PostSubContractorIntoEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorsWithTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetSubContractorsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllSubContractorTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllSubContractorTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSubContractorsByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetSubContractorsByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSummaryParams: t.Object({ EmployerId: t.String() }),
  GetEmployerSummaryHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromEmployerParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  GetTagFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutEmployerTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  PutEmployerTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployerTagParams: t.Object({ EmployerId: t.String(), TagId: t.String() }),
  DeleteEmployerTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromEmployerRevisionParams: t.Object({
    EmployerId: t.String(),
    TagId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetTagFromEmployerRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromEmployerParams: t.Object({ EmployerId: t.String() }),
  GetTagsFromEmployerHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromEmployerRevisionParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  GetTagsFromEmployerRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyTransactionParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
  }),
  GetThirdPartyTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteThirdPartyTransactionParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
  }),
  DeleteThirdPartyTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromThirdPartyTransactionParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
    TagId: t.String(),
  }),
  GetTagFromThirdPartyTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutThirdPartyTransactionTagParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
    TagId: t.String(),
  }),
  PutThirdPartyTransactionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteThirdPartyTransactionTagParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
    TagId: t.String(),
  }),
  DeleteThirdPartyTransactionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromThirdPartyTransactionParams: t.Object({
    EmployerId: t.String(),
    ThirdPartyTransactionId: t.String(),
  }),
  GetTagsFromThirdPartyTransactionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetThirdPartyTransactionsParams: t.Object({ EmployerId: t.String() }),
  GetThirdPartyTransactionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllThirdPartyTransactionsWithTagParams: t.Object({
    EmployerId: t.String(),
    TagId: t.String(),
  }),
  GetAllThirdPartyTransactionsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllThirdPartyTransactionTagsParams: t.Object({ EmployerId: t.String() }),
  GetAllThirdPartyTransactionTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerByEffectiveDateParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  GetEmployerByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteEmployerRevisionParams: t.Object({ EmployerId: t.String(), EffectiveDate: t.Date() }),
  DeleteEmployerRevisionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetEmployerSummaryByEffectiveDateParams: t.Object({
    EmployerId: t.String(),
    EffectiveDate: t.Date(),
  }),
  GetEmployerSummaryByEffectiveDateHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type EmployerModel = {
  [k in keyof typeof EmployerModel]: UnwrapSchema<(typeof EmployerModel)[k]>
}
