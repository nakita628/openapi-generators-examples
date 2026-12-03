import { Elysia } from 'elysia'
import { ParameterSchema } from '../../components/schemas'
import { ParametersModel } from './model'

export const parameters = new Elysia()
  .model({ Parameter: ParameterSchema })
  .get('/parameters', () => { throw new Error('Not implemented') }, {
    response: { 200: ParametersModel.listParametersResponse200 },
    detail: {
      tags: ['Parameters'],
      summary: 'List all global parameters',
      description: 'Get the current value of all the global parameters',
      operationId: 'listParameters',
    },
  })
  .put('/parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Parameter',
    response: { 200: ParametersModel.createParameterResponse200 },
    detail: {
      tags: ['Parameters'],
      summary: 'Create a new parameter',
      description: 'Create a new global parameter',
      operationId: 'createParameter',
    },
  })
  .get('/parameters/:parameterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ParametersModel.parameterDetailsParams,
    response: { 200: ParametersModel.parameterDetailsResponse200 },
    detail: {
      tags: ['Parameters'],
      summary: 'Get the value of a parameter',
      description: 'Get the current value of a given parameter',
      operationId: 'parameterDetails',
    },
  })
  .post('/parameters/:parameterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ParametersModel.updateParameterParams,
    response: { 200: ParametersModel.updateParameterResponse200 },
    detail: {
      tags: ['Parameters'],
      summary: "Update a parameter's value",
      description: 'Update the properties of a parameter',
      operationId: 'updateParameter',
    },
  })
  .delete('/parameters/:parameterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ParametersModel.deleteParameterParams,
    response: {
      200: ParametersModel.deleteParameterResponse200,
      500: ParametersModel.deleteParameterResponse500,
    },
    detail: {
      tags: ['Parameters'],
      summary: 'Delete a parameter',
      description: 'Delete an existing parameter',
      operationId: 'deleteParameter',
    },
  })
