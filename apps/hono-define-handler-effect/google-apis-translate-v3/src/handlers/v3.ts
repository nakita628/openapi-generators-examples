import { Hono } from 'hono'
import {
  postV3DatasetExportDataHandler,
  postV3DatasetImportDataHandler,
  getV3NameHandler,
  deleteV3NameHandler,
  patchV3NameHandler,
  getV3NameLocationsHandler,
  getV3NameOperationsHandler,
  postV3NameCancelHandler,
  postV3NameWaitHandler,
  getV3ParentAdaptiveMtDatasetsHandler,
  postV3ParentAdaptiveMtDatasetsHandler,
  getV3ParentAdaptiveMtFilesHandler,
  getV3ParentAdaptiveMtSentencesHandler,
  getV3ParentDatasetsHandler,
  postV3ParentDatasetsHandler,
  getV3ParentExamplesHandler,
  getV3ParentGlossariesHandler,
  postV3ParentGlossariesHandler,
  getV3ParentGlossaryEntriesHandler,
  postV3ParentGlossaryEntriesHandler,
  getV3ParentModelsHandler,
  postV3ParentModelsHandler,
  getV3ParentSupportedLanguagesHandler,
  postV3ParentAdaptiveMtTranslateHandler,
  postV3ParentBatchTranslateDocumentHandler,
  postV3ParentBatchTranslateTextHandler,
  postV3ParentDetectLanguageHandler,
  postV3ParentImportAdaptiveMtFileHandler,
  postV3ParentRomanizeTextHandler,
  postV3ParentTranslateDocumentHandler,
  postV3ParentTranslateTextHandler,
} from '../routes'

export const v3Handler = new Hono()
  .post(
    '/v3/:dataset:exportData',
    postV3DatasetExportDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:dataset:importData',
    postV3DatasetImportDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name',
    getV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/:name',
    deleteV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/:name',
    patchV3NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name/locations',
    getV3NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name/operations',
    getV3NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:name:cancel',
    postV3NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:name:wait',
    postV3NameWaitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/adaptiveMtDatasets',
    getV3ParentAdaptiveMtDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/adaptiveMtDatasets',
    postV3ParentAdaptiveMtDatasetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/adaptiveMtFiles',
    getV3ParentAdaptiveMtFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/adaptiveMtSentences',
    getV3ParentAdaptiveMtSentencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/datasets',
    getV3ParentDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/datasets',
    postV3ParentDatasetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/examples',
    getV3ParentExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/glossaries',
    getV3ParentGlossariesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/glossaries',
    postV3ParentGlossariesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/glossaryEntries',
    getV3ParentGlossaryEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/glossaryEntries',
    postV3ParentGlossaryEntriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/models',
    getV3ParentModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/models',
    postV3ParentModelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/supportedLanguages',
    getV3ParentSupportedLanguagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:adaptiveMtTranslate',
    postV3ParentAdaptiveMtTranslateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:batchTranslateDocument',
    postV3ParentBatchTranslateDocumentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:batchTranslateText',
    postV3ParentBatchTranslateTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:detectLanguage',
    postV3ParentDetectLanguageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:importAdaptiveMtFile',
    postV3ParentImportAdaptiveMtFileHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:romanizeText',
    postV3ParentRomanizeTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:translateDocument',
    postV3ParentTranslateDocumentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent:translateText',
    postV3ParentTranslateTextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
