import { Hono } from 'hono'
import {
  post1IndexesIndexNameQueryHandler,
  post1IndexesQueriesHandler,
  post1IndexesIndexNameFacetsFacetNameQueryHandler,
  post1IndexesIndexNameBrowseHandler,
  post1IndexesIndexNameHandler,
  delete1IndexesIndexNameHandler,
  get1IndexesIndexNameObjectIDHandler,
  put1IndexesIndexNameObjectIDHandler,
  delete1IndexesIndexNameObjectIDHandler,
  post1IndexesIndexNameDeleteByQueryHandler,
  post1IndexesIndexNameClearHandler,
  post1IndexesIndexNameObjectIDPartialHandler,
  post1IndexesIndexNameBatchHandler,
  post1IndexesBatchHandler,
  post1IndexesObjectsHandler,
  get1IndexesIndexNameSettingsHandler,
  put1IndexesIndexNameSettingsHandler,
  get1IndexesIndexNameSynonymsObjectIDHandler,
  put1IndexesIndexNameSynonymsObjectIDHandler,
  delete1IndexesIndexNameSynonymsObjectIDHandler,
  post1IndexesIndexNameSynonymsBatchHandler,
  post1IndexesIndexNameSynonymsClearHandler,
  post1IndexesIndexNameSynonymsSearchHandler,
  get1KeysHandler,
  post1KeysHandler,
  get1KeysKeyHandler,
  put1KeysKeyHandler,
  delete1KeysKeyHandler,
  post1KeysKeyRestoreHandler,
  get1IndexesIndexNameRulesObjectIDHandler,
  put1IndexesIndexNameRulesObjectIDHandler,
  delete1IndexesIndexNameRulesObjectIDHandler,
  post1IndexesIndexNameRulesBatchHandler,
  post1IndexesIndexNameRulesClearHandler,
  post1IndexesIndexNameRulesSearchHandler,
  post1DictionariesDictionaryNameBatchHandler,
  post1DictionariesDictionaryNameSearchHandler,
  get1DictionariesSettingsHandler,
  put1DictionariesSettingsHandler,
  get1DictionariesLanguagesHandler,
  get1ClustersMappingHandler,
  post1ClustersMappingHandler,
  post1ClustersMappingBatchHandler,
  get1ClustersMappingTopHandler,
  get1ClustersMappingUserIDHandler,
  delete1ClustersMappingUserIDHandler,
  get1ClustersHandler,
  post1ClustersMappingSearchHandler,
  get1ClustersMappingPendingHandler,
  get1SecuritySourcesHandler,
  put1SecuritySourcesHandler,
  post1SecuritySourcesAppendHandler,
  delete1SecuritySourcesSourceHandler,
  get1LogsHandler,
  get1TaskTaskIDHandler,
  get1IndexesIndexNameTaskTaskIDHandler,
  post1IndexesIndexNameOperationHandler,
  get1IndexesHandler,
} from '../routes'

export const _1Handler = new Hono()
  .post(
    '/1/indexes/:indexName/query',
    post1IndexesIndexNameQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/*/queries',
    post1IndexesQueriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    post1IndexesIndexNameFacetsFacetNameQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/browse',
    post1IndexesIndexNameBrowseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName',
    post1IndexesIndexNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/indexes/:indexName',
    delete1IndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    get1IndexesIndexNameObjectIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    put1IndexesIndexNameObjectIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    delete1IndexesIndexNameObjectIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    post1IndexesIndexNameDeleteByQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/clear',
    post1IndexesIndexNameClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    post1IndexesIndexNameObjectIDPartialHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/batch',
    post1IndexesIndexNameBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/*/batch',
    post1IndexesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/*/objects',
    post1IndexesObjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes/:indexName/settings',
    get1IndexesIndexNameSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/indexes/:indexName/settings',
    put1IndexesIndexNameSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    get1IndexesIndexNameSynonymsObjectIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    put1IndexesIndexNameSynonymsObjectIDHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    delete1IndexesIndexNameSynonymsObjectIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    post1IndexesIndexNameSynonymsBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    post1IndexesIndexNameSynonymsClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    post1IndexesIndexNameSynonymsSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/keys',
    get1KeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/keys',
    post1KeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/keys/:key',
    get1KeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/keys/:key',
    put1KeysKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/keys/:key',
    delete1KeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/keys/:key/restore',
    post1KeysKeyRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    get1IndexesIndexNameRulesObjectIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    put1IndexesIndexNameRulesObjectIDHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    delete1IndexesIndexNameRulesObjectIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    post1IndexesIndexNameRulesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    post1IndexesIndexNameRulesClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    post1IndexesIndexNameRulesSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    post1DictionariesDictionaryNameBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    post1DictionariesDictionaryNameSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/dictionaries/*/settings',
    get1DictionariesSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/dictionaries/*/settings',
    put1DictionariesSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/dictionaries/*/languages',
    get1DictionariesLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/clusters/mapping',
    get1ClustersMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/clusters/mapping',
    post1ClustersMappingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/clusters/mapping/batch',
    post1ClustersMappingBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/clusters/mapping/top',
    get1ClustersMappingTopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/clusters/mapping/:userID',
    get1ClustersMappingUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/clusters/mapping/:userID',
    delete1ClustersMappingUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/clusters',
    get1ClustersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/clusters/mapping/search',
    post1ClustersMappingSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/clusters/mapping/pending',
    get1ClustersMappingPendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/security/sources',
    get1SecuritySourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/1/security/sources',
    put1SecuritySourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/security/sources/append',
    post1SecuritySourcesAppendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/1/security/sources/:source',
    delete1SecuritySourcesSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/logs',
    get1LogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/task/:taskID',
    get1TaskTaskIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    get1IndexesIndexNameTaskTaskIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1/indexes/:indexName/operation',
    post1IndexesIndexNameOperationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/1/indexes',
    get1IndexesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
