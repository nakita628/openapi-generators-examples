import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../components'

export const managerHandler = new Hono().post(
  '/manager/login',
  describeRoute({
    summary: 'Manager Login',
    description: 'Login for manager access',
    tags: ['Manager'],
    responses: {
      '200': {
        description: 'Login successful',
        content: { 'application/json': { schema: resolver(ManagerLoginResponseSchema) } },
      },
    },
  }),
  validator('json', ManagerLoginRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
