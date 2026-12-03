import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OpenFlowSchema } from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/hub/list',
    describeRoute({
      summary: 'list all hub flows',
      operationId: 'listHubFlows',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'hub flows list',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'flows?': type(
                    type({
                      id: 'number',
                      flow_id: 'number',
                      summary: 'string',
                      apps: 'string[]',
                      approved: 'boolean',
                      votes: 'number',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/hub/get/:id',
    describeRoute({
      summary: 'get hub flow by id',
      operationId: 'getHubFlowById',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow',
          content: { 'application/json': { schema: resolver(type({ 'flow?': OpenFlowSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
