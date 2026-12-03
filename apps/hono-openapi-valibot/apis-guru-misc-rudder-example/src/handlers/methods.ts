import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ methods: MethodsSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ methods: MethodsSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
