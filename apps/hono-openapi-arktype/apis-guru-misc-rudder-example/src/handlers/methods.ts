import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { MethodsSchema } from '../components'

export const methodsHandler = new Hono()
  .get(
    '/methods',
    describeRoute({
      description: 'Get all generic methods metadata',
      operationId: 'methods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listTechniques'").describe('The id of the action'),
                  data: type({ methods: MethodsSchema }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Methods information',
        },
      },
      summary: 'List methods',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/methods/reload',
    describeRoute({
      description: 'Reload methods metadata from file system',
      operationId: 'reloadMethods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listTechniques'").describe('The id of the action'),
                  data: type({ methods: MethodsSchema }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Methods information',
        },
      },
      summary: 'Reload methods',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
