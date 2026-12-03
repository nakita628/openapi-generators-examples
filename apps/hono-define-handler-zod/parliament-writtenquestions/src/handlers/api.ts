import { Hono } from 'hono'
import {
  getApiDailyreportsDailyreportsHandler,
  getApiWrittenquestionsQuestionsHandler,
  getApiWrittenquestionsQuestionsDateUinHandler,
  getApiWrittenquestionsQuestionsIdHandler,
  getApiWrittenstatementsStatementsHandler,
  getApiWrittenstatementsStatementsDateUinHandler,
  getApiWrittenstatementsStatementsIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/dailyreports/dailyreports',
    getApiDailyreportsDailyreportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenquestions/questions',
    getApiWrittenquestionsQuestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenquestions/questions/:date/:uin',
    getApiWrittenquestionsQuestionsDateUinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenquestions/questions/:id',
    getApiWrittenquestionsQuestionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenstatements/statements',
    getApiWrittenstatementsStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenstatements/statements/:date/:uin',
    getApiWrittenstatementsStatementsDateUinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/writtenstatements/statements/:id',
    getApiWrittenstatementsStatementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
