import { Hono } from 'hono'
import {
  postFdxNotificationsHandler,
  getFdxRecipientsHandler,
  getFdxConsentsHandler,
  getFdxConsentsConsentIdRevocationHandler,
  putFdxConsentsConsentIdRevocationHandler,
  getFdxConsentsConsentIdHandler,
  getFdxRecipientRecipientIdHandler,
} from '../routes'

export const fdxHandler = new Hono()
  .post(
    '/fdx/notifications',
    postFdxNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fdx/recipients',
    getFdxRecipientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fdx/consents',
    getFdxConsentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    getFdxConsentsConsentIdRevocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    putFdxConsentsConsentIdRevocationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fdx/consents/:consentId',
    getFdxConsentsConsentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fdx/recipient/:recipientId',
    getFdxRecipientRecipientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
