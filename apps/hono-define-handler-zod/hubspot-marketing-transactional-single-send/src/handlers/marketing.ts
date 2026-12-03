import { Hono } from 'hono'
import {
  postMarketingTransactional202609SingleEmailSendHandler,
  getMarketingTransactional202609SmtpTokensHandler,
  postMarketingTransactional202609SmtpTokensHandler,
  getMarketingTransactional202609SmtpTokensTokenIdHandler,
  deleteMarketingTransactional202609SmtpTokensTokenIdHandler,
  postMarketingTransactional202609SmtpTokensTokenIdPasswordResetHandler,
} from '../routes'

export const marketingHandler = new Hono()
  .post(
    '/marketing/transactional/2026-09/single-email/send',
    postMarketingTransactional202609SingleEmailSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens',
    getMarketingTransactional202609SmtpTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens',
    postMarketingTransactional202609SmtpTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    getMarketingTransactional202609SmtpTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    deleteMarketingTransactional202609SmtpTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    postMarketingTransactional202609SmtpTokensTokenIdPasswordResetHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
