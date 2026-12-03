import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  flows: z
                    .array(
                      z.object({
                        id: z.number(),
                        flow_id: z.number(),
                        summary: z.string(),
                        apps: z.array(z.string()),
                        approved: z.boolean(),
                        votes: z.number(),
                      }),
                    )
                    .exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ flow: OpenFlowSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
