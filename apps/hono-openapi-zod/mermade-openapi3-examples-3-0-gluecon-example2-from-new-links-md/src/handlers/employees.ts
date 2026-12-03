import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                managerId: z.string().exactOptional(),
              }),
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
  validator('param', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
