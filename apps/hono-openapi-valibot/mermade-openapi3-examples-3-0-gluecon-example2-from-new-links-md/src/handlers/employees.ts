import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  describeRoute({
    operationId: 'getEmployeeById',
    responses: {
      '200': {
        description: 'A representation of an employee',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ id: v.string(), username: v.string(), managerId: v.string() })),
            ),
          },
        },
        links: {
          userManager: {
            operationId: 'getEmployeeById',
            parameters: { id: '$response.body#managerId' },
          },
        },
      },
    },
  }),
  validator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
