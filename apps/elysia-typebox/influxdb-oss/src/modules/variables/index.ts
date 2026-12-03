import { Elysia, t } from 'elysia'
import {
  ConstantVariablePropertiesSchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  MapVariablePropertiesSchema,
  QueryVariablePropertiesSchema,
  VariableSchema,
  VariablePropertiesSchema,
  VariablesSchema,
} from '../../components/schemas'
import { VariablesModel } from './model'

export const variables = new Elysia()
  .model({
    ConstantVariableProperties: ConstantVariablePropertiesSchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    MapVariableProperties: MapVariablePropertiesSchema,
    QueryVariableProperties: QueryVariablePropertiesSchema,
    Variable: VariableSchema,
    VariableProperties: VariablePropertiesSchema,
    Variables: VariablesSchema,
  })
  .get('/variables/:variableID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.GetVariablesIDLabelsParams,
    headers: VariablesModel.GetVariablesIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Variables'],
      summary: 'List all labels for a variable',
      operationId: 'GetVariablesIDLabels',
    },
  })
  .post('/variables/:variableID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.PostVariablesIDLabelsParams,
    headers: VariablesModel.PostVariablesIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Variables'],
      summary: 'Add a label to a variable',
      operationId: 'PostVariablesIDLabels',
    },
  })
  .delete('/variables/:variableID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.DeleteVariablesIDLabelsIDParams,
    headers: VariablesModel.DeleteVariablesIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Variables'],
      summary: 'Delete a label from a variable',
      operationId: 'DeleteVariablesIDLabelsID',
    },
  })
  .get('/variables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VariablesModel.GetVariablesQuery,
    headers: VariablesModel.GetVariablesHeaders,
    response: { 200: 'Variables', 400: 'Error', default: 'Error' },
    detail: { tags: ['Variables'], summary: 'List all variables', operationId: 'GetVariables' },
  })
  .post('/variables', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VariablesModel.PostVariablesHeaders,
    body: 'Variable',
    response: { 201: 'Variable', default: 'Error' },
    detail: { tags: ['Variables'], summary: 'Create a variable', operationId: 'PostVariables' },
  })
  .get('/variables/:variableID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.GetVariablesIDParams,
    headers: VariablesModel.GetVariablesIDHeaders,
    response: { 200: 'Variable', 404: 'Error', default: 'Error' },
    detail: { tags: ['Variables'], summary: 'Retrieve a variable', operationId: 'GetVariablesID' },
  })
  .put('/variables/:variableID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.PutVariablesIDParams,
    headers: VariablesModel.PutVariablesIDHeaders,
    body: 'Variable',
    response: { 200: 'Variable', default: 'Error' },
    detail: { tags: ['Variables'], summary: 'Replace a variable', operationId: 'PutVariablesID' },
  })
  .delete('/variables/:variableID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.DeleteVariablesIDParams,
    headers: VariablesModel.DeleteVariablesIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['Variables'], summary: 'Delete a variable', operationId: 'DeleteVariablesID' },
  })
  .patch('/variables/:variableID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VariablesModel.PatchVariablesIDParams,
    headers: VariablesModel.PatchVariablesIDHeaders,
    body: 'Variable',
    response: { 200: 'Variable', default: 'Error' },
    detail: { tags: ['Variables'], summary: 'Update a variable', operationId: 'PatchVariablesID' },
  })
