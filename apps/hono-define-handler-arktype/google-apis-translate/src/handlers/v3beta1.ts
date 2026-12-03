import { Hono } from 'hono'
import {
  getV3beta1NameHandler,
  deleteV3beta1NameHandler,
  getV3beta1NameLocationsHandler,
  getV3beta1NameOperationsHandler,
  postV3beta1NameCancelHandler,
  postV3beta1NameWaitHandler,
  getV3beta1ParentGlossariesHandler,
  postV3beta1ParentGlossariesHandler,
  getV3beta1ParentSupportedLanguagesHandler,
  postV3beta1ParentBatchTranslateDocumentHandler,
  postV3beta1ParentBatchTranslateTextHandler,
  postV3beta1ParentDetectLanguageHandler,
  postV3beta1ParentTranslateDocumentHandler,
  postV3beta1ParentTranslateTextHandler,
} from '../routes'

export const v3beta1Handler = new Hono()
  .get(
    '/v3beta1/:name',
    getV3beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3beta1/:name',
    deleteV3beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name/locations',
    getV3beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name/operations',
    getV3beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:cancel',
    postV3beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:wait',
    postV3beta1NameWaitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/glossaries',
    getV3beta1ParentGlossariesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/glossaries',
    postV3beta1ParentGlossariesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/supportedLanguages',
    getV3beta1ParentSupportedLanguagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent:batchTranslateDocument',
    postV3beta1ParentBatchTranslateDocumentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent:batchTranslateText',
    postV3beta1ParentBatchTranslateTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent:detectLanguage',
    postV3beta1ParentDetectLanguageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent:translateDocument',
    postV3beta1ParentTranslateDocumentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent:translateText',
    postV3beta1ParentTranslateTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
