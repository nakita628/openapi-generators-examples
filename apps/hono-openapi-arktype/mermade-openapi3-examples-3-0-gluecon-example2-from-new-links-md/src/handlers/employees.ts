import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({ 'id?': 'string', 'username?': 'string', 'managerId?': 'string' }),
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
  validator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
