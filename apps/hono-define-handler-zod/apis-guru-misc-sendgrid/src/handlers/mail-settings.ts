import { Hono } from 'hono'
import {
  getMailSettingsHandler,
  getMailSettingsAddressWhitelistHandler,
  patchMailSettingsAddressWhitelistHandler,
  getMailSettingsBouncePurgeHandler,
  patchMailSettingsBouncePurgeHandler,
  getMailSettingsFooterHandler,
  patchMailSettingsFooterHandler,
  getMailSettingsForwardBounceHandler,
  patchMailSettingsForwardBounceHandler,
  getMailSettingsForwardSpamHandler,
  patchMailSettingsForwardSpamHandler,
  getMailSettingsTemplateHandler,
  patchMailSettingsTemplateHandler,
} from '../routes'

export const mailSettingsHandler = new Hono()
  .get(
    '/mail_settings',
    getMailSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/address_whitelist',
    getMailSettingsAddressWhitelistHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/address_whitelist',
    patchMailSettingsAddressWhitelistHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/bounce_purge',
    getMailSettingsBouncePurgeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/bounce_purge',
    patchMailSettingsBouncePurgeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/footer',
    getMailSettingsFooterHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/footer',
    patchMailSettingsFooterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/forward_bounce',
    getMailSettingsForwardBounceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/forward_bounce',
    patchMailSettingsForwardBounceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/forward_spam',
    getMailSettingsForwardSpamHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/forward_spam',
    patchMailSettingsForwardSpamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail_settings/template',
    getMailSettingsTemplateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mail_settings/template',
    patchMailSettingsTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
