import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ManagerLoginResponseSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ManagerLoginRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
