import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

export const parametersHandler = new Hono()
  .get(
    '/parameters',
    describeRoute({
      description: 'Get the current value of all the global parameters',
      operationId: 'listParameters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listParameters'").describe('The id of the action'),
                  data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'List all global parameters',
      tags: ['Parameters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameters',
    describeRoute({
      description: 'Create a new global parameter',
      operationId: 'createParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'createParameter'").describe('The id of the action'),
                  data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
                  id: type('string').describe('Id of the parameter'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Create a new parameter',
      tags: ['Parameters'],
    }),
    validator('json', ParameterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Get the current value of a given parameter',
      operationId: 'parameterDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'parameterDetails'").describe('The id of the action'),
                  data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
                  id: type('string').describe('Id of the parameter'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Get the value of a parameter',
      tags: ['Parameters'],
    }),
    validator('param', type({ parameterId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Update the properties of a parameter',
      operationId: 'updateParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateParameter'").describe('The id of the action'),
                  data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
                  id: type('string').describe('Id of the parameter'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: "Update a parameter's value",
      tags: ['Parameters'],
    }),
    validator('param', type({ parameterId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Delete an existing parameter',
      operationId: 'deleteParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteParameter'").describe('The id of the action'),
                  data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
                  id: type('string').describe('Id of the parameter'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Settings',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteParameter'").describe('The id of the action'),
                  'errorDetails?': 'string',
                  id: type('string').describe('Id of the parameter'),
                  result: type("'error'").describe('Result of the request'),
                  data: 'unknown',
                }),
              ),
            },
          },
          description: 'Non existing parameter',
        },
      },
      summary: 'Delete a parameter',
      tags: ['Parameters'],
    }),
    validator('param', type({ parameterId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
