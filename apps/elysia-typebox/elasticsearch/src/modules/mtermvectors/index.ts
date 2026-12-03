import { Elysia } from 'elysia'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  GlobalTermvectorsFieldStatisticsSchema,
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermSchema,
  GlobalTermvectorsTermVectorSchema,
  GlobalTermvectorsTokenSchema,
  TypesErrorCauseSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../../components/schemas'
import { MtermvectorsModel } from './model'

export const mtermvectors = new Elysia()
  .model({
    GlobalMtermvectorsOperation: GlobalMtermvectorsOperationSchema,
    GlobalMtermvectorsTermVectorsResult: GlobalMtermvectorsTermVectorsResultSchema,
    GlobalTermvectorsFieldStatistics: GlobalTermvectorsFieldStatisticsSchema,
    GlobalTermvectorsFilter: GlobalTermvectorsFilterSchema,
    GlobalTermvectorsTerm: GlobalTermvectorsTermSchema,
    GlobalTermvectorsTermVector: GlobalTermvectorsTermVectorSchema,
    GlobalTermvectorsToken: GlobalTermvectorsTokenSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesField: TypesFieldSchema,
    TypesFields: TypesFieldsSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesVersionNumber: TypesVersionNumberSchema,
    TypesVersionType: TypesVersionTypeSchema,
  })
  .get('/_mtermvectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MtermvectorsModel.mtermvectorsQuery,
    body: MtermvectorsModel.mtermvectorsBody,
    response: { 200: MtermvectorsModel.mtermvectorsResponse200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors',
    },
  })
  .post('/_mtermvectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MtermvectorsModel.mtermvectors1Query,
    body: MtermvectorsModel.mtermvectors1Body,
    response: { 200: MtermvectorsModel.mtermvectors1Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors-1',
    },
  })
  .get('/:alias/_mtermvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MtermvectorsModel.mtermvectors2Params,
    query: MtermvectorsModel.mtermvectors2Query,
    body: MtermvectorsModel.mtermvectors2Body,
    response: { 200: MtermvectorsModel.mtermvectors2Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors-2',
    },
  })
  .post('/:alias/_mtermvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MtermvectorsModel.mtermvectors3Params,
    query: MtermvectorsModel.mtermvectors3Query,
    body: MtermvectorsModel.mtermvectors3Body,
    response: { 200: MtermvectorsModel.mtermvectors3Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple term vectors',
      description:
        'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mtermvectors-3',
    },
  })
