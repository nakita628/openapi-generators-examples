import { Hono } from 'hono'
import {
  getV2AdminAnalyticsHandler,
  getV2AdminAnalyticsCustomTagsHandler,
  getV2AdminDeveloperKeysHandler,
  postV2AdminDeveloperKeysHandler,
  putV2AdminDeveloperKeysDeactivateHandler,
  putV2AdminDeveloperKeysLabelHandler,
  putV2AdminDeveloperKeysLimitsHandler,
  postV2TranslateHandler,
  postV2DocumentHandler,
  postV2DocumentDocumentIdHandler,
  postV2DocumentDocumentIdResultHandler,
  getV2GlossaryLanguagePairsHandler,
  getV2GlossariesHandler,
  postV2GlossariesHandler,
  getV2GlossariesGlossaryIdHandler,
  deleteV2GlossariesGlossaryIdHandler,
  getV2GlossariesGlossaryIdEntriesHandler,
  postV2WriteRephraseHandler,
  postV2WriteCorrectHandler,
  getV2UsageHandler,
  getV2LanguagesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/admin/analytics',
    getV2AdminAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/admin/analytics/custom-tags',
    getV2AdminAnalyticsCustomTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/admin/developer-keys',
    getV2AdminDeveloperKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/admin/developer-keys',
    postV2AdminDeveloperKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/admin/developer-keys/deactivate',
    putV2AdminDeveloperKeysDeactivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/admin/developer-keys/label',
    putV2AdminDeveloperKeysLabelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/admin/developer-keys/limits',
    putV2AdminDeveloperKeysLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/translate',
    postV2TranslateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/document',
    postV2DocumentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/document/:document_id',
    postV2DocumentDocumentIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/document/:document_id/result',
    postV2DocumentDocumentIdResultHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/glossary-language-pairs',
    getV2GlossaryLanguagePairsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/glossaries',
    getV2GlossariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/glossaries',
    postV2GlossariesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/glossaries/:glossary_id',
    getV2GlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/glossaries/:glossary_id',
    deleteV2GlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/glossaries/:glossary_id/entries',
    getV2GlossariesGlossaryIdEntriesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/write/rephrase',
    postV2WriteRephraseHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/write/correct',
    postV2WriteCorrectHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/usage',
    getV2UsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/languages',
    getV2LanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
