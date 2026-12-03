import { Elysia, t } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  VariableSchema,
  VariableCollectionSchema,
  VariableCollectionItemSchema,
} from '../../components/schemas'
import { VariablesModel } from './model'

export const variables = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    Variable: VariableSchema,
    VariableCollection: VariableCollectionSchema,
    VariableCollectionItem: VariableCollectionItemSchema,
  })
  .get('/variables', ({ query }) => { throw new Error('Not implemented') }, {
    query: VariablesModel.get_variablesQuery,
    response: { 200: 'VariableCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Variable'],
      summary: 'List variables',
      description:
        'The collection does not contain data. To get data, you must get a single entity.',
      operationId: 'get_variables',
    },
  })
  .post('/variables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Variable',
    response: { 200: 'Variable', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Variable'], summary: 'Create a variable', operationId: 'post_variables' },
  })
  .get('/variables/:variable_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.get_variableParams,
    response: { 200: 'Variable', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Variable'],
      summary: 'Get a variable',
      description: 'Get a variable by key.',
      operationId: 'get_variable',
    },
  })
  .delete('/variables/:variable_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.delete_variableParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['Variable'], summary: 'Delete a variable', operationId: 'delete_variable' },
  })
  .patch('/variables/:variable_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.patch_variableParams,
    query: VariablesModel.patch_variableQuery,
    body: 'Variable',
    response: { 200: 'Variable', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Variable'],
      summary: 'Update a variable',
      description: 'Update a variable by key.',
      operationId: 'patch_variable',
    },
  })
