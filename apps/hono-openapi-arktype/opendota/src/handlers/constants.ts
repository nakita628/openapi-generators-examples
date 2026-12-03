import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type(type({ '[string]': 'unknown' })).or(
                  type(type(type({ '[string]': 'unknown' })).or('number.integer')).array(),
                ),
              ).or('null'),
            ),
          },
        },
      },
    },
  }),
  validator('param', type({ resource: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
