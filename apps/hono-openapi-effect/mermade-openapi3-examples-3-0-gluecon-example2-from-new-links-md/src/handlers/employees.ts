import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  managerId: Schema.optionalKey(Schema.String),
                }),
              ),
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
