import { Hono } from 'hono'
import {
  getActionSendDiagnosticInterruptHandler,
  postActionSendDiagnosticInterruptHandler,
} from '../routes'

export const actionSendDiagnosticInterruptHandler = new Hono()
  .get(
    '/#Action=SendDiagnosticInterrupt',
    getActionSendDiagnosticInterruptHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendDiagnosticInterrupt',
    postActionSendDiagnosticInterruptHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
