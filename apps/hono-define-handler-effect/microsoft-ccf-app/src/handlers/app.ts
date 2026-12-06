import { Hono } from 'hono'
import {
  getAppApiHandler,
  getAppCommitHandler,
  getAppCoseSignaturesConfigHandler,
  getAppCustomAuthHandler,
  getAppLogBlockingPrivateHandler,
  postAppLogBlockingPrivateHandler,
  postAppLogBlockingPrivateReceiptHandler,
  postAppLogCoseSignedContentHandler,
  getAppLogPrivateHandler,
  postAppLogPrivateHandler,
  deleteAppLogPrivateHandler,
  postAppLogPrivateAdminOnlyHandler,
  deleteAppLogPrivateAllHandler,
  postAppLogPrivateAnonymousHandler,
  postAppLogPrivateAnonymousV2Handler,
  getAppLogPrivateBackupHandler,
  getAppLogPrivateCommittedHandler,
  getAppLogPrivateCountHandler,
  getAppLogPrivateHistoricalHandler,
  getAppLogPrivateHistoricalHandleHandler,
  getAppLogPrivateHistoricalSparseHandler,
  getAppLogPrivateHistoricalReceiptHandler,
  postAppLogPrivateInstallCommittedIndexHandler,
  postAppLogPrivateOptionalCommitHandler,
  postAppLogPrivatePrefixCertHandler,
  postAppLogPrivateRawTextIdHandler,
  postAppLogPrivateUninstallCommittedIndexHandler,
  getAppLogPublicHandler,
  postAppLogPublicHandler,
  deleteAppLogPublicHandler,
  deleteAppLogPublicAllHandler,
  getAppLogPublicBackupHandler,
  getAppLogPublicCoseEndorsementsHandler,
  getAppLogPublicCoseReceiptHandler,
  getAppLogPublicCoseSignatureHandler,
  getAppLogPublicCountHandler,
  getAppLogPublicHistoricalRangeHandler,
  getAppLogPublicHistoricalReceiptHandler,
  getAppLogPublicTrustedKeysHandler,
  getAppLogPublicVerifyCoseReceiptHandler,
  getAppLogRequestQueryHandler,
  postAppLogSignedStatementHandler,
  getAppLogTransparentStatementHandler,
  postAppMultiAuthHandler,
  getAppReceiptHandler,
  getAppReceiptCoseHandler,
  getAppTxHandler,
} from '../routes'

export const appHandler = new Hono()
  .get(
    '/app/api',
    getAppApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/commit',
    getAppCommitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/cose_signatures_config',
    getAppCoseSignaturesConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/custom_auth',
    getAppCustomAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/blocking/private',
    getAppLogBlockingPrivateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/blocking/private',
    postAppLogBlockingPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/blocking/private/receipt',
    postAppLogBlockingPrivateReceiptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/cose_signed_content',
    postAppLogCoseSignedContentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private',
    getAppLogPrivateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private',
    postAppLogPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app/log/private',
    deleteAppLogPrivateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/admin_only',
    postAppLogPrivateAdminOnlyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app/log/private/all',
    deleteAppLogPrivateAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/anonymous',
    postAppLogPrivateAnonymousHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/anonymous/v2',
    postAppLogPrivateAnonymousV2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/backup',
    getAppLogPrivateBackupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/committed',
    getAppLogPrivateCommittedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/count',
    getAppLogPrivateCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/historical',
    getAppLogPrivateHistoricalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/historical/handle',
    getAppLogPrivateHistoricalHandleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/historical/sparse',
    getAppLogPrivateHistoricalSparseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/private/historical_receipt',
    getAppLogPrivateHistoricalReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/install_committed_index',
    postAppLogPrivateInstallCommittedIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/optional_commit',
    postAppLogPrivateOptionalCommitHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/prefix_cert',
    postAppLogPrivatePrefixCertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/raw_text/:id',
    postAppLogPrivateRawTextIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/private/uninstall_committed_index',
    postAppLogPrivateUninstallCommittedIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public',
    getAppLogPublicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/public',
    postAppLogPublicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app/log/public',
    deleteAppLogPublicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app/log/public/all',
    deleteAppLogPublicAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/backup',
    getAppLogPublicBackupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/cose_endorsements',
    getAppLogPublicCoseEndorsementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/cose_receipt',
    getAppLogPublicCoseReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/cose_signature',
    getAppLogPublicCoseSignatureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/count',
    getAppLogPublicCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/historical/range',
    getAppLogPublicHistoricalRangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/historical_receipt',
    getAppLogPublicHistoricalReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/trusted_keys',
    getAppLogPublicTrustedKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/public/verify_cose_receipt',
    getAppLogPublicVerifyCoseReceiptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/request_query',
    getAppLogRequestQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/log/signed_statement',
    postAppLogSignedStatementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/log/transparent_statement',
    getAppLogTransparentStatementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app/multi_auth',
    postAppMultiAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/receipt',
    getAppReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/receipt/cose',
    getAppReceiptCoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app/tx',
    getAppTxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
