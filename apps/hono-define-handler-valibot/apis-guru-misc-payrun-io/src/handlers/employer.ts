import { Hono } from 'hono'
import {
  getEmployerEmployerIdHandler,
  putEmployerEmployerIdHandler,
  deleteEmployerEmployerIdHandler,
  patchEmployerEmployerIdHandler,
  getEmployerEmployerIdCisLineTypeCisLineTypeIdHandler,
  putEmployerEmployerIdCisLineTypeCisLineTypeIdHandler,
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdHandler,
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler,
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler,
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler,
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagsHandler,
  getEmployerEmployerIdCisLineTypesHandler,
  postEmployerEmployerIdCisLineTypesHandler,
  getEmployerEmployerIdCisLineTypesTagTagIdHandler,
  getEmployerEmployerIdCisLineTypesTagsHandler,
  getEmployerEmployerIdCisTransactionCisTransactionIdHandler,
  deleteEmployerEmployerIdCisTransactionCisTransactionIdHandler,
  getEmployerEmployerIdCisTransactionsHandler,
  getEmployerEmployerIdDpsMessageDpsMessageIdHandler,
  putEmployerEmployerIdDpsMessageDpsMessageIdHandler,
  deleteEmployerEmployerIdDpsMessageDpsMessageIdHandler,
  patchEmployerEmployerIdDpsMessageDpsMessageIdHandler,
  getEmployerEmployerIdDpsMessagesHandler,
  postEmployerEmployerIdDpsMessagesHandler,
  getEmployerEmployerIdEmployeeEmployeeIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdHandler,
  patchEmployerEmployerIdEmployeeEmployeeIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler,
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdCommentariesHandler,
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdJournalLinesHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler,
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler,
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdPayRunsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummaryHandler,
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummaryHandler,
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdSecretsHandler,
  postEmployerEmployerIdEmployeeEmployeeIdSecretsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdSummaryHandler,
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler,
  putEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler,
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDateHandler,
  getEmployerEmployerIdEmployeeEmployeeIdTagsHandler,
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDateHandler,
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler,
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler,
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummaryHandler,
  getEmployerEmployerIdEmployeesHandler,
  postEmployerEmployerIdEmployeesHandler,
  getEmployerEmployerIdEmployeesSummaryHandler,
  getEmployerEmployerIdEmployeesTagTagIdHandler,
  getEmployerEmployerIdEmployeesTagsHandler,
  getEmployerEmployerIdEmployeesEffectiveDateHandler,
  getEmployerEmployerIdEmployeesEffectiveDateSummaryHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler,
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler,
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler,
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionsHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler,
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler,
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDateHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDateHandler,
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler,
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler,
  getEmployerEmployerIdHolidaySchemesHandler,
  postEmployerEmployerIdHolidaySchemesHandler,
  getEmployerEmployerIdHolidaySchemesTagTagIdHandler,
  getEmployerEmployerIdHolidaySchemesTagsHandler,
  getEmployerEmployerIdHolidaySchemesEffectiveDateHandler,
  getEmployerEmployerIdJournalInstructionJournalInstructionIdHandler,
  putEmployerEmployerIdJournalInstructionJournalInstructionIdHandler,
  deleteEmployerEmployerIdJournalInstructionJournalInstructionIdHandler,
  getEmployerEmployerIdJournalInstructionsHandler,
  postEmployerEmployerIdJournalInstructionsHandler,
  getEmployerEmployerIdJournalLineJournalLineIdHandler,
  getEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler,
  putEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler,
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler,
  getEmployerEmployerIdJournalLineJournalLineIdTagsHandler,
  getEmployerEmployerIdJournalLinesHandler,
  getEmployerEmployerIdJournalLinesTagTagIdHandler,
  getEmployerEmployerIdJournalLinesTagsHandler,
  getEmployerEmployerIdNominalCodeNominalCodeIdHandler,
  putEmployerEmployerIdNominalCodeNominalCodeIdHandler,
  deleteEmployerEmployerIdNominalCodeNominalCodeIdHandler,
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodesHandler,
  getEmployerEmployerIdNominalCodesHandler,
  postEmployerEmployerIdNominalCodesHandler,
  getEmployerEmployerIdPayCodePayCodeIdHandler,
  putEmployerEmployerIdPayCodePayCodeIdHandler,
  deleteEmployerEmployerIdPayCodePayCodeIdHandler,
  patchEmployerEmployerIdPayCodePayCodeIdHandler,
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdPayCodePayCodeIdRevisionsHandler,
  getEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler,
  putEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler,
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler,
  getEmployerEmployerIdPayCodePayCodeIdTagsHandler,
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler,
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler,
  getEmployerEmployerIdPayCodesHandler,
  postEmployerEmployerIdPayCodesHandler,
  getEmployerEmployerIdPayCodesTagTagIdHandler,
  getEmployerEmployerIdPayCodesTagsHandler,
  getEmployerEmployerIdPayCodesEffectiveDateHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdHandler,
  putEmployerEmployerIdPaySchedulePayScheduleIdHandler,
  deleteEmployerEmployerIdPaySchedulePayScheduleIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDateHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler,
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessmentsHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentariesHandler,
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentaryHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeesHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLinesHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLinesHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLinesHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler,
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler,
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagsHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagsHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler,
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler,
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler,
  getEmployerEmployerIdPaySchedulePayScheduleIdTagsHandler,
  getEmployerEmployerIdPaySchedulesHandler,
  postEmployerEmployerIdPaySchedulesHandler,
  getEmployerEmployerIdPaySchedulesTagTagIdHandler,
  getEmployerEmployerIdPaySchedulesTagsHandler,
  getEmployerEmployerIdPensionPensionIdHandler,
  putEmployerEmployerIdPensionPensionIdHandler,
  deleteEmployerEmployerIdPensionPensionIdHandler,
  patchEmployerEmployerIdPensionPensionIdHandler,
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdPensionPensionIdRevisionsHandler,
  getEmployerEmployerIdPensionPensionIdEffectiveDateHandler,
  deleteEmployerEmployerIdPensionPensionIdEffectiveDateHandler,
  getEmployerEmployerIdPensionsHandler,
  postEmployerEmployerIdPensionsHandler,
  getEmployerEmployerIdPensionsEffectiveDateHandler,
  getEmployerEmployerIdReportLineReportLineIdHandler,
  getEmployerEmployerIdReportLinesHandler,
  getEmployerEmployerIdReportingInstructionReportingInstructionIdHandler,
  putEmployerEmployerIdReportingInstructionReportingInstructionIdHandler,
  deleteEmployerEmployerIdReportingInstructionReportingInstructionIdHandler,
  getEmployerEmployerIdReportingInstructionsHandler,
  postEmployerEmployerIdReportingInstructionsHandler,
  getEmployerEmployerIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdRevisionRevisionNumberSummaryHandler,
  getEmployerEmployerIdRevisionsHandler,
  getEmployerEmployerIdRevisionsSummaryHandler,
  getEmployerEmployerIdRtiTransactionRtiTransactionIdHandler,
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdHandler,
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummaryHandler,
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler,
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler,
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler,
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagsHandler,
  getEmployerEmployerIdRtiTransactionsHandler,
  getEmployerEmployerIdRtiTransactionsSummaryHandler,
  getEmployerEmployerIdRtiTransactionsTagTagIdHandler,
  getEmployerEmployerIdRtiTransactionsTagsHandler,
  getEmployerEmployerIdSecretSecretIdHandler,
  putEmployerEmployerIdSecretSecretIdHandler,
  deleteEmployerEmployerIdSecretSecretIdHandler,
  getEmployerEmployerIdSecretsHandler,
  postEmployerEmployerIdSecretsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdHandler,
  putEmployerEmployerIdSubContractorSubContractorIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdHandler,
  patchEmployerEmployerIdSubContractorSubContractorIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler,
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler,
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler,
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler,
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler,
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdJournalLinesHandler,
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler,
  getEmployerEmployerIdSubContractorSubContractorIdRevisionsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler,
  putEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler,
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDateHandler,
  getEmployerEmployerIdSubContractorSubContractorIdTagsHandler,
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDateHandler,
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler,
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler,
  getEmployerEmployerIdSubContractorsHandler,
  postEmployerEmployerIdSubContractorsHandler,
  getEmployerEmployerIdSubContractorsTagTagIdHandler,
  getEmployerEmployerIdSubContractorsTagsHandler,
  getEmployerEmployerIdSubContractorsEffectiveDateHandler,
  getEmployerEmployerIdSummaryHandler,
  getEmployerEmployerIdTagTagIdHandler,
  putEmployerEmployerIdTagTagIdHandler,
  deleteEmployerEmployerIdTagTagIdHandler,
  getEmployerEmployerIdTagTagIdEffectiveDateHandler,
  getEmployerEmployerIdTagsHandler,
  getEmployerEmployerIdTagsEffectiveDateHandler,
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler,
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler,
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler,
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler,
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler,
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagsHandler,
  getEmployerEmployerIdThirdPartyTransactionsHandler,
  getEmployerEmployerIdThirdPartyTransactionsTagTagIdHandler,
  getEmployerEmployerIdThirdPartyTransactionsTagsHandler,
  getEmployerEmployerIdEffectiveDateHandler,
  deleteEmployerEmployerIdEffectiveDateHandler,
  getEmployerEmployerIdEffectiveDateSummaryHandler,
} from '../routes'

