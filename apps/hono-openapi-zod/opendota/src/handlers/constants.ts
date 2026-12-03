import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  describeRoute({
    operationId: 'get_constants_by_resource',
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    tags: ['constants'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(
              z
                .xor([
                  z.record(z.string(), z.any()),
                  z.array(z.xor([z.record(z.string(), z.any()), z.int()])),
                ])
                .nullable(),
            ),
          },
        },
      },
    },
  }),
  validator('param', z.object({ resource: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
