import { Hono } from 'hono'
import {
  postLedgerOperationsReleaseAuthorizationHandler,
  postLedgerOperationsCaptureHandler,
  postLedgerOperationsAllocateHandler,
  postLedgerOperationsAuthorizeHandler,
  getLedgerOperationsHandler,
  postLedgerOperationsCaptureAuthorizationHandler,
  getLedgerOperationsLedgerOperationIdHandler,
} from '../routes'

export const ledgerOperationsHandler = new Hono()
  .post(
    '/ledger_operations/release_authorization',
    postLedgerOperationsReleaseAuthorizationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledger_operations/capture',
    postLedgerOperationsCaptureHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledger_operations/allocate',
    postLedgerOperationsAllocateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledger_operations/authorize',
    postLedgerOperationsAuthorizeHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledger_operations',
    getLedgerOperationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ledger_operations/capture_authorization',
    postLedgerOperationsCaptureAuthorizationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledger_operations/:ledger-operation-id',
    getLedgerOperationsLedgerOperationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
