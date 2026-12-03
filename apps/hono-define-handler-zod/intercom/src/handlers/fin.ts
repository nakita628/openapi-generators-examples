import { Hono } from 'hono'
import {
  postFinStartHandler,
  postFinReplyHandler,
  postFinCsatHandler,
  postFinCapabilitiesHandler,
  postFinAskHandler,
  postFinProceduresProcedureIdRunHandler,
  postFinEscalateHandler,
} from '../routes'

export const finHandler = new Hono()
  .post(
    '/fin/start',
    postFinStartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/reply',
    postFinReplyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/csat',
    postFinCsatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/capabilities',
    postFinCapabilitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/ask',
    postFinAskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    postFinProceduresProcedureIdRunHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fin/escalate',
    postFinEscalateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
