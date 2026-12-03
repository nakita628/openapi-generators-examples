import { Elysia } from 'elysia'
import { EnvironmentVariablesModel } from './model'

export const environmentVariables = new Elysia().get('/environment-variables', () => { throw new Error('Not implemented') }, {
  response: { 200: EnvironmentVariablesModel.getEnvironmentVariablesResponse200 },
  detail: {
    tags: [],
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    operationId: 'getEnvironmentVariables',
  },
})
