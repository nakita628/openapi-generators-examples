import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const scaleoutrelayHandler = new Hono()
  .post(
    '/scaleoutrelay/demote/:nodeId',
    describeRoute({
      description: 'Demote a relay to a simple node.',
      operationId: 'demoteToNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'demoteToNode'").describe('The id of the action'),
                  data: type('string').describe('Success or error message'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Demote to node response',
        },
      },
      summary: 'Demote a relay to simple node',
      tags: ['🧩 Scale out Relay'],
    }),
    validator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaleoutrelay/promote/:nodeId',
    describeRoute({
      description: 'Promote a node to relay',
      operationId: 'promoteToRelay',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'promoteToRelay'").describe('The id of the action'),
                  data: type('string').describe('Success or error message'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Promote response',
        },
      },
      summary: 'Promote a node to relay',
      tags: ['🧩 Scale out Relay'],
    }),
    validator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
