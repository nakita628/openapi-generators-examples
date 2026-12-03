import { Hono } from 'hono'
import {
  getSuppressionBlocksHandler,
  deleteSuppressionBlocksHandler,
  getSuppressionBlocksEmailHandler,
  deleteSuppressionBlocksEmailHandler,
  getSuppressionBouncesHandler,
  deleteSuppressionBouncesHandler,
  getSuppressionBouncesEmailHandler,
  deleteSuppressionBouncesEmailHandler,
  getSuppressionInvalidEmailsHandler,
  deleteSuppressionInvalidEmailsHandler,
  getSuppressionInvalidEmailsEmailHandler,
  deleteSuppressionInvalidEmailsEmailHandler,
  getSuppressionSpamReportsHandler,
  deleteSuppressionSpamReportsHandler,
  getSuppressionSpamReportsEmailHandler,
  deleteSuppressionSpamReportsEmailHandler,
  getSuppressionUnsubscribesHandler,
} from '../routes'

export const suppressionHandler = new Hono()
  .get(
    '/suppression/blocks',
    getSuppressionBlocksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/blocks',
    deleteSuppressionBlocksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/blocks/:email',
    getSuppressionBlocksEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/blocks/:email',
    deleteSuppressionBlocksEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/bounces',
    getSuppressionBouncesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/bounces',
    deleteSuppressionBouncesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/bounces/:email',
    getSuppressionBouncesEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/bounces/:email',
    deleteSuppressionBouncesEmailHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/invalid_emails',
    getSuppressionInvalidEmailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/invalid_emails',
    deleteSuppressionInvalidEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/invalid_emails/:email',
    getSuppressionInvalidEmailsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/invalid_emails/:email',
    deleteSuppressionInvalidEmailsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/spam_reports',
    getSuppressionSpamReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/spam_reports',
    deleteSuppressionSpamReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/spam_reports/:email',
    getSuppressionSpamReportsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppression/spam_reports/:email',
    deleteSuppressionSpamReportsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppression/unsubscribes',
    getSuppressionUnsubscribesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
