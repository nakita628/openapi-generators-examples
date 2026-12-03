import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('demoteToNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      description: 'Success or error message',
                      jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('promoteToRelay').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      description: 'Success or error message',
                      jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
