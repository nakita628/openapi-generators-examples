import { Elysia } from 'elysia'
import {
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CoreTermvectorsFieldStatisticsSchema,
  CoreTermvectorsFilterSchema,
  CoreTermvectorsTermSchema,
  CoreTermvectorsTermVectorSchema,
  CoreTermvectorsTokenSchema,
} from '../../components/schemas'
import { TermvectorsModel } from './model'

export const termvectors = new Elysia()
  .model({
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonType: CommonTypeSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CoreTermvectorsFieldStatistics: CoreTermvectorsFieldStatisticsSchema,
    CoreTermvectorsFilter: CoreTermvectorsFilterSchema,
    CoreTermvectorsTerm: CoreTermvectorsTermSchema,
    CoreTermvectorsTermVector: CoreTermvectorsTermVectorSchema,
    CoreTermvectorsToken: CoreTermvectorsTokenSchema,
  })
  .get('/:alias/_termvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors0Params,
    query: TermvectorsModel.termvectors0Query,
    body: TermvectorsModel.termvectors0Body,
    response: { 200: TermvectorsModel.termvectors0Response200 },
    detail: {
      tags: [],
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      operationId: 'termvectors.0',
    },
  })
  .post('/:alias/_termvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors1Params,
    query: TermvectorsModel.termvectors1Query,
    body: TermvectorsModel.termvectors1Body,
    response: { 200: TermvectorsModel.termvectors1Response200 },
    detail: {
      tags: [],
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      operationId: 'termvectors.1',
    },
  })
  .get('/:alias/_termvectors/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors2Params,
    query: TermvectorsModel.termvectors2Query,
    body: TermvectorsModel.termvectors2Body,
    response: { 200: TermvectorsModel.termvectors2Response200 },
    detail: {
      tags: [],
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      operationId: 'termvectors.2',
    },
  })
  .post('/:alias/_termvectors/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TermvectorsModel.termvectors3Params,
    query: TermvectorsModel.termvectors3Query,
    body: TermvectorsModel.termvectors3Body,
    response: { 200: TermvectorsModel.termvectors3Response200 },
    detail: {
      tags: [],
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      operationId: 'termvectors.3',
    },
  })
