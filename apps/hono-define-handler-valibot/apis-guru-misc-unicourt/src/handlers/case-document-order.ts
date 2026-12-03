import { Hono } from 'hono'
import {
  putCaseDocumentOrderHandler,
  getCaseDocumentOrderCallbacksHandler,
  getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdHandler,
} from '../routes'

export const caseDocumentOrderHandler = new Hono()
  .put(
    '/caseDocumentOrder',
    putCaseDocumentOrderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseDocumentOrder/callbacks',
    getCaseDocumentOrderCallbacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/caseDocumentOrder/callbacks/:caseDocumentOrderCallbackId',
    getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
