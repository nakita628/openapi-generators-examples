import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesErrorCauseSchema,
  TypesErrorResponseBaseSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesResultSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesUintSchema,
  IndicesReloadSearchAnalyzersReloadDetailsSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsTypesSynonymRuleSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymsUpdateResultSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
} from '../../components/schemas'
import { SynonymsModel } from './model'

export const synonyms = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesErrorResponseBase: TypesErrorResponseBaseSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesResult: TypesResultSchema,
    TypesShardFailure: TypesShardFailureSchema,
    TypesShardStatistics: TypesShardStatisticsSchema,
    TypesUint: TypesUintSchema,
    IndicesReloadSearchAnalyzersReloadDetails: IndicesReloadSearchAnalyzersReloadDetailsSchema,
    IndicesReloadSearchAnalyzersReloadResult: IndicesReloadSearchAnalyzersReloadResultSchema,
    SynonymsTypesSynonymRule: SynonymsTypesSynonymRuleSchema,
    SynonymsTypesSynonymRuleRead: SynonymsTypesSynonymRuleReadSchema,
    SynonymsTypesSynonymString: SynonymsTypesSynonymStringSchema,
    SynonymsTypesSynonymsUpdateResult: SynonymsTypesSynonymsUpdateResultSchema,
    SynonymsGetSynonymsSetsSynonymsSetItem: SynonymsGetSynonymsSetsSynonymsSetItemSchema,
  })
  .get('/_synonyms/:set_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsGetSynonymParams,
    query: SynonymsModel.synonymsGetSynonymQuery,
    response: { 200: SynonymsModel.synonymsGetSynonymResponse200 },
    detail: {
      tags: ['synonyms'],
      summary: 'Get a synonym set',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonym',
    },
  })
  .put('/_synonyms/:set_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsPutSynonymParams,
    query: SynonymsModel.synonymsPutSynonymQuery,
    body: SynonymsModel.synonymsPutSynonymBody,
    response: { 200: SynonymsModel.synonymsPutSynonymResponse200, 400: 'TypesErrorResponseBase' },
    detail: {
      tags: ['synonyms'],
      summary: 'Create or update a synonym set',
      description:
        'Synonym sets are limited to a maximum of 100,000 synonym rules per set by default.\nThis limit is configurable using the `synonyms.max_synonym_rules` cluster setting.\n\nWhen an existing synonyms set is updated, the search analyzers that use the synonyms set are reloaded automatically for all indices.\nThis is equivalent to invoking the reload search analyzers API for all indices that use the synonyms set.\n\nFor practical examples of how to create or update a synonyms set, refer to the External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-put-synonym',
    },
  })
  .delete('/_synonyms/:set_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsDeleteSynonymParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['synonyms'],
      summary: 'Delete a synonym set',
      description:
        "You can only delete a synonyms set that is not in use by any index analyzer.\n\nSynonyms sets can be used in synonym graph token filters and synonym token filters.\nThese synonym filters can be used as part of search analyzers.\n\nAnalyzers need to be loaded when an index is restored (such as when a node starts, or the index becomes open).\nEven if the analyzer is not used on any field mapping, it still needs to be loaded on the index recovery phase.\n\nIf any analyzers cannot be loaded, the index becomes unavailable and the cluster status becomes red or yellow as index shards are not available.\nTo prevent that, synonyms sets that are used in analyzers can't be deleted.\nA delete request in this case will return a 400 response code.\n\nTo remove a synonyms set, you must first remove all indices that contain analyzers using it.\nYou can migrate an index by creating a new index that does not contain the token filter with the synonyms set, and use the reindex API in order to copy over the index data.\nOnce finished, you can delete the index.\nWhen the synonyms set is not used in analyzers, you will be able to delete it.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n",
      operationId: 'synonyms-delete-synonym',
    },
  })
  .get('/_synonyms/:set_id/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsGetSynonymRuleParams,
    response: { 200: 'SynonymsTypesSynonymRuleRead' },
    detail: {
      tags: ['synonyms'],
      summary: 'Get a synonym rule',
      description:
        'Get a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonym-rule',
    },
  })
  .put('/_synonyms/:set_id/:rule_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsPutSynonymRuleParams,
    query: SynonymsModel.synonymsPutSynonymRuleQuery,
    body: SynonymsModel.synonymsPutSynonymRuleBody,
    response: { 200: 'SynonymsTypesSynonymsUpdateResult' },
    detail: {
      tags: ['synonyms'],
      summary: 'Create or update a synonym rule',
      description:
        'Create or update a synonym rule in a synonym set.\n\nIf any of the synonym rules included is invalid, the API returns an error.\n\nWhen you update a synonym rule, all analyzers using the synonyms set will be reloaded automatically to reflect the new rule.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-put-synonym-rule',
    },
  })
  .delete('/_synonyms/:set_id/:rule_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SynonymsModel.synonymsDeleteSynonymRuleParams,
    query: SynonymsModel.synonymsDeleteSynonymRuleQuery,
    response: { 200: 'SynonymsTypesSynonymsUpdateResult' },
    detail: {
      tags: ['synonyms'],
      summary: 'Delete a synonym rule',
      description:
        'Delete a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-delete-synonym-rule',
    },
  })
  .get('/_synonyms', ({ query }) => { throw new Error('Not implemented') }, {
    query: SynonymsModel.synonymsGetSynonymsSetsQuery,
    response: { 200: SynonymsModel.synonymsGetSynonymsSetsResponse200 },
    detail: {
      tags: ['synonyms'],
      summary: 'Get all synonym sets',
      description:
        'Get a summary of all defined synonym sets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonyms-sets',
    },
  })
