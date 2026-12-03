import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listTechniques').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ methods: MethodsSchema }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listTechniques').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ methods: MethodsSchema }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
