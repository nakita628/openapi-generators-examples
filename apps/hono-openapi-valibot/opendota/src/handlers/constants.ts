import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.nullable(
                v.union([
                  v.record(v.string(), v.any()),
                  v.array(
                    v.union([v.record(v.string(), v.any()), v.pipe(v.number(), v.integer())]),
                  ),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', v.object({ resource: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
