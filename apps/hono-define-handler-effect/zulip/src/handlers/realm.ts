import { Hono } from 'hono'
import {
  postRealmEmojiEmojiNameHandler,
  deleteRealmEmojiEmojiNameHandler,
  getRealmEmojiHandler,
  getRealmPresenceHandler,
  getRealmDomainsHandler,
  postRealmDomainsHandler,
  deleteRealmDomainsDomainHandler,
  patchRealmDomainsDomainHandler,
  postRealmDeactivateHandler,
  getRealmProfileFieldsHandler,
  postRealmProfileFieldsHandler,
  patchRealmProfileFieldsHandler,
  deleteRealmProfileFieldsFieldIdHandler,
  patchRealmProfileFieldsFieldIdHandler,
  patchRealmUserSettingsDefaultsHandler,
  getRealmLinkifiersHandler,
  patchRealmLinkifiersHandler,
  postRealmFiltersHandler,
  deleteRealmFiltersFilterIdHandler,
  patchRealmFiltersFilterIdHandler,
  postRealmPlaygroundsHandler,
  deleteRealmPlaygroundsPlaygroundIdHandler,
  postRealmTestWelcomeBotCustomMessageHandler,
} from '../routes'

export const realmHandler = new Hono()
  .post(
    '/realm/emoji/:emoji_name',
    postRealmEmojiEmojiNameHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/realm/emoji/:emoji_name',
    deleteRealmEmojiEmojiNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/realm/emoji',
    getRealmEmojiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/realm/presence',
    getRealmPresenceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/realm/domains',
    getRealmDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/domains',
    postRealmDomainsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/realm/domains/:domain',
    deleteRealmDomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/domains/:domain',
    patchRealmDomainsDomainHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/deactivate',
    postRealmDeactivateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/realm/profile_fields',
    getRealmProfileFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/profile_fields',
    postRealmProfileFieldsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/profile_fields',
    patchRealmProfileFieldsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/realm/profile_fields/:field_id',
    deleteRealmProfileFieldsFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/profile_fields/:field_id',
    patchRealmProfileFieldsFieldIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/user_settings_defaults',
    patchRealmUserSettingsDefaultsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/realm/linkifiers',
    getRealmLinkifiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/linkifiers',
    patchRealmLinkifiersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/filters',
    postRealmFiltersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/realm/filters/:filter_id',
    deleteRealmFiltersFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/realm/filters/:filter_id',
    patchRealmFiltersFilterIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/playgrounds',
    postRealmPlaygroundsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/realm/playgrounds/:playground_id',
    deleteRealmPlaygroundsPlaygroundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/realm/test_welcome_bot_custom_message',
    postRealmTestWelcomeBotCustomMessageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
