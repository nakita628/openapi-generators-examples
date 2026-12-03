import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  action: z.literal('demoteToNode').meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      description: 'Success or error message',
                      examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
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
                z.object({
                  action: z.literal('promoteToRelay').meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      description: 'Success or error message',
                      examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
