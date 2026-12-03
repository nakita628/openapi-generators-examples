import { Elysia } from 'elysia'
import {
  GlobalTermvectorsFieldStatisticsSchema,
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermSchema,
  GlobalTermvectorsTermVectorSchema,
  GlobalTermvectorsTokenSchema,
  TypesFieldSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../../components/schemas'
import { TermvectorsModel } from './model'

export const termvectors = new Elysia()
  .model({
    GlobalTermvectorsFieldStatistics: GlobalTermvectorsFieldStatisticsSchema,
    GlobalTermvectorsFilter: GlobalTermvectorsFilterSchema,
    GlobalTermvectorsTerm: GlobalTermvectorsTermSchema,
    GlobalTermvectorsTermVector: GlobalTermvectorsTermVectorSchema,
    GlobalTermvectorsToken: GlobalTermvectorsTokenSchema,
    TypesField: TypesFieldSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesVersionNumber: TypesVersionNumberSchema,
    TypesVersionType: TypesVersionTypeSchema,
  })
  .get('/:alias/_termvectors/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectorsParams,
    query: TermvectorsModel.termvectorsQuery,
    body: TermvectorsModel.termvectorsBody,
    response: { 200: TermvectorsModel.termvectorsResponse200 },
    detail: {
      tags: ['document'],
      summary: 'Get term vector information',
      description:
        "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
      operationId: 'termvectors',
    },
  })
  .post('/:alias/_termvectors/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors1Params,
    query: TermvectorsModel.termvectors1Query,
    body: TermvectorsModel.termvectors1Body,
    response: { 200: TermvectorsModel.termvectors1Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get term vector information',
      description:
        "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
      operationId: 'termvectors-1',
    },
  })
  .get('/:alias/_termvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors2Params,
    query: TermvectorsModel.termvectors2Query,
    body: TermvectorsModel.termvectors2Body,
    response: { 200: TermvectorsModel.termvectors2Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get term vector information',
      description:
        "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
      operationId: 'termvectors-2',
    },
  })
  .post('/:alias/_termvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors3Params,
    query: TermvectorsModel.termvectors3Query,
    body: TermvectorsModel.termvectors3Body,
    response: { 200: TermvectorsModel.termvectors3Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get term vector information',
      description:
        "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
      operationId: 'termvectors-3',
    },
  })
