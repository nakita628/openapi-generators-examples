import { Elysia, t } from 'elysia'
import {
  CCFErrorSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  LoggingGetCoseEndorsementsOutSchema,
  LoggingGetCoseSignatureOutSchema,
  LoggingGetHistoricalRangeEntrySchema,
  LoggingGetHistoricalRangeEntryArraySchema,
  LoggingGetHistoricalRangeOutSchema,
  LoggingGetReceiptOutSchema,
  LoggingGetOutSchema,
  LoggingPutOutSchema,
  LoggingRecordInSchema,
  TransactionIdSchema,
  TransactionIdArraySchema,
  TxStatusSchema,
  Base64stringSchema,
  Base64stringArraySchema,
  BooleanSchema,
  JsonSchema,
  StringSchema,
  Uint64Schema,
} from '../../components/schemas'
import { AppModel } from './model'

export const app = new Elysia()
  .model({
    CCFError: CCFErrorSchema,
    GetCommitOut: GetCommitOutSchema,
    GetTxStatusOut: GetTxStatusOutSchema,
    LoggingGetCoseEndorsementsOut: LoggingGetCoseEndorsementsOutSchema,
    LoggingGetCoseSignatureOut: LoggingGetCoseSignatureOutSchema,
    LoggingGetHistoricalRangeEntry: LoggingGetHistoricalRangeEntrySchema,
    LoggingGetHistoricalRangeEntryArray: LoggingGetHistoricalRangeEntryArraySchema,
    LoggingGetHistoricalRangeOut: LoggingGetHistoricalRangeOutSchema,
    LoggingGetReceiptOut: LoggingGetReceiptOutSchema,
    LoggingGetOut: LoggingGetOutSchema,
    LoggingPutOut: LoggingPutOutSchema,
    LoggingRecordIn: LoggingRecordInSchema,
    TransactionId: TransactionIdSchema,
    TransactionIdArray: TransactionIdArraySchema,
    TxStatus: TxStatusSchema,
    Base64string: Base64stringSchema,
    Base64stringArray: Base64stringArraySchema,
    Boolean: BooleanSchema,
    Json: JsonSchema,
    String: StringSchema,
    Uint64: Uint64Schema,
  })
  .get('/app/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Json', default: 'CCFError' },
    detail: { tags: [], summary: 'OpenAPI schema', operationId: 'GetAppApi' },
  })
  .get('/app/commit', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppCommitQuery,
    response: { 200: 'GetCommitOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current commit level',
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetAppCommit',
    },
  })
  .get('/app/cose_signatures_config', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppCoseSignaturesConfig',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/custom_auth', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Json', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppCustomAuth' },
  })
  .get('/app/log/blocking/private', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogBlockingPrivateQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogBlockingPrivate',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/blocking/private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogBlockingPrivate',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/blocking/private/receipt', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogBlockingPrivateReceipt',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/cose_signed_content', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogCoseSignedContent',
      security: [{ member_cose_sign1: [] }],
    },
  })
  .get('/app/log/private', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivate',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogPrivate',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .delete('/app/log/private', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.DeleteAppLogPrivateQuery,
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'DeleteAppLogPrivate',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private/admin_only', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivateAdminOnly' },
  })
  .delete('/app/log/private/all', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'DeleteAppLogPrivateAll',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private/anonymous', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivateAnonymous' },
  })
  .post('/app/log/private/anonymous/v2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'LoggingPutOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivateAnonymousV2' },
  })
  .get('/app/log/private/backup', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateBackupQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateBackup',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/private/committed', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateCommittedQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogPrivateCommitted' },
  })
  .get('/app/log/private/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Uint64', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateCount',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/private/historical', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateHistoricalQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateHistorical',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/private/historical/handle', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateHistoricalHandleQuery,
    response: { 200: 'Json', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateHistoricalHandle',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/private/historical/sparse', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateHistoricalSparseQuery,
    response: { 200: 'LoggingGetHistoricalRangeOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateHistoricalSparse',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/private/historical_receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPrivateHistoricalReceiptQuery,
    response: { 200: 'LoggingGetReceiptOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPrivateHistoricalReceipt',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private/install_committed_index', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivateInstallCommittedIndex' },
  })
  .post('/app/log/private/optional_commit', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AppModel.PostAppLogPrivateOptionalCommitQuery,
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogPrivateOptionalCommit',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private/prefix_cert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivatePrefixCert' },
  })
  .post('/app/log/private/raw_text/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppModel.PostAppLogPrivateRawTextIdParams,
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogPrivateRawTextId',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/private/uninstall_committed_index', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogPrivateUninstallCommittedIndex' },
  })
  .get('/app/log/public', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublic',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .post('/app/log/public', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoggingRecordIn',
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppLogPublic',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .delete('/app/log/public', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.DeleteAppLogPublicQuery,
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'DeleteAppLogPublic',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .delete('/app/log/public/all', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'DeleteAppLogPublicAll',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/backup', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicBackupQuery,
    response: { 200: 'LoggingGetOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicBackup',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/cose_endorsements', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicCoseEndorsementsQuery,
    response: { 200: 'LoggingGetCoseEndorsementsOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicCoseEndorsements',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/cose_receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicCoseReceiptQuery,
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogPublicCoseReceipt' },
  })
  .get('/app/log/public/cose_signature', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicCoseSignatureQuery,
    response: { 200: 'LoggingGetCoseSignatureOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicCoseSignature',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Uint64', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicCount',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/historical/range', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicHistoricalRangeQuery,
    response: { 200: 'LoggingGetHistoricalRangeOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicHistoricalRange',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/historical_receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppLogPublicHistoricalReceiptQuery,
    response: { 200: 'LoggingGetReceiptOut', default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'GetAppLogPublicHistoricalReceipt',
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    },
  })
  .get('/app/log/public/trusted_keys', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogPublicTrustedKeys' },
  })
  .get('/app/log/public/verify_cose_receipt', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogPublicVerifyCoseReceipt' },
  })
  .get('/app/log/request_query', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogRequestQuery' },
  })
  .post('/app/log/signed_statement', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'PostAppLogSignedStatement' },
  })
  .get('/app/log/transparent_statement', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetAppLogTransparentStatement' },
  })
  .post('/app/multi_auth', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      operationId: 'PostAppMultiAuth',
      security: [{ jwt: [] }, { user_cose_sign1: [] }, {}],
    },
  })
  .get('/app/receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppReceiptQuery,
    response: { 200: 'Json', 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Receipt for a transaction',
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetAppReceipt',
    },
  })
  .get('/app/receipt/cose', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppReceiptCoseQuery,
    response: { 200: t.Void(), 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'COSE receipt for a transaction',
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetAppReceiptCose',
    },
  })
  .get('/app/tx', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppModel.GetAppTxQuery,
    response: { 200: 'GetTxStatusOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current status of a transaction',
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetAppTx',
    },
  })
