import { Elysia } from 'elysia'
import {
  ColumnTypeNameSchema,
  CreateFunctionSchema,
  CreateFunctionRequestSchema,
  DependencySchema,
  DependencyListSchema,
  FunctionDependencySchema,
  FunctionInfoSchema,
  FunctionParameterInfoSchema,
  FunctionParameterInfosSchema,
  FunctionParameterModeSchema,
  FunctionParameterTypeSchema,
  ListFunctionsResponseSchema,
  TableDependencySchema,
  UpdateFunctionSchema,
} from '../../components/schemas'
import { FunctionsModel } from './model'

export const functions = new Elysia()
  .model({
    ColumnTypeName: ColumnTypeNameSchema,
    CreateFunction: CreateFunctionSchema,
    CreateFunctionRequest: CreateFunctionRequestSchema,
    Dependency: DependencySchema,
    DependencyList: DependencyListSchema,
    FunctionDependency: FunctionDependencySchema,
    FunctionInfo: FunctionInfoSchema,
    FunctionParameterInfo: FunctionParameterInfoSchema,
    FunctionParameterInfos: FunctionParameterInfosSchema,
    FunctionParameterMode: FunctionParameterModeSchema,
    FunctionParameterType: FunctionParameterTypeSchema,
    ListFunctionsResponse: ListFunctionsResponseSchema,
    TableDependency: TableDependencySchema,
    UpdateFunction: UpdateFunctionSchema,
  })
  .get('/functions', ({ query }) => { throw new Error('Not implemented') }, {
    query: FunctionsModel.listFunctionsQuery,
    response: { 200: 'ListFunctionsResponse' },
    detail: {
      tags: ['Functions'],
      summary: 'List functions',
      description:
        'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listFunctions',
    },
  })
  .post('/functions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFunctionRequest',
    response: { 200: 'FunctionInfo' },
    detail: {
      tags: ['Functions'],
      summary:
        'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
      operationId: 'createFunction',
    },
  })
  .get('/functions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.getFunctionParams,
    query: FunctionsModel.getFunctionQuery,
    response: { 200: 'FunctionInfo' },
    detail: {
      tags: ['Functions'],
      summary: 'Get a function',
      description: 'Gets a function from within a parent catalog and schema.',
      operationId: 'getFunction',
    },
  })
  .delete('/functions/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.deleteFunctionParams,
    response: { 200: FunctionsModel.deleteFunctionResponse200 },
    detail: {
      tags: ['Functions'],
      summary: 'Delete a function',
      description: 'Deletes the function that matches the supplied name.',
      operationId: 'deleteFunction',
    },
  })
  .patch('/functions/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FunctionsModel.updateFunctionParams,
    body: 'UpdateFunction',
    response: { 200: 'FunctionInfo' },
    detail: {
      tags: ['Functions'],
      summary: 'Update a function owner',
      description: 'Transfers ownership of a function to an existing user.',
      operationId: 'updateFunction',
    },
  })
