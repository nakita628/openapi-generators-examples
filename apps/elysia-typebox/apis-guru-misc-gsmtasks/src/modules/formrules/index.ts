import { Elysia, t } from 'elysia'
import { FormRuleSchema, PatchedFormRuleSchema } from '../../components/schemas'
import { FormrulesModel } from './model'

export const formrules = new Elysia()
  .model({ FormRule: FormRuleSchema, PatchedFormRule: PatchedFormRuleSchema })
  .get('/formrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: FormrulesModel.formrules_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['formrules'], operationId: 'formrules_list', security: [{ tokenAuth: [] }] },
  })
  .post('/formrules', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FormrulesModel.formrules_createQuery,
    body: 'FormRule',
    response: { 201: t.Void() },
    detail: { tags: ['formrules'], operationId: 'formrules_create', security: [{ tokenAuth: [] }] },
  })
  .get('/formrules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FormrulesModel.formrules_retrieveParams,
    query: FormrulesModel.formrules_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['formrules'],
      operationId: 'formrules_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/formrules/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FormrulesModel.formrules_updateParams,
    query: FormrulesModel.formrules_updateQuery,
    body: 'FormRule',
    response: { 200: t.Void() },
    detail: { tags: ['formrules'], operationId: 'formrules_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/formrules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FormrulesModel.formrules_destroyParams,
    query: FormrulesModel.formrules_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['formrules'],
      operationId: 'formrules_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/formrules/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FormrulesModel.formrules_partial_updateParams,
    query: FormrulesModel.formrules_partial_updateQuery,
    body: 'PatchedFormRule',
    response: { 200: t.Void() },
    detail: {
      tags: ['formrules'],
      operationId: 'formrules_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
