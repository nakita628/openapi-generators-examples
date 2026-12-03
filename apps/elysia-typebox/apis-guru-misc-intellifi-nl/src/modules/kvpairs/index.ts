import { Elysia } from 'elysia'
import {
  IdReadOnlySchema,
  KeyValuePairSchema,
  KeyValuePairUpdateSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { KvpairsModel } from './model'

export const kvpairs = new Elysia()
  .model({
    IdReadOnly: IdReadOnlySchema,
    KeyValuePair: KeyValuePairSchema,
    KeyValuePairUpdate: KeyValuePairUpdateSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/kvpairs', ({ query }) => { throw new Error('Not implemented') }, {
    query: KvpairsModel.getKvPairsQuery,
    response: { 200: KvpairsModel.getKvPairsResponse200 },
    detail: { tags: ['kvpairs'], summary: 'Get all key-value pairs', operationId: 'getKvPairs' },
  })
  .post('/kvpairs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KeyValuePair',
    response: { 201: 'ResponseDefaultResource' },
    detail: { tags: ['kvpairs'], summary: 'Create key-value pair', operationId: 'addKvPairs' },
  })
  .get('/kvpairs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KvpairsModel.getKvPairsByIdParams,
    response: { 200: 'KeyValuePair' },
    detail: { tags: ['kvpairs'], summary: 'Get key-value pair', operationId: 'getKvPairsById' },
  })
  .put('/kvpairs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KvpairsModel.updateKvPairParams,
    body: 'KeyValuePairUpdate',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['kvpairs'],
      summary: 'Update existing Key-value pair',
      operationId: 'updateKvPair',
    },
  })
  .delete('/kvpairs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KvpairsModel.deleteKvPairParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['kvpairs'], summary: 'Delete key-value pair', operationId: 'deleteKvPair' },
  })
