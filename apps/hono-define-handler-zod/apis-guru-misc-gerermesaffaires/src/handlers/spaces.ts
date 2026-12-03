import { Hono } from 'hono'
import {
  getSpacesHandler,
  postSpacesHandler,
  getSpacesAllHandler,
  getSpacesIdHandler,
  deleteSpacesIdHandler,
  patchSpacesIdHandler,
  getSpacesIdAccountingYearHandler,
  postSpacesIdAccountingYearHandler,
  getSpacesIdCollectiveDecisionHandler,
  postSpacesIdCollectiveDecisionHandler,
  getSpacesIdCompanyEntitiesHandler,
  postSpacesIdCompanyEntitiesHandler,
  getSpacesIdCompanyEntitiesAllHandler,
  getSpacesIdCompanyEntitiesCompanyIdHandler,
  patchSpacesIdCompanyEntitiesCompanyIdHandler,
  getSpacesIdCompanyEntitiesPersonIdDetailsHandler,
  postSpacesIdCompanyEntitiesPersonIdDetailsHandler,
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationHandler,
  postSpacesIdDocumentsDownloadHandler,
  getSpacesIdFoldersFolderIdPersonsMemberIdHandler,
  patchSpacesIdFoldersFolderIdPersonsMemberIdHandler,
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessHandler,
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessHandler,
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceHandler,
  getSpacesIdGroupsHandler,
  postSpacesIdGroupsHandler,
  getSpacesIdGroupsAllHandler,
  getSpacesIdGroupsGroupIdHandler,
  patchSpacesIdGroupsGroupIdHandler,
  deleteSpacesIdGroupsGroupIdFoldersFolderIdHandler,
  patchSpacesIdGroupsGroupIdFoldersFolderIdHandler,
  deleteSpacesIdGroupsGroupIdPersonsMemberIdHandler,
  patchSpacesIdGroupsGroupIdPersonsMemberIdHandler,
  getSpacesIdLegalHandler,
  patchSpacesIdLegalHandler,
  getSpacesIdLogoHandler,
  getSpacesIdPersonsHandler,
  postSpacesIdPersonsHandler,
  getSpacesIdPersonsAllHandler,
  patchSpacesIdPersonsMemberIdPlayerHandler,
  getSpacesIdPersonsPersonIdHandler,
  deleteSpacesIdPersonsPersonIdHandler,
  patchSpacesIdPersonsPersonIdHandler,
  getSpacesIdPersonsPersonIdDetailsHandler,
  postSpacesIdPersonsPersonIdDetailsHandler,
  deleteSpacesIdPersonsPersonIdDetailsDesignationHandler,
  getSpacesIdPersonsPersonIdFoldersHandler,
  getSpacesIdPersonsPersonIdGroupsHandler,
  getSpacesIdPersonsPersonIdPortfoliosHandler,
  postSpacesIdPersonsPersonIdPortfoliosHandler,
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberIdHandler,
  getSpacesIdProfessionalVehiclesHandler,
  postSpacesIdProfessionalVehiclesHandler,
  getSpacesIdSettingsNf203LogsHandler,
  postSpacesIdSettingsNf203LogsHandler,
  getSpacesIdStatusHandler,
  postSpacesIdStatusHandler,
  deleteSpacesIdStatusCodeHandler,
  getSpacesIdTaxContractsHandler,
  postSpacesIdTaxContractsHandler,
  getSpacesIdTriggersHandler,
  postSpacesIdTriggersNameHandler,
  deleteSpacesIdTriggersNameHandler,
  deleteSpacesSpaceIdCommonFoldersIdHandler,
  patchSpacesSpaceIdCommonFoldersIdHandler,
  getSpacesSpaceIdCompanyEntitiesIdFollowUpsHandler,
  getSpacesSpaceIdCustomersHandler,
  getSpacesSpaceIdCustomersAllHandler,
  getSpacesSpaceIdDocumentsHandler,
  patchSpacesSpaceIdDocumentsDocumentIdHandler,
  getSpacesSpaceIdDocumentsDocumentIdExtendHandler,
  postSpacesSpaceIdDocumentsDocumentIdExtendHandler,
  getSpacesSpaceIdDocumentsDocumentIdFoldersHandler,
  postSpacesSpaceIdDocumentsDocumentIdMailingHandler,
  getSpacesSpaceIdDocumentsDocumentIdMailingpriceHandler,
  getSpacesSpaceIdDocumentsDocumentIdVersionsHandler,
  postSpacesSpaceIdDocumentsDocumentIdVersionsHandler,
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentHandler,
  getSpacesSpaceIdDocumentsIdAccessHandler,
  getSpacesSpaceIdDocumentsIdAccountingHandler,
  getSpacesSpaceIdDocumentsIdDownloadHandler,
  getSpacesSpaceIdEmployeesHandler,
  getSpacesSpaceIdEmployeesAllHandler,
  getSpacesSpaceIdEmployersHandler,
  getSpacesSpaceIdEmployersAllHandler,
  getSpacesSpaceIdExtendHandler,
  postSpacesSpaceIdExtendHandler,
  getSpacesSpaceIdFoldersHandler,
  getSpacesSpaceIdFoldersAllHandler,
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler,
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler,
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshHandler,
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler,
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler,
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler,
  getSpacesSpaceIdFoldersIdHandler,
  patchSpacesSpaceIdFoldersIdHandler,
  deleteSpacesSpaceIdFoldersIdAccountingYearHandler,
  patchSpacesSpaceIdFoldersIdAccountingYearHandler,
  getSpacesSpaceIdFoldersIdAccountingsHandler,
  getSpacesSpaceIdFoldersIdAccountingsJournalHandler,
  getSpacesSpaceIdFoldersIdBankHandler,
  deleteSpacesSpaceIdFoldersIdBankHandler,
  patchSpacesSpaceIdFoldersIdBankHandler,
  getSpacesSpaceIdFoldersIdBankStatementsHandler,
  postSpacesSpaceIdFoldersIdBankStatementsHandler,
  patchSpacesSpaceIdFoldersIdCollectiveDecisionHandler,
  getSpacesSpaceIdFoldersIdCommonFoldersHandler,
  postSpacesSpaceIdFoldersIdCommonFoldersHandler,
  getSpacesSpaceIdFoldersIdCommonFoldersAllHandler,
  getSpacesSpaceIdFoldersIdContractingPartnerHandler,
  getSpacesSpaceIdFoldersIdContractingPartnerSpaceHandler,
  getSpacesSpaceIdFoldersIdContractualDocumentsHandler,
  postSpacesSpaceIdFoldersIdContractualDocumentsHandler,
  getSpacesSpaceIdFoldersIdContractualRelationshipHandler,
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler,
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler,
  getSpacesSpaceIdFoldersIdCustomerHandler,
  deleteSpacesSpaceIdFoldersIdCustomerHandler,
  patchSpacesSpaceIdFoldersIdCustomerHandler,
  getSpacesSpaceIdFoldersIdDeliveriesJournalHandler,
  getSpacesSpaceIdFoldersIdDocumentsHandler,
  postSpacesSpaceIdFoldersIdDocumentsHandler,
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachHandler,
  getSpacesSpaceIdFoldersIdEmployeeHandler,
  deleteSpacesSpaceIdFoldersIdEmployeeHandler,
  patchSpacesSpaceIdFoldersIdEmployeeHandler,
  getSpacesSpaceIdFoldersIdExpenseProofsHandler,
  postSpacesSpaceIdFoldersIdExpenseProofsHandler,
  getSpacesSpaceIdFoldersIdExpenseReportsHandler,
  postSpacesSpaceIdFoldersIdExpenseReportsHandler,
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsHandler,
  getSpacesSpaceIdFoldersIdInsuranceHandler,
  deleteSpacesSpaceIdFoldersIdInsuranceHandler,
  patchSpacesSpaceIdFoldersIdInsuranceHandler,
  getSpacesSpaceIdFoldersIdInvoicesHandler,
  postSpacesSpaceIdFoldersIdInvoicesHandler,
  getSpacesSpaceIdFoldersIdLegalEntityHandler,
  getSpacesSpaceIdFoldersIdLoanHandler,
  deleteSpacesSpaceIdFoldersIdLoanHandler,
  patchSpacesSpaceIdFoldersIdLoanHandler,
  getSpacesSpaceIdFoldersIdMessagesHandler,
  postSpacesSpaceIdFoldersIdMessagesHandler,
  getSpacesSpaceIdFoldersIdMessagesMessageIdHandler,
  patchSpacesSpaceIdFoldersIdMessagesMessageIdHandler,
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsHandler,
  getSpacesSpaceIdFoldersIdOtherTaxesHandler,
  postSpacesSpaceIdFoldersIdOtherTaxesHandler,
  getSpacesSpaceIdFoldersIdPasswordsHandler,
  postSpacesSpaceIdFoldersIdPasswordsHandler,
  getSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler,
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler,
  patchSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler,
  getSpacesSpaceIdFoldersIdPayrollsHandler,
  postSpacesSpaceIdFoldersIdPayrollsHandler,
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler,
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler,
  getSpacesSpaceIdFoldersIdPayslipsHandler,
  postSpacesSpaceIdFoldersIdPayslipsHandler,
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdHandler,
  deleteSpacesSpaceIdFoldersIdProfessionalVehicleHandler,
  patchSpacesSpaceIdFoldersIdProfessionalVehicleHandler,
  getSpacesSpaceIdFoldersIdProviderHandler,
  deleteSpacesSpaceIdFoldersIdProviderHandler,
  patchSpacesSpaceIdFoldersIdProviderHandler,
  getSpacesSpaceIdFoldersIdRequiredDocumentsHandler,
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler,
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler,
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdHandler,
  getSpacesSpaceIdFoldersIdSectionsHandler,
  getSpacesSpaceIdFoldersIdSocialContractsHandler,
  postSpacesSpaceIdFoldersIdSocialContractsHandler,
  getSpacesSpaceIdFoldersIdSocialDeclarationsHandler,
  postSpacesSpaceIdFoldersIdSocialDeclarationsHandler,
  getSpacesSpaceIdFoldersIdSocialRegimesHandler,
  deleteSpacesSpaceIdFoldersIdSocialRegimesHandler,
  patchSpacesSpaceIdFoldersIdSocialRegimesHandler,
  getSpacesSpaceIdFoldersIdSumInvoicesHandler,
  deleteSpacesSpaceIdFoldersIdTaxContractHandler,
  patchSpacesSpaceIdFoldersIdTaxContractHandler,
  getSpacesSpaceIdFoldersIdVatDeclarationsHandler,
  postSpacesSpaceIdFoldersIdVatDeclarationsHandler,
  getSpacesSpaceIdFoldersIdDocumentClassHandler,
  postSpacesSpaceIdFoldersIdDocumentClassHandler,
  deleteSpacesSpaceIdFoldersIdDocumentClassHandler,
  getSpacesSpaceIdLegalEntitiesIdBanksHandler,
  postSpacesSpaceIdLegalEntitiesIdBanksHandler,
  getSpacesSpaceIdLegalEntitiesIdBanksAllHandler,
  getSpacesSpaceIdLegalEntitiesIdContractsHandler,
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsHandler,
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllHandler,
  getSpacesSpaceIdLegalEntitiesIdCustomersHandler,
  postSpacesSpaceIdLegalEntitiesIdCustomersHandler,
  getSpacesSpaceIdLegalEntitiesIdCustomersAllHandler,
  getSpacesSpaceIdLegalEntitiesIdInsurancesHandler,
  postSpacesSpaceIdLegalEntitiesIdInsurancesHandler,
  getSpacesSpaceIdLegalEntitiesIdInsurancesAllHandler,
  getSpacesSpaceIdLegalEntitiesIdLoansHandler,
  postSpacesSpaceIdLegalEntitiesIdLoansHandler,
  getSpacesSpaceIdLegalEntitiesIdLoansAllHandler,
  getSpacesSpaceIdLegalEntitiesIdProvidersHandler,
  postSpacesSpaceIdLegalEntitiesIdProvidersHandler,
  getSpacesSpaceIdLegalEntitiesIdProvidersAllHandler,
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler,
  postSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler,
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllHandler,
  getSpacesSpaceIdLoansHandler,
  getSpacesSpaceIdLoansAllHandler,
  postSpacesSpaceIdPersonsIdCallForDocumentHandler,
  patchSpacesSpaceIdPersonsIdCallForDocumentHandler,
  getSpacesSpaceIdPersonsIdEmployeesHandler,
  postSpacesSpaceIdPersonsIdEmployeesHandler,
  getSpacesSpaceIdPersonsIdEmployeesAllHandler,
  getSpacesSpaceIdPersonsIdExchangeHandler,
  getSpacesSpaceIdPersonsIdFollowUpsHandler,
  postSpacesSpaceIdPersonsIdGuestInSpaceHandler,
  deleteSpacesSpaceIdPersonsIdGuestInSpaceHandler,
  patchSpacesSpaceIdPersonsIdGuestInSpaceHandler,
  getSpacesSpaceIdPersonsIdInvitationHandler,
  postSpacesSpaceIdPersonsIdInvitationHandler,
  deleteSpacesSpaceIdPersonsIdInvitationHandler,
  patchSpacesSpaceIdPersonsIdInvitationHandler,
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSendHandler,
  getSpacesSpaceIdPersonsMemberIdFoldersIdHandler,
  patchSpacesSpaceIdPersonsMemberIdFoldersIdHandler,
  getSpacesSpaceIdProvidersHandler,
  getSpacesSpaceIdProvidersAllHandler,
  getSpacesSpaceIdSearchHandler,
  getSpacesSpaceIdSocialRegimesHandler,
  getSpacesSpaceIdSocialRegimesAllHandler,
  getSpacesSpaceIdSpacesInvoicingsHandler,
} from '../routes'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    getSpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces',
    postSpacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/all',
    getSpacesAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id',
    getSpacesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id',
    deleteSpacesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id',
    patchSpacesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/accounting-year',
    getSpacesIdAccountingYearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/accounting-year',
    postSpacesIdAccountingYearHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/collective-decision',
    getSpacesIdCollectiveDecisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/collective-decision',
    postSpacesIdCollectiveDecisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/company-entities',
    getSpacesIdCompanyEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/company-entities',
    postSpacesIdCompanyEntitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/company-entities/all',
    getSpacesIdCompanyEntitiesAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    getSpacesIdCompanyEntitiesCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    patchSpacesIdCompanyEntitiesCompanyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    getSpacesIdCompanyEntitiesPersonIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    postSpacesIdCompanyEntitiesPersonIdDetailsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/documents/download',
    postSpacesIdDocumentsDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    getSpacesIdFoldersFolderIdPersonsMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    patchSpacesIdFoldersFolderIdPersonsMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/groups',
    getSpacesIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/groups',
    postSpacesIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/groups/all',
    getSpacesIdGroupsAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/groups/:groupId',
    getSpacesIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    patchSpacesIdGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    deleteSpacesIdGroupsGroupIdFoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    patchSpacesIdGroupsGroupIdFoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    deleteSpacesIdGroupsGroupIdPersonsMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    patchSpacesIdGroupsGroupIdPersonsMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/legal',
    getSpacesIdLegalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/legal',
    patchSpacesIdLegalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/logo',
    getSpacesIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons',
    getSpacesIdPersonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/persons',
    postSpacesIdPersonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/all',
    getSpacesIdPersonsAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    patchSpacesIdPersonsMemberIdPlayerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/:personId',
    getSpacesIdPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/persons/:personId',
    deleteSpacesIdPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/persons/:personId',
    patchSpacesIdPersonsPersonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    getSpacesIdPersonsPersonIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    postSpacesIdPersonsPersonIdDetailsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    deleteSpacesIdPersonsPersonIdDetailsDesignationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    getSpacesIdPersonsPersonIdFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    getSpacesIdPersonsPersonIdGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    getSpacesIdPersonsPersonIdPortfoliosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    postSpacesIdPersonsPersonIdPortfoliosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    patchSpacesIdPortfoliosPortfolioIdPersonsMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/professional-vehicles',
    getSpacesIdProfessionalVehiclesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/professional-vehicles',
    postSpacesIdProfessionalVehiclesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    getSpacesIdSettingsNf203LogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    postSpacesIdSettingsNf203LogsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/status',
    getSpacesIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/status',
    postSpacesIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/status/:code',
    deleteSpacesIdStatusCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/tax-contracts',
    getSpacesIdTaxContractsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/tax-contracts',
    postSpacesIdTaxContractsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:id/triggers',
    getSpacesIdTriggersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:id/triggers/:name',
    postSpacesIdTriggersNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:id/triggers/:name',
    deleteSpacesIdTriggersNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    deleteSpacesSpaceIdCommonFoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    patchSpacesSpaceIdCommonFoldersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    getSpacesSpaceIdCompanyEntitiesIdFollowUpsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/customers',
    getSpacesSpaceIdCustomersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/customers/all',
    getSpacesSpaceIdCustomersAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents',
    getSpacesSpaceIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    patchSpacesSpaceIdDocumentsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    getSpacesSpaceIdDocumentsDocumentIdExtendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    postSpacesSpaceIdDocumentsDocumentIdExtendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    getSpacesSpaceIdDocumentsDocumentIdFoldersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    postSpacesSpaceIdDocumentsDocumentIdMailingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    getSpacesSpaceIdDocumentsDocumentIdMailingpriceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    getSpacesSpaceIdDocumentsDocumentIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    postSpacesSpaceIdDocumentsDocumentIdVersionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    getSpacesSpaceIdDocumentsIdAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    getSpacesSpaceIdDocumentsIdAccountingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    getSpacesSpaceIdDocumentsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/employees',
    getSpacesSpaceIdEmployeesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/employees/all',
    getSpacesSpaceIdEmployeesAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/employers',
    getSpacesSpaceIdEmployersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/employers/all',
    getSpacesSpaceIdEmployersAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/extend',
    getSpacesSpaceIdExtendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/extend',
    postSpacesSpaceIdExtendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders',
    getSpacesSpaceIdFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/all',
    getSpacesSpaceIdFoldersAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    getSpacesSpaceIdFoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    patchSpacesSpaceIdFoldersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    deleteSpacesSpaceIdFoldersIdAccountingYearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    patchSpacesSpaceIdFoldersIdAccountingYearHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    getSpacesSpaceIdFoldersIdAccountingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    getSpacesSpaceIdFoldersIdAccountingsJournalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    getSpacesSpaceIdFoldersIdBankHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    deleteSpacesSpaceIdFoldersIdBankHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    patchSpacesSpaceIdFoldersIdBankHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    getSpacesSpaceIdFoldersIdBankStatementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    postSpacesSpaceIdFoldersIdBankStatementsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    patchSpacesSpaceIdFoldersIdCollectiveDecisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    getSpacesSpaceIdFoldersIdCommonFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    postSpacesSpaceIdFoldersIdCommonFoldersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    getSpacesSpaceIdFoldersIdCommonFoldersAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    getSpacesSpaceIdFoldersIdContractingPartnerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    getSpacesSpaceIdFoldersIdContractingPartnerSpaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    getSpacesSpaceIdFoldersIdContractualDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    postSpacesSpaceIdFoldersIdContractualDocumentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    getSpacesSpaceIdFoldersIdContractualRelationshipHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    postSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    getSpacesSpaceIdFoldersIdCustomerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    deleteSpacesSpaceIdFoldersIdCustomerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    patchSpacesSpaceIdFoldersIdCustomerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    getSpacesSpaceIdFoldersIdDeliveriesJournalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    getSpacesSpaceIdFoldersIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    postSpacesSpaceIdFoldersIdDocumentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    getSpacesSpaceIdFoldersIdEmployeeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    deleteSpacesSpaceIdFoldersIdEmployeeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    patchSpacesSpaceIdFoldersIdEmployeeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    getSpacesSpaceIdFoldersIdExpenseProofsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    postSpacesSpaceIdFoldersIdExpenseProofsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    getSpacesSpaceIdFoldersIdExpenseReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    postSpacesSpaceIdFoldersIdExpenseReportsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    getSpacesSpaceIdFoldersIdInsuranceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    deleteSpacesSpaceIdFoldersIdInsuranceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    patchSpacesSpaceIdFoldersIdInsuranceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    getSpacesSpaceIdFoldersIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    postSpacesSpaceIdFoldersIdInvoicesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    getSpacesSpaceIdFoldersIdLegalEntityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    getSpacesSpaceIdFoldersIdLoanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    deleteSpacesSpaceIdFoldersIdLoanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    patchSpacesSpaceIdFoldersIdLoanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    getSpacesSpaceIdFoldersIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    postSpacesSpaceIdFoldersIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    getSpacesSpaceIdFoldersIdMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    patchSpacesSpaceIdFoldersIdMessagesMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    getSpacesSpaceIdFoldersIdOtherTaxesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    postSpacesSpaceIdFoldersIdOtherTaxesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    getSpacesSpaceIdFoldersIdPasswordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    postSpacesSpaceIdFoldersIdPasswordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    getSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    deleteSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    patchSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    getSpacesSpaceIdFoldersIdPayrollsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    postSpacesSpaceIdFoldersIdPayrollsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    getSpacesSpaceIdFoldersIdPayslipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    postSpacesSpaceIdFoldersIdPayslipsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    deleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    deleteSpacesSpaceIdFoldersIdProfessionalVehicleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    patchSpacesSpaceIdFoldersIdProfessionalVehicleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    getSpacesSpaceIdFoldersIdProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    deleteSpacesSpaceIdFoldersIdProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    patchSpacesSpaceIdFoldersIdProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    getSpacesSpaceIdFoldersIdRequiredDocumentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    getSpacesSpaceIdFoldersIdSectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    getSpacesSpaceIdFoldersIdSocialContractsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    postSpacesSpaceIdFoldersIdSocialContractsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    getSpacesSpaceIdFoldersIdSocialDeclarationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    postSpacesSpaceIdFoldersIdSocialDeclarationsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    getSpacesSpaceIdFoldersIdSocialRegimesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    deleteSpacesSpaceIdFoldersIdSocialRegimesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    patchSpacesSpaceIdFoldersIdSocialRegimesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    getSpacesSpaceIdFoldersIdSumInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    deleteSpacesSpaceIdFoldersIdTaxContractHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    patchSpacesSpaceIdFoldersIdTaxContractHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    getSpacesSpaceIdFoldersIdVatDeclarationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    postSpacesSpaceIdFoldersIdVatDeclarationsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    getSpacesSpaceIdFoldersIdDocumentClassHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    postSpacesSpaceIdFoldersIdDocumentClassHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    deleteSpacesSpaceIdFoldersIdDocumentClassHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    getSpacesSpaceIdLegalEntitiesIdBanksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    postSpacesSpaceIdLegalEntitiesIdBanksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    getSpacesSpaceIdLegalEntitiesIdBanksAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    getSpacesSpaceIdLegalEntitiesIdContractsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    getSpacesSpaceIdLegalEntitiesIdCustomersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    postSpacesSpaceIdLegalEntitiesIdCustomersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    getSpacesSpaceIdLegalEntitiesIdCustomersAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    getSpacesSpaceIdLegalEntitiesIdInsurancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    postSpacesSpaceIdLegalEntitiesIdInsurancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    getSpacesSpaceIdLegalEntitiesIdInsurancesAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    getSpacesSpaceIdLegalEntitiesIdLoansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    postSpacesSpaceIdLegalEntitiesIdLoansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    getSpacesSpaceIdLegalEntitiesIdLoansAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    getSpacesSpaceIdLegalEntitiesIdProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    postSpacesSpaceIdLegalEntitiesIdProvidersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    getSpacesSpaceIdLegalEntitiesIdProvidersAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    getSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    postSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/loans',
    getSpacesSpaceIdLoansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/loans/all',
    getSpacesSpaceIdLoansAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    postSpacesSpaceIdPersonsIdCallForDocumentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    patchSpacesSpaceIdPersonsIdCallForDocumentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    getSpacesSpaceIdPersonsIdEmployeesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    postSpacesSpaceIdPersonsIdEmployeesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    getSpacesSpaceIdPersonsIdEmployeesAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    getSpacesSpaceIdPersonsIdExchangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    getSpacesSpaceIdPersonsIdFollowUpsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    postSpacesSpaceIdPersonsIdGuestInSpaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    deleteSpacesSpaceIdPersonsIdGuestInSpaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    patchSpacesSpaceIdPersonsIdGuestInSpaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    getSpacesSpaceIdPersonsIdInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    postSpacesSpaceIdPersonsIdInvitationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    deleteSpacesSpaceIdPersonsIdInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    patchSpacesSpaceIdPersonsIdInvitationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    postSpacesSpaceIdPersonsIdInvitationInvitationIdSendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    getSpacesSpaceIdPersonsMemberIdFoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    patchSpacesSpaceIdPersonsMemberIdFoldersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/providers',
    getSpacesSpaceIdProvidersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/providers/all',
    getSpacesSpaceIdProvidersAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/search',
    getSpacesSpaceIdSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    getSpacesSpaceIdSocialRegimesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    getSpacesSpaceIdSocialRegimesAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    getSpacesSpaceIdSpacesInvoicingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
