import { Hono } from 'hono'
import {
  getGwApiV1AccountsHandler,
  postGwApiV1AccountsHandler,
  patchGwApiV1AccountsHandler,
  postGwApiV1AccountsDocumentsHandler,
  getGwApiV1AccountsAccountIdTasksHandler,
  postGwApiV1AccountsAccountIdTasksHandler,
  patchGwApiV1AccountsAccountIdTasksHandler,
  postGwApiV1BalancesQueryHandler,
  postGwApiV1BankInstructionsHandler,
  postGwApiV1BankInstructionsQueryHandler,
  postGwApiV1BankInstructionsBulkHandler,
  postGwApiV1EchoSignedJwtHandler,
  postGwApiV1ExternalAssetTransfersHandler,
  postGwApiV1ExternalAssetTransfersBulkHandler,
  postGwApiV1ExternalCashTransfersHandler,
  postGwApiV1ExternalCashTransfersQueryHandler,
  postGwApiV1ExternalCashTransfersBulkHandler,
  postGwApiV1InstructionsCancelHandler,
  postGwApiV1InstructionsCancelBulkHandler,
  postGwApiV1InstructionsQueryHandler,
  postGwApiV1InternalAssetTransfersHandler,
  postGwApiV1InternalAssetTransfersBulkHandler,
  postGwApiV1InternalCashTransfersHandler,
  postGwApiV1InternalCashTransfersBulkHandler,
  postGwApiV1RestrictionsHandler,
  postGwApiV1RestrictionsVerifyHandler,
  postGwApiV1SsoBrowserSessionsHandler,
  postGwApiV1SsoSessionsHandler,
  postGwApiV1StatementsHandler,
  postGwApiV1TaxDocumentsHandler,
  postGwApiV1TaxVouchersHandler,
  postGwApiV1TradeConfirmationsHandler,
  postGwApiV2ExternalAssetTransfersHandler,
  postGwApiV2ExternalAssetTransfersBulkHandler,
  getGwApiV1AccountsAccountIdStatusHandler,
  patchGwApiV1AccountsAccountIdStatusHandler,
  getGwApiV1RequestsRequestIdStatusHandler,
  patchGwApiV1RequestsRequestIdStatusHandler,
  getGwApiV1AccountsLoginMessagesHandler,
  getGwApiV1AccountsStatusHandler,
  getGwApiV1AccountsAccountIdDetailsHandler,
  getGwApiV1AccountsAccountIdKycHandler,
  getGwApiV1AccountsAccountIdLoginMessagesHandler,
  getGwApiV1ClientInstructionsClientInstructionIdHandler,
  getGwApiV1EchoHttpsHandler,
  getGwApiV1EnumerationsComplexAssetTransferHandler,
  getGwApiV1EnumerationsEnumerationTypeHandler,
  getGwApiV1FormsHandler,
  getGwApiV1FormsRequiredFormsHandler,
  getGwApiV1InstructionSetsInstructionSetIdHandler,
  getGwApiV1InstructionsInstructionIdHandler,
  getGwApiV1ParticipatingBanksHandler,
  getGwApiV1RequestsHandler,
  getGwApiV1RestrictionsAccountHandler,
  getGwApiV1RestrictionsIdsHandler,
  getGwApiV1RestrictionsListHandler,
  getGwApiV1RestrictionsListsIdsHandler,
  getGwApiV1RestrictionsRestrictionHandler,
  getGwApiV1RestrictionsRestrictionScopeHandler,
  getGwApiV1RestrictionsUserHandler,
  getGwApiV1StatementsAvailableHandler,
  getGwApiV1TaxDocumentsAvailableHandler,
  getGwApiV1TaxVouchersActiveCountriesHandler,
  getGwApiV1TaxVouchersDividendsHandler,
  getGwApiV1TaxVouchersYearsHandler,
  getGwApiV1TaxVouchersRequestIdDownloadHandler,
  getGwApiV1TaxVouchersRequestIdStateHandler,
  getGwApiV1TradeConfirmationsAvailableHandler,
  getGwApiV1ValidationsUsernamesUsernameHandler,
} from '../routes'