export const employerHandler = new Hono()
  .get(
    '/Employer/:EmployerId',
    getEmployerEmployerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId',
    putEmployerEmployerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId',
    deleteEmployerEmployerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId',
    patchEmployerEmployerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    getEmployerEmployerIdCisLineTypeCisLineTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    putEmployerEmployerIdCisLineTypeCisLineTypeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    deleteEmployerEmployerIdCisLineTypeCisLineTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    getEmployerEmployerIdCisLineTypeCisLineTypeIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    getEmployerEmployerIdCisLineTypesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    postEmployerEmployerIdCisLineTypesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    getEmployerEmployerIdCisLineTypesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    getEmployerEmployerIdCisLineTypesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    getEmployerEmployerIdCisTransactionCisTransactionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    deleteEmployerEmployerIdCisTransactionCisTransactionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    getEmployerEmployerIdCisTransactionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    getEmployerEmployerIdDpsMessageDpsMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    putEmployerEmployerIdDpsMessageDpsMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    deleteEmployerEmployerIdDpsMessageDpsMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    patchEmployerEmployerIdDpsMessageDpsMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    getEmployerEmployerIdDpsMessagesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    postEmployerEmployerIdDpsMessagesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    getEmployerEmployerIdEmployeeEmployeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    putEmployerEmployerIdEmployeeEmployeeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    deleteEmployerEmployerIdEmployeeEmployeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    patchEmployerEmployerIdEmployeeEmployeeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    postEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    getEmployerEmployerIdEmployeeEmployeeIdCommentariesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    getEmployerEmployerIdEmployeeEmployeeIdJournalLinesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    postEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    getEmployerEmployerIdEmployeeEmployeeIdPayRunsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummaryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    getEmployerEmployerIdEmployeeEmployeeIdRevisionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummaryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    getEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    putEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    getEmployerEmployerIdEmployeeEmployeeIdSecretsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    postEmployerEmployerIdEmployeeEmployeeIdSecretsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    getEmployerEmployerIdEmployeeEmployeeIdSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    getEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    putEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    deleteEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    getEmployerEmployerIdEmployeeEmployeeIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummaryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Employees',
    getEmployerEmployerIdEmployeesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/Employees',
    postEmployerEmployerIdEmployeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    getEmployerEmployerIdEmployeesSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    getEmployerEmployerIdEmployeesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    getEmployerEmployerIdEmployeesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    getEmployerEmployerIdEmployeesEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    getEmployerEmployerIdEmployeesEffectiveDateSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    putEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    patchEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    getEmployerEmployerIdHolidaySchemesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    postEmployerEmployerIdHolidaySchemesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    getEmployerEmployerIdHolidaySchemesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    getEmployerEmployerIdHolidaySchemesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    getEmployerEmployerIdHolidaySchemesEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    getEmployerEmployerIdJournalInstructionJournalInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    putEmployerEmployerIdJournalInstructionJournalInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    deleteEmployerEmployerIdJournalInstructionJournalInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    getEmployerEmployerIdJournalInstructionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    postEmployerEmployerIdJournalInstructionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    getEmployerEmployerIdJournalLineJournalLineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    getEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    putEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    deleteEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    getEmployerEmployerIdJournalLineJournalLineIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    getEmployerEmployerIdJournalLinesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    getEmployerEmployerIdJournalLinesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    getEmployerEmployerIdJournalLinesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    getEmployerEmployerIdNominalCodeNominalCodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    putEmployerEmployerIdNominalCodeNominalCodeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    deleteEmployerEmployerIdNominalCodeNominalCodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    getEmployerEmployerIdNominalCodeNominalCodeIdPayCodesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    getEmployerEmployerIdNominalCodesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    postEmployerEmployerIdNominalCodesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    getEmployerEmployerIdPayCodePayCodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    putEmployerEmployerIdPayCodePayCodeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    deleteEmployerEmployerIdPayCodePayCodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    patchEmployerEmployerIdPayCodePayCodeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    getEmployerEmployerIdPayCodePayCodeIdRevisionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    getEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    putEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    deleteEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    getEmployerEmployerIdPayCodePayCodeIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    getEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    getEmployerEmployerIdPayCodesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    postEmployerEmployerIdPayCodesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    getEmployerEmployerIdPayCodesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    getEmployerEmployerIdPayCodesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    getEmployerEmployerIdPayCodesEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    getEmployerEmployerIdPaySchedulePayScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    putEmployerEmployerIdPaySchedulePayScheduleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    deleteEmployerEmployerIdPaySchedulePayScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessmentsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentariesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentaryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLinesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLinesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLinesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    getEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    putEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    getEmployerEmployerIdPaySchedulePayScheduleIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    getEmployerEmployerIdPaySchedulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    postEmployerEmployerIdPaySchedulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    getEmployerEmployerIdPaySchedulesTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    getEmployerEmployerIdPaySchedulesTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    getEmployerEmployerIdPensionPensionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    putEmployerEmployerIdPensionPensionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    deleteEmployerEmployerIdPensionPensionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    patchEmployerEmployerIdPensionPensionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    getEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    getEmployerEmployerIdPensionPensionIdRevisionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    getEmployerEmployerIdPensionPensionIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    deleteEmployerEmployerIdPensionPensionIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    getEmployerEmployerIdPensionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    postEmployerEmployerIdPensionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    getEmployerEmployerIdPensionsEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    getEmployerEmployerIdReportLineReportLineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    getEmployerEmployerIdReportLinesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    getEmployerEmployerIdReportingInstructionReportingInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    putEmployerEmployerIdReportingInstructionReportingInstructionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    deleteEmployerEmployerIdReportingInstructionReportingInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    getEmployerEmployerIdReportingInstructionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    postEmployerEmployerIdReportingInstructionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    getEmployerEmployerIdRevisionRevisionNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdRevisionRevisionNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    getEmployerEmployerIdRevisionRevisionNumberSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    getEmployerEmployerIdRevisionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    getEmployerEmployerIdRevisionsSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    getEmployerEmployerIdRtiTransactionRtiTransactionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    deleteEmployerEmployerIdRtiTransactionRtiTransactionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    getEmployerEmployerIdRtiTransactionRtiTransactionIdSummaryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    getEmployerEmployerIdRtiTransactionRtiTransactionIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    getEmployerEmployerIdRtiTransactionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    getEmployerEmployerIdRtiTransactionsSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    getEmployerEmployerIdRtiTransactionsTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    getEmployerEmployerIdRtiTransactionsTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    getEmployerEmployerIdSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    putEmployerEmployerIdSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    deleteEmployerEmployerIdSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    getEmployerEmployerIdSecretsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    postEmployerEmployerIdSecretsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    getEmployerEmployerIdSubContractorSubContractorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    putEmployerEmployerIdSubContractorSubContractorIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    deleteEmployerEmployerIdSubContractorSubContractorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    patchEmployerEmployerIdSubContractorSubContractorIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    postEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    getEmployerEmployerIdSubContractorSubContractorIdCisLinesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    getEmployerEmployerIdSubContractorSubContractorIdJournalLinesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    getEmployerEmployerIdSubContractorSubContractorIdRevisionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    getEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    putEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    deleteEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    getEmployerEmployerIdSubContractorSubContractorIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    getEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    getEmployerEmployerIdSubContractorsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    postEmployerEmployerIdSubContractorsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    getEmployerEmployerIdSubContractorsTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    getEmployerEmployerIdSubContractorsTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    getEmployerEmployerIdSubContractorsEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Summary',
    getEmployerEmployerIdSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    getEmployerEmployerIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    putEmployerEmployerIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    deleteEmployerEmployerIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    getEmployerEmployerIdTagTagIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Tags',
    getEmployerEmployerIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    getEmployerEmployerIdTagsEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    getEmployerEmployerIdThirdPartyTransactionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    getEmployerEmployerIdThirdPartyTransactionsTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    getEmployerEmployerIdThirdPartyTransactionsTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    getEmployerEmployerIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    deleteEmployerEmployerIdEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    getEmployerEmployerIdEffectiveDateSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
