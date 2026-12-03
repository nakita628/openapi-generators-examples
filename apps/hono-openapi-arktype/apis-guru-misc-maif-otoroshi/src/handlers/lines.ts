import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EnvironmentSchema, ServiceSchema } from '../components'

export const linesHandler = new Hono()
  .get(
    '/lines',
    describeRoute({
      deprecated: false,
      description: 'Get all environments provided by the current Otoroshi instance',
      operationId: 'allLines',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all environments',
      tags: ['environments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lines/:line/services',
    describeRoute({
      deprecated: false,
      description: 'Get all services for an environment provided by the current Otoroshi instance',
      operationId: 'servicesForALine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ServiceSchema).array()) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all services for an environment',
      tags: ['environments'],
    }),
    validator('param', type({ line: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
