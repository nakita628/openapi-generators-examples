import { Hono } from 'hono'
import {
  getQuotesIdsHandler,
  getQuotesQuoteIdHandler,
  deleteQuotesQuoteIdHandler,
  postQuotesQuoteIdConfirmationSendHandler,
  getQuotesQuoteIdCustomFieldsHandler,
  putQuotesQuoteIdCustomFieldsHandler,
  getQuotesQuoteIdDatesHandler,
  getQuotesQuoteIdFinanceHandler,
  postQuotesQuoteIdFinancePayablesHandler,
  putQuotesQuoteIdFinancePayablesPayableIdHandler,
  deleteQuotesQuoteIdFinancePayablesPayableIdHandler,
  postQuotesQuoteIdFinanceReceivablesHandler,
  putQuotesQuoteIdFinanceReceivablesReceivableIdHandler,
  deleteQuotesQuoteIdFinanceReceivablesReceivableIdHandler,
  getQuotesQuoteIdInstructionsHandler,
  putQuotesQuoteIdInstructionsHandler,
  postQuotesQuoteIdLanguageCombinationsHandler,
  postQuotesQuoteIdStartHandler,
  postQuotesQuoteIdTasksHandler,
} from '../routes'

export const quotesHandler = new Hono()
  .get(
    '/quotes/ids',
    getQuotesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quoteId',
    getQuotesQuoteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quotes/:quoteId',
    deleteQuotesQuoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/confirmation/send',
    postQuotesQuoteIdConfirmationSendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quoteId/customFields',
    getQuotesQuoteIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotes/:quoteId/customFields',
    putQuotesQuoteIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quoteId/dates',
    getQuotesQuoteIdDatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quoteId/finance',
    getQuotesQuoteIdFinanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    postQuotesQuoteIdFinancePayablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    putQuotesQuoteIdFinancePayablesPayableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    deleteQuotesQuoteIdFinancePayablesPayableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    postQuotesQuoteIdFinanceReceivablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    putQuotesQuoteIdFinanceReceivablesReceivableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    deleteQuotesQuoteIdFinanceReceivablesReceivableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quoteId/instructions',
    getQuotesQuoteIdInstructionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotes/:quoteId/instructions',
    putQuotesQuoteIdInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    postQuotesQuoteIdLanguageCombinationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/start',
    postQuotesQuoteIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quoteId/tasks',
    postQuotesQuoteIdTasksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
