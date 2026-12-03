import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    flows: v.array(
                      v.object({
                        id: v.number(),
                        flow_id: v.number(),
                        summary: v.string(),
                        apps: v.array(v.string()),
                        approved: v.boolean(),
                        votes: v.number(),
                      }),
                    ),
                  }),
                ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ flow: OpenFlowSchema }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