export const gwHandler = new Hono()
  .get(
    '/gw/api/v1/accounts',
    getGwApiV1AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/accounts',
    postGwApiV1AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gw/api/v1/accounts',
    patchGwApiV1AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/accounts/documents',
    postGwApiV1AccountsDocumentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    getGwApiV1AccountsAccountIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    postGwApiV1AccountsAccountIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    patchGwApiV1AccountsAccountIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/balances/query',
    postGwApiV1BalancesQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/bank-instructions',
    postGwApiV1BankInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/bank-instructions/query',
    postGwApiV1BankInstructionsQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/bank-instructions:bulk',
    postGwApiV1BankInstructionsBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/echo/signed-jwt',
    postGwApiV1EchoSignedJwtHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/external-asset-transfers',
    postGwApiV1ExternalAssetTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/external-asset-transfers:bulk',
    postGwApiV1ExternalAssetTransfersBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    postGwApiV1ExternalCashTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    postGwApiV1ExternalCashTransfersQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    postGwApiV1ExternalCashTransfersBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    postGwApiV1InstructionsCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    postGwApiV1InstructionsCancelBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/instructions/query',
    postGwApiV1InstructionsQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    postGwApiV1InternalAssetTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    postGwApiV1InternalAssetTransfersBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    postGwApiV1InternalCashTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    postGwApiV1InternalCashTransfersBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/restrictions',
    postGwApiV1RestrictionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    postGwApiV1RestrictionsVerifyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    postGwApiV1SsoBrowserSessionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/sso-sessions',
    postGwApiV1SsoSessionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/statements',
    postGwApiV1StatementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/tax-documents',
    postGwApiV1TaxDocumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    postGwApiV1TaxVouchersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    postGwApiV1TradeConfirmationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    postGwApiV2ExternalAssetTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gw/api/v2/external-asset-transfers:bulk',
    postGwApiV2ExternalAssetTransfersBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    getGwApiV1AccountsAccountIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    patchGwApiV1AccountsAccountIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    getGwApiV1RequestsRequestIdStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    patchGwApiV1RequestsRequestIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    getGwApiV1AccountsLoginMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/status',
    getGwApiV1AccountsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    getGwApiV1AccountsAccountIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    getGwApiV1AccountsAccountIdKycHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    getGwApiV1AccountsAccountIdLoginMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    getGwApiV1ClientInstructionsClientInstructionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/echo/https',
    getGwApiV1EchoHttpsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    getGwApiV1EnumerationsComplexAssetTransferHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    getGwApiV1EnumerationsEnumerationTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/forms',
    getGwApiV1FormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    getGwApiV1FormsRequiredFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    getGwApiV1InstructionSetsInstructionSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    getGwApiV1InstructionsInstructionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/participating-banks',
    getGwApiV1ParticipatingBanksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/requests',
    getGwApiV1RequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/account',
    getGwApiV1RestrictionsAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    getGwApiV1RestrictionsIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/list',
    getGwApiV1RestrictionsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    getGwApiV1RestrictionsListsIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    getGwApiV1RestrictionsRestrictionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    getGwApiV1RestrictionsRestrictionScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/restrictions/user',
    getGwApiV1RestrictionsUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/statements/available',
    getGwApiV1StatementsAvailableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    getGwApiV1TaxDocumentsAvailableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    getGwApiV1TaxVouchersActiveCountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    getGwApiV1TaxVouchersDividendsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    getGwApiV1TaxVouchersYearsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    getGwApiV1TaxVouchersRequestIdDownloadHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    getGwApiV1TaxVouchersRequestIdStateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    getGwApiV1TradeConfirmationsAvailableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    getGwApiV1ValidationsUsernamesUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
