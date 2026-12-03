import { Hono } from 'hono'
import {
  getCmsBlogSettings202609SettingsHandler,
  postCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupHandler,
  postCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationHandler,
  postCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupHandler,
  putCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryHandler,
  postCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesHandler,
  getCmsBlogSettings202609SettingsBlogIdHandler,
  getCmsBlogSettings202609SettingsBlogIdRevisionsHandler,
  getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/blog-settings/2026-09/settings',
    getCmsBlogSettings202609SettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    postCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    postCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    postCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    putCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    postCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId',
    getCmsBlogSettings202609SettingsBlogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions',
    getCmsBlogSettings202609SettingsBlogIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions/:revisionId',
    getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
