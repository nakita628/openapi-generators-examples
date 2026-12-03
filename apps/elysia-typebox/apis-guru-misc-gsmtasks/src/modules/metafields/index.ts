import { Elysia, t } from 'elysia'
import {
  MetafieldSchema,
  PatchedMetafieldSchema,
  ValueTypeEnumSchema,
} from '../../components/schemas'
import { MetafieldsModel } from './model'

export const metafields = new Elysia()
  .model({
    Metafield: MetafieldSchema,
    PatchedMetafield: PatchedMetafieldSchema,
    ValueTypeEnum: ValueTypeEnumSchema,
  })
  .get('/metafields', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetafieldsModel.metafields_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['metafields'], operationId: 'metafields_list', security: [{ tokenAuth: [] }] },
  })
  .post('/metafields', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MetafieldsModel.metafields_createQuery,
    body: 'Metafield',
    response: { 201: t.Void() },
    detail: {
      tags: ['metafields'],
      operationId: 'metafields_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/metafields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetafieldsModel.metafields_retrieveParams,
    query: MetafieldsModel.metafields_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['metafields'],
      operationId: 'metafields_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/metafields/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MetafieldsModel.metafields_updateParams,
    query: MetafieldsModel.metafields_updateQuery,
    body: 'Metafield',
    response: { 200: t.Void() },
    detail: {
      tags: ['metafields'],
      operationId: 'metafields_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/metafields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetafieldsModel.metafields_destroyParams,
    query: MetafieldsModel.metafields_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['metafields'],
      operationId: 'metafields_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/metafields/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MetafieldsModel.metafields_partial_updateParams,
    query: MetafieldsModel.metafields_partial_updateQuery,
    body: 'PatchedMetafield',
    response: { 200: t.Void() },
    detail: {
      tags: ['metafields'],
      operationId: 'metafields_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
