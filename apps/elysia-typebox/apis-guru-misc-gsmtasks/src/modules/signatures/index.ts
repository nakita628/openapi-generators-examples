import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedContactSchema,
  NullEnumSchema,
  SignatureSchema,
  SignatureDeleteActionSchema,
  SourceEnumSchema,
} from '../../components/schemas'
import { SignaturesModel } from './model'

export const signatures = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedContact: NestedContactSchema,
    NullEnum: NullEnumSchema,
    Signature: SignatureSchema,
    SignatureDeleteAction: SignatureDeleteActionSchema,
    SourceEnum: SourceEnumSchema,
  })
  .get('/signatures', ({ query }) => { throw new Error('Not implemented') }, {
    query: SignaturesModel.signatures_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['signatures'], operationId: 'signatures_list', security: [{ tokenAuth: [] }] },
  })
  .post('/signatures', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SignaturesModel.signatures_createQuery,
    body: 'Signature',
    response: { 201: t.Void() },
    detail: {
      tags: ['signatures'],
      operationId: 'signatures_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/signatures/batch_delete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SignaturesModel.signatures_batch_delete_createQuery,
    body: 'SignatureDeleteAction',
    response: { 204: t.Void() },
    detail: {
      tags: ['signatures'],
      description: 'Available from version 2.4.2',
      operationId: 'signatures_batch_delete_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/signatures/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SignaturesModel.signatures_retrieveParams,
    query: SignaturesModel.signatures_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['signatures'],
      operationId: 'signatures_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/signatures/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SignaturesModel.signatures_destroyParams,
    query: SignaturesModel.signatures_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['signatures'],
      operationId: 'signatures_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
