import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
  CoreTermvectorsFieldStatisticsSchema,
  CoreTermvectorsFilterSchema,
  CoreTermvectorsTermSchema,
  CoreTermvectorsTermVectorSchema,
  CoreTermvectorsTokenSchema,
} from '../../components/schemas'
import { MtermvectorsModel } from './model'

export const mtermvectors = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonField: CommonFieldSchema,
    CommonFields: CommonFieldsSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonRouting: CommonRoutingSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonType: CommonTypeSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonVersionType: CommonVersionTypeSchema,
    CoreMtermvectorsOperation: CoreMtermvectorsOperationSchema,
    CoreMtermvectorsTermVectorsResult: CoreMtermvectorsTermVectorsResultSchema,
    CoreTermvectorsFieldStatistics: CoreTermvectorsFieldStatisticsSchema,
    CoreTermvectorsFilter: CoreTermvectorsFilterSchema,
    CoreTermvectorsTerm: CoreTermvectorsTermSchema,
    CoreTermvectorsTermVector: CoreTermvectorsTermVectorSchema,
    CoreTermvectorsToken: CoreTermvectorsTokenSchema,
  })
  .get('/_mtermvectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MtermvectorsModel.mtermvectors0Query,
    body: MtermvectorsModel.mtermvectors0Body,
    response: { 200: MtermvectorsModel.mtermvectors0Response200 },
    detail: {
      tags: [],
      description: 'Returns multiple termvectors in one request.',
      operationId: 'mtermvectors.0',
    },
  })
  .post('/_mtermvectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MtermvectorsModel.mtermvectors1Query,
    body: MtermvectorsModel.mtermvectors1Body,
    response: { 200: MtermvectorsModel.mtermvectors1Response200 },
    detail: {
      tags: [],
      description: 'Returns multiple termvectors in one request.',
      operationId: 'mtermvectors.1',
    },
  })
  .get('/:alias/_mtermvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MtermvectorsModel.mtermvectors2Params,
    query: MtermvectorsModel.mtermvectors2Query,
    body: MtermvectorsModel.mtermvectors2Body,
    response: { 200: MtermvectorsModel.mtermvectors2Response200 },
    detail: {
      tags: [],
      description: 'Returns multiple termvectors in one request.',
      operationId: 'mtermvectors.2',
    },
  })
  .post('/:alias/_mtermvectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MtermvectorsModel.mtermvectors3Params,
    query: MtermvectorsModel.mtermvectors3Query,
    body: MtermvectorsModel.mtermvectors3Body,
    response: { 200: MtermvectorsModel.mtermvectors3Response200 },
    detail: {
      tags: [],
      description: 'Returns multiple termvectors in one request.',
      operationId: 'mtermvectors.3',
    },
  })
